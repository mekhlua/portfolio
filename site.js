// Small line pictures from Lucide (ISC licence).
const PICTURES = {
 "Coffee grinder": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/></svg>",
 "Running shoes": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/></svg>",
 "Blender": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 14a2 2 0 0 0-1.963 1.615l-1.018 5.193A1 1 0 0 0 6 22h12a1 1 0 0 0 .981-1.192l-1.018-5.193A2 2 0 0 0 16 14z\"/><path d=\"m17 2-1 12\"/><path d=\"M8.006 14 7 2\"/><path d=\"M7.565 8.787A5 5 0 0 0 12 8a5 5 0 0 1 4.56-.75\"/><path d=\"M19 2H5a2 2 0 0 0-2 2v5a2 2 0 0 0 .688 1.5\"/><path d=\"M12 18h.01\"/></svg>",
 "Handbag": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z\"/><path d=\"M8 11V6a4 4 0 0 1 8 0v5\"/></svg>",
 "Used phone": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/></svg>"
};
const $ = (s, root = document) => root.querySelector(s);
const press = (group, button) => group.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === button));

// First screen: show the saved model output for the chosen post.
const reader = $(".reader"), postBox = $(".post"), found = reader.querySelectorAll(".found dd");
function showPost(post, animate) {
  postBox.replaceChildren(...post.parts.map(([text, kind]) => {
    if (!kind) return document.createTextNode(text);
    const mark = document.createElement("mark");
    mark.className = kind; mark.textContent = text;
    return mark;
  }));
  postBox.querySelectorAll("mark").forEach((m, i) => m.style.setProperty("--i", i));
  if (animate) reader.classList.add("sweep");
  $(".avatar", reader).innerHTML = PICTURES[post.name];
  found.forEach((dd, i) => { dd.textContent = post.english[i] ?? "Not found"; dd.parentElement.classList.toggle("none", !post.english[i]); });
  $(".note", reader).textContent = post.note || "This is my model's real output, saved so it loads instantly. The posts are made-up examples, translated by hand.";
}
const postChips = $(".chips", reader);
postChips.replaceChildren(...POSTS.map((post, i) => {
  const b = document.createElement("button");
  b.type = "button"; b.innerHTML = PICTURES[post.name] + post.name; b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => { press(postChips, b); reader.classList.remove("sweep"); void reader.offsetWidth; showPost(post, true); };
  return b;
}));
showPost(POSTS[0], false);
new IntersectionObserver((list, o) => list.forEach(e => { if (e.isIntersecting) { reader.classList.add("sweep"); o.disconnect(); } }), { threshold: .5 }).observe(reader);

// Chatbot: switch question, and open the complaint behind each number.
const chat = $(".chat");
chat.querySelectorAll(".chips button").forEach(b => b.onclick = () => {
  press($(".chips", chat), b);
  chat.querySelectorAll("[data-answer]").forEach(a => { a.hidden = a.dataset.answer !== b.dataset.ask; });
});
const source = $(".source", chat), cites = chat.querySelectorAll(".cite");
cites.forEach(c => c.onclick = () => {
  const open = c.getAttribute("aria-expanded") !== "true";
  cites.forEach(x => x.setAttribute("aria-expanded", x === c && open));
  source.hidden = !open;
  $("b", source).textContent = `Source ${c.textContent}: from a real complaint`;
  $("span", source).textContent = `“…${c.dataset.text}…”`;
});

// Customer model: saved predictions for each slider position.
const days = $("#days");
function showChance() {
  const d = +days.value, p = INACTIVITY[d];
  $("#days-out").textContent = d === 0 ? "today" : d === 1 ? "1 day ago" : `${d} days ago`;
  $("#chance").textContent = `${p}%`;
  $(".meter span").style.width = `${p}%`;
}
days.oninput = showChance; showChance();

const root = document.documentElement;

