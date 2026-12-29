// Logo de ProgramFox según la fecha: Navidad del 1 de diciembre al 6 de enero, el serio el resto del año
(function () {
  var h = new Date(), nav = h.getMonth() === 11 || (h.getMonth() === 0 && h.getDate() <= 6);
  if (!nav) return;
  var base = ((document.currentScript && document.currentScript.src) || '').replace(/logo\.js.*$/, '');
  var nuevo = base + 'logo-navidad.png';
  function cambiar() {
    document.querySelectorAll('img').forEach(function (i) { if (/(^|\/)(icon|icono)\.png$/.test(i.getAttribute('src') || '')) i.src = nuevo; });
    document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]').forEach(function (l) { l.href = nuevo; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cambiar); else cambiar();
})();
