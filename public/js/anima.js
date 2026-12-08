/* Fec@fe: marca la página para las animaciones de entrada antes de pintarla, para que la portada no se vea
   un instante y luego se esconda. La foto de la terraza se abre cuando termina de cargar (o a los 2,5 s).
   Con «reducir movimiento» no hace nada (el CSS tampoco anima). */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('anima');
  function lista(f) { if (f) f.classList.add('lista'); }
  function alCargar(e) { var t = e.target; if (t && t.tagName === 'IMG' && t.parentNode && t.parentNode.classList && t.parentNode.classList.contains('cabecera-foto')) lista(t.parentNode); }
  document.addEventListener('load', alCargar, true);
  document.addEventListener('error', alCargar, true);
  document.addEventListener('DOMContentLoaded', function () {
    var f = document.querySelector('.cabecera-foto'), i = f && f.querySelector('img');
    if (i && i.complete) lista(f);
    setTimeout(function () { lista(f); }, 2500);
  });
})();
