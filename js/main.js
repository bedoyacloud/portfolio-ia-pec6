// =========================================================
// Portfolio · Carlos Bedoya · Interacciones con JavaScript
//
// Origen: primera versión generada con IA (Claude) en la PEC 3.
// Mejorado con IA en la PEC 6: el menú se cierra con Esc y al
// pulsar un enlace, los filtros indican su estado con aria-pressed
// y el acceso a localStorage va dentro de try/catch.
//
// 1. Menú móvil
// 2. Modo claro / oscuro
// 3. Filtros de proyectos
// 4. Validación del formulario de contacto
// 5. Año actual en el footer
// =========================================================

// ---------- 1. Menú móvil ----------
const botonMenu = document.querySelector(".header__menu-btn");
const menu = document.querySelector(".nav");

function cerrarMenu() {
  menu.classList.remove("nav--open");
  botonMenu.setAttribute("aria-expanded", "false");
  botonMenu.setAttribute("aria-label", "Abrir menú");
  botonMenu.textContent = "☰";
}

if (botonMenu && menu) {
  botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("nav--open");
    botonMenu.setAttribute("aria-expanded", String(abierto));
    botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    botonMenu.textContent = abierto ? "✕" : "☰";
  });

  // Se cierra al elegir una página o al pulsar la tecla Esc
  menu.querySelectorAll(".nav__link").forEach((enlace) => {
    enlace.addEventListener("click", cerrarMenu);
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("nav--open")) {
      cerrarMenu();
      botonMenu.focus();
    }
  });
}

// ---------- 2. Modo claro / oscuro ----------
const raiz = document.documentElement;
const botonTema = document.querySelector(".header__theme");

function leerTema() {
  try {
    return localStorage.getItem("cb-tema");
  } catch (error) {
    return null; // navegación privada o almacenamiento bloqueado
  }
}

function guardarTema(tema) {
  try {
    localStorage.setItem("cb-tema", tema);
  } catch (error) {
    // si no se puede guardar, el tema solo dura en esta página
  }
}

function pintarBotonTema() {
  if (!botonTema) return;
  const claro = raiz.dataset.tema === "claro";
  botonTema.textContent = claro ? "☾" : "☀";
  botonTema.setAttribute("aria-label", claro ? "Activar modo oscuro" : "Activar modo claro");
}

const temaGuardado = leerTema();
if (temaGuardado) {
  raiz.dataset.tema = temaGuardado;
}
pintarBotonTema();

if (botonTema) {
  botonTema.addEventListener("click", () => {
    raiz.dataset.tema = raiz.dataset.tema === "claro" ? "oscuro" : "claro";
    guardarTema(raiz.dataset.tema);
    pintarBotonTema();
  });
}

// ---------- 3. Filtros de proyectos (solo en proyectos.html) ----------
const chips = document.querySelectorAll(".chip");
const proyectos = document.querySelectorAll("[data-tipo]");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((otro) => {
      otro.classList.remove("chip--active");
      otro.setAttribute("aria-pressed", "false");
    });
    chip.classList.add("chip--active");
    chip.setAttribute("aria-pressed", "true");

    const filtro = chip.dataset.filtro;
    proyectos.forEach((proyecto) => {
      const coincide = filtro === "todos" || proyecto.dataset.tipo === filtro;
      proyecto.classList.toggle("is-hidden", !coincide);
    });
  });
});

// ---------- 4. Formulario de contacto (solo en contacto.html) ----------
const formulario = document.querySelector("#form-contacto");

if (formulario) {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault(); // todavía no hay servidor que reciba el mensaje

    const aviso = formulario.querySelector(".form__message");
    const nombre = formulario.elements.nombre.value.trim();
    const email = formulario.elements.email.value.trim();
    const mensaje = formulario.elements.mensaje.value.trim();
    const emailValido = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);

    if (!nombre || !email || !mensaje) {
      aviso.textContent = "Completa nombre, email y mensaje, por favor.";
      aviso.className = "form__message form__message--error";
      return;
    }

    if (!emailValido) {
      aviso.textContent = "El email no parece válido.";
      aviso.className = "form__message form__message--error";
      return;
    }

    aviso.textContent = `¡Gracias, ${nombre}! Te escribo en menos de 24 horas.`;
    aviso.className = "form__message form__message--ok";
    formulario.reset();
  });
}

// ---------- 5. Año actual en el footer ----------
const anio = document.querySelector(".footer__year");
if (anio) {
  anio.textContent = new Date().getFullYear();
}
