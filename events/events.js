/* =========================================================
   PartyBala — Events Directory & Custom Party Planner JS
   Separate script inside /events/
   ========================================================= */
(() => {
  "use strict";

  const WHATSAPP = "918933073307";
  const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  const EVENT_GROUPS = [
    { key: "all", label: "Sabhi Events" },
    { key: "wedding", label: "Shaadi & Pre-Wedding" },
    { key: "family", label: "Family & Kids" },
    { key: "social", label: "Friends & Kitty" },
    { key: "corporate", label: "Corporate & Office" }
  ];

  const ALL_SERVICES = [
    "Venue", "Catering", "Theme Décor", "DJ & Sound", "Lighting",
    "Photography", "Videography", "Makeup & Styling", "Mehndi Artist",
    "Anchor / Host", "Live Band / Orchestra", "Bridal Entry",
    "Cake & Dessert Bar", "Live Chaat Counter", "Transportation"
  ];

  const BUDGETS = [
    "Under ₹25,000",
    "₹25,000 – ₹75,000",
    "₹75,000 – ₹2,00,000",
    "₹2,00,000 – ₹5,00,000",
    "₹5,00,000+",
    "Pata nahi abhi"
  ];

  const VENUES_MAP = {
    "darbar-lawn": { id: "darbar-lawn", name: "Darbar Heritage Lawn & Mandap", area: "Civil Lines", info: "Open Lawn + AC Hall · 80–1,200 guests" },
    "emerald-resort": { id: "emerald-resort", name: "Emerald Garden Resort & Poolside", area: "Bithoor Road", info: "Resort + 28 Rooms · 100–2,000 guests" },
    "nawab-haveli": { id: "nawab-haveli", name: "Nawab Haveli Boutique Lawn", area: "Cantt", info: "Heritage Lawn + Hall · 60–600 guests" },
    "saffron-banquet": { id: "saffron-banquet", name: "Saffron Courtyard Pure-Veg", area: "Kakadeo", info: "100% Pure-Veg AC · 40–450 guests" },
    "gangavista-rooftop": { id: "gangavista-rooftop", name: "Ganga Vista Rooftop & Lounge", area: "Tilak Nagar", info: "Open Rooftop + DJ · 20–200 guests" },
    "zayka-restaurant": { id: "zayka-restaurant", name: "Zayka Courtyard Restaurant", area: "Swaroop Nagar", info: "Private Dining Hall · 15–120 guests" }
  };

  const EVENTS = [
    {
      id: "shaadi",
      name: "Shaadi & Baraat",
      group: "wedding",
      groupLabel: "Shaadi & Pre-Wedding",
      quote: "“Band, baaja, mandap aur poori baraat — ek team, zero headache!”",
      guestsRange: "200 – 4,000 Mehmaan",
      defaultGuests: 400,
      budgetRange: "₹2,00,000 – ₹15,00,000+",
      defaultBudget: "₹5,00,000+",
      img: U("1587271407850-8d438ca9fdf2"),
      tags: ["Mandap & Phera", "Royal Daawat", "Bridal Entry", "Guest Stay"],
      defaultServices: ["Venue", "Catering", "Theme Décor", "DJ & Sound", "Lighting", "Photography", "Videography", "Makeup & Styling", "Bridal Entry", "Live Chaat Counter", "Transportation"],
      venues: ["darbar-lawn", "emerald-resort", "nawab-haveli", "saffron-banquet"]
    },
    {
      id: "mehndi-haldi",
      name: "Mehndi, Haldi & Sangeet",
      group: "wedding",
      groupLabel: "Shaadi & Pre-Wedding",
      quote: "“Phoolon ki holi, dholki beats aur poolside masti — full-on rang!”",
      guestsRange: "50 – 500 Mehmaan",
      defaultGuests: 150,
      budgetRange: "₹50,000 – ₹4,00,000",
      defaultBudget: "₹75,000 – ₹2,00,000",
      img: U("1621801306185-8c0ccf9c8eb8"),
      tags: ["Poolside Haldi", "Genda Décor", "Dhol & DJ", "Mehndi Artist"],
      defaultServices: ["Venue", "Catering", "Theme Décor", "DJ & Sound", "Photography", "Mehndi Artist", "Anchor / Host", "Live Chaat Counter"],
      venues: ["emerald-resort", "nawab-haveli", "darbar-lawn", "saffron-banquet"]
    },
    {
      id: "sagai",
      name: "Sagai / Roka & Engagement",
      group: "wedding",
      groupLabel: "Shaadi & Pre-Wedding",
      quote: "“Ring ceremony royal style — stage, candid photos aur shahi daawat!”",
      guestsRange: "40 – 400 Mehmaan",
      defaultGuests: 120,
      budgetRange: "₹40,000 – ₹3,00,000",
      defaultBudget: "₹75,000 – ₹2,00,000",
      img: U("1640953146604-2596432ee1eb"),
      tags: ["Ring Stage", "AC Banquet", "Live Mocktails", "Candid Photos"],
      defaultServices: ["Venue", "Catering", "Theme Décor", "Lighting", "Photography", "Videography", "Makeup & Styling"],
      venues: ["saffron-banquet", "nawab-haveli", "darbar-lawn", "gangavista-rooftop"]
    },
    {
      id: "birthday",
      name: "Birthday Dhamaka (Kids & Milestone)",
      group: "family",
      groupLabel: "Family & Kids",
      quote: "“1st birthday ho ya 50th — theme balloon décor, cake aur non-stop masti!”",
      guestsRange: "15 – 250 Mehmaan",
      defaultGuests: 60,
      budgetRange: "₹15,000 – ₹1,50,000",
      defaultBudget: "₹25,000 – ₹75,000",
      img: U("1694043325785-d841a964257f"),
      tags: ["Theme Balloon", "Custom Cake", "Games Host", "Zero Hall Fee"],
      defaultServices: ["Venue", "Catering", "Theme Décor", "Cake & Dessert Bar", "Photography", "Anchor / Host", "DJ & Sound"],
      venues: ["zayka-restaurant", "gangavista-rooftop", "saffron-banquet"]
    },
    {
      id: "kitty",
      name: "Kitty Party & Ladies Day Out",
      group: "social",
      groupLabel: "Friends & Kitty",
      quote: "“Chai pe charcha, tambola aur chatpata snacks — bina hall-booking drama!”",
      guestsRange: "10 – 60 Mehmaan",
      defaultGuests: 25,
      budgetRange: "₹8,000 – ₹45,000",
      defaultBudget: "Under ₹25,000",
      img: U("1767114915989-c6ab3c8fc42e"),
      tags: ["Private Lounge", "Tambola & Mic", "Chatpata Starters", "Mocktail Bar"],
      defaultServices: ["Venue", "Catering", "Anchor / Host", "Live Chaat Counter"],
      venues: ["zayka-restaurant", "gangavista-rooftop", "saffron-banquet"]
    },
    {
      id: "anniversary",
      name: "Anniversary & Jubilee Night",
      group: "family",
      groupLabel: "Family & Kids",
      quote: "“Pyaar ke saalon ka jashn — rooftop candlelight ya grand family gala!”",
      guestsRange: "20 – 300 Mehmaan",
      defaultGuests: 80,
      budgetRange: "₹20,000 – ₹2,00,000",
      defaultBudget: "₹25,000 – ₹75,000",
      img: U("1517248135467-4c7edcad34c4"),
      tags: ["Rooftop Deck", "Live Ghazal/DJ", "Couple Entry", "Cake & Toast"],
      defaultServices: ["Venue", "Catering", "Theme Décor", "Photography", "Cake & Dessert Bar", "Live Band / Orchestra"],
      venues: ["gangavista-rooftop", "nawab-haveli", "zayka-restaurant", "darbar-lawn"]
    },
    {
      id: "godh-bharai",
      name: "Godh Bharai & Family Pooja",
      group: "family",
      groupLabel: "Family & Kids",
      quote: "“Shuddh shakahari daawat, genda phool décor aur parivarik sanskar!”",
      guestsRange: "30 – 250 Mehmaan",
      defaultGuests: 80,
      budgetRange: "₹25,000 – ₹1,50,000",
      defaultBudget: "₹25,000 – ₹75,000",
      img: U("1585937421612-70a008356fbe"),
      tags: ["100% Pure Veg", "Jain Counter", "Morning Slots", "Floral Jhoola"],
      defaultServices: ["Venue", "Catering", "Theme Décor", "Photography", "Mehndi Artist"],
      venues: ["saffron-banquet", "nawab-haveli", "zayka-restaurant"]
    },
    {
      id: "corporate",
      name: "Corporate Party, Launch & Diwali",
      group: "corporate",
      groupLabel: "Corporate & Office",
      quote: "“Team treat, product launch ya year-end DJ — ek invoice, poora bandobast!”",
      guestsRange: "25 – 800 Mehmaan",
      defaultGuests: 120,
      budgetRange: "₹30,000 – ₹5,00,000",
      defaultBudget: "₹75,000 – ₹2,00,000",
      img: U("1641996250159-9d2bbfb483fa"),
      tags: ["Stage & LED", "Projector & Mic", "Cocktail & Dinner", "GST Billing"],
      defaultServices: ["Venue", "Catering", "DJ & Sound", "Lighting", "Anchor / Host", "Photography", "Transportation"],
      venues: ["darbar-lawn", "gangavista-rooftop", "emerald-resort", "zayka-restaurant"]
    }
  ];

  /* ---------- State ---------- */
  let activeGroup = "all";
  let activeEventIdx = 0;
  let selectedServices = new Set(EVENTS[0].defaultServices);
  let selectedVenueId = EVENTS[0].venues[0];
  let guests = EVENTS[0].defaultGuests;
  let budget = EVENTS[0].defaultBudget;

  /* ---------- Elements ---------- */
  const nav = document.getElementById("nav");
  const evCatPills = document.getElementById("evCatPills");
  const evSearch = document.getElementById("evSearch");
  const evGrid = document.getElementById("evGrid");
  const evCount = document.getElementById("evCount");
  const evEmpty = document.getElementById("evEmpty");
  const evSwitcher = document.getElementById("evSwitcher");
  const plSvcChips = document.getElementById("plSvcChips");
  const plRecVenues = document.getElementById("plRecVenues");
  const plGuestsRange = document.getElementById("plGuestsRange");
  const plGuestsOut = document.getElementById("plGuestsOut");
  const plDate = document.getElementById("plDate");
  const plFlex = document.getElementById("plFlex");
  const plArea = document.getElementById("plArea");
  const plBudgets = document.getElementById("plBudgets");
  const plNameInput = document.getElementById("plNameInput");
  const plPhone = document.getElementById("plPhone");
  const plNotes = document.getElementById("plNotes");
  const plErr = document.getElementById("plErr");

  plDate.min = new Date().toISOString().slice(0, 10);
  document.querySelectorAll(".js-ev-total").forEach(el => { el.textContent = EVENTS.length; });

  addEventListener("scroll", () => nav.classList.toggle("is-solid", scrollY > 30), { passive: true });
  nav.classList.toggle("is-solid", scrollY > 30);

  /* ---------- Render Catalog ---------- */
  function renderGroupPills() {
    evCatPills.innerHTML = EVENT_GROUPS.map(g => {
      const n = g.key === "all" ? EVENTS.length : EVENTS.filter(e => e.group === g.key).length;
      return `<button type="button" class="cat-pill" data-group="${g.key}" aria-pressed="${g.key === activeGroup}">
        <span>${g.label}</span><b>${n}</b>
      </button>`;
    }).join("");
  }

  function renderCatalog() {
    const q = evSearch.value.trim().toLowerCase();
    const list = EVENTS.map((ev, i) => ({ ev, i })).filter(({ ev }) =>
      (activeGroup === "all" || ev.group === activeGroup) &&
      (`${ev.name} ${ev.groupLabel} ${ev.quote} ${ev.tags.join(" ")}`.toLowerCase().includes(q))
    );

    evCount.textContent = `Showing ${list.length} of ${EVENTS.length} event types`;
    evEmpty.hidden = list.length !== 0;

    evGrid.innerHTML = list.map(({ ev, i }) => `
      <article class="ev-card ${i === activeEventIdx ? "is-selected" : ""}" data-ev="${ev.id}" data-select-ev="${i}" tabindex="0" role="button" aria-label="Plan ${ev.name}">
        <div class="ev-card__media">
          <img src="${ev.img}" alt="${ev.name}" loading="lazy">
          <span class="ev-card__group">${ev.groupLabel}</span>
        </div>
        <div class="ev-card__body">
          <h3>${ev.name}</h3>
          <p class="ev-card__quote">${ev.quote}</p>
          <p class="ev-card__meta">Mehmaan: ${ev.guestsRange}</p>
          <div class="ev-card__tags">${ev.tags.map(t => `<span>${t}</span>`).join("")}</div>
          <div class="ev-card__foot">
            <span class="ev-card__budget">${ev.budgetRange}</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${(() => {
                const STUDIO_URL = {
                  shaadi: "../shaadi/index.html",
                  "mehndi-haldi": "../shaadi/index.html",
                  sagai: "../shaadi/index.html",
                  birthday: "../birthday/index.html",
                  kitty: "../kitty/index.html",
                  anniversary: "../family/index.html",
                  "godh-bharai": "../family/index.html",
                  corporate: "../corporate/index.html"
                };
                const url = STUDIO_URL[ev.id];
                return url ? `<a class="btn btn--kattha btn--sm" href="${url}" onclick="event.stopPropagation()">Open Studio ↗</a>` : "";
              })()}
              <span class="btn ${i === activeEventIdx ? "btn--haldi" : "ev-card__planbtn"} btn--sm">
                ${i === activeEventIdx ? "Planning Now ✓" : "Plan Karein →"}
              </span>
            </div>
          </div>
        </div>
      </article>`).join("");

    renderGroupPills();
  }

  /* ---------- Render Planner ---------- */
  function selectEvent(idx, shouldScroll = false) {
    activeEventIdx = idx;
    const ev = EVENTS[idx];
    selectedServices = new Set(ev.defaultServices);
    selectedVenueId = ev.venues[0];
    guests = ev.defaultGuests;
    budget = ev.defaultBudget;

    plGuestsRange.value = guests;
    plGuestsOut.textContent = guests;

    document.getElementById("plImg").src = ev.img;
    document.getElementById("plImg").alt = ev.name;
    document.getElementById("plBadge").textContent = ev.groupLabel;
    document.getElementById("plName").textContent = ev.name;
    document.getElementById("plQuote").textContent = ev.quote;
    document.getElementById("pvDoneBox").hidden = true;
    document.querySelector(".planner__form")?.setAttribute("data-ev", ev.id);
    document.getElementById("pvCard")?.setAttribute("data-ev", ev.id);

    renderSwitcher();
    renderServices();
    renderVenues();
    renderBudgets();
    renderCatalog();
    syncPreview();

    if (shouldScroll) {
      const y = document.getElementById("event-planner").getBoundingClientRect().top + scrollY - 82;
      scrollTo({ top: y, behavior: "smooth" });
    }
  }

  function renderSwitcher() {
    evSwitcher.innerHTML = EVENTS.map((ev, i) => `
      <button type="button" class="ev-swbtn" data-ev="${ev.id}" data-select-ev="${i}" aria-pressed="${i === activeEventIdx}">
        ${ev.name.split("(")[0].trim()}
      </button>`).join("");
  }

  function renderServices() {
    plSvcChips.innerHTML = ALL_SERVICES.map(s => `
      <button type="button" class="svc-chip" data-svc="${s}" aria-pressed="${selectedServices.has(s)}">${s}</button>
    `).join("");
  }

  function renderVenues() {
    const ev = EVENTS[activeEventIdx];
    const list = ev.venues.map(id => VENUES_MAP[id]).filter(Boolean);
    plRecVenues.innerHTML = list.map(v => `
      <div class="rec-v" role="button" tabindex="0" data-rec-venue="${v.id}" aria-pressed="${v.id === selectedVenueId}">
        <small>${v.area}</small>
        <strong>${v.name}</strong>
        <span>${v.info}</span>
        <a href="../venue.html#venue=${v.id}" onclick="event.stopPropagation()">Venue Profile &amp; Menu Dekho ↗</a>
      </div>`).join("");
  }

  function renderBudgets() {
    plBudgets.innerHTML = BUDGETS.map(b => `
      <button type="button" class="b-chip" role="radio" data-budget="${b}" aria-checked="${b === budget}">${b}</button>
    `).join("");
  }

  function fmtDate(d) {
    if (!d) return "";
    return new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function syncPreview() {
    const ev = EVENTS[activeEventIdx];
    const v = VENUES_MAP[selectedVenueId];
    document.getElementById("pvEvent").textContent = ev.name;
    document.getElementById("pvGuests").textContent = guests;
    document.getElementById("pvDate").textContent = plDate.value ? fmtDate(plDate.value) : (plFlex.checked ? "Flexible" : "TBD");
    document.getElementById("pvArea").textContent = plArea.value.trim() || (v ? v.area : "Kanpur");
    document.getElementById("pvBudget").textContent = budget;
    document.getElementById("pvSvcCount").textContent = selectedServices.size;
    document.getElementById("pvSvcs").textContent = selectedServices.size ? [...selectedServices].join(" · ") : "Koi service select karein";
    document.getElementById("pvVenue").textContent = v ? `${v.name} (${v.area})` : "PartyBala Best Match";
  }

  /* ---------- Events Listeners ---------- */
  document.addEventListener("click", e => {
    const gBtn = e.target.closest("[data-group]");
    if (gBtn) { activeGroup = gBtn.dataset.group; renderCatalog(); return; }

    const evBtn = e.target.closest("[data-select-ev]");
    if (evBtn) { selectEvent(Number(evBtn.dataset.selectEv), true); return; }

    const svcBtn = e.target.closest("[data-svc]");
    if (svcBtn) {
      const s = svcBtn.dataset.svc;
      selectedServices.has(s) ? selectedServices.delete(s) : selectedServices.add(s);
      renderServices();
      syncPreview();
      return;
    }

    const vBtn = e.target.closest("[data-rec-venue]");
    if (vBtn) {
      selectedVenueId = vBtn.dataset.recVenue;
      renderVenues();
      syncPreview();
      return;
    }

    const bBtn = e.target.closest("[data-budget]");
    if (bBtn) {
      budget = bBtn.dataset.budget;
      renderBudgets();
      syncPreview();
    }
  });

  evGrid.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-select-ev]");
      if (card) { e.preventDefault(); selectEvent(Number(card.dataset.selectEv), true); }
    }
  });

  evSearch.addEventListener("input", renderCatalog);
  document.getElementById("evReset").addEventListener("click", () => {
    activeGroup = "all"; evSearch.value = ""; renderCatalog();
  });

  document.getElementById("plResetSvcs").addEventListener("click", () => {
    selectedServices = new Set(EVENTS[activeEventIdx].defaultServices);
    renderServices();
    syncPreview();
  });

  plGuestsRange.addEventListener("input", () => {
    guests = Number(plGuestsRange.value);
    plGuestsOut.textContent = guests;
    syncPreview();
  });

  [plDate, plFlex, plArea].forEach(el => el.addEventListener("input", syncPreview));
  plDate.addEventListener("change", syncPreview);
  plFlex.addEventListener("change", syncPreview);

  plPhone.addEventListener("input", e => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
  });

  /* ---------- Submit Event Plan ---------- */
  document.getElementById("plannerForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = plNameInput.value.trim();
    const phone = plPhone.value.trim();
    const ok = name.length > 1 && /^[6-9]\d{9}$/.test(phone) && selectedServices.size > 0;
    plErr.hidden = ok;
    if (!ok) return;

    const ev = EVENTS[activeEventIdx];
    const v = VENUES_MAP[selectedVenueId];
    const id = "PB-" + Date.now().toString(36).slice(-5).toUpperCase();
    const area = plArea.value.trim() || (v ? v.area : "Kanpur");
    const dateStr = plDate.value ? fmtDate(plDate.value) : (plFlex.checked ? "Flexible" : "To be decided");

    const lead = {
      id,
      occasion: ev.name,
      guests,
      date: plDate.value || null,
      datesFlexible: plFlex.checked,
      city: "Kanpur",
      area,
      preferredVenue: v ? v.name : null,
      services: [...selectedServices],
      budget,
      name,
      phone: "+91" + phone,
      notes: plNotes.value.trim() || null,
      source: "partybala-events-planner",
      submittedAt: new Date().toISOString()
    };

    try {
      const all = JSON.parse(localStorage.getItem("pb_leads") || "[]");
      all.push(lead);
      localStorage.setItem("pb_leads", JSON.stringify(all));
    } catch (_) {}

    const msg = [
      `Namaste PartyBala, mera custom Event Plan (${id}):`,
      `• Event: ${ev.name}`,
      `• Guests: ${guests}`,
      `• Date: ${dateStr}`,
      `• Area: ${area}`,
      v ? `• Preferred Venue: ${v.name}` : "",
      `• Services: ${[...selectedServices].join(", ")}`,
      `• Budget: ${budget}`,
      plNotes.value.trim() ? `• Notes: ${plNotes.value.trim()}` : "",
      `— ${name}, +91 ${phone}`
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    document.getElementById("pvStatus").textContent = `${id} · SAVED`;
    document.getElementById("pvWaDirect").href = waUrl;
    document.getElementById("pvDoneBox").hidden = false;
    window.open(waUrl, "_blank", "noopener");
  });

  /* ---------- Init (supports #event=<id> hash) ---------- */
  const m = location.hash.match(/^#event=([a-z0-9-]+)$/i);
  const startIdx = m ? Math.max(0, EVENTS.findIndex(ev => ev.id === m[1])) : 0;
  selectEvent(startIdx, false);
})();
