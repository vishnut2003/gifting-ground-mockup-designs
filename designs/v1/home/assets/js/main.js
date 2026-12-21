// Gifting Ground, home page design v1. Nothing on this page sends data anywhere.
{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  // Mobile menu
  const menuBtn = $(".menu-btn");
  const menu = $("#menu");

  // The header is transparent over the hero and over the open menu, and white once the heading reaches it
  const header = $(".top");
  const heading = $(".hero h1");
  const paintHeader = () => {
    const reached = window.scrollY > 0 && heading.getBoundingClientRect().top < header.offsetHeight + 12;
    header.classList.toggle("clear", !reached || menu.classList.contains("open"));
  };
  window.addEventListener("scroll", paintHeader, { passive: true });
  window.addEventListener("resize", paintHeader);
  paintHeader();

  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    document.documentElement.classList.toggle("menu-open", open);
    $$("main, footer, .wa-float").forEach((el) => { el.inert = open; });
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

  // WhatsApp buttons show what will happen on the real site
  const toast = $(".toast");
  let timer;
  $$("[data-wa]").forEach((b) => b.addEventListener("click", () => {
    toast.textContent = "Design preview: this will open a WhatsApp chat with [WhatsApp number].";
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { toast.hidden = true; }, 5000);
  }));

  // The floating WhatsApp button steps aside while one of the page's own WhatsApp buttons is on screen
  const float = $(".wa-float");
  const inView = new Set();
  const watch = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
    float.classList.toggle("away", inView.size > 0);
  });
  $$("main [data-wa], footer [data-wa]").forEach((b) => watch.observe(b));

  // Choosing a product or set fills in the quote form
  const product = $("#q-product");
  $$("[data-pick]").forEach((a) => a.addEventListener("click", () => {
    product.value = a.dataset.pick;
    showError(product, false);
  }));

  // Hero: a name in "In this set" and its item in the photo light up together
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = $$("[data-item]");
  const light = (name) => items.forEach((el) => el.classList.toggle("on", el.dataset.item === name));
  let tour;
  const point = (name) => { clearInterval(tour); light(name); };
  items.forEach((el) => {
    el.addEventListener("pointerenter", () => point(el.dataset.item));
    el.addEventListener("focus", () => point(el.dataset.item));
    el.addEventListener("pointerleave", () => point(""));
    el.addEventListener("blur", () => point(""));
  });

  if (!still) {
    // Show each item once after the page opens, then stop
    const names = [...$$(".in-set a")].map((a) => a.dataset.item);
    let n = -2;
    tour = setInterval(() => {
      n += 1;
      if (n >= 0) light(names[n] || "");
      if (n >= names.length) clearInterval(tour);
    }, 1000);

    // The foil catches the light, and the box shifts slightly, as the pointer moves
    const hero = $(".hero");
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      hero.addEventListener("pointermove", (e) => {
        const x = e.clientX / innerWidth;
        const y = e.clientY / innerHeight;
        hero.style.setProperty("--shine", `${Math.round(90 - x * 80)}%`);
        hero.style.setProperty("--dx", `${((0.5 - x) * 14).toFixed(1)}px`);
        hero.style.setProperty("--dy", `${((0.5 - y) * 10).toFixed(1)}px`);
      });
    }
  }

  // Dates before today cannot be picked
  const now = new Date();
  $("#q-date").min = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");

  // Quote form
  function showError(field, bad) {
    const err = document.getElementById(field.id + "-err");
    err.hidden = !bad;
    if (bad) { field.setAttribute("aria-invalid", "true"); field.setAttribute("aria-describedby", err.id); }
    else { field.removeAttribute("aria-invalid"); field.removeAttribute("aria-describedby"); }
  }
  const form = $("#quote-form");
  const required = [...form.querySelectorAll("[required]")];
  required.forEach((f) => f.addEventListener("input", () => { if (f.value.trim()) showError(f, false); }));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const missing = required.filter((f) => !f.value.trim());
    required.forEach((f) => showError(f, missing.includes(f)));
    $("#q-done").textContent = "";
    if (missing.length) { missing[0].focus(); return; }
    $("#q-done").textContent = "Thank you. On the real site, your request would now be on its way to us. Nothing was sent from this preview.";
  });
}
