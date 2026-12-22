{
// Shared parts: copied from the approved home page (design v1). Nothing on these pages sends data anywhere.
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => root.querySelectorAll(s);

// Mobile menu
const menuBtn = $(".menu-btn");
const menu = $("#menu");

// The header is transparent over the petrol band at the top, and over the open menu.
// It turns white once the page heading reaches it. Pages without a band keep a white header.
const header = $(".top");
const heading = $(".hero h1, .page-head h1");
const paintHeader = () => {
  const reached = !heading || (window.scrollY > 0 && heading.getBoundingClientRect().top < header.offsetHeight + 12);
  header.classList.toggle("clear", !reached || menu.classList.contains("open"));
};
window.addEventListener("scroll", paintHeader, { passive: true });
window.addEventListener("resize", paintHeader);
paintHeader();

const setMenu = (open) => {
  menu.classList.toggle("open", open);
  document.documentElement.classList.toggle("menu-open", open);
  $$("main, footer, .wa-float, .buybar").forEach((el) => { el.inert = open; });
  paintHeader();
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
});
matchMedia("(min-width: 1081px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

// WhatsApp, phone and map buttons show what will happen on the real site
const toast = $(".toast");
let toastTimer;
const showToast = (text, ms = 5000) => {
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, ms);
};
$$("[data-wa], [data-preview]").forEach((b) => b.addEventListener("click", () => {
  const text = b.dataset.preview || "Design preview: this will open a WhatsApp chat with [WhatsApp number].";
  showToast(text, text.length > 120 ? 9000 : 5000);
}));

// The floating WhatsApp button steps aside while one of the page's own WhatsApp buttons is on screen
const float = $(".wa-float");
if (float) {
  const inView = new Set();
  const watch = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
    float.classList.toggle("away", inView.size > 0);
  });
  $$("main [data-wa], footer [data-wa]").forEach((b) => watch.observe(b));
}

