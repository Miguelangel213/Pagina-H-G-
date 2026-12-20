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
      button.innerHTML = '<span class="photo"><img alt=""></span><h3></h3>';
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

$("#about").onclick = () => $("#story").showModal();
$("#quote").onclick = () => $("#form").showModal();
all(".close").forEach((b) => (b.onclick = () => b.closest("dialog").close()));
$("header a").setAttribute("aria-label", "WhatsApp");
all(".btn:not(form button)").forEach((b) =>
  b.insertAdjacentHTML(
    "beforeend",
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  ),
);
const root = document.documentElement,
  sections = all("section"),
  words = sections.map((s) => s.querySelector(".giant")),
  hero = all("section:first-child .can");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let pos = 0,
  idx = 0,
  S = 1,
  enabled = false,
  started = false;
const px = (n) => n + "px";
const style = (el, props) => Object.assign(el.style, props);
function render() {
  $("#track").style.transform =
    "translate3d(0," + px(-pos * innerHeight) + ",0)";
  hero.forEach(
    (el) =>
      (el.style.translate = "0 " + px(-0.82 * Math.min(1, pos) * innerHeight)),
  );
}
const crops = [
  [340, 2, "#c88f6f"],
  [909, 2, "#d58767"],
  [343, 625, "#715849"],
  [909, 625, "#ccbbaa"],
];
function layout() {
  const W = innerWidth,
    H = innerHeight,
    P = W / H < 1.05 || W < 820,
    short = P && H <= 540;
  root.classList.toggle("port", P);
  const X = W / (P ? 390 : 1440),
    Y = H / (P ? 844 : 810);
  S = Math.min(X, Y);
  sections.forEach((s) => (s.style.height = px(H)));
  const coords = short
    ? [
        [350, 300, 135],
        [285, 580, 155],
        [346, 760, 152],
        [275, 805, 140],
        [352, 220, 130],
        [325, 640, 180],
        [310, 470, 175],
        [366, 305, 110],
      ]
    : P
      ? [
          [246, 163, 83],
          [326, 336, 118],
          [144, 224, 112],
          [76, 357, 134],
          [302, 148, 104],
          [168, 298, 155],
          [204, 355, 165],
          [332, 210, 80],
        ]
      : [
          [1060, 253, 182],
          [1227, 615, 241],
          [866, 434, 217],
          [692, 776, 272],
          [1140, 118, 189],
          [510, 566, 324],
          [954, 425, 242],
          [1200, 314, 150],
        ];
  all(".can,.line").forEach((el, i) => {
    const [cx, by, size] = coords[i],
      w = size * S,
      h = i < 6 ? w * 619 / 508 : w * 610 / 426,
      top = by * Y - h;
    style(el, {
      left: px(cx * X - w / 2),
      top: px(top),
      width: px(w),
      height: px(h),
    });
    el.style.setProperty("--ft", px(3000 - top + 58 * Y));
    if (i < 6) {
      const [x, y, color] = crops[[3, 1, 2, 0, 3, 0][i]],
        k = w / 508;
      style(el, {
        backgroundSize: px(1254 * k),
        backgroundPosition: px(-(x - 254) * k) + " " + px(-y * k),
        filter: i === 4 ? "blur(" + px(14 * S) + ")" : "none",
      });
      el.style.setProperty("--cord", color);
    } else {
      el.innerHTML =
        '<svg viewBox="0 0 426 610" fill="none" stroke="currentColor" stroke-width="' +
        (1.6 * 426) / w +
        '"><path d="M10 250C10 -70 416 -70 416 250M25 217V554C25 616 401 616 401 554V217M25 542C25 604 401 604 401 542"/><ellipse cx="213" cy="217" rx="190" ry="50"/><ellipse cx="213" cy="217" rx="179" ry="42"/><circle cx="15" cy="250" r="12"/><circle cx="411" cy="250" r="12"/></svg>';
    }
  });
  const boxes = short
    ? [[17, 286, 168], [16, 799, 213], null, [16, 774, 227]]
    : P
      ? [[15, 518, 352], [13, 755, 361], null, [13, 730, 361]]
      : [[45, 447, 700], [36, 776, 1030], null, [44, 733, 1130]];
  words.forEach((el, j) => {
    if (!el) return;
    const [x, base, width] = boxes[j],
      word = el.dataset.word;
    const ghost = document.createElement("span");
    ghost.className = "ghost";
    ghost.textContent = word;
    el.replaceChildren(ghost);
    el.style.fontSize = "100px";
    const f = (100 * width * X) / ghost.offsetWidth;
    const sy = Math.min(1, ((j === 0 ? (P ? 0.225 : 0.41) : 0.28) * H) / f);
    style(el, {
      fontSize: px(f),
      left: px(x * X),
      top: px(base * Y - f * 1.05),
      transformOrigin: "0 " + px(f * 1.05),
      scale: "1 " + sy,
    });
    const sw = Math.max(6, 26 * S);
    let seed = word.length * 7 + word.charCodeAt(0);
    for (let i = 0; i < Math.ceil((width * X) / sw) + 1; i++) {
      const strip = document.createElement("div"),
        span = document.createElement("span");
      strip.className = "strip";
      strip.setAttribute("aria-hidden", "true");
      style(strip, { left: px(i * sw), width: px(sw + 0.6) });
      span.textContent = word;
      span.style.left = px(-i * sw);
      span.r = (seed = (seed * 9301 + 49297) % 233280) / 233280;
      if (j !== idx) span.style.transform = out(j > idx ? 1 : -1);
      strip.append(span);
      el.append(strip);
    }
  });
  render();
}
const out = (dir) => "translateY(" + dir * 105 + "%)";
const ease = "cubic-bezier(.2,.7,.3,1)";
function animate(el, from, to, duration, delay, easing = ease) {
  el.getAnimations().forEach((a) => a.cancel());
  if (!motion.matches)
    el.animate([from, to], { duration, delay, easing, fill: "backwards" });
}
function strips(el, incoming, dir, delay) {
  el?.querySelectorAll(".strip span").forEach((span) => {
    const a = { transform: "none" },
      b = { transform: out(dir) };
    span.style.transform = incoming ? "none" : out(dir);
    animate(
      span,
      incoming ? b : a,
      incoming ? a : b,
      330,
      delay + 260 * span.r,
      incoming ? "cubic-bezier(.22,.8,.3,1)" : "cubic-bezier(.6,0,.8,.4)",
    );
  });
}
function sync() {
  sections.forEach((s, i) => (s.inert = idx !== i));
  $("footer span").textContent = "0" + (idx + 1) + " / 04";
  $("#prev").disabled = !idx;
  $("#next").disabled = idx === 3;
  all("nav [data-to]").forEach((b) => {
    if (+b.dataset.to === idx) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
}
function start() {
  if (started) return;
  started = true;
  layout();
  sync();
  root.classList.add("ready");
  if (motion.matches) {
    enabled = true;
    return;
  }
  const el = words[0],
    cx = innerWidth / 2 - el.offsetLeft - (el.offsetWidth * 0.345) / 2;
  strips(el, true, 1, 200);
  animate(
    el,
    { transform: "translateX(" + px(cx) + ") scale(.345)" },
    { transform: "none" },
    1600,
    1600,
    "cubic-bezier(.65,0,.35,1)",
  );
  all("header,footer,.copy button").forEach((e) =>
    animate(e, { opacity: 0 }, { opacity: 1 }, 300, 1600, "linear"),
  );
  [0, 2, 1, 3].forEach((n, i) =>
    animate(
      hero[n],
      {
        transform:
          "translateY(" +
          px(-hero[n].getBoundingClientRect().bottom - 40) +
          ")",
      },
      { transform: "none" },
      850,
      2000 + i * 200,
      "cubic-bezier(.33,1,.68,1)",
    ),
  );
  all(".copy h2,.copy p").forEach((e) =>
    animate(
      e,
      { opacity: 0, transform: "translateY(10px)" },
      { opacity: 1, transform: "none" },
      400,
      2200,
    ),
  );
  setTimeout(() => (enabled = true), 3300);
}
Promise.allSettled([
  document.fonts.load("800 100px Tight"),
  document.fonts.load("400 16px Inter"),
  document.fonts.load("700 16px Inter"),
]).then(start);
setTimeout(() => {
  start();
  enabled = true;
  root.classList.add("ready");
}, 6000);
let resize;
addEventListener("resize", () => {
  clearTimeout(resize);
  resize = setTimeout(() => {
    if (started) layout();
  }, 80);
});
let frame;
function go(to) {
  if (to < 0 || to > 3 || to === idx) return;
  const from = pos,
    dir = Math.sign(to - idx),
    time = performance.now();
  cancelAnimationFrame(frame);
  strips(words[idx], false, -dir, 400);
  strips(words[to], true, dir, 1100);
  idx = to;
  sync();
  if (idx === 1 && dir > 0)
    animate(
      words[1],
      { transform: "translateY(10vh)" },
      { transform: "none" },
      2400,
      900,
    );
  if (idx === 2)
    all("#gallery button").forEach((el, i) =>
      animate(
        el,
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
        420,
        1000 + 100 * Math.min(i, 5),
      ),
    );
  function tick(now) {
    const t = motion.matches
      ? 1
      : Math.min(1, Math.max(0, (now - time) / 1600));
    pos =
      from + (to - from) * (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
    render();
    if (t < 1) frame = requestAnimationFrame(tick);
  }
  tick(time);
}
let lastStep = -Infinity,
  pending = 0,
  timer;
function step(dir) {
  if (!enabled || $("dialog[open]")) return;
  const now = performance.now(),
    wait = 1650 - (now - lastStep);
  if (wait > 0) {
    if (!pending) {
      pending = dir;
      timer = setTimeout(() => {
        const d = pending;
        pending = 0;
        step(d);
      }, Math.ceil(wait));
    }
    return;
  }
  if (idx + dir < 0 || idx + dir > 3) return;
  lastStep = now;
  go(idx + dir);
}
all("[data-to]").forEach(
  (b) =>
    (b.onclick = () => {
      clearTimeout(timer);
      pending = 0;
      if (!enabled) {
        document.getAnimations().forEach((a) => a.finish());
        enabled = true;
      }
      go(+b.dataset.to);
      lastStep = performance.now();
    }),
);
$("#prev").onclick = () => step(-1);
$("#next").onclick = () => step(1);
let historyD = [],
  armed = true,
  lastEvt = -Infinity;
addEventListener(
  "wheel",
  (e) => {
    if ($("dialog[open]") || e.ctrlKey) return;
    if (e.target.closest("#gallery") && Math.abs(e.deltaX) > Math.abs(e.deltaY))
      return;
    e.preventDefault();
    let d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    d *= e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1;
    const a = Math.abs(d),
      now = performance.now(),
      gap = now - lastEvt;
    lastEvt = now;
    if (a < 1) return;
    if (gap > 180) {
      historyD = [];
      armed = true;
    }
    const prev = historyD.slice(-4),
      avg = prev.reduce((s, x) => s + x, 0) / prev.length;
    historyD.push(a);
    historyD = historyD.slice(-8);
    if (prev.length && a < prev.at(-1) * 0.97) armed = true;
    const impulse = armed && (!prev.length || a > avg * 1.35 + 2);
    if (impulse) armed = false;
    if (
      impulse ||
      (prev.length >= 2 && a >= avg * 0.98 && a >= 8 && now - lastStep >= 1650)
    )
      step(Math.sign(d));
  },
  { passive: false },
);
addEventListener("keydown", (e) => {
  if ($("dialog[open]") || e.altKey || e.metaKey || e.ctrlKey) return;
  const dir = ["ArrowDown", "PageDown", " "].includes(e.key)
    ? 1
    : ["ArrowUp", "PageUp"].includes(e.key)
      ? -1
      : 0;
  if (dir) {
    e.preventDefault();
    if (!e.repeat) step(dir);
  }
});
let touch;
addEventListener("touchstart", (e) => (touch = e.touches[0]), {
  passive: true,
});
addEventListener(
  "touchmove",
  (e) => {
    if (!touch || $("dialog[open]") || e.touches.length !== 1) return;
    const dy = touch.clientY - e.touches[0].clientY;
    if (Math.abs(touch.clientX - e.touches[0].clientX) > Math.abs(dy)) return;
    if (e.cancelable) e.preventDefault();
    if (Math.abs(dy) > 40) {
      step(Math.sign(dy));
      touch = null;
    }
  },
  { passive: false },
);
