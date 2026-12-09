// Navegación entre vistas dentro del mismo documento, sin recargar la página.
const viewIds = ["inicio", "sobre-mi", "formacion", "practicas", "servicios", "contacto"];
const views = viewIds.map((id) => document.getElementById(id)).filter(Boolean);
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");

function getCurrentView() {
  const requested = window.location.hash.slice(1);
  return viewIds.includes(requested) ? requested : "inicio";
}

function goBack() {
  if (window.history.state && window.history.state.view) window.history.back();
  else navigateTo("inicio");
}

function showView(viewId) {
  const targetId = viewIds.includes(viewId) ? viewId : "inicio";
  views.forEach((view) => {
    const active = view.id === targetId;
    view.hidden = !active;
    view.classList.toggle("is-active", active);
    view.setAttribute("aria-hidden", String(!active));
    const oldBack = view.querySelector(".back-navigation");
    if (oldBack) oldBack.remove();
    if (active && targetId !== "inicio") {
      const back = document.createElement("button");
      back.type = "button";
      back.className = "back-navigation";
      back.innerHTML = '<span aria-hidden="true">←</span><span>Volver</span>';
      back.setAttribute("aria-label", "Volver a la página anterior");
      back.addEventListener("click", goBack);
      const container = view.querySelector(".container");
      if (container) container.prepend(back);
    }
  });
  if (navLinks) {
    navLinks.querySelectorAll("a").forEach((link) => {
      const id = (link.getAttribute("href") || "").slice(1);
      if (id === targetId) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    navLinks.classList.remove("open");
  }
  if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "auto" });
}

function navigateTo(viewId) {
  const targetId = viewIds.includes(viewId) ? viewId : "inicio";
  if (window.location.hash !== `#${targetId}`) {
    window.history.pushState({ view: targetId }, "", `#${targetId}`);
  }
  showView(targetId);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href").slice(1);
    if (!viewIds.includes(id)) return;
    event.preventDefault();
    navigateTo(id);
  });
});
window.addEventListener("popstate", () => showView(getCurrentView()));
window.addEventListener("hashchange", () => showView(getCurrentView()));

// Menú adaptable para móviles.
if (menuToggle && navLinks) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
}

// Año del pie de página.
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Filtros de prácticas.
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((btn) => btn.classList.toggle("active", btn === button));
    projectCards.forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// Copiar correo.
const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = "hazelbarahona320@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "¡Copiado!";
      window.setTimeout(() => { copyEmailBtn.textContent = "Copiar"; }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Carga la vista inicial o la indicada en el enlace.
showView(getCurrentView());
