// Gifting Ground, home page design v2. Nothing on this page sends data anywhere.
{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  const nameBox = $("#name");
  const gift = $("#e-gift");
  const giftName = $("#e-name");
  const occasion = $("#e-occ");
  const date = $("#e-date");
  const message = $("#message");
  const arches = $$(".arch");

  // ---- Live name on the four hero gifts ----
  function drawName() {
    const name = nameBox.value.trim();
    $$("[data-live]").forEach((t) => {
      t.textContent = name || "Your name";
      t.classList.toggle("blank", !name);
      // Shrink long names so they stay on the product
      const size = Number(t.dataset.size);
      t.setAttribute("font-size", size);
      const width = t.getComputedTextLength();
      if (width > t.dataset.max) t.setAttribute("font-size", (size * t.dataset.max / width).toFixed(1));
    });
  }

  // ---- Ready-to-send message ----
  const GIFTS = {
    "Custom bottles": "a custom bottle", "Mugs": "a mug", "Clothing": "custom clothing", "LED frames": "an LED frame",
    "Wooden frames": "a wooden frame", "Keychains": "a keychain", "House plates": "a house name plate", "Cushions": "a cushion",
    "Kids products": "a gift for a child", "Magnets": "a magnet", "Engraving": "an engraved gift", "Cutouts": "a custom cutout",
    "Accessories": "an accessory", "Bags": "a bag", "Diaries": "a diary", "Pens": "a pen", "Diary and pen": "a diary and pen set",
    "Pen and keychain": "a pen and keychain set", "Leather gifts": "a leather gift", "Card holders": "a card holder", "Gadgets": "a gadget",
    "Desk organisers": "a desk organiser", "Show pieces": "a show piece", "Badges": "a badge", "Trophies": "a trophy",
    "Corporate combo": "a corporate combo", "Sleek combo": "a sleek combo", "Gift boxes": "a gift box",
  };
  const OCCASIONS = {
    "Birthday": "a birthday", "Wedding": "a wedding", "Rakhi": "Rakhi", "Diwali": "Diwali", "Housewarming": "a housewarming",
    "Work anniversary": "a work anniversary", "Company gift": "our company",
  };
  function writeMessage() {
    const name = giftName.value.trim();
    let text = "Hi Gifting Ground! ";
    text += gift.value ? `I would like ${GIFTS[gift.value]}` : "I would like some gift ideas";
    if (occasion.value) text += ` for ${OCCASIONS[occasion.value]}`;
    text += ".";
    if (name) text += ` The name on it: ${name}.`;
    if (date.value) {
      const [y, m, d] = date.value.split("-").map(Number);
      text += ` I need it by ${new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.`;
    }
    message.textContent = text;
  }

  function pickGift(value) {
    gift.value = value;
    arches.forEach((a) => a.setAttribute("aria-pressed", a.dataset.gift === value));
    writeMessage();
  }

  nameBox.addEventListener("input", () => { giftName.value = nameBox.value; drawName(); writeMessage(); });
  arches.forEach((a) => a.addEventListener("click", () => pickGift(a.dataset.gift)));
  $$("a[data-gift], a[data-occasion]").forEach((a) => a.addEventListener("click", () => {
    if (a.dataset.occasion) occasion.value = a.dataset.occasion;
    if (a.dataset.gift) pickGift(a.dataset.gift); else writeMessage();
  }));
  gift.addEventListener("change", () => pickGift(gift.value));
  [giftName, occasion, date].forEach((f) => f.addEventListener("input", writeMessage));
  $("#builder").addEventListener("submit", (e) => e.preventDefault());

  const now = new Date();
  date.min = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");

  // ---- Search ----
  const search = $("#search");
  const tiles = $$(".tile");
  const found = $("#found");
  const clear = $(".clear");
  const section = $("#gifts");
  function filter() {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/s$/, "") : w));
    let count = 0;
    tiles.forEach((t) => {
      const hit = words.every((w) => t.dataset.find.includes(w));
      t.parentElement.hidden = !hit;
      if (hit) count += 1;
    });
    const active = words.length > 0;
    found.textContent = active ? `${count} of ${tiles.length} gifts match "${search.value.trim()}"` : "";
    clear.hidden = !active;
    $(".tiles").classList.toggle("filtered", active);
    $(".none").hidden = count > 0;
    return active;
  }
  const showGifts = () => section.scrollIntoView({ block: "start" });
  search.addEventListener("input", () => {
    const box = section.getBoundingClientRect();
    if (filter() && (box.top > innerHeight * 0.5 || box.bottom < 200)) showGifts();
  });
  $(".search").addEventListener("submit", (e) => { e.preventDefault(); filter(); showGifts(); });
  clear.addEventListener("click", () => { search.value = ""; filter(); search.focus({ preventScroll: true }); });

  // ---- WhatsApp and copy buttons ----
  const toast = $(".toast");
  let timer;
  function say(text) {
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { toast.hidden = true; }, 6000);
  }
  $$("[data-wa]").forEach((b) => b.addEventListener("click", () => say(b.dataset.wa === "message"
    ? `Design preview: WhatsApp will open with this message. "${message.textContent}"`
    : "Design preview: this will open a WhatsApp chat with [WhatsApp number].")));
  $("#copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(message.textContent); say("Message copied."); }
    catch { getSelection().selectAllChildren(message); say("Press Ctrl+C to copy the selected message."); }
  });

  pickGift("Custom bottles");
  drawName();
  document.fonts.ready.then(drawName); // measure again once the lettering has loaded
}
