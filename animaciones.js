/* =========================================================
   SA NETA · CAPA DE ANIMACIÓN E INTERACCIÓN (propuesta)
   Se carga después de main.js. No cambia textos ni formulario.
   ========================================================= */
(function () {
  "use strict";
  var EN = document.documentElement.lang === "en";
  var CA = document.documentElement.lang === "ca";

  /* ---------- MODO DEMOSTRACIÓN: el formulario no envía nada ----------
     Las peticiones a FormSubmit y a la hoja de Google se responden aquí
     con un «enviado» falso, así se ve el mensaje de gracias sin que
     llegue ninguna solicitud real. Quitar este bloque al publicar. */
  var LIVE = /(^|\.)sanetaibiza\.(github\.io|com)$/.test(location.hostname);
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  if (!LIVE) window.fetch = function (url, opts) {
    var u = String(url && url.url ? url.url : url);
    if (/formsubmit\.co|script\.google\.com/.test(u)) {
      return new Promise(function (ok) {
        setTimeout(function () {
          ok(new Response(JSON.stringify({ success: "true", demo: true }), { status: 200, headers: { "Content-Type": "application/json" } }));
        }, 700);
      });
    }
    return realFetch ? realFetch(url, opts) : Promise.reject(new Error("fetch"));
  };

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var root = document.documentElement;

  /* ---------- Apertura (una vez por carga; un clic la salta) ---------- */

  function onReady(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

  onReady(function () {
    /* Textos fijos: todo aparece ya en su sitio, sin animación de entrada
       (solo se anima el eslogan de la portada) */
    Array.prototype.forEach.call(document.querySelectorAll("[data-reveal]"), function (el) {
      el.style.transition = "none";
      el.classList.add("is-in");
    });
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      Array.prototype.forEach.call(document.querySelectorAll("[data-reveal]"), function (el) { el.style.transition = ""; });
    }); });
    /* Etiqueta de demostración */
    var badge = document.createElement("button");
    badge.type = "button";
    badge.className = "fx-demo";
    badge.textContent = EN ? "Demo" : CA ? "Demostració" : "Demostración";
    badge.title = EN ? "Preview only: the form sends nothing" : CA ? "Només vista prèvia: el formulari no envia res" : "Solo vista previa: el formulario no envía nada";
    badge.addEventListener("click", function () { badge.remove(); });
    if (!LIVE) document.body.appendChild(badge);

    /* Barra de progreso y botón volver arriba */

    var top = document.createElement("button");
    top.type = "button"; top.className = "fx-top";
    top.setAttribute("aria-label", EN ? "Back to top" : CA ? "Tornar a dalt" : "Volver arriba");
    top.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="ring-bg" cx="24" cy="24" r="22"/><circle class="ring" cx="24" cy="24" r="22"/></svg><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
    var floatBox = document.querySelector(".float-actions");
    if (floatBox && window.matchMedia("(min-width: 768px)").matches) floatBox.insertBefore(top, floatBox.firstChild);
    else document.body.appendChild(top);

    var header = document.querySelector(".site-header");
    var mobileBar = document.querySelector(".mobile-bar");
    var hero = document.querySelector(".hero");
    var about = document.querySelector(".about-visual");
    var lastY = window.scrollY, ticking = false;

    function frame() {
      ticking = false;
      var y = window.scrollY;
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var p = Math.min(1, y / max);
      top.style.setProperty("--p", p.toFixed(4));
      top.classList.toggle("is-on", y > window.innerHeight * .8);

      /* cabecera: se esconde al bajar y vuelve al subir */
      if (header && !root.classList.contains("menu-open")) {
        var down = y > lastY + 4, up = y < lastY - 4;
        if (down && y > 220) header.classList.add("fx-hide");
        else if (up || y < 120) header.classList.remove("fx-hide");
      }
      if (mobileBar) {
        var nearEnd = y > max - 40;
        mobileBar.classList.toggle("fx-hide", nearEnd);
      }
      lastY = y;

      if (!reduce) {
      }
    }
    function request() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    frame();

    initServices();
    initHorarioMsg();
    if (reduce) { initForm(); return; }


    /* Titular de la portada palabra a palabra (mismo texto) */
    var title = document.querySelector(".hero-title");
    if (title && !title.querySelector(".fx-w")) {
      var words = title.textContent.trim().split(/\s+/);
      title.setAttribute("aria-label", title.textContent.trim());
      title.innerHTML = words.map(function (w, i) {
        return '<span class="fx-w" aria-hidden="true" style="animation-delay:' + (0.35 + i * 0.09).toFixed(2) + 's">' + w + "</span>";
      }).join(" ");
    }

    /* Ramas de olivo: balanceo suave */

    if (finePointer) {
      /* Motivos: foco de luz */
      document.querySelectorAll(".reason").forEach(function (el) {
        el.addEventListener("pointermove", function (e) {
          var r = el.getBoundingClientRect();
          el.style.setProperty("--gx", (e.clientX - r.left) + "px");
          el.style.setProperty("--gy", (e.clientY - r.top) + "px");
        });
      });

      /* Botones con efecto imán */
      document.querySelectorAll(".btn").forEach(function (btn) {
        btn.classList.add("fx-mag");
        btn.addEventListener("pointermove", function (e) {
          var r = btn.getBoundingClientRect();
          var dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
          btn.style.transform = "translate(" + (dx * 8).toFixed(1) + "px," + (dy * 6).toFixed(1) + "px)";
        });
        btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
      });
    }

    /* Onda al pulsar un botón */
    document.addEventListener("pointerdown", function (e) {
      var btn = e.target.closest && e.target.closest(".btn");
      if (!btn) return;
      var r = btn.getBoundingClientRect();
      var s = document.createElement("span");
      s.className = "fx-ripple";
      s.style.left = (e.clientX - r.left) + "px"; s.style.top = (e.clientY - r.top) + "px";
      btn.appendChild(s);
      setTimeout(function () { s.remove(); }, 800);
    });

    /* En móvil: el motivo que queda en el centro de la pantalla se resalta */
    if (!finePointer && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { en.target.classList.toggle("fx-active", en.isIntersecting); });
      }, { rootMargin: "-45% 0px -45% 0px" });
      document.querySelectorAll(".reason").forEach(function (el) { io.observe(el); });
    }

    /* Pasos: se encienden en orden al llegar; al pasar el ratón se ilumina hasta ese paso */
    var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
    if (steps.length && "IntersectionObserver" in window) {
      var stepsBox = document.querySelector(".steps"), done = false;
      new IntersectionObserver(function (entries, obs) {
        if (done || !entries[0].isIntersecting) return;
        done = true; obs.disconnect();
        steps.forEach(function (s, i) { setTimeout(function () { s.classList.add("fx-on"); }, 450 + i * 550); });
      }, { threshold: .45 }).observe(stepsBox);
    }

    initForm();
  });

  /* Títulos de sección letra a letra (el texto no cambia; los lectores de pantalla leen el título entero) */
  function splitHeadings() {
    document.querySelectorAll(".section-head h2, .about-copy h2, .why-intro h2").forEach(function (h) {
      if (h.classList.contains("fx-split")) return;
      var text = h.textContent.trim(), i = 0;
      h.setAttribute("aria-label", text);
      h.innerHTML = text.split(" ").map(function (word) {
        return '<span class="fx-wd" aria-hidden="true">' + word.split("").map(function (c) {
          return '<span class="fx-ch"><span style="--i:' + (i++) + '">' + c + "</span></span>";
        }).join("") + "</span>";
      }).join(" ");
      h.classList.add("fx-split");
    });
  }

  /* Servicios: en el móvil, carrusel; el servicio que queda en el centro se resalta. */
  function initServices() {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".services .service"));
    // Móvil: carrusel con puntos; la tarjeta del centro se resalta
    var box = document.querySelector(".services");
    if (box && cards.length && window.matchMedia("(max-width: 559.98px)").matches) {
      var EN = document.documentElement.lang === "en";
      var dots = document.createElement("div"); dots.className = "fx-dots";
      dots.setAttribute("aria-label", EN ? "Services" : document.documentElement.lang === "ca" ? "Serveis" : "Servicios");
      cards.forEach(function (c, i) {
        var d = document.createElement("button"); d.type = "button";
        d.setAttribute("aria-label", (c.querySelector("h3") || {}).textContent || String(i + 1));
        d.addEventListener("click", function () { box.scrollTo({ left: c.offsetLeft - (box.clientWidth - c.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" }); });
        dots.appendChild(d);
      });
      box.after(dots);
      var cur = -1;
      function update() {
        var mid = box.scrollLeft + box.clientWidth / 2, best = 0, bd = 1e9;
        cards.forEach(function (c, i) { var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
        if (best === cur) return; cur = best;
        cards.forEach(function (c, i) { c.classList.toggle("fx-current", i === best); });
        Array.prototype.forEach.call(dots.children, function (d, i) { d.setAttribute("aria-current", i === best ? "true" : "false"); });
      }
      var raf = 0;
      box.addEventListener("scroll", function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
      update();
    }
  }

  /* Mensaje propio para el campo «Día y horario preferido» (ahora obligatorio) */
  function initHorarioMsg() {
    var form = document.getElementById("quote-form");
    if (!form || !("MutationObserver" in window)) return;
    var msg = document.documentElement.lang === "en" ? "Please tell us your preferred day and time." : document.documentElement.lang === "ca" ? "Indica el dia i l'horari que prefereixes." : "Indica el día y el horario que prefieres.";
    new MutationObserver(function () {
      var e = document.getElementById("f-horario-error");
      if (e && e.textContent !== msg) e.textContent = msg;
    }).observe(form, { childList: true, subtree: true, characterData: true });
  }

  /* Formulario: barra dorada que avanza al rellenar los campos obligatorios */
  function initForm() {
    var form = document.getElementById("quote-form");
    if (!form) return;
    var req = Array.prototype.slice.call(form.querySelectorAll("[required]")).filter(function (f) { return f.type !== "hidden"; });
    if (!req.length) return;
    var barBox = document.createElement("div");
    barBox.className = "fx-form-bar"; barBox.setAttribute("aria-hidden", "true");
    barBox.innerHTML = "<i></i>";
    form.insertBefore(barBox, form.firstChild);
    function upd() {
      var ok = 0, total = 0;
      req.forEach(function (f) {
        if (f.disabled) return;   /* preguntas que no tocan para ese espacio */
        total++;
        var good = f.type === "checkbox" ? f.checked : (f.value.trim() !== "" && f.checkValidity());
        if (good) ok++;
        var field = f.closest(".field");
        if (field) field.classList.toggle("fx-ok", good);
      });
      barBox.style.setProperty("--fp", (total ? ok / total : 0).toFixed(3));
    }
    form.addEventListener("input", upd);
    form.addEventListener("change", upd);
    form.addEventListener("reset", function () { setTimeout(upd, 0); });
    upd();
  }
})();
