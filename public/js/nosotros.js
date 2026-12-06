/* Fec@fe: nosotros.html. Horario (de js/config.js), enlaces de WhatsApp, aparición al bajar y parallax suave. */
(function () {
  'use strict';
  var CFG = window.FECAFE_CONFIG || {};
  var HORARIO = CFG.horario || [];
  var ZONA = 'America/Santo_Domingo';
  var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  var movil = window.matchMedia('(max-width: 860px)');

  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function waURL(texto) { return 'https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(texto); }

  /* ---------- Horario ---------- */
  function hoyEnRD() {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: ZONA, weekday: 'short' }).formatToParts(new Date());
    for (var i = 0; i < p.length; i++) if (p[i].type === 'weekday') return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p[i].value);
    return -1;
  }
  function formatoHora(h) { return (h % 12 || 12) + ':00 ' + (h >= 12 ? 'p. m.' : 'a. m.'); }
  function pintarHorario() {
    var tbody = $('#horario'); if (!tbody) return;
    var hoy = hoyEnRD();
    tbody.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (d) {
      var r = HORARIO[d], esHoy = d === hoy;
      return '<tr' + (esHoy ? ' class="hoy" aria-current="date"' : '') + '><td>' + DIAS[d] + (esHoy ? ' (hoy)' : '') +
        '</td><td>' + (r ? formatoHora(r[0]) + ' a ' + formatoHora(r[1]) : 'Cerrado') + '</td></tr>';
    }).join('');
  }
  pintarHorario();
  setInterval(pintarHorario, 60000);

  /* ---------- Enlaces de WhatsApp ---------- */
  if ($('#btn-vitrina')) $('#btn-vitrina').href = waURL('¡Hola Fec@fe! ¿Qué hay hoy en vitrina?');
  if ($('#wa-pie')) $('#wa-pie').href = waURL('¡Hola Fec@fe!');

  /* ---------- Aparición al bajar ---------- */
  var revelables = $$('.revela');
  if ('IntersectionObserver' in window && !reducido.matches) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('es-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    revelables.forEach(function (el) { io.observe(el); });
  } else {
    revelables.forEach(function (el) { el.classList.add('es-visible'); });
  }

  /* ---------- Parallax suave (solo escritorio y sin movimiento reducido) ---------- */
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
      var y = Math.max(-limite, Math.min(limite, -(r.top + r.height / 2 - vh / 2) * factor));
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
