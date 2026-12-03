/* =========================================================
   PartyBala — Whole-Site Indian Language Switcher
   Supports Current (Hinglish) + English + Hindi + Punjabi + Bengali + Tamil +
   Telugu + Marathi + Gujarati + Kannada + Malayalam + Odia + Assamese + Urdu +
   all scheduled Indian languages across every section & page.
   ========================================================= */
(() => {
  "use strict";
  if (window.__PB_LANG_INIT__) return;
  window.__PB_LANG_INIT__ = true;

  const LANGS = [
    { code: "orig", name: "Hinglish (Default)", native: "Hinglish", badge: "Current" },
    { code: "hi", name: "Hindi", native: "हिन्दी" },
    { code: "en", name: "English", native: "English" },
    { code: "bho", name: "Bhojpuri", native: "भोजपुरी" },
    { code: "awa", name: "Awadhi", native: "अवधी" },
    { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ" },
    { code: "bn", name: "Bengali", native: "বাংলা" },
    { code: "ta", name: "Tamil", native: "தமிழ்" },
    { code: "te", name: "Telugu", native: "తెలుగు" },
    { code: "mr", name: "Marathi", native: "मराठी" },
    { code: "gu", name: "Gujarati", native: "ગુજરાતી" },
    { code: "kn", name: "Kannada", native: "ಕನ್ನಡ" },
    { code: "ml", name: "Malayalam", native: "മലയാളം" },
    { code: "or", name: "Odia", native: "ଓଡ଼ିଆ" },
    { code: "as", name: "Assamese", native: "অসমীয়া" },
    { code: "ur", name: "Urdu", native: "اردو" },
    { code: "sa", name: "Sanskrit", native: "संस्कृतम्" },
    { code: "ne", name: "Nepali", native: "नेपाली" },
    { code: "sd", name: "Sindhi", native: "سنڌي" },
    { code: "ks", name: "Kashmiri", native: "कॉशुर" },
    { code: "kok", name: "Konkani", native: "कोंकणी" },
    { code: "mai", name: "Maithili", native: "मैथिली" },
    { code: "doi", name: "Dogri", native: "डोगरी" },
    { code: "mni-Mtei", name: "Manipuri", native: "মৈতৈলোন্" }
  ];

  const INCLUDED_CODES = LANGS.filter(l => l.code !== "orig").map(l => l.code).join(",");

  function setGoogTransCookie(val) {
    const exp = val ? "" : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = `googtrans=${val || ""}; path=/${exp}`;
    if (location.hostname && location.hostname.includes(".")) {
      document.cookie = `googtrans=${val || ""}; path=/; domain=.${location.hostname}${exp}`;
    }
  }

  function getSavedLang() {
    try {
      const s = localStorage.getItem("pb_lang");
      if (s && LANGS.some(l => l.code === s)) return s;
    } catch (_) {}
    const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[a-z-]+\/([a-zA-Z-]+)/);
    if (m && LANGS.some(l => l.code === m[1])) return m[1];
    return "orig";
  }

  let currentCode = getSavedLang();
  let gtReady = false;

  // Protect brand names, monograms & numeric/₹ badges so vibe & layout stay crisp in all languages
  document.querySelectorAll(".nav__brandname, .rest-crest__mark, .qr-brand__crest, .rest-dish__price, .rest-pkg__price, .vp-dir__rate, #scaleNum, .nav__call").forEach(el => {
    el.classList.add("notranslate");
    el.setAttribute("translate", "no");
  });

  // Ensure hidden Google Translate mount + banner-hide fallback CSS (even on standalone qr.html)
  const styleFix = document.createElement("style");
  styleFix.textContent = `
    .goog-te-banner-frame.skiptranslate, iframe.skiptranslate, .goog-te-gadget-icon, #goog-gt-tt, .goog-te-balloon-frame { display: none !important; }
    body { top: 0 !important; position: static !important; }
    font { background: transparent !important; box-shadow: none !important; }
  `;
  document.head.appendChild(styleFix);

  const gtMount = document.createElement("div");
  gtMount.id = "pb_gt_mount";
  gtMount.style.cssText = "position:absolute;left:-9999px;top:-9999px;width:1px;height:1px;overflow:hidden;";
  document.body.appendChild(gtMount);

  function triggerGoogleTranslate(code) {
    const sel = document.querySelector("#pb_gt_mount select.goog-te-combo");
    if (!sel) return false;
    sel.value = code;
    sel.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }

  window.pbGoogleTranslateInit = function () {
    if (!window.google || !window.google.translate) return;
    new window.google.translate.TranslateElement({
      pageLanguage: "en",
      includedLanguages: INCLUDED_CODES,
      autoDisplay: false
    }, "pb_gt_mount");
    gtReady = true;
    if (currentCode !== "orig") {
      setTimeout(() => triggerGoogleTranslate(currentCode), 350);
    }
  };

  function loadGoogleTranslateScript() {
    if (document.getElementById("pb_gt_script")) return;
    const s = document.createElement("script");
    s.id = "pb_gt_script";
    s.async = true;
    s.src = "https://translate.google.com/translate_a/element.js?cb=pbGoogleTranslateInit";
    document.head.appendChild(s);
  }

  function applyLanguage(code) {
    currentCode = code;
    try { localStorage.setItem("pb_lang", code); } catch (_) {}
    syncUI();

    if (code === "orig") {
      setGoogTransCookie("");
      if (gtReady || document.cookie.includes("googtrans=")) {
        location.reload();
      }
      return;
    }

    setGoogTransCookie(`/en/${code}`);
    if (!triggerGoogleTranslate(code)) {
      loadGoogleTranslateScript();
      let tries = 0;
      const t = setInterval(() => {
        tries++;
        if (triggerGoogleTranslate(code) || tries > 25) clearInterval(t);
      }, 250);
    }
  }

  function currentLangObj() {
    return LANGS.find(l => l.code === currentCode) || LANGS[0];
  }

  // Build cute PartyBala Language Switcher Widget
  const wrap = document.createElement("div");
  wrap.className = "pb-lang notranslate";
  wrap.setAttribute("translate", "no");

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "pb-lang__btn";
  btn.setAttribute("aria-haspopup", "listbox");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-label", "Change website language");

  const pop = document.createElement("div");
  pop.className = "pb-lang__pop";
  pop.hidden = true;
  pop.innerHTML = `
    <div class="pb-lang__ribbon" aria-hidden="true"></div>
    <div class="pb-lang__head">
      <strong>Bhasha Chuno (All India)</strong>
      <span>Apni pasand ki bhasha mein poori website dekho</span>
    </div>
    <input type="search" class="pb-lang__search" id="pbLangSearch" placeholder="Search language (Hindi, Punjabi, Tamil...)" aria-label="Search language">
    <div class="pb-lang__grid" role="listbox" aria-label="Indian languages">
      ${LANGS.map(l => `
        <button type="button" class="pb-lang__opt" data-pblang="${l.code}" data-search="${(l.name + ' ' + l.native).toLowerCase()}" role="option" aria-selected="${l.code === currentCode}">
          <b>${l.native}</b>
          <small>${l.name}</small>
        </button>
      `).join("")}
    </div>
  `;

  wrap.appendChild(btn);
  wrap.appendChild(pop);

  function syncUI() {
    const obj = currentLangObj();
    btn.innerHTML = `<span class="pb-lang__icon" aria-hidden="true">अ/A</span><span>${obj.native}</span><span aria-hidden="true">▾</span>`;
    pop.querySelectorAll("[data-pblang]").forEach(b => {
      const on = b.dataset.pblang === currentCode;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", String(on));
    });
    const mSel = document.getElementById("pbMobileLangSelect");
    if (mSel && mSel.value !== currentCode) mSel.value = currentCode;
  }

  btn.addEventListener("click", e => {
    e.stopPropagation();
    const open = pop.hidden;
    pop.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    if (open) {
      const si = pop.querySelector("#pbLangSearch");
      if (si) { si.value = ""; pop.querySelectorAll("[data-pblang]").forEach(b => { b.hidden = false; }); setTimeout(() => si.focus(), 40); }
    }
  });

  pop.addEventListener("input", e => {
    if (e.target.id !== "pbLangSearch") return;
    const q = e.target.value.trim().toLowerCase();
    pop.querySelectorAll("[data-pblang]").forEach(b => {
      b.hidden = q && !b.dataset.search.includes(q);
    });
  });

  pop.addEventListener("click", e => {
    const opt = e.target.closest("[data-pblang]");
    if (!opt) return;
    pop.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    applyLanguage(opt.dataset.pblang);
  });

  document.addEventListener("click", e => {
    if (!wrap.contains(e.target)) {
      pop.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }
  });

  // Mount in navbar (.nav__actions) or standalone QR header (.qr-header__bar)
  const navActions = document.querySelector(".nav__actions");
  const qrBar = document.querySelector(".qr-header__bar");
  if (navActions) {
    navActions.insertBefore(wrap, navActions.firstChild);
  } else if (qrBar) {
    wrap.classList.add("pb-lang--qr");
    qrBar.appendChild(wrap);
  }

  // Also inject native <select> inside mobile drawer (.nav__links) if present
  function mountMobileDrawerLang() {
    const drawer = document.querySelector(".nav__links");
    if (!drawer || document.getElementById("pbMobileLangBox")) return;
    const box = document.createElement("div");
    box.id = "pbMobileLangBox";
    box.className = "pb-drawer__lang notranslate";
    box.setAttribute("translate", "no");
    box.innerHTML = `
      <label for="pbMobileLangSelect">Bhasha / Language</label>
      <select id="pbMobileLangSelect">
        ${LANGS.map(l => `<option value="${l.code}">${l.native} — ${l.name}</option>`).join("")}
      </select>
    `;
    drawer.insertBefore(box, drawer.firstChild);
    const mSel = box.querySelector("#pbMobileLangSelect");
    mSel.value = currentCode;
    mSel.addEventListener("change", () => applyLanguage(mSel.value));
  }

  syncUI();
  mountMobileDrawerLang();
  setTimeout(mountMobileDrawerLang, 300);

  if (currentCode !== "orig") {
    setGoogTransCookie(`/en/${currentCode}`);
    loadGoogleTranslateScript();
  }

  // Re-trigger translation cleanly when dynamic JS sections (venues, forms, menus) update
  let mutTimer = null;
  const obs = new MutationObserver(muts => {
    if (currentCode === "orig" || !gtReady) return;
    const relevant = muts.some(m => !m.target.closest || (!m.target.closest("#pb_gt_mount") && !m.target.closest(".pb-lang")));
    if (!relevant) return;
    clearTimeout(mutTimer);
    mutTimer = setTimeout(() => triggerGoogleTranslate(currentCode), 650);
  });
  obs.observe(document.body, { childList: true, subtree: true });
})();
