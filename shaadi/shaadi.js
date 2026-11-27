/* =========================================================
   PartyBala — Shaadi & Pre-Wedding Studio JS (/shaadi/)
   ========================================================= */
(() => {
  "use strict";
  const WHATSAPP = "918933073307";
  const INR = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  const FUNCTIONS = ["Roka / Sagai", "Haldi", "Mehndi", "Sangeet Night", "Shaadi & Phera", "Grand Reception"];
  const THEMES = [
    { id: "mughal-mandap", name: "Royal Mughal Mandap", tag: "Grand Shaadi", vibe: "Classic Red & Gold", palette: "Sindoor Red · Marigold · Brass Diya", desc: "Carved arch mandap, floral jharokha backdrop aur warm mashal lighting." },
    { id: "haldi-phool", name: "Phoolon Ki Haldi & Mehndi", tag: "Day Function", vibe: "Yellow & Genda", palette: "Haldi Yellow · Genda · Cane Jhoola", desc: "Poolside urli bowls, phoolon ki chadar aur dholki-tashe beats." },
    { id: "sufi-sangeet", name: "Sufi & Sangeet Glam Night", tag: "Dance & DJ", vibe: "Mirror & Fairy Lights", palette: "Rani Pink · Mirror Truss · Cold Pyro", desc: "LED dance floor, truss concert sound aur couple entry sparkles." },
    { id: "pastel-phera", name: "Pastel Daylight Phera", tag: "Trending", vibe: "Blush & Ivory", palette: "Gulabi Rose · Mogra · Ivory Drapes", desc: "Breezy morning phere, soft mogra garlands aur acoustic shehnai." },
    { id: "nawab-haveli", name: "Awadhi Haveli Heritage", tag: "Boutique", vibe: "Carved Sandstone", palette: "Jharokha · Velvet · Chandeliers", desc: "Vintage haveli courtyard, ghazal stage aur shahi dastarkhwan." },
    { id: "sattvic-sanskar", name: "100% Pure-Veg Sanskar", tag: "Pure Veg", vibe: "Traditional & Serene", palette: "Tulsi Green · Saffron · Vedic Mandap", desc: "Smokeless hawan setup, Jain rasoi aur traditional parivaar hospitality." }
  ];

  const PACKAGES = [
    { id: "sagai-pre", badge: "Pre-Wedding / Sagai", name: "Shagun Function", sub: "Best for Sagai, Haldi, Mehndi or Intimate Ceremony", price: 799, hit: false, items: ["2 Welcome Coolers + Kulhad Chai", "4 Starters + Live Kanpur Chaat", "3 Main Course + Dal Makhani + Pulao + Naan", "2 Desserts (Gulab Jamun + Rasmalai)", "Hall / Courtyard + Basic Floral Stage"] },
    { id: "shahi-gala", badge: "Sabse Zyada Hit", name: "Shahi Sangeet & Shaadi", sub: "Full AC Banquet + Open Lawn wedding gala", price: 1199, hit: true, items: ["Live Mocktail Bar + Espresso Station", "6 Starters + Live Tandoor & Chinese Counter", "4 Main Course + Biryani + Assorted Breads", "3 Desserts + Live Jalebi Rabri", "Full Lawn + Banquet + 4 Bridal Suites + Valet"] },
    { id: "destination-2day", badge: "2-Day Campus Buyout", name: "Royal Destination Shaadi", sub: "All-meals hospitality with 28 guest rooms", price: 1999, hit: false, items: ["Haldi, Mehndi, Sangeet, Shaadi & Breakfast Meals", "8 Starters + 4 Regional Live Food Counters", "6 Main Course + Royal Awadhi Dastarkhwan", "4 Desserts + Paan & Kulfi Cart", "All 28 Rooms + 2 Suites + Poolside + Mega Lawn"] }
  ];

  const VENUES = [
    { id: "darbar-lawn", name: "Darbar Heritage Lawn & Mandap", area: "Civil Lines", desc: "80–1,200 guests · Open Lawn + Sheesh Mahal AC Hall + 4 Bridal Suites + Valet.", img: U("1587271636175-90d58cdad458") },
    { id: "emerald-resort", name: "Emerald Garden Resort & Poolside", area: "Bithoor Road", desc: "100–2,000 guests · Poolside Haldi + 2,000-guest Mega Lawn + 28 Deluxe Rooms.", img: U("1621801306185-8c0ccf9c8eb8") },
    { id: "nawab-haveli", name: "Nawab Haveli Boutique Lawn", area: "Cantt", desc: "60–600 guests · Sandstone Jharokha Lawn + Darbar Hall + Free Menu Tasting.", img: U("1640953146604-2596432ee1eb") },
    { id: "saffron-banquet", name: "Saffron Courtyard Pure-Veg", area: "Kakadeo", desc: "40–450 guests · 100% Pure-Veg & Jain Rasoi + Tulsi Courtyard + Pillarless Hall.", img: U("1585937421612-70a008356fbe") }
  ];

  const DIETS = ["100% Pure Veg", "Pure Veg + Jain Counter", "Veg & Non-Veg Separate Kitchens"];
  const SERVICES = ["Mandap & Floral Décor", "Awadhi Catering & Chaat", "DJ, Sound & Truss", "Candid Photo & Drone", "Bridal Makeup & Mehndi", "Cold Pyro Bridal Entry", "Baraat Band / Dhol / Ghodi", "Guest Rooms & Transport"];

  let activeThemeId = THEMES[0].id;
  let activePkgId = PACKAGES[1].id;
  let activeVenueId = VENUES[0].id;
  let guestCount = 350;
  let activeDiet = DIETS[0];
  const selectedFns = new Set(["Roka / Sagai", "Haldi", "Sangeet Night", "Shaadi & Phera"]);
  const selectedSvcs = new Set(["Mandap & Floral Décor", "Awadhi Catering & Chaat", "DJ, Sound & Truss", "Candid Photo & Drone"]);

  const nav = document.getElementById("nav");
  const shGuestRange = document.getElementById("shGuestRange");
  const shGuestOut = document.getElementById("shGuestOut");
  const shGuestInput = document.getElementById("shGuestInput");
  const shDate = document.getElementById("shDate");
  const shFlex = document.getElementById("shFlex");
  const shHostName = document.getElementById("shHostName");
  const shPhone = document.getElementById("shPhone");
  const shFamilyName = document.getElementById("shFamilyName");
  const shNotes = document.getElementById("shNotes");
  const shErr = document.getElementById("shErr");

  shDate.min = new Date().toISOString().slice(0, 10);
  addEventListener("scroll", () => nav.classList.toggle("is-solid", scrollY > 30), { passive: true });
  nav.classList.toggle("is-solid", scrollY > 30);

  function renderThemes() {
    document.getElementById("shThemeGrid").innerHTML = THEMES.map(t => `
      <article class="theme-card ${t.id === activeThemeId ? "is-on" : ""}" data-shtheme="${t.id}" tabindex="0" role="button">
        <div class="theme-card__top"><span class="theme-card__tag">${t.tag}</span><span class="theme-card__vibe">${t.vibe}</span></div>
        <h3>${t.name}</h3>
        <p class="theme-card__palette">${t.palette}</p>
        <p class="theme-card__desc">${t.desc}</p>
        <span class="btn ${t.id === activeThemeId ? "btn--kattha" : "btn--rani"} btn--sm">${t.id === activeThemeId ? "Selected Theme ✓" : "Is Theme Ko Chuno →"}</span>
      </article>`).join("");
    document.getElementById("shThemeChips").innerHTML = THEMES.map(t => `<button type="button" class="sp-chip" data-shtheme="${t.id}" aria-pressed="${t.id === activeThemeId}">${t.name}</button>`).join("");
  }

  function renderPackages() {
    document.getElementById("shPkgGrid").innerHTML = PACKAGES.map(p => `
      <article class="pkg ${p.hit ? "pkg--hit" : ""} ${p.id === activePkgId ? "pkg--on" : ""}">
        <span class="pkg__badge">${p.badge}</span>
        <h3>${p.name}</h3>
        <p class="pkg__sub">${p.sub}</p>
        <ul>${p.items.map(i => `<li>${i}</li>`).join("")}</ul>
        <div class="pkg__price">
          <strong>${INR(p.price)}</strong><small>/ plate*</small>
          <div class="pkg__total">${guestCount} mehmaan ≈ ${INR(p.price * guestCount)}*</div>
        </div>
        <button type="button" class="btn ${p.id === activePkgId ? "btn--kattha" : (p.hit ? "btn--rani" : "btn--haldi")}" data-shpkg="${p.id}">${p.id === activePkgId ? "Selected ✓" : `Choose ${p.name} →`}</button>
      </article>`).join("");
  }

  function renderVenues() {
    document.getElementById("shVenueGrid").innerHTML = VENUES.map(v => `
      <article class="sv-card">
        <div class="sv-card__img"><img src="${v.img}" alt="${v.name}" loading="lazy"></div>
        <div class="sv-card__body">
          <span class="sv-card__area">${v.area}, Kanpur</span>
          <h3>${v.name}</h3>
          <p>${v.desc}</p>
          <div class="sv-card__actions">
            <button type="button" class="btn ${v.id === activeVenueId ? "btn--kattha" : "btn--rani"} btn--sm" data-shvenue="${v.id}">${v.id === activeVenueId ? "Selected ✓" : "Select Venue"}</button>
            <a class="btn btn--line btn--sm" href="../venue.html#venue=${v.id}">Full Profile ↗</a>
          </div>
        </div>
      </article>`).join("");
    document.getElementById("shVenueChips").innerHTML = VENUES.map(v => `<button type="button" class="sp-chip" role="radio" data-shvenue="${v.id}" aria-checked="${v.id === activeVenueId}">${v.name}</button>`).join("");
  }

  function renderPlannerChips() {
    document.getElementById("shFnChips").innerHTML = FUNCTIONS.map(f => `<button type="button" class="sp-chip" data-shfn="${f}" aria-pressed="${selectedFns.has(f)}">${f}</button>`).join("");
    document.getElementById("shDietChips").innerHTML = DIETS.map(d => `<button type="button" class="sp-chip" role="radio" data-shdiet="${d}" aria-checked="${d === activeDiet}">${d}</button>`).join("");
    document.getElementById("shSvcChips").innerHTML = SERVICES.map(s => `<button type="button" class="sp-chip" data-shsvc="${s}" aria-pressed="${selectedSvcs.has(s)}">${s}</button>`).join("");
  }

  const fmtDate = d => d ? new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";

  function syncPreview() {
    const t = THEMES.find(x => x.id === activeThemeId);
    const p = PACKAGES.find(x => x.id === activePkgId);
    const v = VENUES.find(x => x.id === activeVenueId);

    document.getElementById("spThemeTxt").textContent = t.name;
    document.getElementById("spPkgTxt").textContent = `${p.name} (${INR(p.price)}/plate)`;
    document.getElementById("pvShFamily").textContent = shFamilyName.value.trim() || "Shubh Vivah · Kanpur";
    document.getElementById("pvShTheme").textContent = t.name;
    document.getElementById("pvShGuests").textContent = guestCount;
    document.getElementById("pvShBudget").textContent = `${INR(p.price * guestCount)}*`;
    document.getElementById("pvShDate").textContent = shDate.value ? fmtDate(shDate.value) : (shFlex.checked ? "Flexible" : "TBD");
    document.getElementById("pvShDiet").textContent = activeDiet.includes("Pure") ? "Pure Veg" : "Veg + Non-Veg";
    document.getElementById("pvShFnCount").textContent = `${selectedFns.size} Events`;
    document.getElementById("pvShFns").textContent = selectedFns.size ? [...selectedFns].join(" · ") : "Select functions";
    document.getElementById("pvShVenuePkg").textContent = `${v.name} · ${p.name}`;
    document.getElementById("pvShSvcs").textContent = selectedSvcs.size ? [...selectedSvcs].join(" · ") : "Standard";
  }

  function setGuests(n) {
    guestCount = Math.min(2000, Math.max(80, Math.round(Number(n) || 350)));
    shGuestRange.value = guestCount;
    shGuestOut.textContent = guestCount;
    shGuestInput.value = guestCount;
    renderPackages();
    syncPreview();
  }

  document.addEventListener("click", e => {
    const tBtn = e.target.closest("[data-shtheme]");
    if (tBtn) {
      activeThemeId = tBtn.dataset.shtheme; renderThemes(); syncPreview();
      if (tBtn.classList.contains("theme-card")) scrollTo({ top: document.getElementById("shaadi-planner").offsetTop - 80, behavior: "smooth" });
      return;
    }
    const pBtn = e.target.closest("[data-shpkg]");
    if (pBtn) {
      activePkgId = pBtn.dataset.shpkg; renderPackages(); syncPreview();
      scrollTo({ top: document.getElementById("shaadi-planner").offsetTop - 80, behavior: "smooth" });
      return;
    }
    const vBtn = e.target.closest("[data-shvenue]");
    if (vBtn) { activeVenueId = vBtn.dataset.shvenue; renderVenues(); syncPreview(); return; }
    const fBtn = e.target.closest("[data-shfn]");
    if (fBtn) { const f = fBtn.dataset.shfn; selectedFns.has(f) ? selectedFns.delete(f) : selectedFns.add(f); renderPlannerChips(); syncPreview(); return; }
    const dBtn = e.target.closest("[data-shdiet]");
    if (dBtn) { activeDiet = dBtn.dataset.shdiet; renderPlannerChips(); syncPreview(); return; }
    const sBtn = e.target.closest("[data-shsvc]");
    if (sBtn) { const s = sBtn.dataset.shsvc; selectedSvcs.has(s) ? selectedSvcs.delete(s) : selectedSvcs.add(s); renderPlannerChips(); syncPreview(); }
  });

  shGuestRange.addEventListener("input", () => setGuests(shGuestRange.value));
  shGuestInput.addEventListener("input", () => { if (shGuestInput.value) setGuests(shGuestInput.value); });
  [shDate, shFlex, shFamilyName].forEach(el => el.addEventListener("input", syncPreview));
  shDate.addEventListener("change", syncPreview);
  shFlex.addEventListener("change", syncPreview);
  shPhone.addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10); });

  document.getElementById("shForm").addEventListener("submit", e => {
    e.preventDefault();
    const host = shHostName.value.trim(), phone = shPhone.value.trim();
    const ok = host.length > 1 && /^[6-9]\d{9}$/.test(phone) && selectedFns.size > 0;
    shErr.hidden = ok;
    if (!ok) return;

    const t = THEMES.find(x => x.id === activeThemeId);
    const p = PACKAGES.find(x => x.id === activePkgId);
    const v = VENUES.find(x => x.id === activeVenueId);
    const id = "PB-W" + Date.now().toString(36).slice(-4).toUpperCase();
    const dateStr = shDate.value ? fmtDate(shDate.value) : (shFlex.checked ? "Flexible" : "TBD");

    try {
      const all = JSON.parse(localStorage.getItem("pb_leads") || "[]");
      all.push({ id, occasion: "Shaadi & Pre-Wedding", family: shFamilyName.value.trim() || null, functions: [...selectedFns], theme: t.name, package: p.name, guests: guestCount, date: shDate.value || null, diet: activeDiet, venue: v.name, services: [...selectedSvcs], name: host, phone: "+91" + phone, notes: shNotes.value.trim() || null, source: "partybala-shaadi-studio", submittedAt: new Date().toISOString() });
      localStorage.setItem("pb_leads", JSON.stringify(all));
    } catch (_) {}

    const msg = [
      `Namaste PartyBala, Shaadi Proposal enquiry (${id}):`,
      shFamilyName.value.trim() ? `• Celebration: ${shFamilyName.value.trim()}` : "",
      `• Functions: ${[...selectedFns].join(", ")}`,
      `• Theme: ${t.name}`,
      `• Guests: ${guestCount} · Package: ${p.name} (${INR(p.price)}/plate ≈ ${INR(p.price * guestCount)})`,
      `• Venue: ${v.name} (${v.area})`,
      `• Date: ${dateStr} · Rasoi: ${activeDiet}`,
      selectedSvcs.size ? `• Services: ${[...selectedSvcs].join(", ")}` : "",
      shNotes.value.trim() ? `• Notes: ${shNotes.value.trim()}` : "",
      `— ${host}, +91 ${phone}`
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    document.getElementById("pvShFoot").textContent = `${id} · SAVED`;
    document.getElementById("pvShWa").href = waUrl;
    document.getElementById("pvShDone").hidden = false;
    window.open(waUrl, "_blank", "noopener");
  });

  renderThemes(); renderPackages(); renderVenues(); renderPlannerChips(); syncPreview();
})();
