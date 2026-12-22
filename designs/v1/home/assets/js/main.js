// The Gifting Ground, home page design v1. The quote popup sends nothing; WhatsApp, phone and email links open for real.
{
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => root.querySelectorAll(s);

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
  menu.addEventListener("click", (e) => { if (e.target.closest("a, [data-quote]")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });
  matchMedia("(min-width: 1081px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  // WhatsApp, phone and email are plain links (wa.me, tel: and mailto:), so they need no script.

  // The floating WhatsApp button steps aside while one of the page's own WhatsApp buttons is on screen
  const float = $(".wa-float");
  const inView = new Set();
  const watch = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
    float.classList.toggle("away", inView.size > 0);
  });
  $$("main [data-wa], footer [data-wa]").forEach((b) => watch.observe(b));

  // Hero: a name in "In this set" and its item in the photo light up together. Either one opens the quote popup for that item.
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
    const names = [...$$(".in-set [data-item]")].map((a) => a.dataset.item);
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

  // ==========================================================================
  // Quote popup. Every "Get a quote" button opens it: a split panel on large screens, a bottom sheet on phones and tablets.
  // A button carries data-quote (the product, or nothing for a general quote). It may also carry data-quote-for="company"
  // (a bulk quote that asks for the company name) and data-quote-img (a photo other than its card's).
  // The form sends nothing; "Send on WhatsApp too" opens a real chat with the details written out.
  // ==========================================================================
  let openQuote = () => {};
  const quote = $("#quote");
  if (quote) {
    const panel = $(".qs-panel", quote);
    const qsForm = $("#qs-form");
    const done = $(".qs-done", quote);
    const product = $("#qs-product");
    const company = $("#qs-company");
    const file = $("#qs-file");
    const attach = file.closest(".qs-attach");
    const attachText = $("span", attach).textContent;
    const side = $(".qs-side", quote);
    const photo = $(".qs-photo img", quote);
    const thumb = $(".qs-thumb", quote);
    const head = $(".qs-head", quote);
    const caption = $(".qs-caption span", quote);
    const generic = { src: photo.getAttribute("src"), caption: caption.textContent };
    const sheet = matchMedia("(max-width: 899px)");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const waLink = (text) => `https://wa.me/${quote.dataset.wa}?text=${encodeURIComponent(text)}`;
    let opener = null;
    let closing = 0;

    // A product that is not in the list is added to it, under the page it came from
    const choose = (name) => {
      let opt = [...product.options].find((o) => o.text.toLowerCase() === name.toLowerCase());
      if (!opt) {
        let group = $("optgroup.from-page", product);
        if (!group) {
          group = Object.assign(document.createElement("optgroup"), { label: "From the page you were on", className: "from-page" });
          product.insertBefore(group, product.children[1]);
        }
        opt = new Option(name);
        group.append(opt);
      }
      product.value = opt.value;
    };

    const reset = () => {
      qsForm.reset();
      $$("[aria-invalid]", qsForm).forEach((f) => showError(f, false));
      file.dispatchEvent(new Event("change"));
      qsForm.hidden = false;
      done.hidden = true;
    };

    openQuote = ({ product: name = "", img = "", company: forCompany = false, from = null } = {}) => {
      if (quote.open) return;
      if (!done.hidden) reset();   // a fresh form after a request was sent
      if (name) choose(name); else product.value = "";
      showError(product, false);

      // What it is about: the photo and name beside the form, or the thumbnail in the phone sheet
      quote.classList.toggle("has-product", Boolean(name));
      $(".qs-for", quote).textContent = name;
      caption.textContent = name || generic.caption;
      side.classList.toggle("is-generic", !img);
      photo.src = img || generic.src;
      thumb.hidden = !img;
      if (img) thumb.src = img;

      // Company mode: a bulk quote, and the company name is needed
      $("#qs-title span").textContent = forCompany ? "Get a bulk " : "Get a ";
      company.required = forCompany;
      $('label[for="qs-company"] span').hidden = forCompany;
      if (!forCompany) showError(company, false);

      const ask = name && name !== "Not sure yet" ? `Hi, I'd like a quote for: ${name}.` : "Hi, I'd like to ask about a gift.";
      $$(".qs-wa", quote).forEach((a) => { a.href = waLink(ask); });

      opener = from || document.activeElement;
      clearTimeout(closing);
      document.documentElement.style.setProperty("--sb", `${innerWidth - document.documentElement.clientWidth}px`);
      document.documentElement.classList.add("quote-open");
      quote.classList.remove("qs-out");
      quote.classList.add("qs-in");
      quote.showModal();
      panel.scrollTop = 0;
      panel.focus({ preventScroll: true });   // not a field, so the phone keyboard stays down
    };

    const closeQuote = () => {
      if (!quote.open || quote.classList.contains("qs-out")) return;
      quote.classList.remove("qs-in");
      quote.classList.add("qs-out");
      closing = setTimeout(() => quote.close(), still.matches ? 0 : 260);
    };
    quote.addEventListener("close", () => {
      clearTimeout(closing);
      quote.classList.remove("qs-in", "qs-out");
      panel.style.transform = "";
      panel.style.transition = "";
      document.documentElement.classList.remove("quote-open");
      // Back to the button that opened it, or to the menu icon if that button was in the phone menu
      const seen = opener && opener.isConnected && opener.checkVisibility?.({ visibilityProperty: true, checkVisibilityCSS: true }) !== false;
      (seen ? opener : menuBtn)?.focus({ preventScroll: true });
    });

    // Ways to close: Esc, the close and Done buttons, a tap on the dimmed page
    quote.addEventListener("cancel", (e) => { e.preventDefault(); closeQuote(); });
    let downOutside = false;
    quote.addEventListener("pointerdown", (e) => { downOutside = e.target === quote; });
    quote.addEventListener("click", (e) => {
      if ((e.target === quote && downOutside) || e.target.closest("[data-qs-close]")) closeQuote();
    });

    // Phones: drag the sheet down by its top strip
    let drag = null;
    head.addEventListener("pointerdown", (e) => {
      if (!sheet.matches || e.button > 0 || e.target.closest("button, a")) return;
      drag = { start: e.clientY, y: e.clientY, t: e.timeStamp, v: 0, dy: 0 };
      head.setPointerCapture(e.pointerId);
      quote.classList.remove("qs-in");
      panel.style.transition = "none";
    });
    head.addEventListener("pointermove", (e) => {
      if (!drag) return;
      drag.v = (e.clientY - drag.y) / Math.max(1, e.timeStamp - drag.t);
      drag.y = e.clientY;
      drag.t = e.timeStamp;
      drag.dy = Math.max(0, e.clientY - drag.start);
      panel.style.transform = `translateY(${drag.dy}px)`;
    });
    const letGo = () => {
      if (!drag) return;
      const { dy, v } = drag;
      drag = null;
      if (dy > 120 || (dy > 24 && v > 0.5)) { panel.style.transition = ""; closeQuote(); return; }
      panel.style.transition = "transform .3s cubic-bezier(.2, .8, .2, 1)";
      panel.style.transform = "";
    };
    head.addEventListener("pointerup", letGo);
    head.addEventListener("pointercancel", letGo);

    // Every quote button on the page
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-quote]");
      if (!t) return;
      e.preventDefault();
      const card = t.closest(".card, .set");
      const img = t.dataset.quoteImg || (card && $("img", card)?.getAttribute("src")) || "";
      openQuote({ product: t.dataset.quote, img, company: t.dataset.quoteFor === "company", from: t });
    });

    // The chosen file is named in place of "Add logo or photo"
    file.addEventListener("change", () => {
      const f = file.files[0];
      $("span", attach).textContent = f ? f.name : attachText;
      attach.classList.toggle("has-file", Boolean(f));
    });

    // Phones: keep the field being typed in above the keyboard
    qsForm.addEventListener("focusin", (e) => {
      if (sheet.matches && e.target.matches("input, select, textarea")) setTimeout(() => e.target.scrollIntoView({ block: "nearest" }), 350);
    });

    // Sending shows a thank-you with a summary, and a WhatsApp message with the same details
    setupForm(qsForm, () => {
      const val = (id) => document.getElementById(id).value.trim();
      const name = val("qs-name");
      const firm = val("qs-company");
      const item = product.value;
      const qty = val("qs-qty");
      const date = val("qs-date") ? new Date(`${val("qs-date")}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "";
      const rows = [["Product", item], ["How many", qty], ["Needed by", date], ["Company", firm]].filter(([, v]) => v);
      $(".qs-sum", quote).replaceChildren(...rows.flatMap(([k, v]) => [
        Object.assign(document.createElement("dt"), { textContent: k }),
        Object.assign(document.createElement("dd"), { textContent: v }),
      ]));
      $(".qs-done-name", quote).textContent = `, ${name.split(" ")[0]}`;
      let text = `Hi, I'm ${name}${firm ? ` from ${firm}` : ""}. I'd like a quote for ${item === "Not sure yet" ? "a gift" : item}`;
      if (qty) text += `, ${qty} ${qty === "1" ? "piece" : "pieces"}`;
      if (date) text += `, needed by ${date}`;
      text += ".";
      if (val("qs-notes")) text += ` ${val("qs-notes")}`;
      $(".qs-wa-send", quote).href = waLink(text);
      qsForm.hidden = true;
      done.hidden = false;
      panel.scrollTop = 0;
      done.focus({ preventScroll: true });
    });

    // A link to any page with #quote opens the popup, for example corporate/index.html#quote
    if (location.hash === "#quote") openQuote();
  }
}
