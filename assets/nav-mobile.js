/* =========================================================
   PartyBala — Shared Mobile & Tablet Responsive Navbar Drawer
   ========================================================= */
(() => {
  "use strict";

  const nav = document.getElementById("nav") || document.querySelector(".nav");
  if (!nav) return;

  const links = nav.querySelector(".nav__links");
  const actions = nav.querySelector(".nav__actions");
  if (!links || !actions) return;

  if (!links.id) links.id = "pbNavLinks";

  let burger = nav.querySelector(".nav__burger");
  if (!burger) {
    burger = document.createElement("button");
    burger.type = "button";
    burger.className = "nav__burger";
    burger.setAttribute("aria-controls", links.id);
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open navigation menu");
    burger.innerHTML = `<span class="nav__burger-icon" aria-hidden="true">☰</span><span>Menu</span>`;
    actions.appendChild(burger);
  }

  function setDrawer(open) {
    links.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    burger.innerHTML = open
      ? `<span class="nav__burger-icon" aria-hidden="true">✕</span><span>Close</span>`
      : `<span class="nav__burger-icon" aria-hidden="true">☰</span><span>Menu</span>`;
    if (open) {
      nav.classList.add("is-solid");
      links.style.top = `${nav.getBoundingClientRect().bottom}px`;
    } else {
      links.style.top = "";
      nav.classList.toggle("is-solid", window.scrollY > 30);
    }
  }

  burger.addEventListener("click", e => {
    e.stopPropagation();
    setDrawer(!links.classList.contains("is-open"));
  });

  // Expand dropdown accordions cleanly inside mobile drawer on tap
  links.querySelectorAll(".nav__drop > a").forEach(trigger => {
    trigger.addEventListener("click", e => {
      if (window.innerWidth <= 1080) {
        e.preventDefault();
        const drop = trigger.closest(".nav__drop");
        const willOpen = !drop.classList.contains("is-open");
        links.querySelectorAll(".nav__drop.is-open").forEach(d => {
          if (d !== drop) d.classList.remove("is-open");
        });
        drop.classList.toggle("is-open", willOpen);
      }
    });
  });

  // Close drawer after selecting a concrete destination link
  links.addEventListener("click", e => {
    const a = e.target.closest("a");
    if (!a) return;
    if (window.innerWidth <= 1080 && a.parentElement?.classList.contains("nav__drop")) {
      return;
    }
    if (links.classList.contains("is-open")) {
      setDrawer(false);
    }
  });

  // Close on Escape or outside tap
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && links.classList.contains("is-open")) {
      setDrawer(false);
      burger.focus();
    }
  });

  document.addEventListener("click", e => {
    if (links.classList.contains("is-open") && !nav.contains(e.target)) {
      setDrawer(false);
    }
  });

  function syncScrollNav() {
    if (links.classList.contains("is-open")) {
      nav.classList.add("is-solid");
      return;
    }
    const hero = document.querySelector(".hero, .legal-hero, .vp-hero, .vn-hero");
    const threshold = hero ? Math.max(48, Math.min(hero.offsetHeight - 110, 180)) : 48;
    nav.classList.toggle("is-solid", window.scrollY > threshold);
  }

  window.addEventListener("scroll", syncScrollNav, { passive: true });
  syncScrollNav();

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1080 && links.classList.contains("is-open")) {
      setDrawer(false);
    }
    syncScrollNav();
  });

  if (!window.__PB_LANG_INIT__) {
    const curScript = document.currentScript || document.querySelector('script[src*="nav-mobile.js"]');
    const base = curScript ? curScript.src.replace(/nav-mobile\.js.*$/, "") : "assets/";
    const ls = document.createElement("script");
    ls.src = base + "lang-switcher.js";
    ls.async = true;
    document.head.appendChild(ls);
  }
})();
