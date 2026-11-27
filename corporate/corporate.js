/* =========================================================
   PartyBala — Corporate Events Studio JS (/corporate/)
   ========================================================= */
(() => {
  "use strict";
  const WHATSAPP = "918933073307";
  const INR = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  const FORMATS = [
    { id: "awards-night", name: "Team Night & Awards", tag: "Most Popular", vibe: "DJ + Trophies", setup: "Cluster Tables · Stage · Cordless Mics", desc: "Annual celebrations, star-performer awards, dinner buffet & DJ floor." },
    { id: "product-launch", name: "Product Launch / Dealer Meet", tag: "Brand Event", vibe: "LED & Press", setup: "Theatre Seating · Podium · LED Backdrop", desc: "Dealer conferences, ribbon-cutting stage, brand display & high-tea." },
    { id: "diwali-bash", name: "Office Diwali / Festive Bash", tag: "Festive Hit", vibe: "Diyas & Chaat", setup: "Marigold Décor · Tambola · Live Chaat", desc: "Diwali lights, ethnic dress code, team games, gifts & festive dinner." },
    { id: "team-sundowner", name: "Rooftop Team Sundowner", tag: "Chill Mixer", vibe: "Mocktails & Acoustic", setup: "Cabanas · Mocktail Bar · Finger Food", desc: "Target-hit celebration ya farewell evening Swaroop/Tilak Nagar rooftop par." },
    { id: "workshop-seminar", name: "Workshop & Training Meet", tag: "Day Meet", vibe: "Projector + Tea", setup: "U-Shape / Classroom · Tea Breaks · Lunch", desc: "Full-day seminar with morning tea/cookies, working lunch & AV support." },
    { id: "annual-offsite", name: "Resort Offsite & Gala", tag: "Full Day", vibe: "Lawn + Poolside", setup: "Team Games · Resort Lawn · Gala Dinner", desc: "Bithoor Road resort par team-building games, stay rooms & night gala." }
  ];

  const PACKAGES = [
    { id: "exec-meet", badge: "Day Meet / Lunch", name: "Executive Meet", sub: "Working lunch + tea/coffee breaks & projector setup", price: 599, hit: false, items: ["Morning & Evening Tea/Coffee + Cookies", "2 Veg Starters", "2 Main Course + Dal + Rice + Breads + Salad", "1 Dessert", "Private AC Hall + Projector Screen + Cordless Mic"] },
    { id: "team-sundowner", badge: "Sabse Zyada Hit", name: "Team Sundowner & DJ", sub: "Evening office party, Diwali night or farewell bash", price: 899, hit: true, items: ["2 Welcome Mocktails + Soft Drinks", "4 Starters (Veg & Non-Veg mix option)", "3 Main Course + Dal Makhani + Pulao + Naan", "2 Desserts (Gulab Jamun + Brownie)", "In-House DJ, Sound System & Mic (4 hours)"] },
    { id: "annual-gala", badge: "Full Production", name: "Annual Gala & Awards", sub: "Stage backdrop, emcee, live counters & full banquet", price: 1399, hit: false, items: ["Live Mocktail Bar + Espresso Station", "6 Gourmet Starters + Live Chaat Counter", "4 Main Course + Biryani + Assorted Breads", "3 Desserts + Live Jalebi", "Stage + Truss Lighting + Professional Emcee + Valet"] }
  ];

  const VENUES = [
    { id: "darbar-lawn", name: "Darbar Heritage AC Banquet", area: "Civil Lines", desc: "80–800 delegates · Sheesh Mahal AC Hall + Lawn + 80-Car Valet Parking.", img: U("1587271636175-90d58cdad458") },
    { id: "gangavista-rooftop", name: "Ganga Vista Rooftop & Lounge", area: "Tilak Nagar", desc: "25–200 delegates · Skyline Rooftop + Projector & Mic + In-House DJ.", img: U("1694043325785-d841a964257f") },
    { id: "emerald-resort", name: "Emerald Garden Resort", area: "Bithoor Road", desc: "100–800 delegates · Crystal Ballroom + Mega Lawn + 28 Stay Rooms.", img: U("1641996250159-9d2bbfb483fa") },
    { id: "zayka-restaurant", name: "Zayka Courtyard Private Hall", area: "Swaroop Nagar", desc: "20–100 delegates · Team lunch & farewell private AC section.", img: U("1517248135467-4c7edcad34c4") }
  ];

  const ADDONS = ["Stage & Brand Backdrop", "LED Wall / Projector", "Professional Emcee / Host", "DJ & Truss Lighting", "Corporate Event Photography", "Valet & Shuttle Transport", "Festive Gift Hampers"];

  let activeFmtId = FORMATS[0].id;
  let activePkgId = PACKAGES[1].id;
  let activeVenueId = VENUES[0].id;
  let guestCount = 100;
  const selectedAddons = new Set(["Stage & Brand Backdrop", "DJ & Truss Lighting"]);

  const nav = document.getElementById("nav");
  const cpGuestRange = document.getElementById("cpGuestRange");
  const cpGuestOut = document.getElementById("cpGuestOut");
  const cpGuestInput = document.getElementById("cpGuestInput");
  const cpOrgName = document.getElementById("cpOrgName");
  const cpDate = document.getElementById("cpDate");
  const cpSeat = document.getElementById("cpSeat");
  const cpFlex = document.getElementById("cpFlex");
  const cpHostName = document.getElementById("cpHostName");
  const cpPhone = document.getElementById("cpPhone");
  const cpEmail = document.getElementById("cpEmail");
  const cpNotes = document.getElementById("cpNotes");
  const cpErr = document.getElementById("cpErr");

  cpDate.min = new Date().toISOString().slice(0, 10);
  addEventListener("scroll", () => nav.classList.toggle("is-solid", scrollY > 30), { passive: true });
  nav.classList.toggle("is-solid", scrollY > 30);

  function renderFormats() {
    document.getElementById("cpFormatGrid").innerHTML = FORMATS.map(f => `
      <article class="theme-card ${f.id === activeFmtId ? "is-on" : ""}" data-cpfmt="${f.id}" tabindex="0" role="button">
        <div class="theme-card__top"><span class="theme-card__tag">${f.tag}</span><span class="theme-card__vibe">${f.vibe}</span></div>
        <h3>${f.name}</h3>
        <p class="theme-card__setup">${f.setup}</p>
        <p class="theme-card__desc">${f.desc}</p>
        <span class="btn ${f.id === activeFmtId ? "btn--kattha" : "btn--rani"} btn--sm">${f.id === activeFmtId ? "Selected Format ✓" : "Is Format Ko Chuno →"}</span>
      </article>`).join("");
    document.getElementById("cpFmtChips").innerHTML = FORMATS.map(f => `<button type="button" class="cp-chip" data-cpfmt="${f.id}" aria-pressed="${f.id === activeFmtId}">${f.name}</button>`).join("");
  }

  function renderPackages() {
    document.getElementById("cpPkgGrid").innerHTML = PACKAGES.map(p => `
      <article class="pkg ${p.hit ? "pkg--hit" : ""} ${p.id === activePkgId ? "pkg--on" : ""}">
        <span class="pkg__badge">${p.badge}</span>
        <h3>${p.name}</h3>
        <p class="pkg__sub">${p.sub}</p>
        <ul>${p.items.map(i => `<li>${i}</li>`).join("")}</ul>
        <div class="pkg__price">
          <strong>${INR(p.price)}</strong><small>/ delegate*</small>
          <div class="pkg__total">${guestCount} delegates ≈ ${INR(p.price * guestCount)}*</div>
        </div>
        <button type="button" class="btn ${p.id === activePkgId ? "btn--kattha" : (p.hit ? "btn--rani" : "btn--haldi")}" data-cppkg="${p.id}">${p.id === activePkgId ? "Selected ✓" : `Choose ${p.name} →`}</button>
      </article>`).join("");
  }

  function renderVenues() {
    document.getElementById("cpVenueGrid").innerHTML = VENUES.map(v => `
      <article class="cv-card">
        <div class="cv-card__img"><img src="${v.img}" alt="${v.name}" loading="lazy"></div>
        <div class="cv-card__body">
          <span class="cv-card__area">${v.area}, Kanpur</span>
          <h3>${v.name}</h3>
          <p>${v.desc}</p>
          <div class="cv-card__actions">
            <button type="button" class="btn ${v.id === activeVenueId ? "btn--kattha" : "btn--rani"} btn--sm" data-cpvenue="${v.id}">${v.id === activeVenueId ? "Selected ✓" : "Select Venue"}</button>
            <a class="btn btn--line btn--sm" href="../venue.html#venue=${v.id}">Full Profile ↗</a>
          </div>
        </div>
      </article>`).join("");
    document.getElementById("cpVenueChips").innerHTML = VENUES.map(v => `<button type="button" class="cp-chip" role="radio" data-cpvenue="${v.id}" aria-checked="${v.id === activeVenueId}">${v.name}</button>`).join("");
  }

  function renderAddons() {
    document.getElementById("cpAddonChips").innerHTML = ADDONS.map(a => `<button type="button" class="cp-chip" data-cpaddon="${a}" aria-pressed="${selectedAddons.has(a)}">${a}</button>`).join("");
  }

  const fmtDate = d => d ? new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";

  function syncPreview() {
    const f = FORMATS.find(x => x.id === activeFmtId);
    const p = PACKAGES.find(x => x.id === activePkgId);
    const v = VENUES.find(x => x.id === activeVenueId);

    document.getElementById("cpFmtTxt").textContent = f.name;
    document.getElementById("cpPkgTxt").textContent = `${p.name} (${INR(p.price)}/head)`;
    document.getElementById("pvCpOrg").textContent = cpOrgName.value.trim() || "Kanpur Corporate Event";
    document.getElementById("pvCpFmt").textContent = f.name;
    document.getElementById("pvCpGuests").textContent = guestCount;
    document.getElementById("pvCpTotal").textContent = `${INR(p.price * guestCount)}*`;
    document.getElementById("pvCpDate").textContent = cpDate.value ? fmtDate(cpDate.value) : (cpFlex.checked ? "Flexible" : "TBD");
    document.getElementById("pvCpSeat").textContent = cpSeat.value.trim() || "Cluster";
    document.getElementById("pvCpVenuePkg").textContent = `${v.name} · ${p.name}`;
    document.getElementById("pvCpAddons").textContent = selectedAddons.size ? [...selectedAddons].join(" · ") : "Standard AV";
  }

  function setGuests(n) {
    guestCount = Math.min(800, Math.max(25, Math.round(Number(n) || 100)));
    cpGuestRange.value = guestCount;
    cpGuestOut.textContent = guestCount;
    cpGuestInput.value = guestCount;
    renderPackages();
    syncPreview();
  }

  document.addEventListener("click", e => {
    const fBtn = e.target.closest("[data-cpfmt]");
    if (fBtn) {
      activeFmtId = fBtn.dataset.cpfmt; renderFormats(); syncPreview();
      if (fBtn.classList.contains("theme-card")) scrollTo({ top: document.getElementById("corp-planner").offsetTop - 80, behavior: "smooth" });
      return;
    }
    const pBtn = e.target.closest("[data-cppkg]");
    if (pBtn) {
      activePkgId = pBtn.dataset.cppkg; renderPackages(); syncPreview();
      scrollTo({ top: document.getElementById("corp-planner").offsetTop - 80, behavior: "smooth" });
      return;
    }
    const vBtn = e.target.closest("[data-cpvenue]");
    if (vBtn) { activeVenueId = vBtn.dataset.cpvenue; renderVenues(); syncPreview(); return; }
    const aBtn = e.target.closest("[data-cpaddon]");
    if (aBtn) { const a = aBtn.dataset.cpaddon; selectedAddons.has(a) ? selectedAddons.delete(a) : selectedAddons.add(a); renderAddons(); syncPreview(); }
  });

  cpGuestRange.addEventListener("input", () => setGuests(cpGuestRange.value));
  cpGuestInput.addEventListener("input", () => { if (cpGuestInput.value) setGuests(cpGuestInput.value); });
  [cpOrgName, cpDate, cpSeat, cpFlex].forEach(el => el.addEventListener("input", syncPreview));
  cpDate.addEventListener("change", syncPreview);
  cpFlex.addEventListener("change", syncPreview);
  cpPhone.addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10); });

  document.getElementById("cpForm").addEventListener("submit", e => {
    e.preventDefault();
    const host = cpHostName.value.trim(), phone = cpPhone.value.trim();
    const ok = host.length > 1 && /^[6-9]\d{9}$/.test(phone);
    cpErr.hidden = ok;
    if (!ok) return;

    const f = FORMATS.find(x => x.id === activeFmtId);
    const p = PACKAGES.find(x => x.id === activePkgId);
    const v = VENUES.find(x => x.id === activeVenueId);
    const id = "PB-C" + Date.now().toString(36).slice(-4).toUpperCase();
    const dateStr = cpDate.value ? fmtDate(cpDate.value) : (cpFlex.checked ? "Flexible" : "TBD");

    try {
      const all = JSON.parse(localStorage.getItem("pb_leads") || "[]");
      all.push({ id, occasion: "Corporate Event", company: cpOrgName.value.trim() || null, format: f.name, package: p.name, guests: guestCount, date: cpDate.value || null, seating: cpSeat.value.trim() || null, venue: v.name, addons: [...selectedAddons], name: host, phone: "+91" + phone, email: cpEmail.value.trim() || null, notes: cpNotes.value.trim() || null, source: "partybala-corporate-studio", submittedAt: new Date().toISOString() });
      localStorage.setItem("pb_leads", JSON.stringify(all));
    } catch (_) {}

    const msg = [
      `Namaste PartyBala, Corporate Event Quote (${id}):`,
      cpOrgName.value.trim() ? `• Company: ${cpOrgName.value.trim()}` : "",
      `• Format: ${f.name}`,
      `• Delegates: ${guestCount} · Package: ${p.name} (${INR(p.price)}/head ≈ ${INR(p.price * guestCount)})`,
      `• Venue: ${v.name} (${v.area})`,
      `• Date: ${dateStr}${cpSeat.value.trim() ? ` · Seating: ${cpSeat.value.trim()}` : ""}`,
      selectedAddons.size ? `• AV & Add-ons: ${[...selectedAddons].join(", ")}` : "",
      cpEmail.value.trim() ? `• Email: ${cpEmail.value.trim()}` : "",
      cpNotes.value.trim() ? `• Notes: ${cpNotes.value.trim()}` : "",
      `— ${host}, +91 ${phone}`
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    document.getElementById("pvCpFoot").textContent = `${id} · SAVED`;
    document.getElementById("pvCpWa").href = waUrl;
    document.getElementById("pvCpDone").hidden = false;
    window.open(waUrl, "_blank", "noopener");
  });

  renderFormats(); renderPackages(); renderVenues(); renderAddons(); syncPreview();
})();
