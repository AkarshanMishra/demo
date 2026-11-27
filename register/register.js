/* =========================================================
   PartyBala — Venue & Vendor Registration Portal JS
   Dual-mode onboarding form + Creative Tagline Generator + Live Spotlight Card
   ========================================================= */
(() => {
  "use strict";

  const VENUE_TYPES = [
    "Open Lawn & Mandap", "AC Banquet Hall", "Rooftop & Lounge",
    "Restaurant & Café", "Destination Resort", "Pure-Veg Heritage Hall"
  ];

  const VENUE_SPACES = [
    "Open Green Lawn", "Pillarless AC Hall", "Rooftop Sundowner Deck",
    "Haldi Courtyard", "AC Bridal Suites", "Valet Parking Lot",
    "Separate Jain Kitchen", "Wheelchair Ramp"
  ];

  const VENDOR_CATS = [
    { id: "dj", label: "DJ, Sound & LED Stage", img: "../vendors/img/dj.webp" },
    { id: "caterers", label: "Caterers & Royal Halwai", img: "../vendors/img/caterers.webp" },
    { id: "pandit", label: "Pandit Ji & Vaidik Rituals", img: "../vendors/img/pandit.webp" },
    { id: "decor", label: "Decorators & Floral Mandap", img: "../vendors/img/decor.webp" },
    { id: "photo", label: "Photographers & Reels Crew", img: "../vendors/img/photo.webp" },
    { id: "makeup", label: "Mehendi & Bridal MUA", img: "../vendors/img/makeup.webp" },
    { id: "band", label: "Band Baaja, Dhol & Baggi", img: "../vendors/img/band.webp" },
    { id: "entertainment", label: "German Hanger Tent & Anchors", img: "../vendors/img/entertainment.webp" }
  ];

  const VENDOR_SKILLS = {
    dj: ["JBL Line Array", "P3 LED Wall", "Cold Pyro & CO2", "Sufi + Bollywood", "Wireless UHF Mics", "10 PM Indoor Sync"],
    caterers: ["Awadhi Cuisine", "100% Pure Veg", "No-Onion Jain Counter", "Live Kanpur Chaat", "Desi Ghee Mithai", "Free Family Tasting"],
    pandit: ["Vaidik Vivah Pheras", "Complete Samagri Kit", "Griha Pravesh & Vastu", "Low-Smoke Havan", "Hindi + English Explanation", "Mundan / Godh Bharai"],
    decor: ["Fresh Genda Mandap", "3D Moodboard in 24 Hrs", "Haldi Jhoola & Urlis", "Pastel Balloon Arch", "Custom Neon Sign", "Corporate Press Wall"],
    photo: ["Sony 4K Cinema", "DJI Aerial Drone", "24-Hr Insta Reels", "360° Spin Booth", "Instant Polaroid Prints", "Private NRI Livestream"],
    makeup: ["Organic Sojat Henna", "MAC / NARS HD", "Temptu Airbrush", "Parallel Sider Squad", "Double Dupatta Drape", "Live Nail & Gajra Bar"],
    band: ["21-Piece Brass Band", "4-Horse Victoria Baggi", "Turbaned Punjabi Dhol", "Banarasi Shehnai", "LED Chhatri Lights", "DJ Baraat Rath"],
    entertainment: ["Waterproof German Hanger", "Silent 62–125 kVA DG", "Hinglish Game Anchor", "Custom Tambola", "Kids Magic & Mascot", "Tower AC & Mist Fans"]
  };

  const CREATIVE_TAGLINES = {
    venue: [
      "Khali hall ko full-house mehfil banayein — aapka aangan, PartyBala ki baraat!",
      "Shaadi ho ya kitty ki chai — Kanpur ke har jashn ka sabse pyara thikana!",
      "Zero hidden surcharge, seedha parivaar se deal — aapki property ab har weekend booked!",
      "Subah pooja se raat varmala tak — suvidha aapki, mehmano ki bheed hamari!"
    ],
    dj: [
      "Bass aisa ki chacha-tau bhi naachein, aur sound crystal-clear har corner tak!",
      "Subah Sufi mehfil aur raat floor-tod Bollywood — PartyBala par ab har weekend beat drop!",
      "Zero howling, zero delay — JBL array aur pyro ke saath full concert wali vibe!"
    ],
    caterers: [
      "Haath chaat-te reh jayein mehmaan — asli desi ghee aur Kanpur ki chaat wali shaan!",
      "Shudh shakahari rasoi ho ya shahi Awadhi dastarkhwan — taste aisa jo har rishtedaar yaad rakhe!",
      "Garam tawa naan, thandi rabri jalebi aur zero plate shortage — swaad ka pakka wada!"
    ],
    pandit: [
      "Har mantra ka arth pyaar se — parampara bhi poori aur samagri ka tension bhi zero!",
      "Subah Griha Pravesh ho ya shaadi ke saat phere — shastrokt vidhi bina kisi extra dakshina demand ke!",
      "Sealed samagri trunk aur exact muhurat — parivaar ko mile sirf sukh aur aashirvad!"
    ],
    decor: [
      "Asli genda-mogra aur neon charm — aapke venue ko 2 ghante mein Pinterest jaisa banayein!",
      "24 ghante mein 3D design preview aur shaadi wale din aankhon ko chhoo jaane wala mandap!",
      "Haldi jhoola ho ya birthday castle — har photo corner banaye sabki Instagram story!"
    ],
    photo: [
      "Jaimala khatam hote hi subah 9 baje reels ready — har smile, har aansoo 4K cinema mein!",
      "Chacha-Dadi ke group portraits se drone sweeps tak — ek bhi pal miss nahi hoga!",
      "Polaroids, 360° spin aur dual cloud backup — yaadein hamesha safe aur fresh!"
    ],
    makeup: [
      "14 ghante paseena-proof glow aur dark maroon Sojat mehendi — bina ek bhi chemical ke!",
      "Dulhan ho ya 20 siders ki fauj — time se ready, flash photos mein zero white-cast!",
      "Bride room mein studio vibe, fresh mogra gajre aur genuine luxury brands!"
    ],
    band: [
      "Safed Victoria Baggi, chamakte uniform aur Punjabi dhol ki thaap — poora road dekhega!",
      "Gate par Banarasi Shehnai se dance floor dhol tak — sanskar aur josh dono full!",
      "Punctual ghurchari, dressed crew aur DJ ke saath exact beat-to-beat sync!"
    ],
    entertainment: [
      "Barish ho ya tezz dhoop — waterproof AC Hanger aur Silent DG se event chale non-stop!",
      "Kitty tambola se corporate gala tak — boring silence ki no entry jab crew ho saath!",
      "Baccho ka magic fair aur bado ka VVIP lounge — har age group ka poora manoranjan!"
    ]
  };

  const HERO_ROTATOR = {
    venue: [
      "“Aapka Lawn, Hamari Baraat — Khali Dates Ko Banayein Packed Jashn!”",
      "“Banquet Ho Ya Café — Seedhe Verified Parivaaron Se Direct Bookings Paayein!”",
      "“Zero Listing Fee, Digital Menu & Profile Free — Ab Poora Kanpur Dekhega Aapka Thikana!”"
    ],
    vendor: [
      "“DJ Ka Bass, Halwai Ka Swaad — PartyBala Par Ab Roz Nayi Party Ki Baat!”",
      "“Pandit Ji Ho Ya Drone Crew — Direct Client Leads Bina Kisi Dalali Ke!”",
      "“Calendar Rakh Lo Tayyar — Shadi, Birthday & Corporate LeadsSeedha WhatsApp Par!”"
    ]
  };

  /* =========================================================
     STATE & DOM
     ========================================================= */
  let mode = "venue"; // "venue" | "vendor"
  let selectedVenueType = VENUE_TYPES[0];
  let selectedVendorCat = VENDOR_CATS[0].id;
  const selectedVenueSpaces = new Set(["Open Green Lawn", "Pillarless AC Hall", "Valet Parking Lot"]);
  const selectedVendorSkills = new Set(["JBL Line Array", "P3 LED Wall", "Cold Pyro & CO2"]);
  let taglineIdx = 0;
  let rotatorIdx = 0;

  const form = document.getElementById("regForm");
  const modePickBtns = [...document.querySelectorAll("[data-pick-mode]")];
  const modeTabBtns = [...document.querySelectorAll("[data-mode-tab]")];
  const venueBlock = document.getElementById("venueSpecificBlock");
  const vendorBlock = document.getElementById("vendorSpecificBlock");
  const rotatorEl = document.getElementById("heroRotatorText");

  const bNameEl = document.getElementById("bName");
  const bTaglineEl = document.getElementById("bTagline");
  const sparkBtn = document.getElementById("sparkTaglineBtn");
  const bAreaEl = document.getElementById("bArea");
  const bLandmarkEl = document.getElementById("bLandmark");
  const bExpEl = document.getElementById("bExp");
  const bOwnerEl = document.getElementById("bOwner");
  const bPhoneEl = document.getElementById("bPhone");
  const bInstaEl = document.getElementById("bInsta");
  const bPhotoUrlEl = document.getElementById("bPhotoUrl");
  const bWhatsappPhotosEl = document.getElementById("bWhatsappPhotos");

  // Venue fields
  const venueTypeGrid = document.getElementById("venueTypeChips");
  const venueSpacesGrid = document.getElementById("venueSpacesChips");
  const vMinCapEl = document.getElementById("vMinCap");
  const vMaxCapEl = document.getElementById("vMaxCap");
  const vPlateEl = document.getElementById("vPlate");
  const vDietEl = document.getElementById("vDiet");
  const vParkingEl = document.getElementById("vParking");

  // Vendor fields
  const vendorCatGrid = document.getElementById("vendorCatChips");
  const vendorSkillsGrid = document.getElementById("vendorSkillsChips");
  const vnStartPriceEl = document.getElementById("vnStartPrice");
  const vnTopPriceEl = document.getElementById("vnTopPrice");
  const vnUnitEl = document.getElementById("vnUnit");
  const vnCrewSizeEl = document.getElementById("vnCrewSize");
  const vnCoverageEl = document.getElementById("vnCoverage");

  // Preview Card DOM
  const pvImg = document.getElementById("pvImg");
  const pvModeTop = document.getElementById("pvModeTop");
  const pvCode = document.getElementById("pvCode");
  const pvBadge = document.getElementById("pvBadge");
  const pvRate = document.getElementById("pvRate");
  const pvArea = document.getElementById("pvArea");
  const pvTitle = document.getElementById("pvTitle");
  const pvQuote = document.getElementById("pvQuote");
  const pvChips = document.getElementById("pvChips");
  const pvRows = document.getElementById("pvRows");
  const doneBox = document.getElementById("regDoneBox");
  const doneId = document.getElementById("regDoneId");
  const doneWa = document.getElementById("regDoneWa");

  // Sticky Nav
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 36);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMode(newMode, scrollToForm = false) {
    mode = newMode === "vendor" ? "vendor" : "venue";
    venueBlock.hidden = mode !== "venue";
    vendorBlock.hidden = mode !== "vendor";

    modePickBtns.forEach(b => b.classList.toggle("is-active", b.dataset.pickMode === mode));
    modeTabBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.modeTab === mode)));

    if (!bTaglineEl.dataset.edited) {
      const list = mode === "venue" ? CREATIVE_TAGLINES.venue : (CREATIVE_TAGLINES[selectedVendorCat] || CREATIVE_TAGLINES.dj);
      bTaglineEl.value = list[0];
    }

    rotatorIdx = 0;
    if (rotatorEl) rotatorEl.textContent = HERO_ROTATOR[mode][0];

    renderDynamicChips();
    updatePreview();

    if (scrollToForm) {
      document.getElementById("partner-studio")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderDynamicChips() {
    if (venueTypeGrid) {
      venueTypeGrid.innerHTML = VENUE_TYPES.map(t =>
        `<button type="button" class="chip-pick" data-vtype="${t}" aria-pressed="${selectedVenueType === t}">${t}</button>`
      ).join("");
    }
    if (venueSpacesGrid) {
      venueSpacesGrid.innerHTML = VENUE_SPACES.map(s =>
        `<button type="button" class="chip-pick" data-vspace="${s}" aria-pressed="${selectedVenueSpaces.has(s)}">${selectedVenueSpaces.has(s) ? "✓ " : ""}${s}</button>`
      ).join("");
    }
    if (vendorCatGrid) {
      vendorCatGrid.innerHTML = VENDOR_CATS.map(c =>
        `<button type="button" class="chip-pick" data-vcat="${c.id}" aria-pressed="${selectedVendorCat === c.id}">${c.label}</button>`
      ).join("");
    }
    if (vendorSkillsGrid) {
      const skills = VENDOR_SKILLS[selectedVendorCat] || [];
      vendorSkillsGrid.innerHTML = skills.map(sk =>
        `<button type="button" class="chip-pick" data-vskill="${sk}" aria-pressed="${selectedVendorSkills.has(sk)}">${selectedVendorSkills.has(sk) ? "✓ " : ""}${sk}</button>`
      ).join("");
    }
  }

  function updatePreview() {
    const biz = bNameEl.value.trim() || (mode === "venue" ? "Royal Shagun Lawn & Banquet" : "DJ / Vendor Studio Name");
    const area = bAreaEl.value || "Swaroop Nagar";
    const tagline = bTaglineEl.value.trim() || CREATIVE_TAGLINES.venue[0];
    const customImg = bPhotoUrlEl.value.trim();

    pvArea.textContent = `📍 ${area}, Kanpur · ${bExpEl.value || "5+ yrs"} Exp`;
    pvTitle.textContent = biz;
    pvQuote.textContent = `“${tagline}”`;

    if (mode === "venue") {
      pvModeTop.textContent = "PartyBala Partner Venue Pass";
      pvBadge.textContent = selectedVenueType;
      pvRate.textContent = `From ₹${Number(vPlateEl.value || 699).toLocaleString("en-IN")}/plate`;
      pvImg.src = customImg || "https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=1000&q=80";
      const spList = [...selectedVenueSpaces];
      pvChips.innerHTML = (spList.length ? spList : ["Lawn + AC Hall"]).slice(0, 5).map(c => `<span>${c}</span>`).join("");
      pvRows.innerHTML = `
        <div><dt>Guest Capacity</dt><dd>${vMinCapEl.value || 50} – ${vMaxCapEl.value || 800} Mehmaan</dd></div>
        <div><dt>Kitchen Policy</dt><dd>${vDietEl.value}</dd></div>
        <div><dt>Parking</dt><dd>${vParkingEl.value || 60} Cars Lot</dd></div>
        <div><dt>Owner / Contact</dt><dd>${bOwnerEl.value.trim() || "Partner Name"}</dd></div>`;
    } else {
      const catObj = VENDOR_CATS.find(c => c.id === selectedVendorCat) || VENDOR_CATS[0];
      pvModeTop.textContent = "PartyBala Verified Vendor Pass";
      pvBadge.textContent = catObj.label;
      pvRate.textContent = `₹${Number(vnStartPriceEl.value || 9500).toLocaleString("en-IN")}+`;
      pvImg.src = customImg || catObj.img;
      const skList = [...selectedVendorSkills];
      pvChips.innerHTML = (skList.length ? skList : ["Verified Kanpur Crew"]).slice(0, 5).map(c => `<span>${c}</span>`).join("");
      pvRows.innerHTML = `
        <div><dt>Pricing Unit</dt><dd>${vnUnitEl.value} (Up to ₹${Number(vnTopPriceEl.value || 45000).toLocaleString("en-IN")})</dd></div>
        <div><dt>Team / Crew Size</dt><dd>${vnCrewSizeEl.value || "4–6"} Artists/Staff</dd></div>
        <div><dt>Service Coverage</dt><dd>${vnCoverageEl.value}</dd></div>
        <div><dt>Owner / Lead</dt><dd>${bOwnerEl.value.trim() || "Partner Name"}</dd></div>`;
    }
  }

  // Event listeners for chips & modes
  modePickBtns.forEach(b => b.addEventListener("click", () => setMode(b.dataset.pickMode, true)));
  modeTabBtns.forEach(b => b.addEventListener("click", () => setMode(b.dataset.modeTab, false)));

  venueTypeGrid?.addEventListener("click", e => {
    const b = e.target.closest("[data-vtype]");
    if (!b) return;
    selectedVenueType = b.dataset.vtype;
    renderDynamicChips();
    updatePreview();
  });

  venueSpacesGrid?.addEventListener("click", e => {
    const b = e.target.closest("[data-vspace]");
    if (!b) return;
    const val = b.dataset.vspace;
    if (selectedVenueSpaces.has(val)) selectedVenueSpaces.delete(val);
    else selectedVenueSpaces.add(val);
    renderDynamicChips();
    updatePreview();
  });

  vendorCatGrid?.addEventListener("click", e => {
    const b = e.target.closest("[data-vcat]");
    if (!b) return;
    selectedVendorCat = b.dataset.vcat;
    selectedVendorSkills.clear();
    (VENDOR_SKILLS[selectedVendorCat] || []).slice(0, 3).forEach(s => selectedVendorSkills.add(s));
    if (!bTaglineEl.dataset.edited) {
      bTaglineEl.value = (CREATIVE_TAGLINES[selectedVendorCat] || CREATIVE_TAGLINES.dj)[0];
    }
    renderDynamicChips();
    updatePreview();
  });

  vendorSkillsGrid?.addEventListener("click", e => {
    const b = e.target.closest("[data-vskill]");
    if (!b) return;
    const val = b.dataset.vskill;
    if (selectedVendorSkills.has(val)) selectedVendorSkills.delete(val);
    else selectedVendorSkills.add(val);
    renderDynamicChips();
    updatePreview();
  });

  sparkBtn?.addEventListener("click", () => {
    const pool = mode === "venue" ? CREATIVE_TAGLINES.venue : (CREATIVE_TAGLINES[selectedVendorCat] || CREATIVE_TAGLINES.dj);
    taglineIdx = (taglineIdx + 1) % pool.length;
    bTaglineEl.value = pool[taglineIdx];
    bTaglineEl.dataset.edited = "";
    updatePreview();
  });

  bTaglineEl?.addEventListener("input", () => {
    bTaglineEl.dataset.edited = bTaglineEl.value.trim() ? "1" : "";
    updatePreview();
  });

  // Tagline wall copy-into-form buttons
  document.querySelectorAll("[data-use-tagline]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetMode = btn.dataset.useMode || "venue";
      if (btn.dataset.useCat && targetMode === "vendor") {
        selectedVendorCat = btn.dataset.useCat;
        selectedVendorSkills.clear();
        (VENDOR_SKILLS[selectedVendorCat] || []).slice(0, 3).forEach(s => selectedVendorSkills.add(s));
      }
      setMode(targetMode, true);
      bTaglineEl.value = btn.dataset.useTagline;
      bTaglineEl.dataset.edited = "1";
      updatePreview();
    });
  });

  // Live input sync
  [
    bNameEl, bAreaEl, bLandmarkEl, bExpEl, bOwnerEl, bPhoneEl, bInstaEl, bPhotoUrlEl,
    vMinCapEl, vMaxCapEl, vPlateEl, vDietEl, vParkingEl,
    vnStartPriceEl, vnTopPriceEl, vnUnitEl, vnCrewSizeEl, vnCoverageEl
  ].forEach(el => {
    el?.addEventListener("input", updatePreview);
    el?.addEventListener("change", updatePreview);
  });

  // Form Submission
  form?.addEventListener("submit", e => {
    e.preventDefault();
    if (!bNameEl.value.trim() || !bOwnerEl.value.trim() || !bPhoneEl.value.trim()) {
      alert("Kripya Business Name, Owner Name aur WhatsApp Number zaroor bhar dein!");
      return;
    }

    const regId = `PB-KNP-${Math.floor(1000 + Math.random() * 9000)}`;
    if (pvCode) pvCode.textContent = regId;
    if (doneId) doneId.textContent = regId;

    const common = {
      id: regId,
      partnerMode: mode,
      businessName: bNameEl.value.trim(),
      tagline: bTaglineEl.value.trim(),
      area: bAreaEl.value,
      landmark: bLandmarkEl.value.trim(),
      experience: bExpEl.value.trim(),
      ownerName: bOwnerEl.value.trim(),
      phone: bPhoneEl.value.trim(),
      social: bInstaEl.value.trim(),
      photoUrl: bPhotoUrlEl.value.trim(),
      sendPhotosOnWa: !!bWhatsappPhotosEl?.checked,
      ts: new Date().toISOString()
    };

    const details = mode === "venue"
      ? {
          venueType: selectedVenueType,
          spaces: [...selectedVenueSpaces],
          capacity: `${vMinCapEl.value || 50}–${vMaxCapEl.value || 800}`,
          startingPlate: vPlateEl.value || "699",
          diet: vDietEl.value,
          parking: `${vParkingEl.value || 60} cars`
        }
      : {
          category: (VENDOR_CATS.find(c => c.id === selectedVendorCat) || {}).label,
          skills: [...selectedVendorSkills],
          rateRange: `₹${vnStartPriceEl.value || 9500} – ₹${vnTopPriceEl.value || 45000} (${vnUnitEl.value})`,
          crewSize: vnCrewSizeEl.value || "4–6",
          coverage: vnCoverageEl.value
        };

    const record = { ...common, ...details };

    try {
      const apps = JSON.parse(localStorage.getItem("pb_partner_applications") || "[]");
      apps.push(record);
      localStorage.setItem("pb_partner_applications", JSON.stringify(apps));
    } catch (_) {}

    const lines = [
      `Namaste PartyBala Onboarding Team! New ${mode.toUpperCase()} Registration [${regId}]:`,
      `• Business: ${record.businessName} (${record.area}, Kanpur)`,
      `• Tagline: "${record.tagline}"`,
      `• Owner: ${record.ownerName} | WhatsApp: ${record.phone}`,
      mode === "venue"
        ? `• Venue Type: ${details.venueType} | Cap: ${details.capacity} | From ₹${details.startingPlate}/plate | ${details.diet}`
        : `• Category: ${details.category} | Rates: ${details.rateRange} | Crew: ${details.crewSize}`,
      mode === "venue"
        ? `• Spaces: ${details.spaces.join(", ")}`
        : `• Highlights: ${details.skills.join(", ")}`,
      record.landmark ? `• Landmark: ${record.landmark}` : "",
      record.sendPhotosOnWa ? `• Note: Sending real setup photos right here on WhatsApp.` : ""
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/918933073307?text=${encodeURIComponent(lines)}`;
    if (doneWa) doneWa.href = waUrl;
    if (doneBox) {
      doneBox.hidden = false;
      doneBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    window.open(waUrl, "_blank", "noopener");
  });

  // Rotate hero tagline gently every 4.5s
  setInterval(() => {
    const arr = HERO_ROTATOR[mode];
    if (!arr || !rotatorEl) return;
    rotatorIdx = (rotatorIdx + 1) % arr.length;
    rotatorEl.textContent = arr[rotatorIdx];
  }, 4500);

  // Hash route: #vendor or #venue
  function syncHash() {
    const h = window.location.hash.replace("#", "").trim().toLowerCase();
    if (h === "vendor") setMode("vendor", true);
    else if (h === "venue") setMode("venue", true);
    else setMode("venue", false);
  }

  window.addEventListener("hashchange", syncHash);
  syncHash();
})();
