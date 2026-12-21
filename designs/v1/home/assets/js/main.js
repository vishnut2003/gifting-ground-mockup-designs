// Gifting Ground, home page design v1. Nothing on this page sends data anywhere.
{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  // Mobile menu
  const menuBtn = $(".menu-btn");
  const menu = $("#menu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "Close" : "Menu";
  };
  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });

  // WhatsApp buttons show what will happen on the real site
  const toast = $(".toast");
  let timer;
  $$("[data-wa]").forEach((b) => b.addEventListener("click", () => {
    toast.textContent = "Design preview: this will open a WhatsApp chat with [WhatsApp number].";
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { toast.hidden = true; }, 5000);
  }));

  // Choosing a product or set fills in the quote form
  const product = $("#q-product");
  $$("[data-pick]").forEach((a) => a.addEventListener("click", () => {
    product.value = a.dataset.pick;
    showError(product, false);
  }));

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
