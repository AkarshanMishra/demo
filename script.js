/* =========================================================
   PartyBala landing — interactions & lead capture (no dependencies)
   ========================================================= */
(() => {
  "use strict";

  /* ---------- CONFIG ---------- */
  const CONFIG = {
    whatsapp: "918933073307",
    // [PLACEHOLDER — LEAD ENDPOINT REQUIRED]
    // A URL that accepts a JSON POST: Google Apps Script web app, Zapier/Make webhook,
    // or PartyBala's CRM. Empty = WhatsApp handoff only.
    endpoint: "",
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.replace("no-js", "js");
  const U = (id, w = 600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  /* ---------- DATA (images: Indian people only, or no people) ---------- */
  const OCCASIONS = [
    { k: "Wedding", hi: "Shaadi", sub: "The full celebration", img: "1587271407850-8d438ca9fdf2" },
    { k: "Engagement", hi: "Sagai / Roka", sub: "Ring ceremony", img: "1756190564669-215843660e93" },
    { k: "Mehndi / Haldi / Sangeet", hi: "Mehndi · Haldi · Sangeet", sub: "Pre-wedding functions", img: "1621801306185-8c0ccf9c8eb8" },
    { k: "Reception", hi: "Reception", sub: "The big evening", img: "1640953146604-2596432ee1eb" },
    { k: "Anniversary", hi: "Anniversary", sub: "Silver, golden, or just the two of you", img: "1779475559689-a19f9c339352" },
    { k: "Birthday", hi: "Birthday", sub: "Pehla saal to pachaasvaan", img: "1694043325785-d841a964257f" },
    { k: "Baby Shower", hi: "Godh Bharai", sub: "Baby shower", img: "1619516388835-2b60acc4049e" },
    { k: "Kitty Party", hi: "Kitty Party", sub: "Apna circle, apni table", img: "1767114915989-c6ab3c8fc42e" },
    { k: "Corporate Event", hi: "Corporate Event", sub: "Launches, meets, conferences", img: "1641996250159-9d2bbfb483fa" },
    { k: "Office Party", hi: "Office / Diwali Party", sub: "Team lunch, year-end night", img: "1680459520309-189cf5b22212" },
  ];
  const FORM_EXTRA = [
    { k: "Family Get-together", hi: "Family get-together", sub: "Reunions, pooja, griha pravesh" },
    { k: "Other", hi: "Kuch aur", sub: "Tell us what it is" },
  ];
  const SERVICES = ["Venue", "Catering", "Decoration", "DJ", "Sound", "Lighting", "Photography", "Videography",
    "Makeup", "Mehndi", "Anchor", "Orchestra", "Bridal Entry", "Pre-wedding Shoot", "Transportation"];
  const SVC_LABEL = { "Venue": "Venue", "Catering": "Khana / Catering", "Decoration": "Décor", "Pre-wedding Shoot": "Pre-wedding shoot", "Transportation": "Transport" };

  /* ---------- STATE ---------- */
  const state = { occasion: "", otherOccasion: "", guests: 50, date: "", flexible: false, city: "Kanpur", otherCity: "",
    services: new Set(), budget: "", name: "", phone: "", email: "", notes: "", consent: true };

  /* ---------- NAV / DOCK ---------- */
  const nav = $("#nav"), dock = $("#dock"), hero = $(".hero"), brief = $("#brief");
  function onScrollUI() {
    nav.classList.toggle("is-solid", scrollY > 30);
    const b = brief.getBoundingClientRect();
    const inBrief = b.top < innerHeight * 0.6 && b.bottom > innerHeight * 0.3;
    if (dock) dock.classList.toggle("is-on", scrollY > hero.offsetHeight * 0.6 && !inBrief);
  }
  requestAnimationFrame(() => hero.classList.add("is-in"));

  /* ---------- SCALE: 4 → 40 → 400 → 4000 ---------- */
  const scale = $("#scale"), numEl = $("#scaleNum");
  const frames = $$(".scale__frame"), caps = $$(".scale__cap"), dots = $$(".scale__dots li");
  let lastTier = -1, lastNum = -1;
  const smooth = t => t * t * (3 - 2 * t);
  function updateScale() {
    const total = scale.offsetHeight - innerHeight;
    const p = Math.min(Math.max(-scale.getBoundingClientRect().top / total, 0), 1);
    const seg = Math.min(p / 0.9, 1) * 3, i = Math.min(Math.floor(seg), 2), f = seg - i;
    const exp = i + smooth(Math.min(Math.max((f - 0.45) / 0.4, 0), 1));   // holds on each tier, then rolls
    const n = Math.round(4 * Math.pow(10, exp)), tier = Math.round(exp);
    if (n !== lastNum) { numEl.textContent = n; lastNum = n; }
    if (tier !== lastTier) {
      frames.forEach((el, k) => el.classList.toggle("is-on", k === tier));
      caps.forEach((el, k) => el.classList.toggle("is-on", k === tier));
      dots.forEach((el, k) => el.classList.toggle("is-on", k <= tier));
      lastTier = tier;
    }
  }
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onScrollUI(); updateScale(); ticking = false; });
  }, { passive: true });
  addEventListener("resize", updateScale);
  onScrollUI(); updateScale();

  /* ---------- interlude video plays only in view ---------- */
  const iv = $(".interlude video");
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { iv.preload = "auto"; iv.play().catch(() => {}); } else iv.pause();
  }, { threshold: 0.2 }).observe(iv);

  /* ---------- OCCASIONS menu ---------- */
  const occList = $("#occList");
  OCCASIONS.forEach(o => {
    const li = document.createElement("li");
    li.className = "menu__item";
    li.innerHTML = `<button type="button" class="menu__btn" data-occ="${o.k}">
        <img class="menu__thumb" src="${U(o.img, 160)}" alt="" loading="lazy">
        <span class="menu__name"><b>${o.hi}</b><small>${o.sub}</small></span>
        <span class="menu__dots" aria-hidden="true"></span>
        <span class="menu__go">Plan →</span>
      </button>`;
    occList.appendChild(li);
  });
  occList.addEventListener("click", e => {
    const b = e.target.closest(".menu__btn"); if (!b) return;
    setOccasion(b.dataset.occ); goToBrief(2);
  });

  /* ---------- THALI ring ---------- */
  const ring = $("#thaliRing");
  SERVICES.forEach((s, i) => {
    const a = (i / SERVICES.length) * Math.PI * 2 - Math.PI / 2;
    const b = document.createElement("button");
    b.type = "button"; b.className = "katori"; b.dataset.svc = s; b.setAttribute("aria-pressed", "false");
    b.style.left = (50 + Math.cos(a) * 41.5) + "%";
    b.style.top = (50 + Math.sin(a) * 41.5) + "%";
    b.textContent = SVC_LABEL[s] || s;
    ring.appendChild(b);
  });
  ring.addEventListener("click", e => {
    const b = e.target.closest(".katori"); if (!b) return;
    const s = b.dataset.svc, had = state.services.has(s);
    had ? state.services.delete(s) : state.services.add(s);
    syncServices();
    toast(had ? `${SVC_LABEL[s] || s} hata diya` : `${SVC_LABEL[s] || s} thali mein daal diya`);
  });

  /* =========================================================
     BRIEF form
     ========================================================= */
  const form = $("#briefForm"), stepsEls = $$(".step", form);
  let step = 1;

  const occWrap = $(".chips--occ");
  [...OCCASIONS, ...FORM_EXTRA].forEach(o => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
    b.dataset.occ = o.k; b.innerHTML = `<b>${o.hi}</b><small>${o.sub}</small>`;
    occWrap.appendChild(b);
  });
  occWrap.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) setOccasion(b.dataset.occ); });
  function setOccasion(k) {
    state.occasion = k;
    $$(".chip", occWrap).forEach(c => c.setAttribute("aria-checked", String(c.dataset.occ === k)));
    $("#otherOccWrap").hidden = k !== "Other";
    renderCard();
  }
  $("#otherOcc").addEventListener("input", e => { state.otherOccasion = e.target.value.trim(); renderCard(); });

  const svcWrap = $("#svcChips");
  SERVICES.forEach(s => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.dataset.svc = s; b.setAttribute("aria-pressed", "false");
    b.textContent = SVC_LABEL[s] || s; svcWrap.appendChild(b);
  });
  svcWrap.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    const s = b.dataset.svc; state.services.has(s) ? state.services.delete(s) : state.services.add(s);
    syncServices();
  });
  function syncServices() {
    $$("[data-svc]").forEach(el => el.setAttribute("aria-pressed", String(state.services.has(el.dataset.svc))));
    const n = state.services.size;
    $("#thaliCount").textContent = n;
    $("#thaliWord").textContent = n === 1 ? "cheez" : "cheezein";
    renderCard();
  }

  /* guests: log slider 4..4000 */
  const range = $("#guestRange"), gNum = $("#guestNum");
  const toVal = g => Math.round(Math.log10(g / 4) / 3 * 1000);
  const toGuests = v => {
    const g = 4 * Math.pow(10, v / 1000 * 3), st = g < 50 ? 1 : g < 200 ? 5 : g < 1000 ? 10 : 50;
    return Math.min(4000, Math.max(4, Math.round(g / st) * st));
  };
  function setGuests(g, fromRange) {
    g = Math.min(4000, Math.max(4, Math.round(+g || 4)));
    state.guests = g;
    if (!fromRange) range.value = toVal(g);
    if (document.activeElement !== gNum) gNum.value = g;
    range.style.setProperty("--p", range.value / 10 + "%");
    renderCard();
  }
  range.addEventListener("input", () => { const g = toGuests(+range.value); gNum.value = g; setGuests(g, true); });
  gNum.addEventListener("input", () => { if (gNum.value) setGuests(gNum.value); });
  gNum.addEventListener("blur", () => { gNum.value = state.guests; });

  const dateEl = $("#evDate");
  dateEl.min = new Date().toISOString().slice(0, 10);
  dateEl.addEventListener("change", () => { state.date = dateEl.value; renderCard(); });
  $("#flexDate").addEventListener("change", e => { state.flexible = e.target.checked; renderCard(); });

  function single(sel, attr, key, after) {
    const wrap = $(sel);
    $$(".chip", wrap).forEach(c => { c.setAttribute("role", "radio"); c.setAttribute("aria-checked", "false"); });
    wrap.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      state[key] = b.dataset[attr];
      $$(".chip", wrap).forEach(c => c.setAttribute("aria-checked", String(c === b)));
      after && after(state[key]); renderCard();
    });
  }
  single(".chips--city", "city", "city", v => { const o = $("#otherCity"); o.hidden = v !== "Other"; if (v === "Other") o.focus(); });
  single(".chips--budget", "budget", "budget");
  const preCity = () => $$(".chips--city .chip").forEach(c => c.setAttribute("aria-checked", String(c.dataset.city === state.city)));
  preCity();
  $("#otherCity").addEventListener("input", e => { state.otherCity = e.target.value.trim(); renderCard(); });

  const bind = (id, key) => $(id).addEventListener("input", e => { state[key] = e.target.value.trim(); renderCard(); });
  bind("#fName", "name"); bind("#fEmail", "email"); bind("#fNotes", "notes");
  $("#fPhone").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10); state.phone = e.target.value; });
  $("#fConsent").addEventListener("change", e => state.consent = e.target.checked);

  /* ---------- nimantran card ---------- */
  const T = { occ: $("#tOcc"), g: $("#tGuests"), d: $("#tDate"), c: $("#tCity"), b: $("#tBudget"), s: $("#tSvc"), card: $(".card") };
  const occName = () => {
    if (state.occasion === "Other") return state.otherOccasion || "aapki party";
    const o = [...OCCASIONS, ...FORM_EXTRA].find(x => x.k === state.occasion);
    return o ? o.hi : "aapki party";
  };
  const fmtDate = d => d ? new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
  let bumpT;
  function renderCard() {
    T.occ.textContent = occName();
    T.g.textContent = state.guests;
    T.d.textContent = state.date ? fmtDate(state.date) : (state.flexible ? "Flexible" : "—");
    T.c.textContent = state.city === "Other" ? (state.otherCity || "Other") : (state.city || "—");
    T.b.textContent = state.budget || "—";
    T.s.textContent = state.services.size ? [...state.services].map(s => SVC_LABEL[s] || s).join(" · ") : "abhi kuch nahi";
    T.card.classList.remove("bump"); clearTimeout(bumpT); void T.card.offsetWidth;
    T.card.classList.add("bump"); bumpT = setTimeout(() => T.card.classList.remove("bump"), 480);
  }

  /* ---------- steps ---------- */
  const prevBtn = $("#prevBtn"), nextBtn = $("#nextBtn"), sendBtn = $("#sendBtn");
  function showStep(n) {
    step = n;
    stepsEls.forEach(s => s.classList.toggle("is-on", +s.dataset.step === n));
    $("#stepNow").textContent = n;
    $("#stepBar").style.width = n * 25 + "%";
    $("#stepName").textContent = stepsEls[n - 1].dataset.name;
    prevBtn.hidden = n === 1; nextBtn.hidden = n === 4; sendBtn.hidden = n !== 4;
    $$(".err").forEach(e => e.classList.remove("is-on"));
  }
  function valid(n) {
    let ok = true;
    if (n === 1) ok = !!state.occasion && (state.occasion !== "Other" || !!state.otherOccasion);
    if (n === 2) ok = !!state.city && (state.city !== "Other" || !!state.otherCity) && (!!state.date || state.flexible);
    if (n === 3) ok = state.services.size > 0 && !!state.budget;
    if (n === 4) ok = state.name.length > 1 && /^[6-9]\d{9}$/.test(state.phone);
    $(`[data-err="${n}"]`).classList.toggle("is-on", !ok);
    return ok;
  }
  function focusStep() {
    if (innerWidth < 1080) scrollTo({ top: $("#stepsBar").getBoundingClientRect().top + scrollY - 84, behavior: reduce ? "auto" : "smooth" });
    const q = $(".step.is-on .step__q"); if (q) { q.tabIndex = -1; q.focus({ preventScroll: true }); }
  }
  nextBtn.addEventListener("click", () => { if (valid(step)) { showStep(step + 1); focusStep(); } });
  prevBtn.addEventListener("click", () => { showStep(step - 1); focusStep(); });

  function goToBrief(toStep) {
    showStep(toStep || 1);
    const target = innerWidth < 1080 ? $("#stepsBar") : brief;
    const y = target.getBoundingClientRect().top + scrollY - (innerWidth < 1080 ? 84 : 0);
    scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }

  $("#quickForm").addEventListener("submit", e => {
    e.preventDefault();
    const occ = $("#qOccasion").value;
    setOccasion(occ); setGuests($("#qGuests").value);
    goToBrief(occ === "Other" ? 1 : 2);
  });

  /* ---------- submit ---------- */
  const utm = Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => /^(utm_|gclid|fbclid)/.test(k)));
  form.addEventListener("submit", async e => {
    e.preventDefault();
    for (let n = 1; n <= 4; n++) if (!valid(n)) { showStep(n); valid(n); return; }

    const id = "PB-" + Date.now().toString(36).slice(-5).toUpperCase();
    const city = state.city === "Other" ? state.otherCity : state.city;
    const occ = state.occasion === "Other" ? state.otherOccasion : state.occasion;
    const lead = {
      id, occasion: occ, guests: state.guests, date: state.date || null, datesFlexible: state.flexible, city,
      services: [...state.services], budget: state.budget, name: state.name, phone: "+91" + state.phone,
      email: state.email || null, notes: state.notes || null, whatsappConsent: state.consent,
      source: "partybala-landing", page: location.href, utm, submittedAt: new Date().toISOString(),
    };
    sendBtn.disabled = true; sendBtn.textContent = "Bhej rahe hain…";

    try { const all = JSON.parse(localStorage.getItem("pb_leads") || "[]"); all.push(lead); localStorage.setItem("pb_leads", JSON.stringify(all)); } catch (_) {}
    if (CONFIG.endpoint) {
      try { await fetch(CONFIG.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(lead), mode: "no-cors" }); } catch (_) {}
    }
    try { window.dataLayer && window.dataLayer.push({ event: "generate_lead", lead_occasion: occ, lead_guests: state.guests }); } catch (_) {}
    try { window.fbq && window.fbq("track", "Lead", { content_name: occ }); } catch (_) {}

    const msg = [
      `Namaste PartyBala, mera event brief (${id}):`,
      `• Occasion: ${occ}`, `• Guests: ${state.guests}`,
      `• Date: ${state.date ? fmtDate(state.date) : "Flexible"}${state.date && state.flexible ? " (flexible)" : ""}`,
      `• City: ${city}`, `• Services: ${[...state.services].join(", ")}`, `• Budget: ${state.budget}`,
      state.notes ? `• Notes: ${state.notes}` : "", `— ${state.name}, +91 ${state.phone}`,
    ].filter(Boolean).join("\n");

    $("#waLink").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    $("#doneNum").textContent = "+91 " + state.phone.replace(/(\d{5})(\d{5})/, "$1 $2");
    $("#doneName").textContent = state.name.split(" ")[0];
    $("#tId").textContent = id;
    $("#tStamp").classList.add("is-on");
    [form, $("#stepsBar"), $("#briefTitle"), $("#briefLede")].forEach(el => el.hidden = true);
    const done = $("#done"); done.hidden = false; done.focus();
    sendBtn.disabled = false; sendBtn.textContent = "Brief bhejiye →";
  });

  $("#againBtn").addEventListener("click", () => {
    Object.assign(state, { occasion: "", otherOccasion: "", date: "", flexible: false, city: "Kanpur", otherCity: "", budget: "", notes: "" });
    state.services.clear();
    const keepName = $("#fName").value, keepPhone = $("#fPhone").value;
    form.reset(); $("#fName").value = keepName; $("#fPhone").value = keepPhone;
    $$(".chips--budget .chip").forEach(c => c.setAttribute("aria-checked", "false")); preCity();
    $("#otherCity").hidden = true;
    setGuests(50); syncServices(); setOccasion("");
    $("#tId").textContent = "PB · DRAFT"; $("#tStamp").classList.remove("is-on");
    $("#done").hidden = true;
    [form, $("#stepsBar"), $("#briefTitle"), $("#briefLede")].forEach(el => el.hidden = false);
    showStep(1);
  });

  /* ---------- toast ---------- */
  const toastEl = $("#toast"); let toastT;
  function toast(t) { toastEl.textContent = t; toastEl.classList.add("is-on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("is-on"), 2000); }

  setGuests(50); showStep(1);
})();