/* =========================================================
   PartyBala — Birthday Dhamaka Studio JS (/birthday/)
   ========================================================= */
(() => {
  "use strict";
  const WHATSAPP = "918933073307";
  const INR = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  const THEMES = [
    { id: "first-carnival", name: "1st Birthday Carnival", tag: "Kids Favourite", vibe: "Balloon & Circus", colors: "Pastel Rainbow · Balloon Arch · Cutouts", desc: "Jungle/Princess arch, magic show, tattoo corner aur kids snacks." },
    { id: "neon-dj", name: "Rooftop Neon & DJ Night", tag: "Youth / 18th–30th", vibe: "Glow Party", colors: "Neon Glow · LED Dance Floor · Mocktails", desc: "Open rooftop DJ, custom neon name sign aur live mocktail bar." },
    { id: "milestone-50", name: "25th / 50th Milestone Gala", tag: "Family Special", vibe: "Royal & Warm", colors: "Haldi Gold · Marigold · Photo Wall", desc: "Parents ya elders ke milestone ke liye warm sit-down dinner & live music." },
    { id: "bollywood-retro", name: "Filmy Bollywood Bash", tag: "All Ages", vibe: "Dhol & Dance", colors: "Rani Pink · Filmy Posters · Selfie Booth", desc: "Bollywood quiz, dhol entry aur chatpata Kanpur chaat counter." },
    { id: "candle-surprise", name: "Surprise Private Dinner", tag: "Intimate", vibe: "Cozy & Romantic", colors: "Fairy Lights · Fresh Roses · Acoustic", desc: "Best friends ya couple surprise birthday with zero cake-cutting fee." },
    { id: "pure-veg-kids", name: "Shuddh Shakahari Family Bash", tag: "100% Veg", vibe: "Traditional", colors: "Yellow & Orange · Pooja + Cake", desc: "Pure-veg snacks, eggless designer cake aur elder-friendly seating." }
  ];

  const PACKAGES = [
    { id: "snacks-cake", badge: "Sweet & Crisp", name: "Cake & Snacks Bash", sub: "3-hour private lounge party with starters & snacks", price: 499, hit: false, items: ["Unlimited Cold Coffee & Lime Soda", "3 Kids & Adult Starters", "Baked Pasta / Hakka Noodles + Fries", "Warm Brownie + Vanilla Ice Cream", "Private Lounge + Music System + Zero Cake Fee"] },
    { id: "dhamaka", badge: "Sabse Zyada Hit", name: "Birthday Dhamaka", sub: "Full lunch/dinner celebration with theme balloon arch", price: 749, hit: true, items: ["2 Welcome Mocktails", "4 Starters (Veg / Non-Veg choice)", "2 Main Course + Dal Makhani + Jeera Rice + Naan", "2 Desserts (Gulab Jamun + Ice Cream)", "Private AC Hall + Theme Balloon Arch + Mic"] },
    { id: "milestone-gala", badge: "Grand Celebration", name: "Milestone Royal Bash", sub: "Rooftop or banquet buyout with DJ, host & photo", price: 1099, hit: false, items: ["Full Mocktail Bar + Live Chaat Counter", "6 Gourmet Starters + Live Pasta", "3 Main Course + Biryani + Assorted Breads", "3 Desserts + Custom Designer Cake Table", "In-House DJ + Games Host + Candid Photographer"] }
  ];

  const VENUES = [
    { id: "zayka-restaurant", name: "Zayka Courtyard Restaurant", area: "Swaroop Nagar", desc: "15–120 guests · Private Birthday Hall + Zero Hall Rental + ₹0 Cakeage Fee.", img: U("1517248135467-4c7edcad34c4") },
    { id: "gangavista-rooftop", name: "Ganga Vista Rooftop & Lounge", area: "Tilak Nagar", desc: "20–200 guests · Skyline Rooftop + In-House DJ + Rain Backup Lounge.", img: U("1694043325785-d841a964257f") },
    { id: "saffron-banquet", name: "Saffron Courtyard Pure-Veg", area: "Kakadeo", desc: "40–450 guests · 100% Pure-Veg & Eggless Cake Friendly + Pillarless AC Hall.", img: U("1585937421612-70a008356fbe") },
    { id: "darbar-lawn", name: "Darbar Heritage AC Banquet", area: "Civil Lines", desc: "50–280 guests · Sheesh Mahal Banquet + Valet Parking for milestone birthdays.", img: U("1587271636175-90d58cdad458") }
  ];

  const ADDONS = ["Theme Balloon Arch", "Magician & Kids Games", "Games Anchor / Emcee", "In-House DJ & Lights", "Candid Photographer", "Tattoo & Bangle Artist", "Return Gift Hampers"];

  let activeThemeId = THEMES[0].id;
  let activePkgId = PACKAGES[1].id;
  let activeVenueId = VENUES[0].id;
  let guestCount = 50;
  const selectedAddons = new Set(["Theme Balloon Arch"]);

  const nav = document.getElementById("nav");
  const bdGuestRange = document.getElementById("bdGuestRange");
  const bdGuestOut = document.getElementById("bdGuestOut");
  const bdGuestInput = document.getElementById("bdGuestInput");
  const bdStarName = document.getElementById("bdStarName");
  const bdDate = document.getElementById("bdDate");
  const bdCake = document.getElementById("bdCake");
  const bdFlex = document.getElementById("bdFlex");
  const bdHostName = document.getElementById("bdHostName");
  const bdPhone = document.getElementById("bdPhone");
  const bdNotes = document.getElementById("bdNotes");
  const bdErr = document.getElementById("bdErr");

  bdDate.min = new Date().toISOString().slice(0, 10);
  addEventListener("scroll", () => nav.classList.toggle("is-solid", scrollY > 30), { passive: true });
  nav.classList.toggle("is-solid", scrollY > 30);

  function renderThemes() {
    document.getElementById("bdThemeGrid").innerHTML = THEMES.map(t => `
      <article class="theme-card ${t.id === activeThemeId ? "is-on" : ""}" data-bdtheme="${t.id}" tabindex="0" role="button">
        <div class="theme-card__top"><span class="theme-card__tag">${t.tag}</span><span class="theme-card__vibe">${t.vibe}</span></div>
        <h3>${t.name}</h3>
        <p class="theme-card__colors">${t.colors}</p>
        <p class="theme-card__desc">${t.desc}</p>
        <span class="btn ${t.id === activeThemeId ? "btn--kattha" : "btn--rani"} btn--sm">${t.id === activeThemeId ? "Selected Theme ✓" : "Is Theme Ko Chuno →"}</span>
      </article>`).join("");
    document.getElementById("bdThemeChips").innerHTML = THEMES.map(t => `<button type="button" class="bp-chip" data-bdtheme="${t.id}" aria-pressed="${t.id === activeThemeId}">${t.name}</button>`).join("");
  }

  function renderPackages() {
    document.getElementById("bdPkgGrid").innerHTML = PACKAGES.map(p => `
      <article class="pkg ${p.hit ? "pkg--hit" : ""} ${p.id === activePkgId ? "pkg--on" : ""}">
        <span class="pkg__badge">${p.badge}</span>
        <h3>${p.name}</h3>
        <p class="pkg__sub">${p.sub}</p>
        <ul>${p.items.map(i => `<li>${i}</li>`).join("")}</ul>
        <div class="pkg__price">
          <strong>${INR(p.price)}</strong><small>/ guest*</small>
          <div class="pkg__total">${guestCount} mehmaan ≈ ${INR(p.price * guestCount)}*</div>
        </div>
        <button type="button" class="btn ${p.id === activePkgId ? "btn--kattha" : (p.hit ? "btn--rani" : "btn--haldi")}" data-bdpkg="${p.id}">${p.id === activePkgId ? "Selected ✓" : `Choose ${p.name} →`}</button>
      </article>`).join("");
  }

  function renderVenues() {
    document.getElementById("bdVenueGrid").innerHTML = VENUES.map(v => `
      <article class="bv-card">
        <div class="bv-card__img"><img src="${v.img}" alt="${v.name}" loading="lazy"></div>
        <div class="bv-card__body">
          <span class="bv-card__area">${v.area}, Kanpur</span>
          <h3>${v.name}</h3>
          <p>${v.desc}</p>
          <div class="bv-card__actions">
            <button type="button" class="btn ${v.id === activeVenueId ? "btn--kattha" : "btn--rani"} btn--sm" data-bdvenue="${v.id}">${v.id === activeVenueId ? "Selected ✓" : "Select Venue"}</button>
            <a class="btn btn--line btn--sm" href="../venue.html#venue=${v.id}">Details &amp; Menu ↗</a>
          </div>
        </div>
      </article>`).join("");
    document.getElementById("bdVenueChips").innerHTML = VENUES.map(v => `<button type="button" class="bp-chip" role="radio" data-bdvenue="${v.id}" aria-checked="${v.id === activeVenueId}">${v.name} (${v.area})</button>`).join("");
  }

  function renderAddons() {
    document.getElementById("bdAddonChips").innerHTML = ADDONS.map(a => `<button type="button" class="bp-chip" data-bdaddon="${a}" aria-pressed="${selectedAddons.has(a)}">${a}</button>`).join("");
  }

  const fmtDate = d => d ? new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";

  function syncPreview() {
    const t = THEMES.find(x => x.id === activeThemeId);
    const p = PACKAGES.find(x => x.id === activePkgId);
    const v = VENUES.find(x => x.id === activeVenueId);

    document.getElementById("bpThemeTxt").textContent = t.name;
    document.getElementById("bpPkgTxt").textContent = `${p.name} (${INR(p.price)}/guest)`;
    document.getElementById("pvBdStar").textContent = bdStarName.value.trim() || "Happy Birthday Bash!";
    document.getElementById("pvBdTheme").textContent = t.name;
    document.getElementById("pvBdGuests").textContent = guestCount;
    document.getElementById("pvBdTotal").textContent = `${INR(p.price * guestCount)}*`;
    document.getElementById("pvBdDate").textContent = bdDate.value ? fmtDate(bdDate.value) : (bdFlex.checked ? "Flexible" : "TBD");
    document.getElementById("pvBdCake").textContent = bdCake.value.trim() || "Custom";
    document.getElementById("pvBdPkg").textContent = p.name.split(" ")[0];
    document.getElementById("pvBdVenue").textContent = `${v.name} (${v.area})`;
    document.getElementById("pvBdAddons").textContent = selectedAddons.size ? [...selectedAddons].join(" · ") : "Standard Setup";
  }

  function setGuests(n) {
    guestCount = Math.min(250, Math.max(15, Math.round(Number(n) || 50)));
    bdGuestRange.value = guestCount;
    bdGuestOut.textContent = guestCount;
    bdGuestInput.value = guestCount;
    renderPackages();
    syncPreview();
  }

  document.addEventListener("click", e => {
    const tBtn = e.target.closest("[data-bdtheme]");
    if (tBtn) {
      activeThemeId = tBtn.dataset.bdtheme; renderThemes(); syncPreview();
      if (tBtn.classList.contains("theme-card")) scrollTo({ top: document.getElementById("bday-planner").offsetTop - 80, behavior: "smooth" });
      return;
    }
    const pBtn = e.target.closest("[data-bdpkg]");
    if (pBtn) {
      activePkgId = pBtn.dataset.bdpkg; renderPackages(); syncPreview();
      scrollTo({ top: document.getElementById("bday-planner").offsetTop - 80, behavior: "smooth" });
      return;
    }
    const vBtn = e.target.closest("[data-bdvenue]");
    if (vBtn) { activeVenueId = vBtn.dataset.bdvenue; renderVenues(); syncPreview(); return; }
    const aBtn = e.target.closest("[data-bdaddon]");
    if (aBtn) { const a = aBtn.dataset.bdaddon; selectedAddons.has(a) ? selectedAddons.delete(a) : selectedAddons.add(a); renderAddons(); syncPreview(); }
  });

  bdGuestRange.addEventListener("input", () => setGuests(bdGuestRange.value));
  bdGuestInput.addEventListener("input", () => { if (bdGuestInput.value) setGuests(bdGuestInput.value); });
  [bdStarName, bdDate, bdCake, bdFlex].forEach(el => el.addEventListener("input", syncPreview));
  bdDate.addEventListener("change", syncPreview);
  bdFlex.addEventListener("change", syncPreview);
  bdPhone.addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10); });

  document.getElementById("bdForm").addEventListener("submit", e => {
    e.preventDefault();
    const host = bdHostName.value.trim(), phone = bdPhone.value.trim();
    const ok = host.length > 1 && /^[6-9]\d{9}$/.test(phone);
    bdErr.hidden = ok;
    if (!ok) return;

    const t = THEMES.find(x => x.id === activeThemeId);
    const p = PACKAGES.find(x => x.id === activePkgId);
    const v = VENUES.find(x => x.id === activeVenueId);
    const id = "PB-B" + Date.now().toString(36).slice(-4).toUpperCase();
    const dateStr = bdDate.value ? fmtDate(bdDate.value) : (bdFlex.checked ? "Flexible" : "TBD");

    try {
      const all = JSON.parse(localStorage.getItem("pb_leads") || "[]");
      all.push({ id, occasion: "Birthday", star: bdStarName.value.trim() || null, theme: t.name, package: p.name, guests: guestCount, date: bdDate.value || null, cake: bdCake.value.trim() || null, venue: v.name, addons: [...selectedAddons], name: host, phone: "+91" + phone, notes: bdNotes.value.trim() || null, source: "partybala-birthday-studio", submittedAt: new Date().toISOString() });
      localStorage.setItem("pb_leads", JSON.stringify(all));
    } catch (_) {}

    const msg = [
      `Namaste PartyBala, Birthday Party enquiry (${id}):`,
      bdStarName.value.trim() ? `• Birthday Star: ${bdStarName.value.trim()}` : "",
      `• Theme: ${t.name}`,
      `• Guests: ${guestCount} · Package: ${p.name} (${INR(p.price)}/guest ≈ ${INR(p.price * guestCount)})`,
      `• Venue: ${v.name} (${v.area})`,
      `• Date: ${dateStr}`,
      bdCake.value.trim() ? `• Cake: ${bdCake.value.trim()}` : "",
      selectedAddons.size ? `• Add-ons: ${[...selectedAddons].join(", ")}` : "",
      bdNotes.value.trim() ? `• Notes: ${bdNotes.value.trim()}` : "",
      `— ${host}, +91 ${phone}`
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    document.getElementById("pvBdFoot").textContent = `${id} · SAVED`;
    document.getElementById("pvBdWa").href = waUrl;
    document.getElementById("pvBdDone").hidden = false;
    window.open(waUrl, "_blank", "noopener");
  });

  renderThemes(); renderPackages(); renderVenues(); renderAddons(); syncPreview();
})();
