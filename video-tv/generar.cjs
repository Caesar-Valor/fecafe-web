/* Fec@fe · genera el video del menú para la TV (1920×1080, MP4 H.264, sin audio).
   Uso:  node video-tv/generar.cjs            → video-tv/fecafe-menu-tv.mp4 (todas las pantallas)
         node video-tv/generar.cjs --prueba   → video-tv/fecafe-menu-tv-prueba.mp4 (3 pantallas de 7 s)
   Necesita:
     - Playwright (variable PLAYWRIGHT: carpeta de node_modules/@playwright/test)
     - ffmpeg (variable FFMPEG: ruta al ejecutable; si no, usa «ffmpeg» del PATH)
     - Internet al generar (las letras se cargan de Google Fonts)
   Textos en video-tv/pantallas.js, precios de public/js/menu-data.js.
   Cada pantalla = panel de texto (1200 px, izquierda) + foto (720 px, derecha), en capas separadas:
     - el texto se apaga hacia el crema del fondo y aparece el siguiente (nunca se enciman ni hay blanco)
     - la foto pasa directo a la siguiente con un fundido cruzado y se acerca despacio mientras se ve
     - al final todo vuelve a la primera pantalla, así la TV repite el video sin salto. */
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');

const AQUI = __dirname, RAIZ = path.join(AQUI, '..'), SALIDA = path.join(AQUI, 'salida');
const { chromium } = require(process.env.PLAYWRIGHT || '@playwright/test');
const FFMPEG = process.env.FFMPEG || 'ffmpeg';
const PRUEBA = process.argv.includes('--prueba');
const CFG = require('./pantallas.js');
const PANTALLAS = PRUEBA ? CFG.pantallas.slice(0, 3).map((pt) => ({ ...pt, segundos: 7 })) : CFG.pantallas;

const PANEL = 1200, FOTO = 1920 - PANEL, ALTO = 1080, FPS = 25;
const FUNDIDO_TEXTO = 0.6;   // segundos que tarda el texto en apagarse (y otro tanto en aparecer)
const FUNDIDO_FOTO = 1.2;    // segundos del fundido cruzado de las fotos
const ZOOM = 0.06;           // la foto se acerca un 6 % durante su tramo
const CREMA = '0xFAF9F3';

// Precios de la caja
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(RAIZ, 'public/js/menu-data.js'), 'utf8'), ctx);
const porCaja = new Map();
for (const c of ctx.window.FECAFE_MENU.categorias) for (const it of c.items) if (it.activo !== false && !porCaja.has(it.caja)) porCaja.set(it.caja, it);
const avisos = [];
function precio(it) {
  if (it.p != null) { avisos.push(`«${it.n}»: precio fijo $${it.p}. ${it.nota || ''}`); return it.p; }
  const m = porCaja.get(it.caja);
  if (!m) throw new Error(`No encuentro «${it.caja}» en menu-data.js (producto «${it.n}»)`);
  if (m.p == null) throw new Error(`«${it.caja}» no tiene precio en menu-data.js`);
  return m.p;
}

const HOJA = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 3C10 3 4 8 4 15c0 2 .6 3.6 1.4 4.8L3.5 21.7l1.1 1.1 2-2C8 21.6 9.5 22 11 22c7 0 11-7 9-19zM8 18c2-5 5-8 9-10-3 3-5.5 6-7.5 10.5L8 18z"/></svg>`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function htmlPanel(pt) {
  const secs = pt.secciones.map((s, i) => `
    <section class="sec">
      ${i === 0 && !pt.menuSolo ? '' : `<h2 class="sec-tit">${esc(s.titulo)}<span class="raya"></span></h2>`}
      <ul class="items">${s.items.map((it) => `
        <li class="item">
          <div class="fila"><span class="n">${esc(it.n)}</span><span class="puntos"></span><span class="p">$${precio(it)}</span></div>
          ${it.d ? `<p class="d">${esc(it.d)}</p>` : ''}
        </li>`).join('')}
      </ul>
    </section>`).join('');
  return `<!doctype html><html lang="es"><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Karla:wght@400..700&family=Playfair+Display:ital,wght@0,600..800;1,500..600&display=block">
<link rel="stylesheet" href="${pathToFileURL(path.join(AQUI, 'pantalla.css')).href}">
<body class="${pt.lista ? 'es-lista' : ''} ${pt.menuSolo ? 'menu-solo' : ''} ${pt.apretada ? 'apretada' : ''}"${pt.hueco ? ` style="--hueco:${pt.hueco}px"` : ''}>
<main class="panel">
  <header class="cab">
    <h1>Menú</h1>
    ${pt.menuSolo ? '' : `<div class="sec-tit">${esc(pt.secciones[0].titulo)}<span class="raya"></span></div>`}
    <p class="aviso">${esc(CFG.aviso)}</p>
  </header>
  <div class="cuerpo">${secs}</div>
  <footer class="pie">
    <div class="pie-marca"><span class="fecafe">Fecafe</span><span class="raya"></span><span class="lema">Sabores que te acompañan ${HOJA}</span></div>
    <p class="pie-sub">Café · Panadería · Buena comida</p>
  </footer>
</main>
</body></html>`;
}