// Project filter.
const filter = $(".more .chips");
filter.querySelectorAll("button").forEach(b => b.onclick = () => {
  press(filter, b);
  document.querySelectorAll(".card").forEach(c => { c.hidden = b.dataset.f !== "all" && c.dataset.cat !== b.dataset.f; c.classList.add("in"); });
});

// Fade sections in as they arrive.
root.classList.add("js");
const seen = new IntersectionObserver(list => list.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); seen.unobserve(e.target);
  setTimeout(() => e.target.classList.add("done"), 900);
}), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach(e => seen.observe(e));

// First screen: dots. They make a turning ball and an Amharic word inside the ring, then
// fly out and draw one picture per About slide. They move away from the mouse.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const stage = $(".stage"), pin = $(".pin"), ring = $(".ring"), canvas = $("#dots"), ctx = canvas.getContext("2d");
const slides = [$(".hello"), ...document.querySelectorAll(".cap")];
const COLOURS = ["#2e9a5d", "#e9fff3", "#1f6a42", "#6fdca2"];
const CBE = [13, 15, 11, 15, 3, 14]; // share of unhappy CBE reviews per theme, same numbers as the table below
let W, H, dots = [], pictures = [], word = [], R, rx, ry, scene = -1, mouse = null, onScreen = true, before = 0, slow = 0;

function fromText(text, size, x, y, n) {
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.font = `800 ${size}px "Schibsted Grotesk", "Noto Sans Ethiopic"`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, x, y);
  const px = g.getImageData(0, 0, W, H).data, points = [];
  for (let b = 0; b < H; b += 2) for (let a = 0; a < W; a += 2) if (px[(b * W + a) * 4 + 3] > 128) points.push([a, b]);
  return Array.from({ length: n }, (_, i) => [...points[Math.random() * points.length | 0] ?? [x, y], i % 5 ? i % 2 ? 0 : 3 : 1]);
}
const spread = () => (Math.random() + Math.random() + Math.random() + Math.random() - 2) / 1.2;

// The name: every letter is its own piece, so it can wave and jump away from the mouse.
const hi = $(".hi"), nameBox = $(".name"), roles = $(".roles");
let letters = [];
const split = (text, from = 0) => [...text].map((c, i) => {
  const outer = document.createElement("i"), inner = document.createElement("b");
  inner.textContent = c; inner.style.setProperty("--i", from + i); outer.append(inner); return outer;
});
function measure() {
  letters = [...document.querySelectorAll("h1 i")].map(e => ({ e, x: e.offsetLeft + e.offsetWidth / 2, y: e.offsetTop + e.offsetHeight / 2, up: 0 }));
}
function wave(t) {
  letters.forEach((l, i) => {
    const near = mouse ? Math.max(0, 1 - Math.hypot(l.x - mouse.x, l.y - mouse.y) / 130) : 0;
    l.up += (near - l.up) * .16;
    const s = Math.sin(t / 520 - i * .5);
    l.e.style.transform = `translateY(${(s * .045 - l.up * .26).toFixed(3)}em) rotate(${(s * 1.6 + l.up * (i % 2 ? 9 : -9)).toFixed(2)}deg)`;
  });
}
if (!still) {
  $("h1").setAttribute("aria-label", "Hi, I'm Mekhluqat Abdulwehab");
  hi.replaceChildren(...split(hi.textContent));
  let count = 5;
  nameBox.replaceChildren(...nameBox.textContent.split(" ").map(word => {
    const line = document.createElement("span"), parts = split(word, count); count += word.length;
    parts.forEach((p, i) => { p.style.color = `color-mix(in srgb, #7fe0ae, #2e9a5d ${Math.round(i / (parts.length - 1) * 100)}%)`; });
    line.append(...parts); return line;
  }));
  const GREETINGS = ["Hi, I'm", "Selam, I'm", "ሰላም, I'm"]; let g = 0;
  setInterval(() => { if (scene || document.hidden) return; hi.replaceChildren(...split(GREETINGS[g = (g + 1) % 3])); measure(); }, 4000);

  // Job titles type themselves one after another.
  const TITLES = roles.textContent.split(" | "); let title = 0, shown = 0, step = 1;
  roles.setAttribute("aria-label", TITLES.join(", ")); roles.setAttribute("role", "text"); roles.classList.add("typed"); 
  (function type() {
    let wait = step < 0 ? 35 : 75;
    shown += step;
    if (shown === 0) { title = (title + 1) % TITLES.length; step = 1; }
    if (step > 0 && shown === TITLES[title].length) { step = -1; wait = 1900; }
    roles.textContent = TITLES[title].slice(0, shown) || "\u200b";
    setTimeout(type, wait);
  })();
}

