/* Fec@fe: la carta (lo que abre el QR de las mesas).
   Datos: config.api (el panel de precios); si falla, la última carta buena guardada y, si no hay, window.FECAFE_MENU de js/menu-data.js.
   Tres modos (ver config.js):
     pedido  web normal: se arma el pedido y se envía por WhatsApp
     lista   en la mesa (?mesa o ?mesa=N): «Mi lista» para mostrársela al mesero, no se envía
     ver     solo la carta */
(function () {
  'use strict';
  var CFG = window.FECAFE_CONFIG || {};
  var ZONA = 'America/Santo_Domingo';
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var params = new URLSearchParams(location.search);
  var enMesa = params.has('mesa');
  var MODO = !CFG.pedido ? 'ver' : !enMesa || CFG.pedidoEnMesa ? 'pedido' : CFG.listaEnMesa ? 'lista' : 'ver';
  var conPedido = MODO !== 'ver';
  var CLAVE = MODO === 'lista' ? 'fecafe-lista-mesa-v1' : 'fecafe-pedido-v2';
  var reducido = matchMedia('(prefers-reduced-motion: reduce)');
  var suave = function () { return reducido.matches ? 'auto' : 'smooth'; };

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function RD(n) { return 'RD$ ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  var tienePrecio = function (p) { return typeof p === 'number' && isFinite(p) && p > 0; };
  function vibrar() { try { if (navigator.vibrate && !reducido.matches) navigator.vibrate(12); } catch (e) { /* sin vibración */ } }
  // Palabras según el modo (pedido por WhatsApp o lista para el mesero)
  var T = MODO === 'lista'
    ? { barra: 'Ver mi lista', titulo: 'Mi lista', agregar: 'Añadir a mi lista', agregado: 'en tu lista', aviso: 'En tu lista: ' }
    : { barra: 'Ver mi pedido', titulo: 'Tu pedido', agregar: 'Agregar', agregado: 'en tu pedido', aviso: 'Agregado: ' };

  /* ---------- Datos: API -> última carta buena guardada -> js/menu-data.js ---------- */
  var CLAVE_CARTA = 'fecafe-carta-v1';
  function valido(m) { var c = Array.isArray(m) ? m : m && m.categorias; return Array.isArray(c) && c.length ? m : null; }
  function obtenerMenu() {
    var respaldo = function () { return window.FECAFE_MENU || { categorias: [] }; };
    // la copia guardada va antes que menu-data.js: así, si la API falla, no reaparecen precios viejos
    var guardada = function () {
      try { return valido(JSON.parse(localStorage.getItem(CLAVE_CARTA))) || respaldo(); } catch (e) { return respaldo(); }
    };
    if (!CFG.api) return Promise.resolve(respaldo());
    if (!window.fetch) return Promise.resolve(guardada());
    var ctl = window.AbortController ? new AbortController() : null;
    if (ctl) setTimeout(function () { ctl.abort(); }, 6000);
    return fetch(CFG.api, { signal: ctl && ctl.signal, headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw r; return r.json(); })
      .then(function (j) {
        if (!valido(j)) throw j;
        try { localStorage.setItem(CLAVE_CARTA, JSON.stringify(j)); } catch (e) { /* sin espacio */ }
        return j;
      })
      .catch(guardada);
  }

  /* ---------- Precio (la regla, en un solo lugar) ---------- */
  function precioDe(it) {
    if (it.bases) {
      var ps = it.bases.map(function (b) { return b.p; }).filter(tienePrecio);
      return ps.length ? { desde: it.bases.length > 1, p: Math.min.apply(null, ps) } : null;
    }
    return tienePrecio(it.p) ? { desde: false, p: it.p } : null;
  }
  function precioTexto(it, html) {
    var x = precioDe(it);
    if (x) return (x.desde ? (html ? '<small>desde </small>' : 'desde ') : '') + RD(x.p);
    return CFG.sinPrecio === 'ocultar' ? '' : (CFG.textoSinPrecio || 'Precio por confirmar');
  }
  function precioHTML(it) {
    var t = precioTexto(it, true);
    return t ? '<span class="precio' + (precioDe(it) ? '' : ' sin') + '">' + (precioDe(it) ? t : esc(t)) + '</span>' : '';
  }
  var agregable = function (it) { return conPedido && !it.agotado && !!precioDe(it); };
  var conOpciones = function (it) { return !!((it.bases && it.bases.length) || it.extras.length); };

  /* ---------- Abierto o cerrado, y el horario al tocarlo ---------- */
  function ahora() {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: ZONA, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var v = function (t) { for (var i = 0; i < p.length; i++) if (p[i].type === t) return p[i].value; return ''; };
    return { dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(v('weekday')), hora: (parseInt(v('hour'), 10) % 24) + parseInt(v('minute'), 10) / 60 };
  }
  var h12 = function (h) { return (h % 12 || 12) + (h >= 12 ? ' p. m.' : ' a. m.'); };
  function pintarEstado() {
    var H = CFG.horario || [], a = ahora(), hoy = H[a.dia], el = $('#estado'), txt;
    var abierto = !!hoy && a.hora >= hoy[0] && a.hora < hoy[1];
    if (abierto) txt = ['Abierto', 'cierra a las ' + h12(hoy[1])];
    else if (hoy && a.hora < hoy[0]) txt = ['Cerrado', 'abre hoy a las ' + h12(hoy[0])];
    else { var n = (a.dia + 1) % 7, k = 0; while (!H[n] && k++ < 7) n = (n + 1) % 7; txt = ['Cerrado', H[n] ? 'abre el ' + DIAS[n] + ', ' + h12(H[n][0]) : '']; }
    el.classList.toggle('abierto', abierto);
    el.querySelector('span').innerHTML = '<b>' + txt[0] + '</b>' + (txt[1] ? '<small>' + esc(txt[1]) + '</small>' : '');
    el.setAttribute('aria-label', txt.join(', ') + '. Ver el horario');
    $('#horario').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (d) {
      var r = H[d], esHoy = d === a.dia;
      return '<tr' + (esHoy ? ' class="hoy" aria-current="date"' : '') + '><td>' + DIAS[d].charAt(0).toUpperCase() + DIAS[d].slice(1) + (esHoy ? ' (hoy)' : '') +
        '</td><td>' + (r ? h12(r[0]) + ' a ' + h12(r[1]) : 'Cerrado') + '</td></tr>';
    }).join('');
  }
  function horario(abrir) {
    var pop = $('#horario-pop'), b = $('#estado');
    if (abrir === undefined) abrir = pop.hidden;
    pop.hidden = !abrir; b.setAttribute('aria-expanded', String(abrir));
  }
  $('#estado').addEventListener('click', function () { horario(); });
  document.addEventListener('click', function (e) { if (!e.target.closest('#horario-pop, #estado')) horario(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#horario-pop').hidden) { horario(false); $('#estado').focus(); } });

  /* ---------- Carta ---------- */
  var MENU = [], PROD = {}, CAT_DE = {}, carta = $('#carta'), buscar = $('#buscar'), cats = $('#cats');
  function preparar(datos) {
    var cat = Array.isArray(datos) ? datos : datos.categorias || [];
    var listas = (!Array.isArray(datos) && datos.extras) || {};
    MENU = cat.map(function (c) {
      var cid = c.id || slug(c.nombre);
      var items = (c.items || []).filter(function (it) { return it && it.activo !== false; }).map(function (it) {
        var x = Object.assign({}, it);
        x.id = it.id || cid + '-' + slug(it.n);
        // extras: una clave de la lista "extras" o la lista misma; sin precio no se ofrecen
        var ex = typeof it.extras === 'string' ? listas[it.extras] : it.extras;
        x.extras = (ex || []).filter(function (e) { return e.activo !== false && tienePrecio(e.p); });
        x.bases = it.bases ? it.bases.filter(function (b) { return b.activo !== false; }) : null;
        PROD[x.id] = x; CAT_DE[x.id] = c.nombre;
        return x;
      });
      return { id: cid, nombre: c.nombre, nota: c.nota, foto: c.foto, items: items };
    }).filter(function (c) { return c.items.length; });
  }
  // Resalta lo buscado sin importar tildes (cada letra en español se normaliza a una sola)
  function resaltar(texto, q) {
    if (!q) return esc(texto);
    var n = Array.prototype.map.call(texto, function (ch) { return norm(ch); });
    if (n.some(function (x) { return x.length !== 1; })) return esc(texto);
    var i = n.join('').indexOf(q);
    if (i < 0) return esc(texto);
    return esc(texto.slice(0, i)) + '<mark>' + esc(texto.slice(i, i + q.length)) + '</mark>' + esc(texto.slice(i + q.length));
  }
  // Banderitas (en SVG: los emojis de bandera no se ven en Windows)
  var BANDERA = {
    us: '<svg class="bandera" viewBox="0 0 19 10" aria-hidden="true" focusable="false"><rect width="19" height="10" fill="#B22234"/><path d="M0 1.15h19M0 2.7h19M0 4.23h19M0 5.77h19M0 7.3h19M0 8.85h19" stroke="#fff" stroke-width=".77"/><rect width="7.6" height="5.38" fill="#3C3B6E"/></svg>',
    do: '<svg class="bandera" viewBox="0 0 16 10" aria-hidden="true" focusable="false"><rect width="16" height="10" fill="#fff"/><rect width="7" height="4.2" fill="#002D62"/><rect x="9" width="7" height="4.2" fill="#CE1126"/><rect y="5.8" width="7" height="4.2" fill="#CE1126"/><rect x="9" y="5.8" width="7" height="4.2" fill="#002D62"/></svg>'
  };
  function controlHTML(it) {
    if (!agregable(it)) return '';
    var n = cantidadDe(it.id);
    var mas = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>';
    if (n && !conOpciones(it)) {
      return '<div class="paso" role="group" aria-label="' + esc(it.n) + '">' +
        '<button type="button" data-accion="menos" data-id="' + esc(it.id) + '" aria-label="Quitar uno de ' + esc(it.n) + '">−</button>' +
        '<output aria-live="polite">' + n + '</output>' +
        '<button type="button" data-accion="mas" data-id="' + esc(it.id) + '" aria-label="Agregar otro ' + esc(it.n) + '">' + mas + '</button></div>';
    }
    return '<button type="button" class="agregar" data-accion="' + (conOpciones(it) ? 'ficha' : 'mas') + '" data-id="' + esc(it.id) + '" aria-label="' +
      esc((conOpciones(it) ? 'Elegir opciones de ' : 'Agregar ') + it.n) + (n ? ', ' + n + ' ' + T.agregado : '') + '">' + mas +
      (n ? '<span class="insignia" aria-hidden="true">' + n + '</span>' : '') + '</button>';
  }
  function itemHTML(it, h, q) {
    var bases = it.bases && it.bases.length > 1 ? '<p class="desc">' + it.bases.map(function (b) {
      return '<span class="ex">' + esc(b.n) + ' ' + (tienePrecio(b.p) ? RD(b.p) : esc(CFG.textoSinPrecio || '')) + '</span>'; }).join(' · ') + '</p>' : '';
    return '<li class="item' + (agregable(it) ? '' : ' solo') + '" data-id="' + esc(it.id) + '"><div class="item-txt">' +
      '<' + h + ' class="item-n"><button type="button" class="ver" data-accion="ficha" data-id="' + esc(it.id) + '">' + (BANDERA[it.bandera] || '') + resaltar(it.n, q) + '</button></' + h + '>' +
      (it.d ? '<p class="desc">' + resaltar(it.d, q) + '</p>' : '') + bases +
      (it.temporada ? '<span class="etiqueta">Fruta de temporada</span>' : '') +
      (it.agotado ? '<span class="etiqueta">Agotado</span>' : '') +
      '</div>' + precioHTML(it) + '<div class="control">' + controlHTML(it) + '</div></li>';
  }
  // Los extras de la categoría a la vista (también en la mesa)
  function extrasHTML(items) {
    var vistos = {}, lista = [];
    items.forEach(function (it) { it.extras.forEach(function (e) { var k = e.id || e.n; if (!vistos[k]) { vistos[k] = 1; lista.push(e); } }); });
    return lista.length ? '<ul class="extras-lista" aria-label="Extras">' + lista.map(function (e) { return '<li><span>+ ' + esc(e.n) + '</span><b>' + RD(e.p) + '</b></li>'; }).join('') + '</ul>' : '';
  }
  function fotoHTML(f) {
    return f && f.src ? '<figure class="cat-foto"><img src="' + esc(f.src) + '" alt="' + esc(f.alt || '') + '" loading="lazy" decoding="async"' +
      (f.pos ? ' style="object-position:' + esc(f.pos) + '"' : '') + '></figure>' : '';
  }
  function pintar() {
    var q = norm(buscar.value.trim()), html = '', n = 0;
    MENU.forEach(function (c) {
      var items = c.items.filter(function (it) { return !q || norm([it.n, it.d, c.nombre, (it.grupo || '').replace('|', ' ')].filter(Boolean).join(' ')).indexOf(q) !== -1; });
      if (!items.length) return;
      n += items.length;
      var cuerpo = '', grupo, abierta = false;
      items.forEach(function (it) {
        var g = it.grupo || '';
        if (!abierta || g !== grupo) {
          if (abierta) cuerpo += '</ul>';
          if (g) { var gp = g.split('|'); cuerpo += '<h3 class="grupo">' + esc(gp[0]) + '</h3>' + (gp[1] ? '<p class="grupo-nota">' + esc(gp[1]) + '</p>' : ''); }
          cuerpo += '<ul class="items">'; abierta = true; grupo = g;
        }
        cuerpo += itemHTML(it, g ? 'h4' : 'h3', q);
      });
      cuerpo += '</ul>';
      var foto = q ? '' : fotoHTML(c.foto);
      html += '<section class="cat' + (foto ? ' con-foto' : '') + '" id="cat-' + c.id + '" aria-labelledby="t-' + c.id + '">' + foto +
        '<div class="cat-lista"><div class="cat-cab"><h2 id="t-' + c.id + '"><span>' + esc(c.nombre) + '</span></h2></div>' +
        (c.nota ? '<p class="cat-nota">' + esc(c.nota) + '</p>' : '') + cuerpo + extrasHTML(items) + '</div></section>';
    });
    carta.innerHTML = html || '<div class="vacio"><p>No encontramos «' + esc(buscar.value.trim()) + '».</p><p>Prueba con otra palabra o con una de estas:</p><div class="sug-vacio">' + sugerenciasHTML() + '</div></div>';
    $('#resultado').textContent = q ? (n ? n + (n === 1 ? ' producto' : ' productos') : 'Sin resultados') : '';
    cats.querySelectorAll('a').forEach(function (a) { a.parentNode.hidden = !document.getElementById(a.hash.slice(1)); });
    sincronizarMarca();
    vigilar();
    animar(!!q);
  }

  /* ---------- Fotos: aparecen al entrar en pantalla y al terminar de cargar ---------- */
  var obsFotos = null;
  function animar(yaVisibles) {
    if (obsFotos) obsFotos.disconnect();
    var secciones = carta.querySelectorAll('.cat'), i;
    if (yaVisibles || reducido.matches || !('IntersectionObserver' in window)) {
      for (i = 0; i < secciones.length; i++) secciones[i].classList.add('visible');
    } else {
      obsFotos = new IntersectionObserver(function (es) {
        for (var k = 0; k < es.length; k++) if (es[k].isIntersecting) { es[k].target.classList.add('visible'); obsFotos.unobserve(es[k].target); }
      }, { rootMargin: '0px 0px -12% 0px' });
      for (i = 0; i < secciones.length; i++) obsFotos.observe(secciones[i]);
    }
    var imgs = carta.querySelectorAll('.cat-foto img');
    for (i = 0; i < imgs.length; i++) if (imgs[i].complete && imgs[i].naturalWidth) imgs[i].classList.add('cargada');
    revelarProductos(yaVisibles);
  }

  /* ---------- Productos: aparecen escalonados al entrar en pantalla ---------- */
  var obsProd = null;
  function revelarProductos(yaVisibles) {
    if (obsProd) obsProd.disconnect();
    var els = carta.querySelectorAll('.item, .grupo, .grupo-nota, .cat-nota, .extras-lista'), i;
    if (yaVisibles || reducido.matches || !('IntersectionObserver' in window)) {
      for (i = 0; i < els.length; i++) els[i].classList.add('en');
      return;
    }
    obsProd = new IntersectionObserver(function (es) {
      var nuevos = [];
      for (var k = 0; k < es.length; k++) if (es[k].isIntersecting) nuevos.push(es[k].target);
      nuevos.sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; });
      for (k = 0; k < nuevos.length; k++) {
        nuevos[k].style.setProperty('--d', Math.min(k, 8) * 55 + 'ms');
        nuevos[k].classList.add('en');
        obsProd.unobserve(nuevos[k]);
      }
    }, { rootMargin: '0px 0px -4% 0px' });
    for (i = 0; i < els.length; i++) obsProd.observe(els[i]);
  }

  /* ---------- «MENÚ» letra por letra (el lector de pantalla lee la palabra entera) ---------- */
  (function () {
    var t = $('.portada-titulo'); if (!t || t.querySelector('.letra')) return;
    var txt = t.textContent.trim();
    t.innerHTML = '<span class="sr-only">' + esc(txt) + '</span><span aria-hidden="true">' +
      Array.from(txt).map(function (ch, i) { return '<span class="letra" style="--i:' + i + '">' + esc(ch) + '</span>'; }).join('') + '</span>';
    t.classList.add('partida');
  })();
  carta.addEventListener('load', function (e) { if (e.target.tagName === 'IMG') e.target.classList.add('cargada'); }, true);
  // si una foto no carga, se quita su espacio en vez de dejar un hueco
  carta.addEventListener('error', function (e) { var f = e.target.tagName === 'IMG' && e.target.closest('.cat-foto'); if (f) { f.parentNode.classList.remove('con-foto'); f.remove(); } }, true);
  document.documentElement.classList.add('anima');
  function pintarCats() {
    cats.innerHTML = MENU.map(function (c, i) { return '<li style="--i:' + i + '"><a href="#cat-' + c.id + '">' + esc(c.nombre) + '</a></li>'; }).join('');
    // copia sin enlaces, debajo del dedo pero sin recibirlo: muestra la categoría marcada y se recorta para seguirla
    var vieja = cats.parentNode.querySelector('.cats-marca'); if (vieja) vieja.remove();
    var m = document.createElement('ul');
    m.className = 'cats-marca'; m.setAttribute('aria-hidden', 'true');
    m.innerHTML = MENU.map(function (c) { return '<li><span>' + esc(c.nombre) + '</span></li>'; }).join('');
    cats.parentNode.appendChild(m);
    cats.parentNode.classList.add('con-marca');
    if (window.ResizeObserver) new ResizeObserver(function () { moverMarca(true); }).observe(cats);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { moverMarca(true); });
  }
  function sincronizarMarca() {
    var m = cats.parentNode.querySelector('.cats-marca'); if (!m) return;
    var ls = cats.children, ms = m.children;
    for (var i = 0; i < ls.length && i < ms.length; i++) ms[i].hidden = ls[i].hidden;
    moverMarca(true);
  }
  // recorta la copia oscura al tamaño de la pastilla marcada; con «sinAnimar», salta sin deslizarse (al cambiar el tamaño)
  function moverMarca(sinAnimar) {
    var m = cats.parentNode.querySelector('.cats-marca'); if (!m) return;
    // se mide la pastilla gemela de la copia (misma posición y tamaño, pero quieta: las de verdad entran animadas)
    var a = cats.querySelector('a[aria-current]'), i = a ? Array.prototype.indexOf.call(cats.children, a.parentNode) : -1;
    var g = i > -1 && m.children[i] ? m.children[i].firstChild : null;
    var clip = 'inset(0 100% 0 0 round 999px)';
    if (g && g.offsetWidth) {
      var l = g.offsetLeft, t = g.offsetTop;
      clip = 'inset(' + t + 'px ' + (m.offsetWidth - l - g.offsetWidth) + 'px ' + (m.offsetHeight - t - g.offsetHeight) + 'px ' + l + 'px round 999px)';
    }
    if (sinAnimar) { m.style.transition = 'none'; m.style.clipPath = clip; void m.offsetWidth; m.style.transition = ''; }
    else m.style.clipPath = clip;
  }
  // Actualiza solo los controles (+ o − n +) de las filas de esos productos
  function refrescar(ids) {
    ids.forEach(function (id) {
      var li = carta.querySelector('.item[data-id="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"] .control');
      if (li) li.innerHTML = controlHTML(PROD[id]);
    });
  }

  /* ---------- Categoría marcada ---------- */
  var marcada = null;
  function marcar(id) {
    if (id === marcada) return;
    marcada = id;
    cats.querySelectorAll('a').forEach(function (a) {
      if (a.hash === '#' + id) {
        a.setAttribute('aria-current', 'true');
        var nav = cats.parentNode, rn = nav.getBoundingClientRect(), ra = a.getBoundingClientRect();
        nav.scrollTo({ left: nav.scrollLeft + ra.left - rn.left - (nav.clientWidth - ra.width) / 2, behavior: suave() });
      } else a.removeAttribute('aria-current');
    });
    moverMarca();
  }
  // Al tocar una categoría, la marca se queda en ella hasta que termina el desplazamiento
  var bloqueo = 0, soltar = null;
  function marcarVisible() {
    var prim = Array.prototype.find.call(carta.querySelectorAll('.cat'), function (s) { return visibles[s.id]; });
    if (prim) marcar(prim.id);
  }
  function fijar(id) {
    marcar(id);
    bloqueo = Date.now() + 1500;
    clearTimeout(soltar);
    soltar = setTimeout(function () { bloqueo = 0; }, 1500);
  }
  window.addEventListener('scrollend', function () { if (bloqueo) { bloqueo = 0; clearTimeout(soltar); } });
  window.addEventListener('wheel', function () { bloqueo = 0; }, { passive: true });
  window.addEventListener('touchstart', function (e) { if (!e.target.closest('.cats')) bloqueo = 0; }, { passive: true });
  var obs = null, visibles = {};
  function vigilar() {
    if (obs) obs.disconnect();
    marcada = null;
    if (!('IntersectionObserver' in window)) return;
    visibles = {};
    var alto = $('#barra').getBoundingClientRect().height;
    obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { visibles[e.target.id] = e.isIntersecting; });
      if (Date.now() > bloqueo) marcarVisible();
    }, { rootMargin: '-' + Math.round(alto + 4) + 'px 0px -55% 0px' });
    carta.querySelectorAll('.cat').forEach(function (s) { obs.observe(s); });
  }
  cats.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    e.preventDefault();
    var s = document.getElementById(a.hash.slice(1)); if (!s) return;
    var y = s.getBoundingClientRect().top + scrollY - $('#barra').getBoundingClientRect().height + 1;
    fijar(s.id);
    scrollTo({ top: y, behavior: suave() });
    var h = s.querySelector('h2'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
  });

  /* ---------- Buscador: borrar, sugerencias y resaltado ---------- */
  function sugerenciasHTML() {
    return (CFG.sugerencias || []).map(function (s) { return '<button type="button" class="sug" data-sug="' + esc(s) + '">' + esc(s) + '</button>'; }).join('');
  }
  $('#sug-lista').innerHTML = sugerenciasHTML();
  function mostrarSugerencias() { $('#sugerencias').hidden = !(document.activeElement === buscar && !buscar.value && (CFG.sugerencias || []).length); }
  function alBuscar() {
    $('#limpiar').hidden = !buscar.value;
    mostrarSugerencias();
    pintar();
    var top = carta.getBoundingClientRect().top + scrollY - $('#barra').getBoundingClientRect().height;
    if (scrollY > top) scrollTo({ top: Math.max(0, top) });
  }
  buscar.addEventListener('input', alBuscar);
  buscar.addEventListener('focus', mostrarSugerencias);
  buscar.addEventListener('blur', function () { setTimeout(mostrarSugerencias, 150); });
  buscar.addEventListener('keydown', function (e) { if (e.key === 'Enter') buscar.blur(); });
  $('#limpiar').addEventListener('click', function () { buscar.value = ''; alBuscar(); buscar.focus(); });
  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-sug]'); if (!s) return;
    buscar.value = s.dataset.sug; alBuscar(); buscar.blur();
  });

  /* ---------- Pedido o lista ----------
     Cada línea guarda qué se eligió (id, base, extras); el precio sale siempre del menú vigente. */
  var pedido = [];
  function lineaDe(l) {
    var it = PROD[l.id]; if (!it || !agregable(it)) return null;
    var base = l.b ? (it.bases || []).find(function (b) { return b.n === l.b && tienePrecio(b.p); }) : null;
    if (l.b && !base) return null;
    if (!l.b && it.bases && it.bases.length) return null;
    var extras = (l.x || []).map(function (id) { return it.extras.find(function (e) { return (e.id || e.n) === id; }); });
    if (extras.some(function (e) { return !e; })) return null;
    var p = (base ? base.p : it.p) + extras.reduce(function (a, e) { return a + e.p; }, 0);
    if (!tienePrecio(p)) return null;
    return { it: it, p: p, det: [base && base.n].concat(extras.map(function (e) { return e.n; })).filter(Boolean).join(', ') };
  }
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch (e) { /* sin espacio */ } }
  function cargarPedido() {
    try { pedido = JSON.parse(localStorage.getItem(CLAVE) || '[]'); } catch (e) { pedido = []; }
    if (!Array.isArray(pedido)) pedido = [];
    pedido = pedido.filter(function (l) { return l && Math.floor(l.q) === l.q && l.q > 0 && lineaDe(l); });
  }
  var total = function () { return pedido.reduce(function (a, l) { return a + lineaDe(l).p * l.q; }, 0); };
  var cantidad = function () { return pedido.reduce(function (a, l) { return a + l.q; }, 0); };
  function cantidadDe(id) { return pedido.reduce(function (a, l) { return a + (l.id === id ? l.q : 0); }, 0); }
  function actualizar(ids) {
    var q = cantidad(), antes = +$('#bp-cant').textContent;
    $('#barra-pedido').hidden = !conPedido || !q;
    document.body.classList.toggle('con-pedido', conPedido && q > 0);
    $('#bp-cant').textContent = q; $('#bp-total').textContent = RD(total());
    if (q > antes) { var c = $('#bp-cant'); c.classList.remove('salta'); void c.offsetWidth; c.classList.add('salta'); }
    if (ids) refrescar(ids);
    guardar();
  }
  var clave = function (l) { return JSON.stringify([l.id, l.b, l.x]); };
  function agregar(it, base, extras, n) {
    var l = { id: it.id, b: base ? base.n : null, x: extras.map(function (e) { return e.id || e.n; }), q: n || 1 };
    if (!lineaDe(l)) return;
    var antes = JSON.stringify(pedido);
    var igual = pedido.find(function (x) { return clave(x) === clave(l); });
    if (igual) igual.q += l.q; else pedido.push(l);
    actualizar([it.id]);
    vibrar();
    avisar(T.aviso + (l.q > 1 ? l.q + ' × ' : '') + it.n, antes, it.id);
  }
  // Respuesta al agregar desde la fila: el número salta y un punto caramelo vuela hasta la barra del pedido
  function celebrar(id, desde) {
    if (reducido.matches) return;
    var fila = carta.querySelector('.item[data-id="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]');
    var num = fila && fila.querySelector('.paso output, .insignia');
    if (num) { num.classList.remove('pop'); void num.offsetWidth; num.classList.add('pop'); }
    var bar = $('#barra-pedido'), dest = $('#bp-cant');
    if (!bar || bar.hidden || !dest || !desde || !document.body.animate) return;
    if (bar.getAnimations && bar.getAnimations().some(function (an) { return an.playState === 'running'; })) return;   // recién aparece: ya es la respuesta
    dest.classList.remove('salta');   // el número salta cuando llega el punto, no antes
    var r = dest.getBoundingClientRect();
    var x0 = desde.left + desde.width / 2, y0 = desde.top + desde.height / 2, x1 = r.left + r.width / 2, y1 = r.top + r.height / 2;
    var ex = document.createElement('div'), punto = document.createElement('div');
    ex.className = 'vuela'; punto.className = 'vuela-punto';
    ex.style.transform = 'translateX(' + x0 + 'px)'; punto.style.transform = 'translateY(' + y0 + 'px)';
    ex.appendChild(punto); document.body.appendChild(ex);
    var dur = 620;
    // x y y por separado (x parejo, y que cae): sale una curva, como si se lanzara
    ex.animate([{ transform: 'translateX(' + x0 + 'px)' }, { transform: 'translateX(' + x1 + 'px)' }], { duration: dur, easing: 'cubic-bezier(.3, 0, .7, 1)', fill: 'forwards' });
    var arriba = Math.min(y0, y1) - 70;
    punto.animate([
      { transform: 'translateY(' + y0 + 'px) scale(1)' },
      { transform: 'translateY(' + arriba + 'px) scale(1.15)', offset: .35, easing: 'cubic-bezier(.4, 0, 1, 1)' },
      { transform: 'translateY(' + y1 + 'px) scale(.45)', opacity: .7 }
    ], { duration: dur, easing: 'cubic-bezier(0, .55, .45, 1)', fill: 'forwards' }).onfinish = function () {
      ex.remove();
      dest.classList.remove('salta'); void dest.offsetWidth; dest.classList.add('salta');
    };
  }
  function quitarUno(id) {
    // quita de la última línea de ese producto
    for (var i = pedido.length - 1; i >= 0; i--) if (pedido[i].id === id) { pedido[i].q--; if (pedido[i].q < 1) pedido.splice(i, 1); break; }
    actualizar([id]);
  }

  /* ---------- Aviso con «Deshacer» (en vez de pedir confirmación) ---------- */
  var tAviso = null, deshacer = null;
  function avisar(texto, antes, id) {
    var t = $('#toast');
    $('#toast-texto').textContent = texto;
    deshacer = antes !== undefined ? { antes: antes, id: id } : null;
    $('#toast-deshacer').hidden = !deshacer;
    t.hidden = false; t.classList.remove('entra'); void t.offsetWidth; t.classList.add('entra');
    document.body.classList.add('con-aviso');
    clearTimeout(tAviso);
    tAviso = setTimeout(cerrarAviso, 4000);
  }
  function cerrarAviso() { var t = $('#toast'); t.classList.remove('entra'); t.hidden = true; deshacer = null; document.body.classList.remove('con-aviso'); }
  $('#toast-deshacer').addEventListener('click', function () {
    if (!deshacer) return;
    pedido = JSON.parse(deshacer.antes);
    actualizar(deshacer.ids || [deshacer.id]);
    if ($('#dlg-pedido').open) pintarLineas();
    avisar('Listo, lo quitamos');
  });

  /* ---------- Ficha del producto ---------- */
  var actual = null, cantFicha = 1;
  function abrirFicha(it) {
    actual = it; cantFicha = 1;
    $('#fi-cat').textContent = CAT_DE[it.id] || '';
    $('#fi-titulo').innerHTML = (BANDERA[it.bandera] || '') + esc(it.n);
    $('#fi-desc').textContent = it.d || '';
    $('#fi-desc').hidden = !it.d;
    var bases = (it.bases || []).filter(function (b) { return tienePrecio(b.p); });
    var puede = agregable(it);
    $('#fi-opciones').innerHTML =
      (it.temporada ? '<p class="etiqueta">Fruta de temporada: depende de la disponibilidad</p>' : '') +
      (bases.length ? '<fieldset><legend>Elige</legend>' + bases.map(function (b, i) {
        return '<label class="op"><input type="radio" name="base" value="' + i + '"' + (i ? '' : ' checked') + (puede ? '' : ' disabled') + '><span>' + esc(b.n) + '</span><b>' + RD(b.p) + '</b></label>'; }).join('') + '</fieldset>' : '') +
      (it.extras.length ? '<fieldset><legend>Extras <span class="opcional">(opcional)</span></legend>' + it.extras.map(function (x, i) {
        return '<label class="op"><input type="checkbox" name="extra" value="' + i + '"' + (puede ? '' : ' disabled') + '><span>' + esc(x.n) + '</span><b>+ ' + RD(x.p) + '</b></label>'; }).join('') + '</fieldset>' : '');
    actual._b = bases;
    $('#fi-pie').hidden = !puede;
    var aviso = '';
    if (it.agotado) aviso = 'Agotado por el momento.';
    else if (!puede && precioDe(it) && enMesa) aviso = CFG.textoMesa || '';
    else if (!precioDe(it)) aviso = 'Pregunta el precio a nuestro equipo.';
    $('#fi-mesa').textContent = aviso; $('#fi-mesa').hidden = !aviso;
    precioFicha();
    $('#ficha').showModal();
  }
  function elegidas() {
    var f = $('#form-ficha'), b = f.querySelector('[name=base]:checked');
    return { base: b ? actual._b[+b.value] : null, extras: $$('[name=extra]:checked', f).map(function (x) { return actual.extras[+x.value]; }) };
  }
  function precioFicha() {
    var e = elegidas();
    var uno = (e.base ? e.base.p : actual.p) + e.extras.reduce(function (a, x) { return a + x.p; }, 0);
    $('#fi-precio').innerHTML = tienePrecio(uno) && (e.extras.length || e.base)
      ? RD(uno) + (e.extras.length ? ' <small>con extras</small>' : '')
      : precioTexto(actual, true) ? (precioDe(actual) ? precioTexto(actual, true) : esc(precioTexto(actual))) : '';
    $('#fi-cant').textContent = cantFicha;
    $('#fi-menos').disabled = cantFicha <= 1;
    if (tienePrecio(uno)) $('#fi-ok').textContent = T.agregar + (cantFicha > 1 ? ' ' + cantFicha : '') + ' · ' + RD(uno * cantFicha);
  }
  $('#form-ficha').addEventListener('change', precioFicha);
  $('#fi-menos').addEventListener('click', function () { if (cantFicha > 1) { cantFicha--; precioFicha(); } });
  $('#fi-mas').addEventListener('click', function () { if (cantFicha < 50) { cantFicha++; precioFicha(); } });
  $('#ficha').addEventListener('close', function () {
    if (this.returnValue !== 'ok' || !actual || !agregable(actual)) return;
    var e = elegidas();
    agregar(actual, e.base, e.extras, cantFicha);
  });

  carta.addEventListener('click', function (e) {
    var b = e.target.closest('[data-accion]'); if (!b) return;
    var it = PROD[b.dataset.id]; if (!it) return;
    var acc = b.dataset.accion;
    if (acc === 'ficha') abrirFicha(it);
    else if (acc === 'mas') { if (conOpciones(it)) abrirFicha(it); else { var desde = b.getBoundingClientRect(); agregar(it, null, []); celebrar(it.id, desde); } }
    else if (acc === 'menos') quitarUno(it.id);
    // tras cambiar la fila, el foco sigue en el mismo control
    if (acc !== 'ficha') {
      var sel = '.item[data-id="' + (window.CSS && CSS.escape ? CSS.escape(it.id) : it.id) + '"] [data-accion="' + acc + '"]';
      var otro = carta.querySelector(sel) || carta.querySelector('.item[data-id="' + it.id + '"] .control button');
      if (otro) otro.focus({ preventScroll: true });
    }
  });

  /* ---------- Tu pedido / Mi lista ---------- */
  function pintarLineas() {
    $('#lineas').innerHTML = pedido.map(function (l, i) {
      var d = lineaDe(l);
      return '<li><div><b>' + esc(d.it.n) + '</b>' + (d.det ? '<small>' + esc(d.det) + '</small>' : '') + '</div>' +
        '<div class="paso"><button type="button" data-i="' + i + '" data-d="-1" aria-label="Quitar uno de ' + esc(d.it.n) + '">−</button><output>' + l.q + '</output>' +
        '<button type="button" data-i="' + i + '" data-d="1" aria-label="Agregar uno de ' + esc(d.it.n) + '">+</button></div><span class="lp">' + RD(d.p * l.q) + '</span></li>';
    }).join('');
    $('#pd-total').textContent = RD(total());
  }
  $('#lineas').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var l = pedido[+b.dataset.i], id = l.id; l.q += +b.dataset.d;
    if (l.q < 1) pedido.splice(+b.dataset.i, 1);
    actualizar([id]);
    if (!pedido.length) { $('#dlg-pedido').close(); avisar(MODO === 'lista' ? 'Tu lista quedó vacía' : 'Tu pedido quedó vacío'); }
    else pintarLineas();
  });
  function vista(listo) { $('#pd-armar').hidden = listo; $('#pd-listo').hidden = !listo; }
  $('#abrir-pedido').addEventListener('click', function () { pintarLineas(); vista(false); $('#pd-error').textContent = ''; $('#dlg-pedido').showModal(); });
  $('#form-pedido').addEventListener('change', function () { $('#campo-dir').hidden = this.modo.value !== 'A domicilio'; });
  function vaciar() {
    var antes = JSON.stringify(pedido), ids = pedido.map(function (l) { return l.id; });
    pedido = []; actualizar(ids); $('#dlg-pedido').close();
    avisar(MODO === 'lista' ? 'Lista vaciada' : 'Pedido vaciado', antes, ids[0]);
    if (deshacer) deshacer.ids = ids;
  }
  $('#vaciar').addEventListener('click', vaciar);
  $('#terminar').addEventListener('click', function () { pedido = []; actualizar(Object.keys(PROD)); $('#dlg-pedido').close(); avisar('¡Gracias por pedir en Fec@fe!'); });
  $('#volver').addEventListener('click', function () { vista(false); });
  ['#ficha', '#dlg-pedido'].forEach(function (s) {
    $(s).addEventListener('click', function (e) { if (e.target === this) this.close(); });
  });
  $('#enviar').addEventListener('click', function () {
    var f = $('#form-pedido'), nombre = f.nombre.value.trim(), dir = f.dir.value.trim(), dom = f.modo.value === 'A domicilio';
    if (!nombre) { $('#pd-error').textContent = 'Escribe tu nombre.'; f.nombre.focus(); return; }
    if (dom && !dir) { $('#pd-error').textContent = 'Escribe la dirección de entrega.'; f.dir.focus(); return; }
    var txt = 'Hola, Fec@fe. Quiero hacer este pedido:\n\n' + pedido.map(function (l) {
      var d = lineaDe(l); return '• ' + l.q + ' × ' + d.it.n + (d.det ? ' (' + d.det + ')' : '') + ' · ' + RD(d.p * l.q); }).join('\n') +
      '\n\nTotal: ' + RD(total()) + '\n' + f.modo.value + (dom ? ': ' + dir : '') + '\nA nombre de: ' + nombre + (f.nota.value.trim() ? '\nNota: ' + f.nota.value.trim() : '');
    var url = 'https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(txt);
    $('#reabrir-wa').href = url;
    window.open(url, '_blank', 'noopener');
    vista(true);
  });

  /* ---------- Volver arriba ---------- */
  var arriba = $('#arriba'), pendiente = false;
  window.addEventListener('scroll', function () {
    if (pendiente) return; pendiente = true;
    requestAnimationFrame(function () { pendiente = false; arriba.hidden = scrollY < 1400; });
  }, { passive: true });
  arriba.addEventListener('click', function () {
    // desde muy abajo, salta casi hasta arriba y termina con suavidad (no hace esperar segundos)
    if (scrollY > innerHeight * 3) scrollTo({ top: innerHeight, behavior: 'auto' });
    scrollTo({ top: 0, behavior: suave() });
    $('#carta').focus({ preventScroll: true });
  });

  /* ---------- Arranque ---------- */
  document.body.classList.add('modo-' + MODO);
  $('#bp-texto').textContent = T.barra;
  $('#pd-titulo').textContent = T.titulo;
  $('#pd-datos').hidden = $('#enviar').hidden = MODO !== 'pedido';
  $('#vaciar').textContent = MODO === 'lista' ? 'Vaciar lista' : 'Vaciar pedido';
  pintarEstado(); setInterval(pintarEstado, 60000);
  $('#nota-precios').textContent = (CFG.notaPrecios || '') + (enMesa && MODO !== 'pedido' && CFG.textoMesa ? ' ' + CFG.textoMesa : '');
  obtenerMenu().then(function (m) {
    preparar(m); pintarCats(); cargarPedido(); pintar(); actualizar();
    if (location.hash) { var s = document.getElementById(location.hash.slice(1)); if (s) s.scrollIntoView(); }
  });
})();
