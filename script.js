// CALIFAI, interacciones mínimas
(function () {
  "use strict";

  // Año dinámico en el footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menú móvil
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    var cerrar = function (devolverFoco) {
      if (!menu.classList.contains("is-open")) return;
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      if (devolverFoco) toggle.focus();
    };

    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) cerrar(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" || e.key === "Esc") cerrar(true);
    });

    var escritorio = window.matchMedia("(min-width: 861px)");
    var alCambiar = function (e) { if (e.matches) cerrar(false); };
    if (escritorio.addEventListener) escritorio.addEventListener("change", alCambiar);
    else if (escritorio.addListener) escritorio.addListener(alCambiar);
  }

  // Sección activa en la subnavegación de las páginas largas.
  // Es mejora progresiva: sin JS o sin IntersectionObserver la barra sigue funcionando,
  // solo que ningún enlace se marca.
  var pagenav = document.querySelector(".pagenav");
  if (pagenav && "IntersectionObserver" in window) {
    var enlaces = {};
    var secciones = [];

    Array.prototype.forEach.call(pagenav.querySelectorAll('a[href^="#"]'), function (a) {
      var seccion = document.getElementById(a.getAttribute("href").slice(1));
      if (!seccion) return;
      enlaces[seccion.id] = a;
      secciones.push(seccion);
    });

    if (secciones.length) {
      var visibles = {};

      var marcar = function () {
        // De las secciones que se ven a la vez gana la primera en orden de documento,
        // que es la que el lector tiene arriba.
        var activa = null;
        for (var i = 0; i < secciones.length; i++) {
          if (visibles[secciones[i].id]) { activa = secciones[i].id; break; }
        }
        for (var id in enlaces) {
          if (id === activa) {
            enlaces[id].classList.add("is-current");
            enlaces[id].setAttribute("aria-current", "true");
          } else {
            enlaces[id].classList.remove("is-current");
            enlaces[id].removeAttribute("aria-current");
          }
        }
      };

      // El margen inferior recorta la zona de detección a la banda superior de la
      // ventana, justo debajo de las dos barras pegajosas.
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { visibles[e.target.id] = e.isIntersecting; });
        marcar();
      }, { rootMargin: "-140px 0px -65% 0px" });

      secciones.forEach(function (s) { spy.observe(s); });
    }
  }

  // Aparición al hacer scroll
  var reveals = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 5, 4) * 70) + "ms";
      io.observe(el);
    });
  }
})();