function build() {
  W = pin.clientWidth; H = pin.clientHeight;
  const d = Math.min(devicePixelRatio, 2), n = W < 700 ? 1500 : 3000, k = Math.min(W, 1200);
  canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  measure();
  R = ring.offsetWidth / 2; rx = ring.offsetLeft + R; ry = ring.offsetTop + R;
  word = fromText("ሰላም", R * .62, rx, ry, n);
  const room = slides.map(s => $(".pill", s).offsetTop - 18); // height free above the text
  const title = $(".about-title"), under = title.offsetTop + title.offsetHeight; // pictures start below the About heading
  const top = Math.max(...CBE), wide = k * .8 / CBE.length;
  pictures = [null,
    fromText("NLP", Math.min((room[1] - under) * .95, k * .36), W / 2, under + (room[1] - under) * .52, n),
    Array.from({ length: n }, (_, i) => { const [x, y, c] = [[-.24, .4, 0], [0, .64, 3], [.24, .34, 1]][i % 3]; return [W / 2 + x * k + spread() * k * .13, Math.min(room[2], room[2] * y + spread() * room[2] * .2), c]; }),
    Array.from({ length: n }, (_, i) => { const b = i % CBE.length; return [W / 2 + (b - (CBE.length - 1) / 2) * wide + (Math.random() - .5) * wide * .75, room[3] - Math.random() * CBE[b] / top * room[3] * .82, b === 1 ? 1 : i % 2 ? 0 : 3]; }),
    Array.from({ length: n }, (_, i) => {
      const a = i % 11 / 11 * Math.PI * 2, h = room[4], cy = h * .52, px = Math.cos(a) * Math.min(k * .4, h * .7), py = Math.sin(a) * h * .4;
      if (i % 4 === 0) { const t = Math.random(); return [W / 2 + px * t, cy + py * t, 2]; }
      const middle = i % 4 === 1, r = Math.sqrt(Math.random()) * h * (middle ? .12 : .045), u = Math.random() * 7;
      return [W / 2 + (middle ? 0 : px) + Math.cos(u) * r, cy + (middle ? 0 : py) + Math.sin(u) * r, middle ? 3 : i % 11 % 3 ? 0 : 1];
    })];
  pictures = pictures.map((p, i) => i < 2 ? p : p.map(([x, y, c]) => [x, under + y * (1 - under / room[i]), c]));
  if (dots.length !== n) dots = Array.from({ length: n }, (_, i) => {
    const y = 1 - 2 * (i + .5) / n, a = i * 2.39996; // even spacing on a ball
    return { x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, pull: .02 + Math.random() * .03, size: W < 700 ? .9 + Math.random() * .6 : 1.2 + Math.random(), by: y, br: Math.sqrt(1 - y * y), ba: a };
  });
}
function target(i, t) {
  if (scene) return pictures[scene][i];
  if (!still && t % 11000 > 7000) return word[i];
  const d = dots[i], a = d.ba + t / 3800, z = Math.sin(a) * d.br;
  return [rx + Math.cos(a) * d.br * R * .74, ry + d.by * R * .74, z > .55 ? 1 : z > 0 ? 3 : z > -.5 ? 0 : 2];
}