// Dates before today cannot be picked
const today = new Date();
const isoToday = [today.getFullYear(), today.getMonth() + 1, today.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
$$('input[type="date"]').forEach((d) => { d.min = isoToday; });

// Forms: required fields show a message under them. onValid runs when everything is filled in.
function showError(field, bad) {
  const err = document.getElementById(field.id + "-err");
  if (!err) return;
  err.hidden = !bad;
  if (bad) { field.setAttribute("aria-invalid", "true"); field.setAttribute("aria-describedby", err.id); }
  else { field.removeAttribute("aria-invalid"); field.removeAttribute("aria-describedby"); }
}
function setupForm(form, onValid) {
  if (!form) return;
  form.addEventListener("input", (e) => { if (e.target.required && e.target.value.trim()) showError(e.target, false); });
  form.addEventListener("change", (e) => { if (e.target.required && e.target.value.trim()) showError(e.target, false); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const required = [...form.querySelectorAll("[required]")].filter((f) => !f.closest("[hidden]"));
    const missing = required.filter((f) => !f.value.trim());
    required.forEach((f) => showError(f, missing.includes(f)));
    if (missing.length) { missing[0].focus(); return; }
    onValid(form);
  });
}

// Filter chips: each group narrows the list by one data attribute. "All" clears that group.
function setupFilters(bar) {
  if (!bar) return;
  const list = $(bar.dataset.filters);
  const items = [...list.querySelectorAll("[data-tags]")];
  const count = $("[data-count]", bar);
  const empty = $(bar.dataset.empty || "#none");
  const chosen = {};
  const apply = () => {
    let shown = 0;
    items.forEach((it) => {
      const tags = it.dataset.tags.split(" ");
      const ok = Object.values(chosen).every((v) => !v || tags.includes(v));
      it.hidden = !ok;
      if (ok) shown += 1;
    });
    list.classList.toggle("filtered", Object.values(chosen).some(Boolean));
    if (count) count.textContent = `${shown} ${shown === 1 ? count.dataset.one : count.dataset.many}`;
    if (empty) empty.hidden = shown > 0;
  };
  $$(".chip", bar).forEach((chip) => chip.addEventListener("click", () => {
    const group = chip.closest(".chips");
    $$(".chip", group).forEach((c) => c.setAttribute("aria-pressed", c === chip));
    chosen[group.dataset.group] = chip.dataset.value;
    apply();
  }));
  if (empty) $("button", empty)?.addEventListener("click", () => {
    $$(".chips", bar).forEach((g) => $$(".chip", g).forEach((c, i) => c.setAttribute("aria-pressed", i === 0)));
    Object.keys(chosen).forEach((k) => { chosen[k] = ""; });
    apply();
  });
  apply();
}
$$("[data-filters]").forEach(setupFilters);

// Photos that open larger
const box = $(".lightbox");
if (box) {
  $$("[data-full]").forEach((b) => b.addEventListener("click", () => {
    const img = $("img", b);
    $("img", box).src = b.dataset.full;
    $("img", box).alt = img.alt;
    $("p", box).textContent = img.alt;
    box.showModal();
  }));
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
}

// Page: product detail

// Gallery: thumbnails scroll the strip; the strip's position lights up the matching thumbnail and dot
const track = $(".g-track");
const thumbs = [...$$(".g-thumbs button")];
const dots = [...$$(".g-dots span")];
const showSlide = (i) => {
  thumbs.forEach((t, n) => t.setAttribute("aria-pressed", n === i));
  dots.forEach((d, n) => d.classList.toggle("on", n === i));
};
thumbs.forEach((t, i) => t.addEventListener("click", () => track.scrollTo({ left: i * track.clientWidth })));
let slideTimer;
track.addEventListener("scroll", () => {
  clearTimeout(slideTimer);
  slideTimer = setTimeout(() => showSlide(Math.round(track.scrollLeft / track.clientWidth)), 60);
}, { passive: true });

// Choices
const form = $("#pd-form");
const text = $("#pd-text");
const textField = $("#text-field");
const logoHint = $("#logo-hint");
const count = $("#pd-count");
const qty = $("#pd-qty");
const date = $("#pd-date");
const product = "Name-engraved steel bottle";

$$("[data-step]").forEach((b) => b.addEventListener("click", () => {
  qty.value = Math.max(1, Math.min(9999, (parseInt(qty.value, 10) || 1) + Number(b.dataset.step)));
  update();
}));

const niceDate = (v) => new Date(v + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// The WhatsApp buttons carry the message the real site would send, built from the choices.
// The quote buttons carry the same choices into the quote form.
function update() {
  const add = form.elements.add.value;
  const colour = form.elements.colour.value;
  const n = Math.max(1, parseInt(qty.value, 10) || 1);
  const words = text.value.trim();
  textField.hidden = add === "logo";
  logoHint.hidden = add === "name";
  count.textContent = `${text.value.length} of 20 letters`;
  $("#pd-colour").textContent = colour;

  let what = `${n} × ${product.toLowerCase()} in ${colour.toLowerCase()}`;
  if (add === "logo") what += ", with our logo";
  else if (add === "both") what += words ? `, with "${words}" and our logo` : ", with a name and our logo";
  else if (words) what += `, engraved with "${words}"`;
  else what += ", engraved with a name";
  if (date.value) what += `, needed by ${niceDate(date.value)}`;
  const message = `Design preview: this will open WhatsApp with [WhatsApp number] and this message: “Hi, I'd like ${what}.”`;
  $("#pd-wa").dataset.preview = message;
  $("#bar-wa").dataset.preview = message;

  const q = new URLSearchParams({ product, qty: n, colour });
  if (add !== "logo" && words) q.set("text", words);
  if (add !== "name") q.set("logo", "yes");
  if (date.value) q.set("date", date.value);
  $("#pd-quote").href = $("#bar-quote").href = `../quote/index.html?${q}`;
}
form.addEventListener("input", update);
form.addEventListener("change", update);
form.addEventListener("submit", (e) => e.preventDefault());
update();

// Phones: the bottom bar appears once the page's own buttons are out of sight, and not over the footer
const bar = $(".buybar");
const seen = new Set();
const barWatch = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
  bar.classList.toggle("away", seen.size > 0);
});
barWatch.observe($("#pd-actions"));
barWatch.observe($("footer"));
}
