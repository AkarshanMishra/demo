/* =========================================================
   PartyBala Kitty Party landing — interactions & lead capture
   No dependencies.
   ========================================================= */
(() => {
  "use strict";

  const CONFIG = {
    whatsapp: "918933073307",
    // [PLACEHOLDER — LEAD ENDPOINT REQUIRED]
    // URL that accepts a JSON POST (Google Apps Script web app, Zapier/Make webhook, CRM).
    // Empty = leads arrive through the WhatsApp handoff only.
    endpoint: "",
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.replace("no-js", "js");

  const THEMES = ["Saree Day", "Bollywood Retro", "Sawan / Teej", "Pink Day", "Black & Gold", "Our own theme", "Not decided"];
  const THEME_LABEL = { "Our own theme": "Apna theme", "Not decided": "Abhi decide nahi" };
  const SERVICES = ["Private venue", "Set menu", "Theme décor", "Tambola host", "Photographer", "DJ", "Makeup", "Mehndi", "Videography"];
  const SVC_LABEL = { "Private venue": "Private corner", "Tambola host": "Tambola / games host", "Videography": "Video reel" };
  const L = (map, k) => map[k] || k;

  const state = {
    ladies: 20, theme: "", freq: "", date: "", flexible: false, slot: "", food: "", budget: "",
    services: new Set(), name: "", phone: "", group: "", notes: "", consent: true,
  };

  /* ---------- nav + dock ---------- */
  const nav = $("#nav"), dock = $("#dock"), hero = $(".hero"), book = $("#book");
  function onScroll() {
    nav.classList.toggle("is-solid", scrollY > 30);
    const b = book.getBoundingClientRect();
    const inBook = b.top < innerHeight * 0.6 && b.bottom > innerHeight * 0.3;
    dock.classList.toggle("is-on", scrollY > hero.offsetHeight * 0.6 && !inBook);
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  requestAnimationFrame(() => hero.classList.add("is-in"));

  /* =========================================================
     HERO TICKET — a live housie game
     ========================================================= */
  // [row, col, number] — centre 3 columns are the video window
  const NUMS = [
    [1, 1, 4], [1, 3, 22], [1, 7, 61], [1, 9, 90],
    [2, 2, 17], [2, 3, 28], [2, 8, 77], [2, 9, 85],
    [3, 1, 7], [3, 2, 13], [3, 7, 66], [3, 9, 89],
  ];
  const CALLS = {
    4: "Knock at the door", 7: "Lucky seven", 13: "Unlucky for some", 17: "Dancing queen",
    22: "Two little ducks", 28: "Duck and its mate", 61: "Bakers bun", 66: "Clickety click",
    77: "Sunset strip", 85: "Staying alive", 89: "Nearly there", 90: "Top of the house",
  };
  const grid = $("#ttGrid");
  const numMap = new Map(NUMS.map(([r, c, n]) => [`${r}-${c}`, n]));
  for (let r = 1; r <= 3; r++) {
    for (let c = 1; c <= 9; c++) {
      if (c >= 4 && c <= 6) continue;
      const d = document.createElement("div");
      const n = numMap.get(`${r}-${c}`);
      d.className = "tt__cell" + (n ? "" : " tt__cell--blank");
      d.dataset.r = r; d.dataset.c = c;
      d.style.gridRow = r; d.style.gridColumn = c;
      if (n) { d.textContent = n; d.dataset.n = n; }
      grid.appendChild(d);
    }
  }

  const ball = $("#callBall"), callNum = $("#callNum"), callTxt = $("#callTxt"), full = $("#ttFull");
  let order = [], idx = 0, timer = null, running = false;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function newGame() {
    $$(".tt__cell.dab", grid).forEach(c => c.classList.remove("dab"));
    full.classList.remove("is-on");
    order = shuffle(NUMS.map(x => x[2])); idx = 0;
  }
  function callNext() {
    if (idx >= order.length) {
      full.classList.add("is-on");
      callNum.textContent = "★"; callTxt.textContent = "Full House!";
      timer = setTimeout(() => { newGame(); callNext(); }, 2600);
      return;
    }
    const n = order[idx++];
    callNum.textContent = n; callTxt.textContent = CALLS[n];
    ball.classList.remove("roll"); void ball.offsetWidth; ball.classList.add("roll");
    setTimeout(() => { const cell = $(`.tt__cell[data-n="${n}"]`, grid); cell && cell.classList.add("dab"); }, 420);
    timer = setTimeout(callNext, 1700);
  }
  if (reduce) {
    [22, 7, 66, 90, 17].forEach(n => $(`.tt__cell[data-n="${n}"]`, grid).classList.add("dab"));
  } else {
    newGame();
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; callNext(); }
      else if (!e.isIntersecting && running) { running = false; clearTimeout(timer); }
    }, { threshold: 0.3 }).observe($("#heroTicket"));
  }

  /* =========================================================
     MONTHS strip
     ========================================================= */
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const now = new Date().getMonth();
  const mWrap = $("#months");
  for (let k = 0; k < 12; k++) {
    const m = (now + k) % 12;
    const li = document.createElement("li");
    li.innerHTML = `${MONTHS[m]}<small>${k === 0 ? "Is mahine" : k === 1 ? "Agle mahine" : k === 2 ? "Uske baad" : "Kitty"}</small>`;
    if (k === 0) li.className = "is-now";
    else if (k <= 2) li.className = "is-next";
    mWrap.appendChild(li);
  }

  /* =========================================================
     FORM
     ========================================================= */
  const form = $("#kittyForm"), stepsEls = $$(".step", form);
  let step = 1;

  // theme chips
  const themeWrap = $("#themeChips");
  THEMES.forEach(t => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.dataset.v = t; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
    b.textContent = L(THEME_LABEL, t); themeWrap.appendChild(b);
  });
  function setTheme(t) {
    state.theme = t;
    $$(".chip", themeWrap).forEach(c => c.setAttribute("aria-checked", String(c.dataset.v === t)));
    $$(".th").forEach(card => card.classList.toggle("is-picked", $(".th__pick", card).dataset.theme === t));
    render();
  }
  themeWrap.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) setTheme(b.dataset.v); });
  $$(".th__pick").forEach(b => b.addEventListener("click", () => {
    setTheme(b.dataset.theme);
    toast(`${L(THEME_LABEL, b.dataset.theme)} — booking mein add ho gaya`);
  }));

  // single-select groups
  function single(sel, key) {
    const wrap = $(sel);
    $$(".chip", wrap).forEach(c => { c.setAttribute("role", "radio"); c.setAttribute("aria-checked", "false"); });
    wrap.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      setSingle(sel, key, b.dataset.v);
    });
  }
  function setSingle(sel, key, v) {
    state[key] = v;
    $$(`${sel} .chip`).forEach(c => c.setAttribute("aria-checked", String(c.dataset.v === v)));
    render();
  }
  single("#freqChips", "freq");
  single("#slotChips", "slot");
  single("#foodChips", "food");
  single("#budgetChips", "budget");

  // services
  const svcWrap = $("#svcChips");
  SERVICES.forEach(s => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.dataset.svc = s; b.setAttribute("aria-pressed", "false");
    b.textContent = L(SVC_LABEL, s); svcWrap.appendChild(b);
  });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-svc]"); if (!b) return;
    const s = b.dataset.svc, had = state.services.has(s);
    had ? state.services.delete(s) : state.services.add(s);
    syncServices();
    if (!b.closest("#svcChips")) toast(had ? `${L(SVC_LABEL, s)} hata diya` : `${L(SVC_LABEL, s)} booking mein add`);
  });
  function syncServices() {
    $$("[data-svc]").forEach(el => {
      const on = state.services.has(el.dataset.svc);
      el.setAttribute("aria-pressed", String(on));
      const add = $(".ball-card__add", el); if (add) add.textContent = on ? "✓ Added" : "+ Add";
    });
    render();
  }

  // ladies count
  const range = $("#ladiesRange"), num = $("#ladiesNum");
  function setLadies(v, src) {
    v = Math.min(80, Math.max(6, Math.round(+v || 6)));
    state.ladies = v;
    if (src !== "range") range.value = v;
    if (src !== "num" || document.activeElement !== num) num.value = v;
    range.style.setProperty("--p", ((v - 6) / 74 * 100) + "%");
    render();
  }
  range.addEventListener("input", () => setLadies(range.value, "range"));
  num.addEventListener("input", () => { if (num.value) setLadies(num.value, "num"); });
  num.addEventListener("blur", () => { num.value = state.ladies; });
  $$(".count__btn").forEach(b => b.addEventListener("click", () => setLadies(state.ladies + +b.dataset.delta)));

  // date
  const dateEl = $("#kDate");
  dateEl.min = new Date().toISOString().slice(0, 10);
  dateEl.addEventListener("change", () => { state.date = dateEl.value; render(); });
  $("#kFlex").addEventListener("change", e => { state.flexible = e.target.checked; render(); });

  // contact
  const bind = (id, key) => $(id).addEventListener("input", e => { state[key] = e.target.value.trim(); render(); });
  bind("#kName", "name"); bind("#kGroup", "group"); bind("#kNotes", "notes");
  $("#kPhone").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10); state.phone = e.target.value; });
  $("#kConsent").addEventListener("change", e => state.consent = e.target.checked);

  /* ---------- live ticket ---------- */
  const fmtDate = d => d ? new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "";
  const shortBudget = b => b ? b.replace(" per head", "") : "";
  const ticket = $(".live__ticket");
  let bumpT;
  function render() {
    const vals = {
      ladies: String(state.ladies),
      theme: state.theme ? L(THEME_LABEL, state.theme) : "",
      freq: state.freq === "Monthly" ? "Har mahine" : state.freq === "One-time" ? "Is baar" : "",
      date: state.date ? fmtDate(state.date) : (state.flexible ? "Flexible" : ""),
      slot: state.slot.replace(/ \(.*\)/, ""),
      food: state.food,
      budget: shortBudget(state.budget),
      svc: [...state.services].map(s => L(SVC_LABEL, s)).join(", "),
    };
    const ids = { ladies: "lLadies", theme: "lTheme", freq: "lFreq", date: "lDate", slot: "lSlot", food: "lFood", budget: "lBudget", svc: "lSvc" };
    let marked = 0;
    for (const k in ids) {
      const has = !!vals[k] && (k !== "ladies" || touchedLadies);
      $("#" + ids[k]).textContent = vals[k] || "—";
      $(`.cell[data-k="${k}"]`).classList.toggle("dab", has);
      if (has) marked++;
    }
    $("#lCount").textContent = `${marked} / 8 marked`;
    $("#lGroup").textContent = state.group || "Kanpur kitty";
    ticket.classList.remove("bump"); clearTimeout(bumpT); void ticket.offsetWidth;
    ticket.classList.add("bump"); bumpT = setTimeout(() => ticket.classList.remove("bump"), 420);
  }
  let touchedLadies = false;
  [range, num].forEach(el => el.addEventListener("input", () => { touchedLadies = true; }, { once: false }));
  $$(".count__btn").forEach(b => b.addEventListener("click", () => { touchedLadies = true; render(); }));

  /* ---------- steps ---------- */
  const prevBtn = $("#prevBtn"), nextBtn = $("#nextBtn"), sendBtn = $("#sendBtn");
  const balls = $$(".steps__balls i");
  function showStep(n) {
    step = n;
    stepsEls.forEach(s => s.classList.toggle("is-on", +s.dataset.step === n));
    balls.forEach((b, i) => { b.classList.toggle("is-on", i === n - 1); b.classList.toggle("is-done", i < n - 1); });
    $("#stepName").textContent = stepsEls[n - 1].dataset.name;
    prevBtn.hidden = n === 1; nextBtn.hidden = n === 3; sendBtn.hidden = n !== 3;
    $$(".err").forEach(e => e.classList.remove("is-on"));
  }
  function valid(n) {
    let ok = true;
    if (n === 1) ok = !!state.theme && !!state.freq;
    if (n === 2) ok = (!!state.date || state.flexible) && !!state.slot && !!state.food && !!state.budget;
    if (n === 3) ok = state.name.length > 1 && /^[6-9]\d{9}$/.test(state.phone);
    $(`[data-err="${n}"]`).classList.toggle("is-on", !ok);
    return ok;
  }
  function focusStep() {
    if (innerWidth < 1100) scrollTo({ top: $("#stepsBar").getBoundingClientRect().top + scrollY - 80, behavior: reduce ? "auto" : "smooth" });
    const q = $(".step.is-on .step__q"); if (q) { q.tabIndex = -1; q.focus({ preventScroll: true }); }
  }
  nextBtn.addEventListener("click", () => { if (valid(step)) { showStep(step + 1); focusStep(); } });
  prevBtn.addEventListener("click", () => { showStep(step - 1); focusStep(); });

  function goToBook() {
    const target = innerWidth < 1100 ? $("#stepsBar") : $("#bookTitle");
    scrollTo({ top: target.getBoundingClientRect().top + scrollY - 90, behavior: reduce ? "auto" : "smooth" });
  }
  $("#monthlyBtn").addEventListener("click", () => {
    setSingle("#freqChips", "freq", "Monthly");
    toast("Monthly kitty — noted!");
    goToBook();
  });

  /* ---------- submit ---------- */
  const utm = Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => /^(utm_|gclid|fbclid)/.test(k)));
  form.addEventListener("submit", async e => {
    e.preventDefault();
    for (let n = 1; n <= 3; n++) if (!valid(n)) { showStep(n); valid(n); return; }

    const id = "KT-" + Date.now().toString(36).slice(-5).toUpperCase();
    const lead = {
      id, type: "Kitty Party", city: "Kanpur", ladies: state.ladies, theme: state.theme, frequency: state.freq,
      date: state.date || null, datesFlexible: state.flexible, slot: state.slot, food: state.food, budgetPerHead: state.budget,
      services: [...state.services], name: state.name, phone: "+91" + state.phone, kittyGroup: state.group || null,
      notes: state.notes || null, whatsappConsent: state.consent, source: "partybala-kitty-landing",
      page: location.href, utm, submittedAt: new Date().toISOString(),
    };
    sendBtn.disabled = true; sendBtn.textContent = "Bhej rahe hain…";

    try { const all = JSON.parse(localStorage.getItem("pb_kitty_leads") || "[]"); all.push(lead); localStorage.setItem("pb_kitty_leads", JSON.stringify(all)); } catch (_) {}
    if (CONFIG.endpoint) {
      try { await fetch(CONFIG.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(lead), mode: "no-cors" }); } catch (_) {}
    }
    try { window.dataLayer && window.dataLayer.push({ event: "generate_lead", lead_type: "kitty", lead_ladies: state.ladies }); } catch (_) {}
    try { window.fbq && window.fbq("track", "Lead", { content_name: "Kitty Party" }); } catch (_) {}

    const msg = [
      `Namaste PartyBala, kitty party details (${id}):`,
      state.group ? `• Group: ${state.group}` : "",
      `• Ladies: ${state.ladies}`,
      `• Theme: ${state.theme}`,
      `• Frequency: ${state.freq === "Monthly" ? "Har mahine (monthly)" : "One-time"}`,
      `• Date: ${state.date ? fmtDate(state.date) : "Flexible"}`,
      `• Time: ${state.slot}`,
      `• Food: ${state.food}`,
      `• Budget: ${state.budget}`,
      state.services.size ? `• Chahiye: ${[...state.services].map(s => L(SVC_LABEL, s)).join(", ")}` : "",
      state.notes ? `• Notes: ${state.notes}` : "",
      `— ${state.name}, +91 ${state.phone}`,
    ].filter(Boolean).join("\n");

    $("#waLink").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    $("#doneNum").textContent = "+91 " + state.phone.replace(/(\d{5})(\d{5})/, "$1 $2");
    $("#doneName").textContent = state.name.split(" ")[0];
    $("#lId").textContent = "No. " + id;
    $("#lStamp").classList.add("is-on");
    [form, $("#stepsBar"), $("#bookTitle")].forEach(el => el.hidden = true);
    const done = $("#done"); done.hidden = false; done.focus();
    sendBtn.disabled = false; sendBtn.textContent = "Kitty book karein →";
  });

  $("#againBtn").addEventListener("click", () => {
    Object.assign(state, { theme: "", freq: "", date: "", flexible: false, slot: "", food: "", budget: "", group: "", notes: "" });
    state.services.clear();
    const keepName = $("#kName").value, keepPhone = $("#kPhone").value;
    form.reset(); $("#kName").value = keepName; $("#kPhone").value = keepPhone;
    $$('#kittyForm [role="radio"]').forEach(c => c.setAttribute("aria-checked", "false"));
    $$(".th").forEach(c => c.classList.remove("is-picked"));
    touchedLadies = false; setLadies(20); syncServices();
    $("#lId").textContent = "No. DRAFT"; $("#lStamp").classList.remove("is-on");
    $("#done").hidden = true;
    [form, $("#stepsBar"), $("#bookTitle")].forEach(el => el.hidden = false);
    showStep(1);
  });

  /* ---------- toast ---------- */
  const toastEl = $("#toast"); let toastT;
  function toast(t) { toastEl.textContent = t; toastEl.classList.add("is-on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("is-on"), 2000); }

  setLadies(20); showStep(1);
})();
