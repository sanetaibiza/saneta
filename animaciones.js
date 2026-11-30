/* =========================================================
   SA NETA · CAPA DE ANIMACIÓN E INTERACCIÓN (propuesta)
   Se carga después de main.js. No cambia textos ni formulario.
   ========================================================= */
(function () {
  "use strict";
  var EN = document.documentElement.lang === "en";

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
    /* Etiqueta de demostración */
    var badge = document.createElement("button");
    badge.type = "button";
    badge.className = "fx-demo";
    badge.textContent = EN ? "Demo" : "Demostración";
    badge.title = EN ? "Preview only: the form sends nothing" : "Solo vista previa: el formulario no envía nada";
    badge.addEventListener("click", function () { badge.remove(); });
    if (!LIVE) document.body.appendChild(badge);

    /* Barra de progreso y botón volver arriba */
    var bar = document.createElement("div");
    bar.className = "fx-progress"; bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    var top = document.createElement("button");
    top.type = "button"; top.className = "fx-top";
    top.setAttribute("aria-label", EN ? "Back to top" : "Volver arriba");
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
      bar.style.setProperty("--p", p.toFixed(4));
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
    initCompact();
    if (reduce) { initForm(); return; }

    splitHeadings();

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

  /* Servicios: al tocar uno, baja al formulario con ese servicio ya elegido.
     En el móvil, el servicio que queda en el centro de la pantalla se resalta. */
  function initServices() {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".services .service"));
    var select = document.querySelector('#quote-form [name="tipo_servicio"]');
    var target = document.getElementById("contacto");
    var VALUES = ["Viviendas", "Comunidades", "Oficinas y locales", "Cristales", "Urgencias", "Servicios a medida"];
    cards.forEach(function (card, i) {
      var go = document.createElement("span");
      go.className = "fx-go"; go.setAttribute("aria-hidden", "true");
      go.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
      card.appendChild(go);
      if (!select || !target || !VALUES[i]) return;
      card.classList.add("fx-link");
      card.setAttribute("tabindex", "0");
      function choose() {
        select.value = VALUES[i];
        select.dispatchEvent(new Event("change", { bubbles: true }));
        var field = select.closest(".field");
        if (field) { field.classList.remove("fx-picked"); void field.offsetWidth; field.classList.add("fx-picked"); }
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
      card.addEventListener("click", choose);
      card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); } });
    });
    if (!finePointer && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { en.target.classList.toggle("fx-active", en.isIntersecting); });
      }, { rootMargin: "-42% 0px -42% 0px" });
      cards.forEach(function (c) { io.observe(c); });
    }
  }

  /* Móvil compacto: «Leer más» en Sobre nosotros, motivos y pie desplegables */
  function initCompact() {
    var mq = window.matchMedia("(max-width: 559.98px)");
    if (!mq.matches) return;
    var EN = document.documentElement.lang === "en";
    // Sobre nosotros: se ve el primer párrafo; el resto se despliega
    var prose = document.querySelector(".about-copy .prose");
    if (prose && prose.children.length > 1) {
      var rest = Array.prototype.slice.call(prose.children, 1);
      var box = document.createElement("div"); box.className = "fx-more-box"; box.id = "fx-more-box";
      var inner = document.createElement("div"); box.appendChild(inner);
      rest.forEach(function (p) { inner.appendChild(p); });
      prose.appendChild(box);
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "fx-more";
      btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "fx-more-box");
      btn.textContent = EN ? "Read more" : "Leer más";
      btn.addEventListener("click", function () {
        var open = box.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
        btn.textContent = open ? (EN ? "Read less" : "Leer menos") : (EN ? "Read more" : "Leer más");
      });
      prose.after(btn);
    }
    // Por qué SA NETA: acordeón
    var reasons = document.querySelector(".reasons");
    if (reasons) {
      reasons.classList.add("fx-acc");
      Array.prototype.forEach.call(reasons.querySelectorAll(".reason"), function (r, i) {
        var h = r.querySelector("h3"); if (!h) return;
        h.setAttribute("role", "button"); h.setAttribute("tabindex", "0"); h.setAttribute("aria-expanded", "false");
        function toggle() { var open = r.classList.toggle("is-open"); h.setAttribute("aria-expanded", String(open)); }
        h.addEventListener("click", toggle);
        h.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
        if (i === 0) { r.classList.add("is-open"); h.setAttribute("aria-expanded", "true"); }
      });
    }
    // Pie: listas desplegables
    var foot = document.querySelector(".footer-grid");
    if (foot) {
      foot.classList.add("fx-foot");
      Array.prototype.forEach.call(foot.querySelectorAll(".footer-col"), function (col) {
        var t = col.querySelector(".footer-title"); if (!t) return;
        t.setAttribute("role", "button"); t.setAttribute("tabindex", "0"); t.setAttribute("aria-expanded", "false");
        function toggle() { var open = col.classList.toggle("is-open"); t.setAttribute("aria-expanded", String(open)); }
        t.addEventListener("click", toggle);
        t.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
      });
    }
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
      var ok = 0;
      req.forEach(function (f) {
        var good = f.type === "checkbox" ? f.checked : (f.value.trim() !== "" && f.checkValidity());
        if (good) ok++;
        var field = f.closest(".field");
        if (field) field.classList.toggle("fx-ok", good);
      });
      barBox.style.setProperty("--fp", (ok / req.length).toFixed(3));
    }
    form.addEventListener("input", upd);
    form.addEventListener("change", upd);
    form.addEventListener("reset", function () { setTimeout(upd, 0); });
    upd();
  }
})();
