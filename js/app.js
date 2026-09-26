/* Fec@fe: menú, pedido por WhatsApp, horario y animaciones. */
(function () {
  'use strict';

  /* Número de WhatsApp que recibe los pedidos (código de país + número, sin + ni guiones). */
  var WHATSAPP = '18092423614';

  var CLAVE_PEDIDO = 'fecafe-pedido-v1';
  var ZONA = 'America/Santo_Domingo';
  /* 0 = domingo. [hora de apertura, hora de cierre] en formato 24 h. */
  var HORARIO = [null, [9, 16], [9, 21], [9, 21], [9, 21], [9, 21], [9, 21]];
  var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  var MENU = window.FECAFE_MENU || [];
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  var movil = window.matchMedia('(max-width: 860px)');

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function RD(n) {
    return 'RD$ ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function escapar(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function normalizar(s) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }
  function slug(s) { return normalizar(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function waURL(texto) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto); }

  var ICONO_MAS = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>';
  var ICONO_MENOS = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/></svg>';

  /* Índice de productos con id estable (sirve para el carrito guardado). */
  var productos = {};
  MENU.forEach(function (cat) {
    cat.items.forEach(function (it) {
      it.id = cat.id + '-' + slug(it.n);
      it.cat = cat.id;
      productos[it.id] = it;
    });
  });

  /* =========================================================
     Hero: logo letra por letra
     ========================================================= */
  var logoLetras = $('#logo-letras');
  if (logoLetras) {
    logoLetras.innerHTML = 'fec@fe'.split('').map(function (ch, i) {
      return '<span class="letra' + (ch === '@' ? ' arroba' : '') + '" style="--i:' + i + '">' + ch + '</span>';
    }).join('');
  }

  /* =========================================================
     Horario y estado en vivo (hora de La Vega)
     ========================================================= */
  function ahoraEnRD() {
    var partes = new Intl.DateTimeFormat('en-US', {
      timeZone: ZONA, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date());
    function val(tipo) {
      for (var i = 0; i < partes.length; i++) if (partes[i].type === tipo) return partes[i].value;
      return '';
    }
    var dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(val('weekday'));
    return { dia: dia, hora: (parseInt(val('hour'), 10) % 24) + parseInt(val('minute'), 10) / 60 };
  }
  function formatoHora(h) {
    var sufijo = h >= 12 ? 'p. m.' : 'a. m.';
    return (h % 12 || 12) + ':00 ' + sufijo;
  }
  function pintarHorario() {
    var ahora = ahoraEnRD();
    var tbody = $('#horario');
    if (tbody) {
      tbody.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (d) {
        var r = HORARIO[d], hoy = d === ahora.dia;
        return '<tr' + (hoy ? ' class="hoy" aria-current="date"' : '') + '><td>' + DIAS[d] + (hoy ? ' (hoy)' : '') +
          '</td><td>' + (r ? formatoHora(r[0]) + ' a ' + formatoHora(r[1]) : 'Cerrado') + '</td></tr>';
      }).join('');
    }

    var estado = $('#estado');
    if (!estado) return;
    var hoy = HORARIO[ahora.dia], texto;
    var abierto = !!hoy && ahora.hora >= hoy[0] && ahora.hora < hoy[1];
    if (abierto) {
      texto = 'Abierto ahora, cerramos a las ' + formatoHora(hoy[1]);
    } else if (hoy && ahora.hora < hoy[0]) {
      texto = 'Cerrado, abrimos hoy a las ' + formatoHora(hoy[0]);
    } else {
      var n = (ahora.dia + 1) % 7;
      while (!HORARIO[n]) n = (n + 1) % 7;
      texto = 'Cerrado, abrimos el ' + DIAS[n].toLowerCase() + ' a las ' + formatoHora(HORARIO[n][0]);
    }
    estado.classList.toggle('abierto', abierto);
    estado.querySelector('span').textContent = texto;
  }
  pintarHorario();
  setInterval(pintarHorario, 60000);

  /* =========================================================
     Guirnalda de bombillos sobre la foto del hero
     ========================================================= */
  (function guirnalda() {
    var cable = $('#cable'), grupo = $('#bombillos');
    if (!cable || !grupo || !cable.getTotalLength) return;
    var largo = cable.getTotalLength(), total = 12, svg = '';
    for (var k = 0; k < total; k++) {
      var p = cable.getPointAtLength(largo * (k + 0.5) / total);
      var retraso = (0.9 + k * 0.13).toFixed(2) + 's';
      var parpadeo = (3.2 + Math.random() * 3).toFixed(2) + 's';
      svg += '<g class="bombillo" transform="translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ')" style="--d:' + retraso + ';--f:' + parpadeo + '">' +
        '<line class="hilo" x1="0" y1="0" x2="0" y2="6"/>' +
        '<circle class="halo" cx="0" cy="13" r="15"/>' +
        '<rect class="casquillo" x="-2.2" y="5" width="4.4" height="3.6" rx=".8"/>' +
        '<ellipse class="vidrio" cx="0" cy="13" rx="3.8" ry="5"/>' +
        '</g>';
    }
    grupo.innerHTML = svg;
  })();

  /* =========================================================
     Menú: chips, buscador y carta
     ========================================================= */
  var chips = $('#chips'), carta = $('#carta'), buscar = $('#buscar');
  var filtro = 'todo';

  chips.innerHTML = [{ id: 'todo', nombre: 'Todo' }].concat(MENU).map(function (c) {
    return '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="' + (c.id === 'todo') + '">' + escapar(c.nombre) + '</button>';
  }).join('');

  function precioTexto(it) {
    return it.bases ? '<small>desde</small>' + RD(it.bases[0].p) : RD(it.p);
  }
  function tieneOpciones(it) { return !!(it.bases || it.extras); }

  function pintarMenu() {
    var q = normalizar(buscar.value.trim());
    var html = '';
    MENU.forEach(function (cat) {
      if (filtro !== 'todo' && filtro !== cat.id) return;
      var items = cat.items.filter(function (it) {
        return !q || normalizar(it.n + ' ' + (it.d || '') + ' ' + cat.nombre).indexOf(q) !== -1;
      });
      if (!items.length) return;
      html += '<section class="categoria" aria-labelledby="cat-' + cat.id + '">' +
        '<div class="cat-cabeza"><h3 id="cat-' + cat.id + '">' + escapar(cat.nombre) + '</h3>' +
        (cat.nota ? '<span>' + escapar(cat.nota) + '</span>' : '') + '</div><div class="items">' +
        items.map(function (it) {
          var etiqueta = tieneOpciones(it) ? 'Elegir opciones de ' + it.n : 'Agregar ' + it.n + ' al pedido';
          return '<article class="item">' +
            '<h4 class="item-nombre">' + escapar(it.n) + '</h4>' +
            '<p class="item-precio">' + precioTexto(it) + '</p>' +
            (it.d ? '<p class="item-desc">' + escapar(it.d) + '</p>' : '') +
            (it.temporada ? '<span class="etiqueta">Fruta de temporada</span>' : '') +
            '<button type="button" class="agregar" data-id="' + it.id + '" aria-label="' + escapar(etiqueta) + '">' + ICONO_MAS + '</button>' +
            '</article>';
        }).join('') + '</div></section>';
    });
    carta.innerHTML = html || '<p class="vacio">No encontramos “' + escapar(buscar.value.trim()) +
      '”. Prueba con otra palabra o escríbenos por WhatsApp y te ayudamos.</p>';
  }

  function subirAlaCarta() {
    var barraMenu = $('.menu-barra');
    var margen = barraMenu.getBoundingClientRect().bottom + 8;
    var top = carta.getBoundingClientRect().top;
    if (top < margen || top > window.innerHeight * 0.6) {
      window.scrollTo({ top: window.scrollY + top - margen, behavior: reducido.matches ? 'auto' : 'smooth' });
    }
  }

  chips.addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    filtro = b.dataset.cat;
    $$('.chip', chips).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    var izq = b.getBoundingClientRect().left - chips.getBoundingClientRect().left + chips.scrollLeft - (chips.clientWidth - b.offsetWidth) / 2;
    chips.scrollTo({ left: izq, behavior: reducido.matches ? 'auto' : 'smooth' });
    pintarMenu();
    subirAlaCarta();
  });
  buscar.addEventListener('input', pintarMenu);
  pintarMenu();

  /* =========================================================
     Pedido (carrito)
     ========================================================= */
  var carrito = [];
  try {
    var guardado = JSON.parse(localStorage.getItem(CLAVE_PEDIDO) || '[]');
    if (Array.isArray(guardado)) {
      carrito = guardado.filter(function (l) {
        return l && typeof l.key === 'string' && typeof l.n === 'string' && typeof l.det === 'string' &&
          isFinite(l.p) && l.p > 0 && Math.floor(l.q) === l.q && l.q > 0;
      });
    }
  } catch (e) { carrito = []; }

  function guardar() {
    try { localStorage.setItem(CLAVE_PEDIDO, JSON.stringify(carrito)); } catch (e) { /* modo privado: seguimos sin guardar */ }
  }
  function cantidadTotal() { return carrito.reduce(function (a, l) { return a + l.q; }, 0); }
  function montoTotal() { return carrito.reduce(function (a, l) { return a + l.q * l.p; }, 0); }

  var barra = $('#barra'), cuenta = $('#cuenta'), botonBarra = $('#abrir-pedido');

  function actualizar() {
    var n = cantidadTotal(), t = montoTotal();
    cuenta.textContent = n;
    $('#barra-total').textContent = RD(t);
    $('#pd-total').textContent = RD(t);
    botonBarra.setAttribute('aria-label', 'Ver mi pedido: ' + n + (n === 1 ? ' producto, ' : ' productos, ') + RD(t));
    barra.classList.toggle('visible', n > 0);
    guardar();
  }

  function rebote() {
    cuenta.classList.remove('rebote');
    void cuenta.offsetWidth;
    cuenta.classList.add('rebote');
  }

  /* Círculo verde que vuela desde el "+" hasta la barra del pedido */
  function volar(origen) {
    if (reducido.matches || !origen || !origen.isConnected || !Element.prototype.animate) return Promise.resolve();
    var a = origen.getBoundingClientRect();
    if (!a.width) return Promise.resolve();
    var b = cuenta.getBoundingClientRect();
    var desplazamiento = 0;
    try { desplazamiento = new DOMMatrixReadOnly(getComputedStyle(barra).transform).m42; } catch (e) { /* sin transform */ }
    var x0 = a.left + a.width / 2, y0 = a.top + a.height / 2;
    var x1 = b.left + b.width / 2, y1 = b.top + b.height / 2 - desplazamiento;
    var cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - Math.min(160, Math.abs(y1 - y0) * 0.4 + 60);
    var pasos = [];
    for (var i = 0; i <= 14; i++) {
      var t = i / 14, u = 1 - t;
      var x = u * u * x0 + 2 * u * t * cx + t * t * x1;
      var y = u * u * y0 + 2 * u * t * cy + t * t * y1;
      pasos.push({ transform: 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + (1 - t * 0.45).toFixed(2) + ')' });
    }
    var punto = document.createElement('div');
    punto.className = 'vuelo';
    document.body.appendChild(punto);
    var anim = punto.animate(pasos, { duration: 650, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' });
    return new Promise(function (resolver) {
      anim.onfinish = anim.oncancel = function () { punto.remove(); resolver(); };
    });
  }

  var toastEl = $('#toast'), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2000);
  }

  function agregar(it, base, extras, origen) {
    var precio = (base ? base.p : it.p) + extras.reduce(function (a, x) { return a + x.p; }, 0);
    var det = [base && base.n].concat(extras.map(function (x) { return '+ ' + x.n; })).filter(Boolean).join(', ');
    var key = it.id + '|' + det;
    var linea = null;
    for (var i = 0; i < carrito.length; i++) if (carrito[i].key === key) linea = carrito[i];
    if (linea) linea.q++;
    else carrito.push({ key: key, n: it.n, det: det, p: precio, q: 1 });
    actualizar();
    toast('Agregado: ' + it.n);
    volar(origen).then(rebote);
  }

  /* ---------- Diálogo de opciones ---------- */
  var dlgOpciones = $('#dlg-opciones'), formOpciones = $('#form-opciones'), btnOpAgregar = $('#op-agregar');
  var itemActual = null, origenActual = null;

  function seleccionOpciones() {
    var it = itemActual;
    var r = formOpciones.querySelector('input[name="base"]:checked');
    var base = it.bases ? it.bases[r ? +r.value : 0] : null;
    var extras = $$('input[name="extra"]:checked', formOpciones).map(function (x) { return it.extras[+x.value]; });
    var precio = (base ? base.p : it.p) + extras.reduce(function (a, x) { return a + x.p; }, 0);
    return { base: base, extras: extras, precio: precio };
  }
  function actualizarBotonOpciones() {
    btnOpAgregar.textContent = 'Agregar, ' + RD(seleccionOpciones().precio);
  }

  function abrirOpciones(it, origen) {
    itemActual = it;
    origenActual = origen;
    $('#op-titulo').textContent = it.n;
    var h = '';
    if (it.bases) {
      h += '<fieldset><legend>Elige la base</legend>' + it.bases.map(function (b, i) {
        return '<label class="opcion"><input type="radio" name="base" value="' + i + '"' + (i === 0 ? ' checked' : '') + '>' +
          '<span>' + escapar(b.n) + '</span><span class="extra-precio">' + RD(b.p) + '</span></label>';
      }).join('') + '</fieldset>';
    } else {
      h += '<p class="precio-base">Precio: <b>' + RD(it.p) + '</b></p>';
    }
    if (it.extras) {
      h += '<fieldset><legend>¿Algún extra? <span class="opcional">(opcional)</span></legend>' + it.extras.map(function (x, i) {
        return '<label class="opcion"><input type="checkbox" name="extra" value="' + i + '">' +
          '<span>' + escapar(x.n) + '</span><span class="extra-precio">+ ' + RD(x.p) + '</span></label>';
      }).join('') + '</fieldset>';
    }
    $('#op-cuerpo').innerHTML = h;
    actualizarBotonOpciones();
    dlgOpciones.showModal();
  }

  formOpciones.addEventListener('change', actualizarBotonOpciones);
  btnOpAgregar.addEventListener('click', function () {
    var s = seleccionOpciones();
    dlgOpciones.close();
    agregar(itemActual, s.base, s.extras, origenActual);
  });

  carta.addEventListener('click', function (e) {
    var b = e.target.closest('.agregar');
    if (!b) return;
    var it = productos[b.dataset.id];
    if (!it) return;
    if (tieneOpciones(it)) abrirOpciones(it, b);
    else agregar(it, null, [], b);
  });

  /* ---------- Diálogo del pedido ---------- */
  var dlgPedido = $('#dlg-pedido'), formPedido = $('#form-pedido'), lineas = $('#lineas');
  var vistaArmar = $('#pd-armar'), vistaListo = $('#pd-listo');
  var campoDir = $('#campo-dir');
  var fNombre = $('#f-nombre'), fDir = $('#f-dir'), fNota = $('#f-nota');

  function pintarLineas() {
    lineas.innerHTML = carrito.map(function (l, i) {
      return '<div class="linea">' +
        '<span class="linea-nombre">' + escapar(l.n) + '</span>' +
        '<span class="linea-precio">' + RD(l.p * l.q) + '</span>' +
        '<span class="linea-det">' + (l.det ? escapar(l.det) : RD(l.p) + ' c/u') + '</span>' +
        '<div class="qty">' +
        '<button type="button" data-i="' + i + '" data-d="-1" aria-label="Quitar uno de ' + escapar(l.n) + '">' + ICONO_MENOS + '</button>' +
        '<span aria-label="Cantidad">' + l.q + '</span>' +
        '<button type="button" data-i="' + i + '" data-d="1" aria-label="Agregar uno de ' + escapar(l.n) + '">' + ICONO_MAS + '</button>' +
        '</div></div>';
    }).join('');
  }

  function mostrarVista(listo) {
    vistaArmar.hidden = listo;
    vistaListo.hidden = !listo;
  }

  function limpiarError(input, err) {
    input.removeAttribute('aria-invalid');
    err.hidden = true;
    err.textContent = '';
  }
  function marcarError(input, err, msg) {
    input.setAttribute('aria-invalid', 'true');
    err.textContent = msg;
    err.hidden = false;
  }

  botonBarra.addEventListener('click', function () {
    if (!carrito.length) return;
    pintarLineas();
    mostrarVista(false);
    dlgPedido.showModal();
  });

  lineas.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]');
    if (!b) return;
    var i = +b.dataset.i, linea = carrito[i];
    if (!linea) return;
    linea.q += +b.dataset.d;
    if (linea.q <= 0) carrito.splice(i, 1);
    actualizar();
    if (!carrito.length) {
      dlgPedido.close();
      toast('Tu pedido quedó vacío');
      return;
    }
    pintarLineas();
    var mismo = lineas.querySelector('button[data-i="' + Math.min(i, carrito.length - 1) + '"][data-d="' + b.dataset.d + '"]');
    if (mismo) mismo.focus();
  });

  formPedido.addEventListener('change', function (e) {
    if (e.target.name !== 'entrega') return;
    campoDir.hidden = e.target.value !== 'A domicilio';
    if (campoDir.hidden) limpiarError(fDir, $('#err-dir'));
  });
  fNombre.addEventListener('input', function () { limpiarError(fNombre, $('#err-nombre')); });
  fDir.addEventListener('input', function () { limpiarError(fDir, $('#err-dir')); });

  function armarMensaje(datos) {
    var m = '¡Hola Fec@fe! Quiero hacer un pedido:\n\n';
    carrito.forEach(function (l) {
      m += '• ' + l.q + ' × ' + l.n + (l.det ? ' (' + l.det + ')' : '') + ': ' + RD(l.p * l.q) + '\n';
    });
    m += '\n*Total: ' + RD(montoTotal()) + '* (ITBIS incluido)\n\n';
    m += 'Entrega: ' + datos.entrega + '\n';
    m += 'Nombre: ' + datos.nombre;
    if (datos.entrega === 'A domicilio') m += '\nDirección: ' + datos.direccion;
    if (datos.nota) m += '\nNota: ' + datos.nota;
    return m;
  }

  $('#enviar').addEventListener('click', function () {
    var entrega = formPedido.querySelector('input[name="entrega"]:checked').value;
    var datos = {
      entrega: entrega,
      nombre: fNombre.value.trim(),
      direccion: fDir.value.trim(),
      nota: fNota.value.trim()
    };
    var primero = null;
    if (!datos.nombre) {
      marcarError(fNombre, $('#err-nombre'), 'Escribe tu nombre para saber de quién es el pedido.');
      primero = fNombre;
    }
    if (entrega === 'A domicilio' && !datos.direccion) {
      marcarError(fDir, $('#err-dir'), 'Escribe la dirección para llevarte el pedido.');
      primero = primero || fDir;
    }
    if (primero) { primero.focus(); return; }

    var url = waURL(armarMensaje(datos));
    $('#reabrir-wa').href = url;
    var ventana = window.open(url, '_blank');
    if (ventana) { try { ventana.opener = null; } catch (e) { /* ignorar */ } }
    mostrarVista(true);
  });

  $('#volver').addEventListener('click', function () { pintarLineas(); mostrarVista(false); });
  $('#vaciar').addEventListener('click', function () {
    carrito = [];
    actualizar();
    fDir.value = '';
    fNota.value = '';
    dlgPedido.close();
    toast('Pedido vaciado. ¡Gracias por pedir en Fec@fe!');
  });

  /* Cerrar diálogos tocando fuera */
  [dlgOpciones, dlgPedido].forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  });

  /* Enlaces fijos de WhatsApp */
  $('#btn-vitrina').href = waURL('¡Hola Fec@fe! ¿Qué hay hoy en vitrina?');
  $('#wa-pie').href = waURL('¡Hola Fec@fe!');

  actualizar();

  /* =========================================================
     Aparición al hacer scroll
     ========================================================= */
  var revelables = $$('.revela');
  if ('IntersectionObserver' in window && !reducido.matches) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('es-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    revelables.forEach(function (el) { io.observe(el); });
  } else {
    revelables.forEach(function (el) { el.classList.add('es-visible'); });
  }

  /* =========================================================
     Parallax suave (solo escritorio y sin movimiento reducido)
     ========================================================= */
  var capas = $$('[data-parallax]');
  var pendiente = false;

  function parallaxActivo() { return !reducido.matches && !movil.matches; }
  function moverCapas() {
    pendiente = false;
    var vh = window.innerHeight;
    capas.forEach(function (img) {
      var r = img.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var factor = parseFloat(img.dataset.parallax) || 0.06;
      var limite = r.height * 0.035;
      var y = -(r.top + r.height / 2 - vh / 2) * factor;
      y = Math.max(-limite, Math.min(limite, y));
      img.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
    });
  }
  function pedirFrame() {
    if (!parallaxActivo() || pendiente) return;
    pendiente = true;
    window.requestAnimationFrame(moverCapas);
  }
  function reiniciarParallax() {
    if (parallaxActivo()) pedirFrame();
    else capas.forEach(function (img) { img.style.transform = ''; });
  }
  window.addEventListener('scroll', pedirFrame, { passive: true });
  window.addEventListener('resize', pedirFrame, { passive: true });
  [reducido, movil].forEach(function (mq) {
    if (mq.addEventListener) mq.addEventListener('change', reiniciarParallax);
    else if (mq.addListener) mq.addListener(reiniciarParallax);
  });
  reiniciarParallax();
})();
