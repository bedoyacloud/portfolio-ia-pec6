// Portfolio · interacciones: menú móvil, modo claro/oscuro, filtros de proyectos y formulario

// Menú móvil
const botonMenu = document.querySelector(".boton-menu");
const menu = document.querySelector(".menu");
botonMenu?.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  botonMenu.setAttribute("aria-expanded", abierto);
  botonMenu.textContent = abierto ? "✕" : "☰";
});

// Modo claro / oscuro (se recuerda en el navegador)
const raiz = document.documentElement;
const botonTema = document.querySelector(".tema");
try {
  const guardado = localStorage.getItem("cb-tema");
  if (guardado) raiz.dataset.tema = guardado;
} catch (e) {}
function pintarIconoTema() {
  if (botonTema) botonTema.textContent = raiz.dataset.tema === "claro" ? "☾" : "☀";
}
pintarIconoTema();
botonTema?.addEventListener("click", () => {
  raiz.dataset.tema = raiz.dataset.tema === "claro" ? "oscuro" : "claro";
  try { localStorage.setItem("cb-tema", raiz.dataset.tema); } catch (e) {}
  pintarIconoTema();
});

// Filtros de proyectos
const chips = document.querySelectorAll(".chip");
const proyectos = document.querySelectorAll("[data-tipo]");
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("activo"));
    chip.classList.add("activo");
    const filtro = chip.dataset.filtro;
    proyectos.forEach((p) => {
      p.classList.toggle("oculto", filtro !== "todos" && p.dataset.tipo !== filtro);
    });
  });
});

// Formulario de contacto (validación en el navegador)
const form = document.querySelector("#form-contacto");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const aviso = form.querySelector(".aviso");
  const { nombre, email, mensaje } = form.elements;
  if (!nombre.value.trim() || !email.value.trim() || !mensaje.value.trim()) {
    aviso.textContent = "Completa nombre, email y mensaje, por favor.";
    aviso.className = "aviso error";
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
    aviso.textContent = "El email no parece válido.";
    aviso.className = "aviso error";
    return;
  }
  aviso.textContent = `¡Gracias, ${nombre.value.trim()}! Te escribo en menos de 24 horas.`;
  aviso.className = "aviso ok";
  form.reset();
});