// About slides: they change by themselves. On a phone a swipe also moves them.
const STAY = still ? 3000 : 2000; // milliseconds each slide stays (longer for people who turn motion off)
let pick = 1, since = 0;
function choose(n) {
  pick = (n + slides.length - 2) % (slides.length - 1) + 1;
  since = performance.now();
  if (still) draw(0);
}
function play(t) {
  if (!scene || t - before > 400) since = t; // start counting when About is on the screen
  if (t - since > STAY) choose(pick + 1);
}
if (still) setInterval(() => { if (scene && onScreen && !document.hidden) choose(pick + 1); }, STAY);
let touch = null;
pin.addEventListener("touchstart", e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
pin.addEventListener("touchend", e => {
  if (!touch || !scene) return;
  const a = e.changedTouches[0].clientX - touch.clientX, b = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(a) > 45 && Math.abs(a) > Math.abs(b) * 1.5) choose(pick + (a < 0 ? 1 : -1));
}, { passive: true });

function draw(t) {
  const now = scrollY / (stage.offsetHeight - H) < .5 ? 0 : pick;
  if (now !== scene) {
    scene = now; ring.classList.toggle("off", scene > 0); pin.classList.toggle("in-about", scene > 0);
    slides.forEach((s, i) => { s.classList.toggle("on", i === scene); s.inert = i !== scene; });
  }
  ctx.clearRect(0, 0, W, H);
  const groups = [[], [], [], []];
  dots.forEach((d, i) => {
    const [x, y, c] = target(i, still ? 0 : t);
    if (still) { d.x = x; d.y = y; } else {
      d.vx += (x - d.x) * d.pull; d.vy += (y - d.y) * d.pull;
      if (mouse) { const a = d.x - mouse.x, b = d.y - mouse.y, q = a * a + b * b; if (q < 9000) { const f = (9000 - q) / 9000 * 4 / Math.sqrt(q + 1); d.vx += a * f; d.vy += b * f; } }
      d.x += d.vx *= .82; d.y += d.vy *= .82;
    }
    groups[c].push(d);
  });
  groups.forEach((g, c) => { ctx.fillStyle = COLOURS[c]; ctx.beginPath(); for (const d of g) { ctx.moveTo(d.x + d.size, d.y); ctx.arc(d.x, d.y, d.size, 0, 7); } ctx.fill(); });
}
function frame(t) {
  if (onScreen) {
    draw(t); play(t);
    if (!scene) wave(t);
    slow = t - before > 40 && t - before < 400 ? slow + 1 : Math.max(0, slow - 1); // on a slow computer, use fewer dots
    if (slow > 40 && dots.length > 900) { dots = dots.filter((_, i) => i % 3); slow = 0; }
  } else since = t;
  before = t; requestAnimationFrame(frame);
}
pin.onpointermove = e => { const r = pin.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; };
pin.onpointerleave = pin.onpointerup = pin.onpointercancel = () => { mouse = null; };
new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }).observe(stage);
Promise.allSettled([document.fonts.load('800 80px "Noto Sans Ethiopic"', "ሰላም"), document.fonts.load('800 80px "Schibsted Grotesk"', "NLP")]).then(() => {
  build(); draw(0);
  new ResizeObserver(() => { build(); if (still) draw(0); }).observe(pin);
  if (still) addEventListener("scroll", () => draw(0), { passive: true }); else requestAnimationFrame(frame);
});

// The experience line fills as you scroll past it.
const path = $(".path"), fill = $(".line i");
const grow = () => {
  const r = path.getBoundingClientRect();
  fill.style.transform = `scaleY(${Math.min(1, Math.max(0, (innerHeight * .62 - r.top) / r.height))})`;
};
addEventListener("scroll", grow, { passive: true }); grow();
