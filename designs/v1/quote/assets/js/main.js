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
  // A link can choose a filter, for example ?for=personal
  const wanted = new URLSearchParams(location.search);
  $$(".chips", bar).forEach((g) => {
    const chip = [...$$(".chip", g)].find((c) => c.dataset.value && c.dataset.value === wanted.get(g.dataset.group));
    if (!chip) return;
    $$(".chip", g).forEach((c) => c.setAttribute("aria-pressed", c === chip));
    chosen[g.dataset.group] = chip.dataset.value;
  });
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

// Page: enquiry / get a quote

const qForm = $("#quote-form");
const rows = $("#rows");
const firstRow = $(".prod-row", rows).cloneNode(true);   // a clean copy for "Add another product"
let rowCount = 1;

// Company or someone special: company fields only for companies
const whoChanged = () => {
  const company = qForm.elements.who.value === "company";
  $$(".company-only").forEach((f) => { f.hidden = !company; });
};
$$('input[name="who"]').forEach((r) => r.addEventListener("change", whoChanged));

// Product rows
const syncRemove = () => {
  const all = $$(".prod-row", rows);
  all.forEach((r) => { $(".row-remove", r).hidden = all.length < 2; });
};
function addRow() {
  rowCount += 1;
  const row = firstRow.cloneNode(true);
  row.querySelectorAll("[id]").forEach((el) => { el.id = el.id.replace("-1", `-${rowCount}`); });
  row.querySelectorAll("[for]").forEach((el) => { el.htmlFor = el.htmlFor.replace("-1", `-${rowCount}`); });
  rows.append(row);
  syncRemove();
  return row;
}
$("#add-row").addEventListener("click", () => $("select", addRow()).focus());
rows.addEventListener("click", (e) => {
  const remove = e.target.closest(".row-remove");
  if (!remove) return;
  remove.closest(".prod-row").remove();
  syncRemove();
  $("#add-row").focus();
});

// Chosen files are listed by name
const files = $("#q-files");
const fileList = $("#file-list");
const listFiles = () => {
  fileList.replaceChildren(...[...files.files].map((f) => Object.assign(document.createElement("li"), { textContent: f.name })));
};
files.addEventListener("change", listFiles);

// Links from other pages fill in the form: ?product=, ?items=, ?qty=, ?colour=, ?text=, ?logo=yes, ?date=
const ITEM_TO_PRODUCT = { diary: "Diaries and notebooks", pen: "Pens", bottle: "Bottles", mug: "Mugs", "card holder": "Card holders", keychain: "Keychains", "t-shirt": "T-shirts, uniforms and caps", bag: "Bags" };
function choose(select, name) {
  const want = name.trim().toLowerCase();
  let opt = [...select.options].find((o) => o.text.toLowerCase() === want);
  if (!opt) {
    let group = $("optgroup.from-page", select);
    if (!group) {
      group = Object.assign(document.createElement("optgroup"), { label: "From the page you were on", className: "from-page" });
      select.insertBefore(group, select.children[1]);
    }
    opt = new Option(name.trim());
    group.append(opt);
  }
  select.value = opt.value;
}
const params = new URLSearchParams(location.search);
const picked = [];
if (params.get("product")) picked.push(params.get("product"));
if (params.get("items")) params.get("items").split(",").forEach((i) => picked.push(ITEM_TO_PRODUCT[i.trim().toLowerCase()] || i));
picked.forEach((name, i) => choose($("select", i === 0 ? $(".prod-row", rows) : addRow()), name));
if (params.get("qty")) $("#q-qty-1").value = params.get("qty");
if (params.get("text")) $("#q-text").value = params.get("text");
const notes = [];
if (params.get("colour")) notes.push(`Colour: ${params.get("colour")}`);
if (params.get("logo") === "yes") notes.push("Logo to follow");
if (notes.length) $("#q-notes").value = notes.join(". ") + ".";
if (params.get("date") && params.get("date") >= isoToday) $("#q-date").value = params.get("date");
if (picked.length) {
  const prefill = $("#prefill");
  prefill.textContent = `We have filled in what you were looking at: ${picked.join(", ")}. Change anything you like.`;
  prefill.hidden = false;
}

// Sending shows a summary instead (nothing leaves this preview)
const done = $("#q-done");
setupForm(qForm, () => {
  const f = qForm.elements;
  const products = [...$$(".prod-row", rows)].map((r) => {
    const s = $("select", r).value; const n = $('input[type="number"]', r).value;
    return s && `${s}${n ? ` × ${n}` : ""}`;
  }).filter(Boolean);
  const company = f.who.value === "company";
  const entries = [
    ["For", company ? `A company${f.company.value.trim() ? `: ${f.company.value.trim()}` : ""}` : "Someone special"],
    ["Products", products.join("; ")],
    ["Name or text", f.text.value.trim()],
    ["Files", files.files.length ? `${files.files.length} attached` : ""],
    ["Notes", f.notes.value.trim()],
    ["Needed by", f.date.value ? new Date(f.date.value + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : ""],
    ["Delivery to", f.city.value.trim()],
    ["Budget per piece", f.budget.value],
    ["Phone", f.phone.value.trim() + (f.whatsapp.checked ? " (reply on WhatsApp)" : "")],
    ["Email", f.email.value.trim()],
  ].filter(([, v]) => v);
  $("#q-sum").replaceChildren(...entries.flatMap(([k, v]) => [
    Object.assign(document.createElement("dt"), { textContent: k }),
    Object.assign(document.createElement("dd"), { textContent: v }),
  ]));
  $("#done-name").textContent = f.name.value.trim().split(" ")[0];
  qForm.hidden = true;
  $("#prefill").hidden = true;
  done.hidden = false;
  done.scrollIntoView({ block: "start" });
  done.focus({ preventScroll: true });
});
$("#q-again").addEventListener("click", () => {
  qForm.reset();
  $$(".prod-row", rows).forEach((r, i) => { if (i > 0) r.remove(); });
  syncRemove(); whoChanged(); listFiles();
  done.hidden = true;
  qForm.hidden = false;
  $("#q-product-1").focus();
});

whoChanged();
}
