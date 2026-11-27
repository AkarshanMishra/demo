/* =========================================================
   PartyBala — Kitty Party Planner Script (/kitty/)
   ========================================================= */
(() => {
  "use strict";

  const WHATSAPP = "918933073307";
  const INR = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  const THEMES = [
    {
      id: "chai-tambola",
      name: "Chai, Chaat & Tambola",
      tag: "Kanpur Classic",
      vibe: "Afternoon Gupshup",
      dress: "Pastel Kurtis & Jhumkas",
      games: "Housie Tambola, Lucky Draw & Rapid-Fire Trivia"
    },
    {
      id: "bollywood-retro",
      name: "Bollywood Retro Bash",
      tag: "Most Fun",
      vibe: "Filmy Mood",
      dress: "Polka Dots & Retro Shades",
      games: "Filmy Dumb Charades, Song Hook Quiz & Best Pose"
    },
    {
      id: "rooftop-mocktail",
      name: "Rooftop Sundowner & Mocktails",
      tag: "Trendy Squad",
      vibe: "Evening Glam",
      dress: "Chic Western / Fusion Glam",
      games: "Music Bingo, Selfie Props & Dance Floor"
    },
    {
      id: "dholki-mehndi",
      name: "Dholki, Sangeet & Mehndi",
      tag: "Festive Vibe",
      vibe: "Desi Beats",
      dress: "Haldi Yellow / Genda Floral",
      games: "Dholki Antakshari, Quick Mehndi & Bangles Corner"
    },
    {
      id: "pajama-brunch",
      name: "Brunch & Slumber Chill",
      tag: "Cozy Corner",
      vibe: "Zero Formal",
      dress: "Cute Co-ords & Slippers",
      games: "Spin the Wheel, Truth/Dare & Polaroid Memories"
    },
    {
      id: "pure-veg-kitty",
      name: "Shuddh Shakahari Sattvic Kitty",
      tag: "100% Pure Veg",
      vibe: "Family & Sanskar",
      dress: "Traditional Cotton / Silk",
      games: "Tambola, Bhajan / Antakshari & Jain Chaat Counter"
    }
  ];

  const PACKAGES = [
    {
      id: "chai-gupshup",
      badge: "Light & Crisp",
      name: "Chai & Gupshup",
      sub: "Best for 2–3 hour afternoon snacks & tambola",
      price: 499,
      hit: false,
      items: [
        "Unlimited Kulhad Masala Chai & Lime Soda",
        "3 Veg Starters (Paneer Tikka, Crispy Corn, Spring Roll)",
        "1 Pasta or Noodles + Assorted Snacks",
        "Gulab Jamun with Vanilla Ice Cream",
        "Reserved Private Corner + Tambola Mic"
      ]
    },
    {
      id: "tadka-tambola",
      badge: "Sabse Zyada Hit",
      name: "Tadka & Tambola",
      sub: "Complete lunch / high-tea daawat with starters & mains",
      price: 699,
      hit: true,
      items: [
        "2 Welcome Mocktails + Cold Coffee",
        "4 Starters + Live Kanpur Aloo Tikki Chaat",
        "2 Main Course + Dal Makhani + Jeera Rice + Naan",
        "2 Desserts (Hot Gulab Jamun + Brownie)",
        "Private AC Lounge + Tambola Tickets & Mic"
      ]
    },
    {
      id: "queens-royal",
      badge: "Full Glam Kitty",
      name: "Queen's Royal Kitty",
      sub: "Grand milestone kitty with décor, host & photography",
      price: 999,
      hit: false,
      items: [
        "Full Mocktail Bar + Espresso & Thandai",
        "5 Gourmet Starters + Live Chaat & Pasta Counter",
        "3 Main Course + Veg Pulao + Assorted Breads",
        "3 Desserts (Rasmalai + Brownie + Ice Cream)",
        "Balloon/Floral Selfie Backdrop + Games Anchor"
      ]
    }
  ];

  const KITTY_VENUES = [
    {
      id: "zayka-restaurant",
      name: "Zayka Courtyard Restaurant",
      area: "Swaroop Nagar",
      desc: "Sound-insulated Private Party Lounge (15–80 ladies) · Zero hall rental · Famous live chaat & mocktails.",
      img: U("1517248135467-4c7edcad34c4")
    },
    {
      id: "gangavista-rooftop",
      name: "Ganga Vista Rooftop & Lounge",
      area: "Tilak Nagar",
      desc: "Cabana VIP corners + Velvet AC Lounge (20–120 ladies) · In-house DJ & automatic rain backup.",
      img: U("1694043325785-d841a964257f")
    },
    {
      id: "saffron-banquet",
      name: "Saffron Courtyard Pure-Veg",
      area: "Kakadeo",
      desc: "100% Pure-Veg & Jain kitchen · Tulsi Courtyard & AC dining (25–150 ladies) · Senior-friendly ramp.",
      img: U("1585937421612-70a008356fbe")
    },
    {
      id: "darbar-lawn",
      name: "Darbar Heritage Lounge",
      area: "Civil Lines",
      desc: "Mehfil Private Lounge (20–60 ladies) · Valet parking · Royal service for big Kanpur kitty groups.",
      img: U("1587271636175-90d58cdad458")
    }
  ];

  const SLOTS = ["12:30 – 3:30 PM", "4:00 – 7:00 PM", "7:30 – 10:30 PM"];
  const DIETS = ["100% Pure Veg", "Veg + Jain Counter", "Veg & Non-Veg Mix"];
  const ADDONS = [
    "Housie Tambola + Mic",
    "Balloon / Floral Backdrop",
    "Games Anchor / Host",
    "Quick Mehndi Artist",
    "Polaroid / Candid Photos",
    "Return Gift Hampers",
    "Custom Kitty Cake"
  ];

  /* ---------- State ---------- */
  let activeThemeId = THEMES[0].id;
  let activePkgId = PACKAGES[1].id;
  let activeVenueId = KITTY_VENUES[0].id;
  let squadCount = 24;
  let activeSlot = SLOTS[0];
  let activeDiet = DIETS[0];
  const selectedAddons = new Set(["Housie Tambola + Mic"]);

  /* ---------- DOM ---------- */
  const nav = document.getElementById("nav");
  const squadRange = document.getElementById("squadRange");
  const squadOut = document.getElementById("squadOut");
  const kpSquadInput = document.getElementById("kpSquadInput");
  const kpDate = document.getElementById("kpDate");
  const kpFlex = document.getElementById("kpFlex");
  const kpHostName = document.getElementById("kpHostName");
  const kpPhone = document.getElementById("kpPhone");
  const kpGroupName = document.getElementById("kpGroupName");
  const kpNotes = document.getElementById("kpNotes");
  const kpErr = document.getElementById("kpErr");

  kpDate.min = new Date().toISOString().slice(0, 10);
  addEventListener("scroll", () => nav.classList.toggle("is-solid", scrollY > 30), { passive: true });
  nav.classList.toggle("is-solid", scrollY > 30);

  /* ---------- Renderers ---------- */
  function renderThemes() {
    document.getElementById("kittyThemeGrid").innerHTML = THEMES.map(t => `
      <article class="theme-card ${t.id === activeThemeId ? "is-on" : ""}" data-theme="${t.id}" tabindex="0" role="button">
        <div class="theme-card__top">
          <span class="theme-card__tag">${t.tag}</span>
          <span class="theme-card__vibe">${t.vibe}</span>
        </div>
        <h3>${t.name}</h3>
        <p class="theme-card__dress">Dress Code: ${t.dress}</p>
        <p class="theme-card__games">${t.games}</p>
        <span class="btn ${t.id === activeThemeId ? "btn--kattha" : "btn--rani"} btn--sm">
          ${t.id === activeThemeId ? "Selected Theme ✓" : "Is Theme Ko Chuno →"}
        </span>
      </article>`).join("");

    document.getElementById("kpThemeChips").innerHTML = THEMES.map(t => `
      <button type="button" class="kp-chip" data-theme="${t.id}" aria-pressed="${t.id === activeThemeId}">${t.name}</button>
    `).join("");
  }

  function renderPackages() {
    document.getElementById("kittyPkgGrid").innerHTML = PACKAGES.map(p => `
      <article class="pkg ${p.hit ? "pkg--hit" : ""} ${p.id === activePkgId ? "pkg--on" : ""}">
        <span class="pkg__badge">${p.badge}</span>
        <h3>${p.name}</h3>
        <p class="pkg__sub">${p.sub}</p>
        <ul>${p.items.map(i => `<li>${i}</li>`).join("")}</ul>
        <div class="pkg__price">
          <strong>${INR(p.price)}</strong><small>/ member*</small>
          <div class="pkg__total">${squadCount} ladies total ≈ ${INR(p.price * squadCount)}*</div>
        </div>
        <button type="button" class="btn ${p.id === activePkgId ? "btn--kattha" : (p.hit ? "btn--rani" : "btn--haldi")}" data-pkg="${p.id}">
          ${p.id === activePkgId ? "Package Selected ✓" : `Choose ${p.name} →`}
        </button>
      </article>`).join("");
  }

  function renderVenues() {
    document.getElementById("kittyVenueGrid").innerHTML = KITTY_VENUES.map(v => `
      <article class="kv-card">
        <div class="kv-card__img"><img src="${v.img}" alt="${v.name}" loading="lazy"></div>
        <div class="kv-card__body">
          <span class="kv-card__area">${v.area}, Kanpur</span>
          <h3>${v.name}</h3>
          <p>${v.desc}</p>
          <div class="kv-card__actions">
            <button type="button" class="btn ${v.id === activeVenueId ? "btn--kattha" : "btn--rani"} btn--sm" data-kvenue="${v.id}">
              ${v.id === activeVenueId ? "Selected ✓" : "Select Venue"}
            </button>
            <a class="btn btn--line btn--sm" href="../venue.html#venue=${v.id}">Details &amp; Menu ↗</a>
          </div>
        </div>
      </article>`).join("");

    document.getElementById("kpVenueChips").innerHTML = KITTY_VENUES.map(v => `
      <button type="button" class="kp-chip" role="radio" data-kvenue="${v.id}" aria-checked="${v.id === activeVenueId}">${v.name} (${v.area})</button>
    `).join("");
  }

  function renderPlannerChips() {
    document.getElementById("kpSlotChips").innerHTML = SLOTS.map(s => `
      <button type="button" class="kp-chip" role="radio" data-slot="${s}" aria-checked="${s === activeSlot}">${s}</button>
    `).join("");

    document.getElementById("kpDietChips").innerHTML = DIETS.map(d => `
      <button type="button" class="kp-chip" role="radio" data-diet="${d}" aria-checked="${d === activeDiet}">${d}</button>
    `).join("");

    document.getElementById("kpAddonChips").innerHTML = ADDONS.map(a => `
      <button type="button" class="kp-chip" data-addon="${a}" aria-pressed="${selectedAddons.has(a)}">${a}</button>
    `).join("");
  }

  function fmtDate(d) {
    if (!d) return "";
    return new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function syncPreview() {
    const t = THEMES.find(x => x.id === activeThemeId);
    const p = PACKAGES.find(x => x.id === activePkgId);
    const v = KITTY_VENUES.find(x => x.id === activeVenueId);

    document.getElementById("kpThemeName").textContent = t.name;
    document.getElementById("kpPkgName").textContent = `${p.name} (${INR(p.price)}/head)`;

    document.getElementById("pvGroup").textContent = kpGroupName.value.trim() || "Kanpur Ladies Kitty";
    document.getElementById("pvTheme").textContent = t.name;
    document.getElementById("pvDress").textContent = `Dress Code: ${t.dress}`;
    document.getElementById("pvMembers").textContent = squadCount;
    document.getElementById("pvTotal").textContent = `${INR(p.price * squadCount)}*`;
    document.getElementById("pvDate").textContent = kpDate.value ? fmtDate(kpDate.value) : (kpFlex.checked ? "Flexible" : "TBD");
    document.getElementById("pvSlot").textContent = activeSlot;
    document.getElementById("pvDiet").textContent = activeDiet;
    document.getElementById("pvPkgVenue").textContent = `${p.name} · ${v.name}`;
    document.getElementById("pvAddons").textContent = selectedAddons.size ? [...selectedAddons].join(" · ") : "Standard Setup";
  }

  function setSquad(n) {
    squadCount = Math.min(60, Math.max(10, Math.round(Number(n) || 24)));
    squadRange.value = squadCount;
    squadOut.textContent = squadCount;
    kpSquadInput.value = squadCount;
    renderPackages();
    syncPreview();
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", e => {
    const tBtn = e.target.closest("[data-theme]");
    if (tBtn) {
      activeThemeId = tBtn.dataset.theme;
      renderThemes();
      syncPreview();
      if (tBtn.classList.contains("theme-card")) {
        const y = document.getElementById("kitty-planner").getBoundingClientRect().top + scrollY - 82;
        scrollTo({ top: y, behavior: "smooth" });
      }
      return;
    }

    const pBtn = e.target.closest("[data-pkg]");
    if (pBtn) {
      activePkgId = pBtn.dataset.pkg;
      renderPackages();
      syncPreview();
      const y = document.getElementById("kitty-planner").getBoundingClientRect().top + scrollY - 82;
      scrollTo({ top: y, behavior: "smooth" });
      return;
    }

    const vBtn = e.target.closest("[data-kvenue]");
    if (vBtn) {
      activeVenueId = vBtn.dataset.kvenue;
      renderVenues();
      syncPreview();
      return;
    }

    const sBtn = e.target.closest("[data-slot]");
    if (sBtn) { activeSlot = sBtn.dataset.slot; renderPlannerChips(); syncPreview(); return; }

    const dBtn = e.target.closest("[data-diet]");
    if (dBtn) { activeDiet = dBtn.dataset.diet; renderPlannerChips(); syncPreview(); return; }

    const aBtn = e.target.closest("[data-addon]");
    if (aBtn) {
      const a = aBtn.dataset.addon;
      selectedAddons.has(a) ? selectedAddons.delete(a) : selectedAddons.add(a);
      renderPlannerChips();
      syncPreview();
    }
  });

  squadRange.addEventListener("input", () => setSquad(squadRange.value));
  kpSquadInput.addEventListener("input", () => { if (kpSquadInput.value) setSquad(kpSquadInput.value); });
  [kpDate, kpFlex, kpGroupName].forEach(el => el.addEventListener("input", syncPreview));
  kpDate.addEventListener("change", syncPreview);
  kpFlex.addEventListener("change", syncPreview);

  kpPhone.addEventListener("input", e => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
  });

  document.getElementById("kittyForm").addEventListener("submit", e => {
    e.preventDefault();
    const host = kpHostName.value.trim();
    const phone = kpPhone.value.trim();
    const ok = host.length > 1 && /^[6-9]\d{9}$/.test(phone);
    kpErr.hidden = ok;
    if (!ok) return;

    const t = THEMES.find(x => x.id === activeThemeId);
    const p = PACKAGES.find(x => x.id === activePkgId);
    const v = KITTY_VENUES.find(x => x.id === activeVenueId);
    const id = "PB-K" + Date.now().toString(36).slice(-4).toUpperCase();
    const dateStr = kpDate.value ? fmtDate(kpDate.value) : (kpFlex.checked ? "Flexible" : "TBD");

    const lead = {
      id,
      occasion: "Kitty Party",
      theme: t.name,
      package: p.name,
      perHeadEstimate: p.price,
      guests: squadCount,
      date: kpDate.value || null,
      slot: activeSlot,
      diet: activeDiet,
      preferredVenue: v.name,
      addons: [...selectedAddons],
      groupName: kpGroupName.value.trim() || null,
      name: host,
      phone: "+91" + phone,
      notes: kpNotes.value.trim() || null,
      source: "partybala-kitty-planner",
      submittedAt: new Date().toISOString()
    };

    try {
      const all = JSON.parse(localStorage.getItem("pb_leads") || "[]");
      all.push(lead);
      localStorage.setItem("pb_leads", JSON.stringify(all));
    } catch (_) {}

    const msg = [
      `Namaste PartyBala, Kitty Party enquiry (${id}):`,
      kpGroupName.value.trim() ? `• Group: ${kpGroupName.value.trim()}` : "",
      `• Theme: ${t.name} (${t.dress})`,
      `• Squad: ${squadCount} ladies`,
      `• Package: ${p.name} (${INR(p.price)}/head ≈ ${INR(p.price * squadCount)})`,
      `• Venue: ${v.name} (${v.area})`,
      `• Date & Slot: ${dateStr} · ${activeSlot}`,
      `• Food Mood: ${activeDiet}`,
      selectedAddons.size ? `• Add-ons: ${[...selectedAddons].join(", ")}` : "",
      kpNotes.value.trim() ? `• Notes: ${kpNotes.value.trim()}` : "",
      `— ${host}, +91 ${phone}`
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    document.getElementById("pvFoot").textContent = `${id} · SAVED`;
    document.getElementById("pvWaBtn").href = waUrl;
    document.getElementById("pvDone").hidden = false;
    window.open(waUrl, "_blank", "noopener");
  });

  /* ---------- Init ---------- */
  renderThemes();
  renderPackages();
  renderVenues();
  renderPlannerChips();
  syncPreview();
})();