(async () => {
  fs.mkdirSync(SALIDA, { recursive: true });
  const b = await chromium.launch();
  // al doble (2400×2160): al reducirla, la letra queda suave
  const page = await b.newPage({ viewport: { width: PANEL, height: ALTO }, deviceScaleFactor: 2 });
  const paneles = [];
  for (const [i, pt] of PANTALLAS.entries()) {
    const html = path.join(SALIDA, `panel-${i + 1}.html`), png = path.join(SALIDA, `panel-${i + 1}.png`);
    fs.writeFileSync(html, htmlPanel(pt));
    await page.goto(pathToFileURL(html).href);
    await page.evaluate(() => document.fonts.ready);
    const sobra = await page.evaluate(() => {
      // alto que necesitan los títulos y productos tal cual (sin el reparto del espacio sobrante) frente al disponible
      const c = document.querySelector('.cuerpo'), cs = getComputedStyle(c);
      const items = [...c.querySelectorAll('.item')], tits = [...c.querySelectorAll('.sec-tit')];
      let alto = 0;
      for (const el of items.concat(tits)) alto += el.getBoundingClientRect().height;
      const gap = parseFloat(getComputedStyle(c.querySelector('.items')).rowGap) || 0;
      alto += Math.max(0, items.length - c.querySelectorAll('.items').length) * Math.min(gap, 14);
      return Math.round(c.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - alto);
    });
    if (sobra < 0) console.warn(`OJO: a la pantalla ${i + 1} le faltan ${-sobra} px de alto`);
    await page.screenshot({ path: png });
    paneles.push(png);
    console.log(`pantalla ${i + 1}: ${pt.secciones.map((s) => s.titulo).join(' + ')} (${pt.segundos} s, quedan ${sobra} px libres)`);
  }
  await b.close();

  const n = PANTALLAS.length, segs = PANTALLAS.map((pt) => pt.segundos), total = segs.reduce((a, s) => a + s, 0);
  const inicio = segs.map((_, i) => segs.slice(0, i).reduce((a, s) => a + s, 0));
  const entradas = [], filtros = [];
  let k = 0;

  // Capa de texto: cada panel aparece desde el crema y se apaga hacia el crema
  const etqPanel = [];
  for (const [i, png] of paneles.entries()) {
    entradas.push('-loop', '1', '-framerate', String(FPS), '-t', String(segs[i]), '-i', png);
    const f = FUNDIDO_TEXTO, s = segs[i];
    filtros.push(`[${k}:v]scale=${PANEL}:${ALTO}:flags=lanczos,format=rgb24,` +
      `fade=t=in:st=0:d=${f}:color=${CREMA},fade=t=out:st=${(s - f).toFixed(3)}:d=${f}:color=${CREMA},format=yuv420p,setsar=1[p${i}]`);
    etqPanel.push(`[p${i}]`); k++;
  }
  filtros.push(`${etqPanel.join('')}concat=n=${n}:v=1:a=0[texto]`);

  // Capa de fotos: tramos que se solapan medio fundido a cada lado del cambio; al final, la primera foto otra vez
  const D = FUNDIDO_FOTO;
  const fotos = PANTALLAS.map((pt) => path.join(AQUI, pt.foto)).concat(path.join(AQUI, PANTALLAS[0].foto));
  const durs = fotos.map((_, i) => (i === n ? D : segs[i] + (i === 0 ? D / 2 : D) - (i === n - 1 ? D / 2 : 0)));
  fotos.forEach((foto, i) => {
    const d = durs[i], cuadros = Math.round(d * FPS);
    entradas.push('-loop', '1', '-framerate', String(FPS), '-t', String(d), '-i', foto);
    // se agranda 4 veces antes del zoom para que el movimiento sea liso (sin saltos de un píxel)
    filtros.push(`[${k}:v]scale=${FOTO}:${ALTO}:force_original_aspect_ratio=increase:flags=lanczos,crop=${FOTO}:${ALTO},` +
      `scale=${FOTO * 4}:${ALTO * 4}:flags=bicubic,` +
      `zoompan=z='1+${ZOOM}*on/${cuadros}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${FOTO}x${ALTO}:fps=${FPS},format=yuv420p,setsar=1[f${i}]`);
    k++;
  });
  let ant = 'f0';
  for (let i = 1; i <= n; i++) {
    const off = i === n ? total - D : inicio[i] - D / 2, sal = i === n ? 'fotos' : `x${i}`;
    filtros.push(`[${ant}][f${i}]xfade=transition=fade:duration=${D}:offset=${off.toFixed(3)}[${sal}]`);
    ant = sal;
  }
  filtros.push(`[texto][fotos]hstack=inputs=2,scale=in_range=auto:out_range=tv,format=yuv420p[v]`); // rango de color de TV (no el de JPEG)

  const mp4 = path.join(AQUI, PRUEBA ? 'fecafe-menu-tv-prueba.mp4' : 'fecafe-menu-tv.mp4');
  execFileSync(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', ...entradas, '-filter_complex', filtros.join(';'), '-map', '[v]',
    '-r', String(FPS), '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.0', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-color_range', 'tv',
    '-t', String(total), '-movflags', '+faststart', mp4], { stdio: 'inherit' });
  console.log('\nListo: ' + mp4 + ` (${total} s)`);
  if (avisos.length) console.log('\nRevisar:\n- ' + avisos.join('\n- '));
})().catch((e) => { console.error(e.message || e); process.exit(1); });
