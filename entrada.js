/* SA NETA · Entrada con el logo (ver css/entrada.css) */
(function () {
  "use strict";
  var pl = document.getElementById("pl");
  var root = document.documentElement;
  if (!pl) return;
  if (root.classList.contains("pl-skip")) { pl.remove(); return; }
  var logo = pl.querySelector(".pl-logo");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MIN = reduce ? 200 : 800;               // el logo se ve al menos este tiempo
  var t0 = performance.now(), shown = 0, real = 0, finished = false;

  /* Progreso real: imágenes de la página y fuentes */
  var imgs = Array.prototype.filter.call(document.images, function (im) { return !pl.contains(im) && im.loading !== "lazy"; });
  var total = imgs.length + 1, done = 0;
  function tick() { done++; real = done / total; }
  imgs.forEach(function (im) { if (im.complete) tick(); else { im.addEventListener("load", tick, { once: true }); im.addEventListener("error", tick, { once: true }); } });
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(tick);

  /* El logo se llena con suavidad; nunca por delante del tiempo mínimo */
  (function loop(now) {
    if (finished) return;
    var timeP = Math.min(1, (now - t0) / MIN);
    var target = Math.min(real, timeP);
    shown += (target - shown) * .25;
    if (target >= 1 && shown > .985) shown = 1;
    pl.style.setProperty("--p", shown.toFixed(4));
    if (shown >= 1) return finish();
    requestAnimationFrame(loop);
  })(t0);

  /* Interactivo: el logo se inclina hacia el ratón o el dedo */
  function move(x, y) {
    var dx = x / window.innerWidth - .5, dy = y / window.innerHeight - .5;
    root.style.setProperty("--x", dx);
    logo.style.setProperty("--ry", (dx * 18).toFixed(2) + "deg");
    logo.style.setProperty("--rx", (-dy * 14).toFixed(2) + "deg");
    logo.style.setProperty("--tx", (dx * 14).toFixed(1) + "px");
    logo.style.setProperty("--ty", (dy * 10).toFixed(1) + "px");
  }
  if (!reduce) {
    pl.addEventListener("pointermove", function (e) { move(e.clientX, e.clientY); });
    pl.addEventListener("touchmove", function (e) { var t = e.touches[0]; move(t.clientX, t.clientY); }, { passive: true });
  }
  /* Un clic o toque la salta */
  pl.addEventListener("click", function () { real = 1; MIN = 0; shown = Math.max(shown, .9); });

  function finish() {
    if (finished) return; finished = true;
    try { sessionStorage.setItem("saneta-entrada", "1"); } catch (e) {}
    pl.style.setProperty("--p", 1);
    logo.style.setProperty("--rx", "0deg"); logo.style.setProperty("--ry", "0deg");
    logo.style.setProperty("--tx", "0px"); logo.style.setProperty("--ty", "0px");
    pl.classList.add("is-full");                       // brillo
    setTimeout(function () { pl.classList.add("is-out"); }, reduce ? 0 : 220);        // el logo se despide
    setTimeout(function () {
      pl.classList.add("is-leaving");                  // la pantalla se retira hacia la izquierda
      root.classList.remove("pl-on");                  // arranca la animación de la portada
    }, reduce ? 50 : 400);
    setTimeout(function () { pl.remove(); }, reduce ? 500 : 1250);
  }
})();
