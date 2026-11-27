/* =========================================================
   PartyBala — Family Celebrations Studio JS (/family/)
   ========================================================= */
(() => {
  "use strict";
  const WHATSAPP = "918933073307";
  const INR = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  const OCCASIONS = [
    { id: "godh-bharai", name: "Godh Bharai", tag: "Maa & Baby", vibe: "Floral Jhoola", decor: "Genda & Mogra Floral Jhoola · Dholki", desc: "Shuddh shakahari lunch, mehndi corner, floral jhoola aur couple photo stage." },
    { id: "anniversary", name: "Anniversary & Jubilee", tag: "25th / 50th", vibe: "Warm & Royal", decor: "Roses · Candlelight · Family Stage", desc: "Silver ya golden jubilee ke liye sit-down dinner, cake & live ghazal/music." },
    { id: "griha-pravesh", name: "Griha Pravesh & Pooja", tag: "Morning Slot", vibe: "Hawan & Bhoj", decor: "Toran · Smokeless Hawan · Tulsi Setup", desc: "Subah pooja-katha ke baad 100% pure-veg & Jain family daawat." },
    { id: "mundan-naamkaran", name: "Mundan & Naamkaran", tag: "Baby Blessing", vibe: "Daylight Masti", decor: "Marigold Arch · Kids Corner · Chaas", desc: "Parivaar ke elders aur bacchon dono ke liye easy ground-floor AC hall." },
    { id: "family-reunion", name: "Family Reunion Daawat", tag: "Get-Together", vibe: "Gupshup & Thali", decor: "Round Tables · Acoustic Music · Chaat", desc: "Saalon baad milne wale rishtedaron ke liye unlimited snacks & buffet." },
    { id: "tilak-shagun", name: "Tilak & Chhota Shagun", tag: "Pre-Wedding", vibe: "Traditional", decor: "Saffron Backdrop · Shagun Thali", desc: "Simple, dignified aur clean pure-veg family gathering." }
  ];

  const PACKAGES = [
    { id: "shagun-veg", badge: "Morning Pooja / Lunch", name: "Shagun Pure-Veg", sub: "Best for morning pooja, godh bharai & family lunch", price: 649, hit: false, items: ["Masala Chaas & Fresh Lime Soda", "2 Pure-Veg Starters (Paneer Tikka & Hara Bhara Kebab)", "2 Veg Main Course + Dal + Jeera Rice + Puri / Naan", "Gulab Jamun + Boondi Raita", "Morning / Afternoon AC Hall + Courtyard Slot"] },
    { id: "utsav-thali", badge: "Sabse Zyada Hit", name: "Utsav Family Thali", sub: "Anniversary, naamkaran & milestone family dinner", price: 949, hit: true, items: ["2 Welcome Drinks + Cold Coffee", "4 Starters + Live Kanpur Aloo Tikki Chaat", "3 Main Course + Dal Makhani + Veg Pulao + Butter Naan", "2 Desserts (Rasmalai + Gulab Jamun)", "Floral Backdrop + Cordless Mic + AC Hall"] },
    { id: "maharaja-bhoj", badge: "Grand Parivar Bhoj", name: "Maharaja Parivar Bhoj", sub: "Silver/Golden jubilee gala with Jain counter & sweets", price: 1349, hit: false, items: ["3 Welcome Drinks + Kesar Badam Milk", "5 Starters + Live Chaat & South Indian Counter", "4 Main Course (Separate Jain Counter) + Breads", "3 Desserts + Live Moong Dal Halwa & Ice Cream", "Full Banquet + Changing Rooms + Candid Photo"] }
  ];

  const VENUES = [
    { id: "saffron-banquet", name: "Saffron Courtyard Pure-Veg", area: "Kakadeo", desc: "40–450 guests · 100% Pure-Veg & Jain Counter + Morning Pooja Slots + Wheelchair Ramp.", img: U("1585937421612-70a008356fbe") },
    { id: "nawab-haveli", name: "Nawab Haveli Boutique Hall", area: "Cantt", desc: "60–400 guests · Peaceful Cantt Courtyard + 3 AC Suites + Elder-Friendly Driveway.", img: U("1640953146604-2596432ee1eb") },
    { id: "zayka-restaurant", name: "Zayka Courtyard Restaurant", area: "Swaroop Nagar", desc: "20–100 guests · Private Family Dining Hall + Zero Hall Rental.", img: U("1517248135467-4c7edcad34c4") },
    { id: "darbar-lawn", name: "Darbar Heritage AC Banquet", area: "Civil Lines", desc: "50–280 guests · Sheesh Mahal Ground AC Hall + Valet Parking.", img: U("1587271636175-90d58cdad458") }
  ];

  const DIETS = ["100% Pure Veg", "Pure Veg + Jain Counter", "Veg & Non-Veg Mix"];
  const SLOTS = ["Morning Pooja (9 AM – 1 PM)", "Afternoon Lunch (12 – 4 PM)", "Evening Dinner (7 – 11 PM)"];
  const ADDONS = ["Floral Backdrop / Jhoola", "Jain Food Counter", "Dholki & Folk Singers", "Mehndi Artist", "Family Candid Photographer", "Custom Anniversary Cake", "Wheelchair / Valet Support"];

  let activeOccId = OCCASIONS[0].id;
  let activePkgId = PACKAGES[1].id;
  let activeVenueId = VENUES[0].id;
  let guestCount = 100;
  let activeDiet = DIETS[0];
  let activeSlot = SLOTS[0];
  const selectedAddons = new Set(["Floral Backdrop / Jhoola"]);

  const nav = document.getElementById("nav");
  const fmGuestRange = document.getElementById("fmGuestRange");
  const fmGuestOut = document.getElementById("fmGuestOut");
  const fmGuestInput = document.getElementById("fmGuestInput");
  const fmDate = document.getElementById("fmDate");
  const fmFlex = document.getElementById("fmFlex");
  const fmHostName = document.getElementById("fmHostName");
  const fmPhone = document.getElementById("fmPhone");
  const fmNotes = document.getElementById("fmNotes");
  const fmErr = document.getElementById("fmErr");

  fmDate.min = new Date().toISOString().slice(0, 10);
  addEventListener("scroll", () => nav.classList.toggle("is-solid", scrollY > 30), { passive: true });
  nav.classList.toggle("is-solid", scrollY > 30);

  function renderOccasions() {
    document.getElementById("fmThemeGrid").innerHTML = OCCASIONS.map(o => `
      <article class="theme-card ${o.id === activeOccId ? "is-on" : ""}" data-fmocc="${o.id}" tabindex="0" role="button">
        <div class="theme-card__top"><span class="theme-card__tag">${o.tag}</span><span class="theme-card__vibe">${o.vibe}</span></div>
        <h3>${o.name}</h3>
        <p class="theme-card__decor">${o.decor}</p>
        <p class="theme-card__desc">${o.desc}</p>
        <span class="btn ${o.id === activeOccId ? "btn--kattha" : "btn--rani"} btn--sm">${o.id === activeOccId ? "Selected ✓" : "Is Utsav Ko Chuno →"}</span>
      </article>`).join("");
    document.getElementById("fmOccChips").innerHTML = OCCASIONS.map(o => `<button type="button" class="fp-chip" data-fmocc="${o.id}" aria-pressed="${o.id === activeOccId}">${o.name}</button>`).join("");
  }

  function renderPackages() {
    document.getElementById("fmPkgGrid").innerHTML = PACKAGES.map(p => `
      <article class="pkg ${p.hit ? "pkg--hit" : ""} ${p.id === activePkgId ? "pkg--on" : ""}">
        <span class="pkg__badge">${p.badge}</span>
        <h3>${p.name}</h3>
        <p class="pkg__sub">${p.sub}</p>
        <ul>${p.items.map(i => `<li>${i}</li>`).join("")}</ul>
        <div class="pkg__price">
          <strong>${INR(p.price)}</strong><small>/ guest*</small>
          <div class="pkg__total">${guestCount} mehmaan ≈ ${INR(p.price * guestCount)}*</div>
        </div>
        <button type="button" class="btn ${p.id === activePkgId ? "btn--kattha" : (p.hit ? "btn--rani" : "btn--haldi")}" data-fmpkg="${p.id}">${p.id === activePkgId ? "Selected ✓" : `Choose ${p.name} →`}</button>
      </article>`).join("");
  }

  function renderVenues() {
    document.getElementById("fmVenueGrid").innerHTML = VENUES.map(v => `
      <article class="fv-card">
        <div class="fv-card__img"><img src="${v.img}" alt="${v.name}" loading="lazy"></div>
        <div class="fv-card__body">
          <span class="fv-card__area">${v.area}, Kanpur</span>
          <h3>${v.name}</h3>
          <p>${v.desc}</p>
          <div class="fv-card__actions">
            <button type="button" class="btn ${v.id === activeVenueId ? "btn--kattha" : "btn--rani"} btn--sm" data-fmvenue="${v.id}">${v.id === activeVenueId ? "Selected ✓" : "Select Venue"}</button>
            <a class="btn btn--line btn--sm" href="../venue.html#venue=${v.id}">Full Profile ↗</a>
          </div>
        </div>
      </article>`).join("");
    document.getElementById("fmVenueChips").innerHTML = VENUES.map(v => `<button type="button" class="fp-chip" role="radio" data-fmvenue="${v.id}" aria-checked="${v.id === activeVenueId}">${v.name} (${v.area})</button>`).join("");
  }

  function renderChips() {
    document.getElementById("fmDietChips").innerHTML = DIETS.map(d => `<button type="button" class="fp-chip" role="radio" data-fmdiet="${d}" aria-checked="${d === activeDiet}">${d}</button>`).join("");
    document.getElementById("fmSlotChips").innerHTML = SLOTS.map(s => `<button type="button" class="fp-chip" role="radio" data-fmslot="${s}" aria-checked="${s === activeSlot}">${s}</button>`).join("");
    document.getElementById("fmAddonChips").innerHTML = ADDONS.map(a => `<button type="button" class="fp-chip" data-fmaddon="${a}" aria-pressed="${selectedAddons.has(a)}">${a}</button>`).join("");
  }

  const fmtDate = d => d ? new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";

  function syncPreview() {
    const o = OCCASIONS.find(x => x.id === activeOccId);
    const p = PACKAGES.find(x => x.id === activePkgId);
    const v = VENUES.find(x => x.id === activeVenueId);

    document.getElementById("fpOccTxt").textContent = o.name;
    document.getElementById("fpPkgTxt").textContent = `${p.name} (${INR(p.price)}/guest)`;
    document.getElementById("pvFmOcc").textContent = o.name;
    document.getElementById("pvFmGuests").textContent = guestCount;
    document.getElementById("pvFmTotal").textContent = `${INR(p.price * guestCount)}*`;
    document.getElementById("pvFmDate").textContent = fmDate.value ? fmtDate(fmDate.value) : (fmFlex.checked ? "Flexible" : "TBD");
    document.getElementById("pvFmSlot").textContent = activeSlot.split("(")[0].trim();
    document.getElementById("pvFmDiet").textContent = activeDiet;
    document.getElementById("pvFmVenuePkg").textContent = `${v.name} · ${p.name}`;
    document.getElementById("pvFmAddons").textContent = selectedAddons.size ? [...selectedAddons].join(" · ") : "Standard Setup";
  }

  function setGuests(n) {
    guestCount = Math.min(450, Math.max(25, Math.round(Number(n) || 100)));
    fmGuestRange.value = guestCount;
    fmGuestOut.textContent = guestCount;
    fmGuestInput.value = guestCount;
    renderPackages();
    syncPreview();
  }

  document.addEventListener("click", e => {
    const oBtn = e.target.closest("[data-fmocc]");
    if (oBtn) {
      activeOccId = oBtn.dataset.fmocc; renderOccasions(); syncPreview();
      if (oBtn.classList.contains("theme-card")) scrollTo({ top: document.getElementById("fam-planner").offsetTop - 80, behavior: "smooth" });
      return;
    }
    const pBtn = e.target.closest("[data-fmpkg]");
    if (pBtn) {
      activePkgId = pBtn.dataset.fmpkg; renderPackages(); syncPreview();
      scrollTo({ top: document.getElementById("fam-planner").offsetTop - 80, behavior: "smooth" });
      return;
    }
    const vBtn = e.target.closest("[data-fmvenue]");
    if (vBtn) { activeVenueId = vBtn.dataset.fmvenue; renderVenues(); syncPreview(); return; }
    const dBtn = e.target.closest("[data-fmdiet]");
    if (dBtn) { activeDiet = dBtn.dataset.fmdiet; renderChips(); syncPreview(); return; }
    const sBtn = e.target.closest("[data-fmslot]");
    if (sBtn) { activeSlot = sBtn.dataset.fmslot; renderChips(); syncPreview(); return; }
    const aBtn = e.target.closest("[data-fmaddon]");
    if (aBtn) { const a = aBtn.dataset.fmaddon; selectedAddons.has(a) ? selectedAddons.delete(a) : selectedAddons.add(a); renderChips(); syncPreview(); }
  });

  fmGuestRange.addEventListener("input", () => setGuests(fmGuestRange.value));
  fmGuestInput.addEventListener("input", () => { if (fmGuestInput.value) setGuests(fmGuestInput.value); });
  [fmDate, fmFlex].forEach(el => el.addEventListener("input", syncPreview));
  fmDate.addEventListener("change", syncPreview);
  fmFlex.addEventListener("change", syncPreview);
  fmPhone.addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10); });

  document.getElementById("fmForm").addEventListener("submit", e => {
    e.preventDefault();
    const host = fmHostName.value.trim(), phone = fmPhone.value.trim();
    const ok = host.length > 1 && /^[6-9]\d{9}$/.test(phone);
    fmErr.hidden = ok;
    if (!ok) return;

    const o = OCCASIONS.find(x => x.id === activeOccId);
    const p = PACKAGES.find(x => x.id === activePkgId);
    const v = VENUES.find(x => x.id === activeVenueId);
    const id = "PB-F" + Date.now().toString(36).slice(-4).toUpperCase();
    const dateStr = fmDate.value ? fmtDate(fmDate.value) : (fmFlex.checked ? "Flexible" : "TBD");

    try {
      const all = JSON.parse(localStorage.getItem("pb_leads") || "[]");
      all.push({ id, occasion: o.name, package: p.name, guests: guestCount, date: fmDate.value || null, slot: activeSlot, diet: activeDiet, venue: v.name, addons: [...selectedAddons], name: host, phone: "+91" + phone, notes: fmNotes.value.trim() || null, source: "partybala-family-studio", submittedAt: new Date().toISOString() });
      localStorage.setItem("pb_leads", JSON.stringify(all));
    } catch (_) {}

    const msg = [
      `Namaste PartyBala, Family Celebration enquiry (${id}):`,
      `• Occasion: ${o.name}`,
      `• Guests: ${guestCount} · Package: ${p.name} (${INR(p.price)}/guest ≈ ${INR(p.price * guestCount)})`,
      `• Venue: ${v.name} (${v.area})`,
      `• Date & Slot: ${dateStr} · ${activeSlot}`,
      `• Rasoi: ${activeDiet}`,
      selectedAddons.size ? `• Add-ons: ${[...selectedAddons].join(", ")}` : "",
      fmNotes.value.trim() ? `• Notes: ${fmNotes.value.trim()}` : "",
      `— ${host}, +91 ${phone}`
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    document.getElementById("pvFmFoot").textContent = `${id} · SAVED`;
    document.getElementById("pvFmWa").href = waUrl;
    document.getElementById("pvFmDone").hidden = false;
    window.open(waUrl, "_blank", "noopener");
  });

  renderOccasions(); renderPackages(); renderVenues(); renderChips(); syncPreview();
})();
