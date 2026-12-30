/* ==========================================================================
   SA NETA · comportamiento de la web
   Sin librerías externas. Los datos editables están en js/config.js.
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.SA_NETA || {};
  var root = document.documentElement;
  root.classList.add("js");

  /* Idioma de la página: la versión en inglés está en la carpeta en/ y lleva <html lang="en"> */
  var isEn = (root.getAttribute("lang") || "").toLowerCase().indexOf("en") === 0;
  var base = "";   /* cada idioma tiene sus páginas legales en su misma carpeta (en/ para el inglés) */
  /* La versión en catalán está en la carpeta ca/ y lleva <html lang="ca"> */
  var isCa = (root.getAttribute("lang") || "").toLowerCase().indexOf("ca") === 0;
  var LANG_NAME = isEn ? "Inglés" : isCa ? "Catalán" : "Español";
  var TEXT_CA = {
    openMenu: "Obrir el menú", closeMenu: "Tancar el menú",
    rating: function (n) { return "Valoració: " + n + " de 5 estrelles"; },
    reviewsLabel: "Opinions de clients. Fes servir les fletxes per veure'n més.",
    prevReviews: "Opinions anteriors", nextReviews: "Més opinions",
    errors: {
      nombre: "Escriu el teu nom.",
      telefono: "Escriu un telèfon de contacte.",
      email: "Escriu un correu electrònic vàlid, per exemple nom@correu.com.",
      tipo_servicio: "Selecciona el tipus d'espai.",
      tipo_limpieza: "Selecciona el tipus de neteja.",
      habitaciones: "Selecciona el nombre d'habitacions.",
      banos: "Selecciona el nombre de banys.",
      frecuencia: "Selecciona la freqüència.",
      zona: "Escriu la teva localitat.",
      mensaje: "Explica'ns com és l'espai per poder preparar el pressupost.",
      privacidad: "Has d'acceptar la política de privacitat i l'avís legal per enviar la sol·licitud."
    },
    checkField: "Revisa aquest camp.",
    noteMail: "En prémer el botó s'obrirà el teu correu amb la sol·licitud ja escrita: només l'hauràs d'enviar.",
    received: "Hem rebut la teva sol·licitud. Et respondrem al més aviat possible.",
    sendError: function (link) { return "No hem pogut enviar la sol·licitud. Torna-ho a provar o escriu-nos a " + link + "."; },
    mailReady: function (link) { return "La teva sol·licitud està preparada a l'aplicació de correu: només has de prémer <strong>Enviar</strong>. Si no s'ha obert, escriu-nos a " + link + "."; },
    noticeLabel: "Avís legal i de galetes",
    notice: function (b) {
      return 'Aquest web no utilitza galetes de seguiment ni de publicitat. En acceptar confirmes que has llegit l\'' +
        '<a href="' + b + 'aviso-legal.html">avís legal</a>, la <a href="' + b + 'politica-privacidad.html">política de privacitat</a> i la ' +
        '<a href="' + b + 'politica-cookies.html">política de galetes</a>.';
    },
    accept: "Acceptar"
  };
  var TEXT = isCa ? TEXT_CA : isEn ? {
    openMenu: "Open menu", closeMenu: "Close menu",
    rating: function (n) { return "Rating: " + n + " out of 5 stars"; },
    reviewsLabel: "Client reviews. Use the arrows to see more.",
    prevReviews: "Previous reviews", nextReviews: "More reviews",
    errors: {
      nombre: "Please enter your name.",
      telefono: "Please enter a contact phone number.",
      email: "Please enter a valid email, for example name@email.com.",
      tipo_servicio: "Please select the type of space.",
      tipo_limpieza: "Please select the type of cleaning.",
      habitaciones: "Please select the number of bedrooms.",
      banos: "Please select the number of bathrooms.",
      frecuencia: "Please select the frequency.",
      zona: "Please enter your town.",
      mensaje: "Please tell us a little about the space so we can prepare your quote.",
      privacidad: "You need to accept the privacy policy and the legal notice to send your request."
    },
    checkField: "Please check this field.",
    noteMail: "When you press the button, your email app will open with the request already written: you only need to send it.",
    received: "We have received your request. We will reply as soon as possible.",
    sendError: function (link) { return "We could not send your request. Please try again or write to us at " + link + "."; },
    mailReady: function (link) { return "Your request is ready in your email app: you only need to press <strong>Send</strong>. If it has not opened, write to us at " + link + "."; },
    noticeLabel: "Legal and cookie notice",
    notice: function (b) {
      return 'This website does not use tracking or advertising cookies. By accepting, you confirm that you have read the ' +
        '<a href="' + b + 'aviso-legal.html">legal notice</a>, the <a href="' + b + 'politica-privacidad.html">privacy policy</a> and the ' +
        '<a href="' + b + 'politica-cookies.html">cookie policy</a>.';
    },
    accept: "Accept"
  } : {
    openMenu: "Abrir menú", closeMenu: "Cerrar menú",
    rating: function (n) { return "Valoración: " + n + " de 5 estrellas"; },
    reviewsLabel: "Opiniones de clientes. Usa las flechas para ver más.",
    prevReviews: "Opiniones anteriores", nextReviews: "Más opiniones",
    errors: {
      nombre: "Escribe tu nombre.",
      telefono: "Escribe un teléfono de contacto.",
      email: "Escribe un email válido, por ejemplo nombre@correo.com.",
      tipo_servicio: "Selecciona el tipo de espacio.",
      tipo_limpieza: "Selecciona el tipo de limpieza.",
      habitaciones: "Selecciona el número de habitaciones.",
      banos: "Selecciona el número de baños.",
      frecuencia: "Selecciona la frecuencia.",
      zona: "Escribe tu localidad.",
      mensaje: "Cuéntanos cómo es el espacio para poder preparar el presupuesto.",
      privacidad: "Debes aceptar la política de privacidad y el aviso legal para enviar la solicitud."
    },
    checkField: "Revisa este campo.",
    noteMail: "Al pulsar el botón se abrirá tu correo con la solicitud ya escrita: solo tendrás que enviarla.",
    received: "Hemos recibido tu solicitud. Te responderemos lo antes posible.",
    sendError: function (link) { return "No hemos podido enviar la solicitud. Inténtalo de nuevo o escríbenos a " + link + "."; },
    mailReady: function (link) { return "Tu solicitud está preparada en tu aplicación de correo: solo falta pulsar <strong>Enviar</strong>. Si no se ha abierto, escríbenos a " + link + "."; },
    noticeLabel: "Aviso legal y de cookies",
    notice: function (b) {
      return 'Esta web no utiliza cookies de seguimiento ni de publicidad. Al aceptar confirmas que has leído el ' +
        '<a href="' + b + 'aviso-legal.html">aviso legal</a>, la <a href="' + b + 'politica-privacidad.html">política de privacidad</a> y la ' +
        '<a href="' + b + 'politica-cookies.html">política de cookies</a>.';
    },
    accept: "Aceptar"
  };

  /* Un dato está "pendiente" mientras siga vacío o entre corchetes: [TELÉFONO SA NETA] */
  function isPending(value) {
    return !value || /^\s*\[.*\]\s*$/.test(value);
  }
  function digits(value) {
    return String(value).replace(/[^\d]/g, "");
  }

  /* ---------- 1. Variables de config.js → textos y enlaces ---------- */
  function applyConfig() {
    document.querySelectorAll("[data-var]").forEach(function (el) {
      var value = cfg[el.getAttribute("data-var")];
      if (typeof value === "string" && value) el.textContent = value;
    });

    document.querySelectorAll('[data-link="email"]').forEach(function (a) {
      if (!isPending(cfg.EMAIL)) a.href = "mailto:" + cfg.EMAIL;
    });

    document.querySelectorAll('[data-link="phone"]').forEach(function (a) {
      if (isPending(cfg.PHONE)) {
        a.href = "#contacto";
        a.setAttribute("data-pending", "");
      } else {
        var plus = cfg.PHONE.trim().charAt(0) === "+" ? "+" : "";
        a.href = "tel:" + plus + digits(cfg.PHONE);
        a.removeAttribute("data-pending");
      }
    });

    document.querySelectorAll('[data-link="whatsapp"]').forEach(function (a) {
      if (isPending(cfg.WHATSAPP)) {
        a.href = "#contacto";          /* sin número no abre WhatsApp: lleva al formulario */
        a.removeAttribute("target");
        a.setAttribute("data-pending", "");
      } else {
        var number = digits(cfg.WHATSAPP);
        if (number.length === 9) number = "34" + number; /* número español sin prefijo */
        a.href = "https://wa.me/" + number + "?text=" + encodeURIComponent((isEn && cfg.WHATSAPP_MESSAGE_EN) || (isCa && cfg.WHATSAPP_MESSAGE_CA) || cfg.WHATSAPP_MESSAGE || "");
        a.target = "_blank";
        a.rel = "noopener";
        a.removeAttribute("data-pending");
      }
    });

    /* Textos que solo tienen sentido cuando WhatsApp está activo */
    /* Sin número en config.js, todo lo del teléfono y de WhatsApp se oculta (css/styles.css).
       Al escribir el número, vuelve a aparecer solo. */
    root.classList.toggle("has-phone", !isPending(cfg.PHONE));
    root.classList.toggle("has-whatsapp", !isPending(cfg.WHATSAPP));

    document.querySelectorAll("[data-if-whatsapp]").forEach(function (el) {
      el.hidden = isPending(cfg.WHATSAPP);
    });
  }

  /* ---------- 2. Cabecera: sombra al hacer scroll y menú hamburguesa ---------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("menu");
    if (!header) return;

    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 30);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* El botón flotante de WhatsApp aparece al pasar la portada (allí ya hay un botón de WhatsApp) */
    var hero = document.querySelector(".hero");
    if (hero && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        root.classList.toggle("past-hero", !entries[0].isIntersecting);
      }, { rootMargin: "-40% 0px 0px 0px" }).observe(hero);
    } else {
      root.classList.add("past-hero");
    }

    /* El logo de la cabecera aparece cuando el logo grande de la portada sale de la pantalla */
    var heroLogo = document.querySelector(".hero-logo");
    if (heroLogo && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        header.classList.toggle("show-brand", !entries[0].isIntersecting);
      }, { rootMargin: "-80px 0px 0px 0px" }).observe(heroLogo);
    } else {
      header.classList.add("show-brand");
    }

    if (!toggle || !nav) return;
    var label = toggle.querySelector(".sr-only");

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      root.classList.toggle("menu-open", open);
      if (label) label.textContent = open ? TEXT.closeMenu : TEXT.openMenu;
    }
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 1180px)").addEventListener("change", function (m) {
      if (m.matches) setOpen(false);
    });
  }

  /* ---------- 3. Enlace activo del menú según la sección visible ---------- */
  function initActiveNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-list a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute("aria-current"); });
        byId[entry.target.id].setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    Object.keys(byId).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  /* ---------- 4. Aparición suave al hacer scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- 5. Opiniones reales desde config.js ---------- */
  function initTestimonials() {
    var section = document.getElementById("opiniones");
    var list = document.getElementById("testimonials-list");
    if (!section || !list) return;

    /* La sección está oculta en el HTML: solo se muestra cuando hay opiniones reales */
    var data = Array.isArray(cfg.TESTIMONIALS) ? cfg.TESTIMONIALS : [];
    if (cfg.SHOW_TESTIMONIALS === false || !data.length) return;
    section.hidden = false;

    list.textContent = "";
    data.forEach(function (item) {
      var stars = Math.max(1, Math.min(5, Number(item.stars) || 5));
      var figure = document.createElement("figure");
      figure.className = "testimonial";

      var rating = document.createElement("p");
      rating.className = "stars";
      rating.setAttribute("role", "img");
      rating.setAttribute("aria-label", TEXT.rating(stars));
      rating.textContent = "★★★★★".slice(0, stars);

      var quote = document.createElement("blockquote");
      var text = document.createElement("p");
      text.textContent = "“" + String(item.text || "") + "”";
      quote.appendChild(text);

      var name = document.createElement("figcaption");
      name.textContent = String(item.name || "");

      figure.appendChild(rating);
      figure.appendChild(quote);
      figure.appendChild(name);
      list.appendChild(figure);
    });

    /* Con más de tres opiniones se muestran en una fila que se pasa con las flechas (o deslizando en el móvil) */
    if (data.length <= 3) return;
    list.classList.add("is-carousel");
    list.setAttribute("tabindex", "0");
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", TEXT.reviewsLabel);

    var nav = document.createElement("div");
    nav.className = "testimonials-nav";
    var arrow = '<svg class="icon icon-line" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
    function makeButton(label, dir) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "round-btn" + (dir < 0 ? " is-prev" : "");
      b.setAttribute("aria-label", label);
      b.innerHTML = arrow;
      b.addEventListener("click", function () {
        var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        list.scrollBy({ left: dir * list.clientWidth, behavior: reduce ? "auto" : "smooth" });
      });
      return b;
    }
    var prev = makeButton(TEXT.prevReviews, -1);
    var next = makeButton(TEXT.nextReviews, 1);
    nav.appendChild(prev);
    nav.appendChild(next);
    list.parentNode.insertBefore(nav, list.nextSibling);

    function update() {
      var max = list.scrollWidth - list.clientWidth;
      prev.disabled = list.scrollLeft <= 2;
      next.disabled = list.scrollLeft >= max - 2;
    }
    list.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- 6. Formulario de presupuesto ---------- */
  var MESSAGES = TEXT.errors;

  function initForm() {
    var form = document.getElementById("quote-form");
    if (!form) return;
    var status = document.getElementById("form-status");
    var button = form.querySelector('button[type="submit"]');

    /* El texto bajo el botón explica qué pasa al enviar, según cómo esté configurado el envío */
    var note = document.getElementById("form-note");
    if (note && !cfg.FORM_ENDPOINT) {
      note.textContent = TEXT.noteMail;
    }

    function setError(field, message) {
      var wrap = field.closest(".field");
      var id = field.id + "-error";
      var error = document.getElementById(id);
      if (message) {
        if (!error) {
          error = document.createElement("p");
          error.className = "field-error";
          error.id = id;
          wrap.appendChild(error);
        }
        error.textContent = message;
        field.setAttribute("aria-invalid", "true");
        field.setAttribute("aria-describedby", id);
      } else {
        if (error) error.remove();
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
      }
    }

    function validate(field) {
      if (!field.willValidate) return true;
      var ok = field.checkValidity();
      setError(field, ok ? "" : (MESSAGES[field.name] || TEXT.checkField));
      return ok;
    }

    form.addEventListener("input", function (e) {
      if (e.target.getAttribute("aria-invalid") === "true") validate(e.target);
    });
    form.addEventListener("change", function (e) {
      if (e.target.getAttribute("aria-invalid") === "true") validate(e.target);
    });

    function showStatus(html, isError) {
      status.innerHTML = html;
      status.classList.toggle("is-error", !!isError);
      status.hidden = false;
    }

    /* Preguntas según el espacio y el tipo de limpieza:
       · Habitaciones y baños: solo viviendas y villas (no en cristales); con ellos se calculan las horas.
       · «Profunda» no se ofrece en comunidades.
       · La limpieza profunda siempre es puntual: no se pregunta la frecuencia.
       · La pista de «Descripción del lugar» cambia según el espacio (o cristales). */
    var fEspacio = form.elements.tipo_servicio;
    var fLimpieza = form.elements.tipo_limpieza;
    var fFrecuencia = form.elements.frecuencia;
    var fMensaje = form.elements.mensaje;
    function showField(wrap, show) {
      if (!wrap) return;
      wrap.hidden = !show;
      Array.prototype.forEach.call(wrap.querySelectorAll("input, select, textarea"), function (el) {
        el.disabled = !show;
        if (!show) setError(el, "");
      });
    }
    function syncForm() {
      if (!fEspacio || !fLimpieza) return;
      var espacio = fEspacio.value, limpieza = fLimpieza.value;
      var profunda = fLimpieza.querySelector('option[value="Profunda"]');
      var esComunidad = espacio === "Comunidades";
      if (profunda) {
        profunda.hidden = esComunidad;
        profunda.disabled = esComunidad;
        if (esComunidad && limpieza === "Profunda") { fLimpieza.value = ""; limpieza = ""; }
      }
      var esVivienda = espacio === "Viviendas" || espacio === "Villas";
      Array.prototype.forEach.call(form.querySelectorAll('[data-solo="vivienda"]'), function (w) {
        showField(w, esVivienda && limpieza !== "Cristales");
      });
      var frecWrap = document.getElementById("f-frecuencia-wrap");
      var horWrap = document.getElementById("f-horario-wrap");
      var sinFrecuencia = limpieza === "Profunda";
      showField(frecWrap, !sinFrecuencia);
      if (horWrap) horWrap.classList.toggle("field-wide", sinFrecuencia);
      if (fMensaje) {
        var clave = limpieza === "Cristales" ? "cristales" : esComunidad ? "comunidad" :
          espacio === "Oficinas y locales" ? "oficina" : "vivienda";
        var ph = fMensaje.getAttribute("data-ph-" + clave);
        if (ph) fMensaje.placeholder = ph;
      }
    }
    form.addEventListener("change", function (e) {
      if (e.target === fEspacio || e.target === fLimpieza) syncForm();
    });
    form.addEventListener("reset", function () { setTimeout(syncForm, 0); });
    syncForm();

    /* Lo que se envía. Los textos añadidos van siempre en español: la automatización de presupuestos
       los lee («Cristales» como servicio, «Limpieza profunda», «3 habitaciones», «2 baños»). */
    var ESPACIO_TXT = { "Viviendas": "Vivienda", "Villas": "Villa", "Comunidades": "Comunidad", "Oficinas y locales": "Oficina o negocio" };
    function collect() {
      var f = form.elements;
      var espacio = f.tipo_servicio.value;
      var limpieza = f.tipo_limpieza ? f.tipo_limpieza.value : "";
      var lineas = [];
      var servicio = espacio;
      if (limpieza === "Cristales") {
        servicio = "Cristales";
        lineas.push("Espacio: " + (ESPACIO_TXT[espacio] || espacio));
      } else if (limpieza) {
        lineas.push("Tipo de limpieza: " + (limpieza === "Profunda" ? "Limpieza profunda" : "Habitual"));
      }
      var hab = f.habitaciones && !f.habitaciones.disabled ? f.habitaciones.value : "";
      var ban = f.banos && !f.banos.disabled ? f.banos.value : "";
      var casa = [];
      /* «10+» → «10 habitaciones o más» y «5+» → «5 baños o más»: la automatización lee el número */
      var masH = hab.slice(-1) === "+", masB = ban.slice(-1) === "+";
      hab = hab.replace("+", ""); ban = ban.replace("+", "");
      if (hab) casa.push(hab + (hab === "1" ? " habitación" : " habitaciones") + (masH ? " o más" : ""));
      if (ban) casa.push(ban + (ban === "1" ? " baño" : " baños") + (masB ? " o más" : ""));
      if (casa.length) lineas.push((ESPACIO_TXT[espacio] || "Vivienda") + ": " + casa.join(", "));
      var frecuencia = limpieza === "Profunda" ? "Puntual" : f.frecuencia.value;
      var fuente = f.como_conocido ? f.como_conocido.value : "";
      var texto = f.mensaje.value.trim();
      return {
        nombre: f.nombre.value.trim(),
        telefono: f.telefono.value.trim(),
        email: f.email.value.trim(),
        tipo_servicio: servicio,
        espacio: ESPACIO_TXT[espacio] || espacio,
        tipo_limpieza: limpieza === "Profunda" ? "Limpieza profunda" : limpieza,
        fuente: fuente,
        zona: f.zona.value.trim(),
        frecuencia: frecuencia,
        horario: f.horario.value.trim(),
        /* Los datos elegidos van delante del texto del cliente, para que la automatización los lea primero */
        mensaje: (lineas.length ? lineas.join("\n") + (texto ? "\n\n" : "") : "") + texto +
          (fuente ? "\n\nNos ha conocido por: " + fuente : "")
      };
    }

    var emailLink = '<a href="mailto:' + cfg.EMAIL + '">' + cfg.EMAIL + "</a>";

    /* Copia de la solicitud en la hoja SOLICITUDES (SHEETS_ENDPOINT en config.js).
       Se envía aparte y sin esperar respuesta: si fallase, no afecta al formulario ni al correo. */
    function sendToSheet(data) {
      if (!cfg.SHEETS_ENDPOINT || !window.fetch) return;
      try {
        fetch(cfg.SHEETS_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          keepalive: true,
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            nombre: data.nombre,
            telefono: data.telefono,
            email: data.email,
            tipo_servicio: data.tipo_servicio,
            zona: data.zona,
            frecuencia: data.frecuencia,
            horario: data.horario,
            mensaje: data.mensaje,
            idioma: LANG_NAME,
            web: form.elements.web.value
          })
        }).catch(function () { /* la hoja no responde: el envío normal sigue */ });
      } catch (err) { /* navegador antiguo: el envío normal sigue */ }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.hidden = true;

      var fields = Array.prototype.slice.call(form.querySelectorAll("input, select, textarea"));
      var invalid = fields.filter(function (field) { return !validate(field); });
      if (invalid.length) {
        invalid[0].focus();
        return;
      }
      if (form.elements.web.value) return; /* campo trampa relleno: envío automático */

      var data = collect();
      sendToSheet(data);

      /* A) Servicio de formularios configurado en config.js */
      if (cfg.FORM_ENDPOINT) {
        button.disabled = true;
        /* Lo que llega al correo de SA NETA: los campos con su nombre y, para el servicio de envío,
           el asunto del mensaje y el formato en tabla. */
        var payload = {
          "Nombre": data.nombre,
          "Teléfono": data.telefono,
          "email": data.email,
          "Tipo de servicio": data.tipo_servicio,
          "Espacio": data.espacio,
          "Tipo de limpieza": data.tipo_limpieza,
          "Dirección": data.zona,
          "Frecuencia": data.frecuencia,
          "Día y horario preferido": data.horario || "(sin indicar)",
          "Descripción del lugar": data.mensaje || "(sin descripción)",
          "Cómo nos ha conocido": data.fuente || "(sin indicar)",
          "Idioma de la web": LANG_NAME,
          "_subject": "Solicitud de presupuesto · " + data.tipo_servicio + " · " + data.zona,
          "_template": "table",
          "_captcha": "false"
        };
        fetch(cfg.FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        }).then(function (response) {
          if (!response.ok) throw new Error("HTTP " + response.status);
          return response.json().catch(function () { return {}; });
        }).then(function (result) {
          /* Algunos servicios responden 200 aunque no hayan enviado nada (por ejemplo, antes de activar el correo) */
          if (result && String(result.success) === "false") throw new Error(result.message || "no enviado");
          form.reset();
          var thanks = document.getElementById("form-thanks");
          if (thanks) {
            form.hidden = true;
            thanks.hidden = false;
            thanks.focus();
            thanks.scrollIntoView({ block: "center" });
          } else {
            showStatus(TEXT.received);
          }
        }).catch(function () {
          showStatus(TEXT.sendError(emailLink), true);
        }).then(function () {
          button.disabled = false;
        });
        return;
      }

      /* B) Sin servicio configurado: se abre el correo del visitante con la solicitud redactada */
      var subject = "Solicitud de presupuesto · " + data.tipo_servicio + " · " + data.zona;
      var body = [
        "Nombre: " + data.nombre,
        "Teléfono: " + data.telefono,
        "Email: " + data.email,
        "Tipo de servicio: " + data.tipo_servicio,
        "Espacio: " + data.espacio,
        "Tipo de limpieza: " + data.tipo_limpieza,
        "Dirección: " + data.zona,
        "Frecuencia: " + data.frecuencia,
        "Día y horario preferido: " + (data.horario || "(sin indicar)"),
        "",
        "Descripción del lugar:",
        data.mensaje || "(sin descripción)",
        "",
        "Idioma de la web: " + (LANG_NAME)
      ].join("\n");

      window.location.href = "mailto:" + cfg.EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      showStatus(TEXT.mailReady(emailLink));
    });
  }

  /* ---------- 7. Galería: oculta hasta que haya fotografías reales (SHOW_GALLERY en config.js) ---------- */
  function initGallery() {
    var gallery = document.getElementById("galeria");
    if (gallery && cfg.SHOW_GALLERY === true) gallery.hidden = false;
  }

  /* ---------- 8. Datos estructurados: se completan con la web y el teléfono cuando están definidos ---------- */
  function initStructuredData() {
    var node = document.getElementById("ld-negocio");
    if (!node) return;
    try {
      var data = JSON.parse(node.textContent);
      if (!isPending(cfg.SITE_URL)) {
        var siteBase = cfg.SITE_URL.replace(/\/+$/, "");
        data.url = siteBase + (isEn ? "/en/" : isCa ? "/ca/" : "/");
        data.logo = siteBase + "/assets/logo-oficial.png";
        data.image = siteBase + "/assets/og-image.jpg";
      }
      if (!isPending(cfg.PHONE)) {
        data.telephone = (cfg.PHONE.trim().charAt(0) === "+" ? "+" : "") + digits(cfg.PHONE);
      }
      node.textContent = JSON.stringify(data);
    } catch (e) { /* si algo falla se queda el bloque original, que ya es válido */ }
  }

  /* ---------- 9. Aviso legal y de cookies: se muestra hasta que el visitante pulsa Aceptar ---------- */
  function initNotice() {
    var KEY = "saneta-aviso-aceptado";
    try {
      if (window.localStorage.getItem(KEY) === "1") return;
    } catch (e) { /* sin almacenamiento: se muestra el aviso en cada visita */ }

    var box = document.createElement("section");
    box.className = "notice";
    box.setAttribute("aria-label", TEXT.noticeLabel);
    box.innerHTML = "<p>" + TEXT.notice(base) + "</p>" +
      '<button class="btn btn-primary btn-small" type="button">' + TEXT.accept + "</button>";
    document.body.appendChild(box);

    box.querySelector("button").addEventListener("click", function () {
      try { window.localStorage.setItem(KEY, "1"); } catch (e) { /* no pasa nada */ }
      box.remove();
    });
  }

  applyConfig();
  initStructuredData();
  initGallery();
  initNotice();
  initHeader();
  initActiveNav();
  initReveal();
  initTestimonials();
  initForm();
})();
