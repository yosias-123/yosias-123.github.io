/* =========================================================
   José Yosias Samallani — Portfolio
   Vanilla JS: menú móvil, navbar dinámico, reveal on scroll,
   terminal animado, scroll suave, botón volver arriba.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  setYear();
  initMobileMenu();
  initNavbarOnScroll();
  initSmoothScroll();
  initRevealOnScroll();
  initBackToTop();
  initTerminalTyping();
});

/* Año dinámico en el footer */
function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* Menú móvil */
function initMobileMenu() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  menu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
    });
  });
}

/* Navbar con fondo al hacer scroll */
function initNavbarOnScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* Scroll suave para enlaces internos (fallback controlado por JS) */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });
}

/* Aparición de secciones al hacer scroll */
function initRevealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* Botón volver arriba */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      btn.classList.toggle("visible", window.scrollY > 500);
    },
    { passive: true }
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* Terminal animado en el hero: simula "whoami" mostrando el perfil */
function initTerminalTyping() {
  const body = document.getElementById("terminalBody");
  if (!body) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lines = [
    { key: "nombre", value: "José Yosias Samallani S." },
    { key: "rol", value: "Backend Developer Junior" },
    { key: "formación", value: "Ing. Software con IA — SENATI (6.º ciclo)" },
    { key: "stack", value: "PHP · Python · MySQL · Docker" },
    { key: "enfoque", value: "Backend · Bases de datos · IA" },
    { key: "ubicación", value: "Lima, Perú" },
  ];

  if (reduceMotion) {
    lines.forEach((line) => body.appendChild(buildLine(line)));
    return;
  }

  let i = 0;
  const typeNext = () => {
    if (i >= lines.length) return;
    body.appendChild(buildLine(lines[i]));
    i += 1;
    setTimeout(typeNext, 420);
  };
  setTimeout(typeNext, 500);
}

function buildLine({ key, value }) {
  const p = document.createElement("p");
  const keySpan = document.createElement("span");
  keySpan.className = "out-key";
  keySpan.textContent = `${key}: `;
  p.appendChild(keySpan);
  p.appendChild(document.createTextNode(value));
  return p;
}
