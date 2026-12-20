const telefono = "+57 324 310 3764";
const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const chat = (mensaje) =>
  "https://wa.me/" +
  telefono.replace(/\D/g, "") +
  "?text=" +
  encodeURIComponent(mensaje);
$(".number b").textContent = telefono;
all("[data-wa]").forEach((a) => {
  a.href = chat(
    "Hola, H & G. Quisiera solicitar una cotización para " +
      (a.dataset.wa || "mi proyecto") +
      ".",
  );
  a.target = "_blank";
  a.rel = "noopener noreferrer";
});
$("form").onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  for (const [key, value] of data) {
    if (!value.trim()) {
      const field = e.target.elements[key];
      field.value = "";
      field.reportValidity();
      return;
    }
  }
  window.open(
    chat(`Hola, H & G. Soy ${data.get("nombre").trim()} y quisiera una cotización.
Servicio: ${data.get("servicio")}
Ubicación: ${data.get("ubicacion").trim()}
Trabajo: ${data.get("descripcion").trim()}`),
    "_blank",
    "noopener,noreferrer",
  );
};

const header = $("header"),
  menu = $("#menu"),
  links = all("nav a");
function toggle(open) {
  header.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggle(!header.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
header.addEventListener("focusout", (e) => {
  if (!header.contains(e.relatedTarget)) toggle(false);
});
function update() {
  header.classList.toggle("solid", scrollY > 32);
  const current = links
    .filter((a) => $(a.hash).getBoundingClientRect().top <= 110)
    .pop();
  links.forEach((a) => {
    if (a === current) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", update, { passive: true });
update();

const slides = ["interior", "sala", "escalera"];
let index = 0;
all(".controls button").forEach(
  (button, i) =>
    (button.onclick = () => {
      index = (index + (i ? 1 : -1) + slides.length) % slides.length;
      const photo = new Image();
      const name = slides[index];
      photo.alt = "";
      photo.onload = () => {
        if (name !== slides[index]) return;
        $(".back").replaceChildren(photo);
        $("output").value = "0" + (index + 1);
        $(".track").style.setProperty("--offset", index * 100 + "%");
      };
      photo.src = "img/" + name + (innerWidth < 700 ? "-sm" : "") + ".webp";
    }),
);

const ejemplos = [
  {
    servicio: "Pintura",
    titulo: "Muros en tonos cálidos",
    descripcion: "El tono arena de los muros recoge la luz lateral de la sala.",
    foto: "img/sala.webp",
  },
  {
    servicio: "Drywall",
    titulo: "Cielo raso continuo",
    descripcion:
      "Un plano blanco conecta la sala y la cocina e integra los puntos de luz.",
    foto: "img/interior.webp",
  },
  {
    servicio: "Estucos",
    titulo: "Textura de piedra",
    descripcion:
      "Una referencia de color y textura para un muro de acento junto a la escalera.",
    foto: "img/escalera.webp",
  },
];
const items = proyectos.length ? proyectos : ejemplos;
$("#notice").hidden = !!proyectos.length;
const modal = $("dialog"),
  compare = $("#compare");
function expand(item) {
  let before = false;
  function show() {
    $("dialog img").src = before ? item.antes : item.foto;
    $("dialog img").alt =
      item.titulo + (item.antes ? (before ? " antes" : " después") : "");
    $("#title").textContent =
      item.titulo + (item.antes ? (before ? " · Antes" : " · Después") : "");
    compare.textContent = before ? "Ver después" : "Ver antes";
  }
  compare.hidden = !item.antes;
  compare.onclick = () => {
    before = !before;
    show();
  };
  $("dialog p").textContent =
    (proyectos.length ? "" : "Referencia de Unsplash. ") + item.descripcion;
  show();
  modal.showModal();
}
$(".close").onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
function filter(service) {
  all("#filters button").forEach((b) =>
    b.setAttribute("aria-pressed", b.textContent === service),
  );
  $("#gallery").replaceChildren();
  items
    .filter((item) => service === "Todos" || item.servicio === service)
    .forEach((item) => {
      const button = document.createElement("button");
      button.innerHTML =
        '<span class="photo"><img loading="lazy" alt=""></span><h3></h3>';
      button.querySelector("img").src = item.foto;
      button.querySelector("h3").textContent = item.titulo;
      button.onclick = () => expand(item);
      $("#gallery").append(button);
    });
}
for (const service of new Set([
  "Todos",
  ...items.map((item) => item.servicio),
])) {
  const btn = document.createElement("button");
  btn.textContent = service;
  btn.onclick = () => filter(service);
  $("#filters").append(btn);
}
filter("Todos");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        observer.unobserve(entry.target);
      }
    }),
  );
  all("article,#gallery,#nosotros .photo,ol,form").forEach((el) =>
    observer.observe(el),
  );
}
