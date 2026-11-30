/* ==========================================================================
   JAY TRIVEDI — MARRIAGE PORTFOLIO INTERACTIVE ENGINE
   ========================================================================== */

(function () {
  const CFG = window.BIODATA_CONFIG;

  // ---------- 1. Optional Privacy Passcode Gate ----------
  const gate = document.getElementById("privacyGate");
  if (CFG.privacyLock && CFG.privacyLock.enabled) {
    const unlocked = sessionStorage.getItem("jt-biodata-unlocked") === "true";
    if (!unlocked) {
      gate.classList.add("active");
      gate.setAttribute("aria-hidden", "false");
    }
    document.getElementById("privacyForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("passcodeInput").value.trim();
      if (val === String(CFG.privacyLock.passcode)) {
        sessionStorage.setItem("jt-biodata-unlocked", "true");
        gate.classList.remove("active");
        gate.setAttribute("aria-hidden", "true");
      } else {
        document.getElementById("privacyError").textContent = "Incorrect passcode. Please check with the family.";
      }
    });
  }

  // ---------- 2. Toast Utility ----------
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function copyToClipboard(text, label) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`${label} copied to clipboard`);
    }).catch(() => {
      showToast(text);
    });
  }

  // ---------- 3. Theme Toggle (Ivory / Charcoal) ----------
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem("jt-marriage-theme");
  if (savedTheme) htmlEl.setAttribute("data-theme", savedTheme);

  document.getElementById("themeBtn").addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "ivory" ? "charcoal" : "ivory";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("jt-marriage-theme", next);
    showToast(`Switched to ${next === "ivory" ? "Warm Ivory" : "Deep Charcoal"} mode`);
  });

  // ---------- 4. Share Portfolio Link ----------
  function sharePortfolio() {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: `${CFG.personal.displayName} — Marriage Biodata`,
        text: `Marriage Biodata & Family Portfolio of ${CFG.personal.fullName}`,
        url
      }).catch(() => {});
    } else {
      copyToClipboard(url, "Portfolio link");
    }
  }
  document.getElementById("shareBtn").addEventListener("click", sharePortfolio);
  document.getElementById("footerShareBtn").addEventListener("click", sharePortfolio);

  // ---------- 5. Mobile Navigation ----------
  const hamburger = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", open);
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // ---------- 6. Populate Hero & Personal Overview ----------
  const p = CFG.personal;
  document.getElementById("heroName").textContent = p.fullName;
  document.getElementById("heroSubtitle").textContent = p.subtitle;
  document.getElementById("heroIntro").textContent = p.intro;

  function calculateAge(isoDate) {
    const birth = new Date(isoDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  }

  const age = calculateAge(p.dobISO);
  const heroPills = [
    `${p.dob} (${age} Yrs)`,
    `Height: ${p.height}`,
    `Weight: ${p.weight}`,
    `Gotra: ${p.gotra}`,
    `Pune & Mehsana`
  ];
  document.getElementById("heroPills").innerHTML = heroPills
    .map((item) => `<span class="spec-pill">${item}</span>`)
    .join("");

  const specs = [
    { key: "Full Name", val: p.fullName },
    { key: "Date of Birth", val: `${p.dob} (${age} Years)` },
    { key: "Height", val: p.height },
    { key: "Weight", val: p.weight },
    { key: "Mother Tongue", val: p.motherTongue },
    { key: "Gotra", val: p.gotra },
    { key: "Community", val: p.community },
    { key: "Native Place", val: p.nativePlace },
    { key: "Work City", val: p.workLocation },
    { key: "Family Home", val: p.familyHome }
  ];

  document.getElementById("personalSpecs").innerHTML = specs
    .map(
      (s) => `
      <div class="spec-item">
        <span class="spec-key">${s.key}</span>
        <span class="spec-value">${s.val}</span>
      </div>`
    )
    .join("");

  document.getElementById("careerBlocks").innerHTML = `
    <div class="bio-block">
      <p class="bio-block-label">Current Profession</p>
      <p class="bio-block-title">${p.occupation}</p>
      <p class="bio-block-sub">Based in ${p.workLocation}</p>
    </div>
    <div class="bio-block">
      <p class="bio-block-label">Higher Education</p>
      <p class="bio-block-title">${p.education}</p>
      <p class="bio-block-sub">${p.college}</p>
    </div>
  `;

  document.getElementById("lifestyleNote").textContent = p.lifestyleNote;
  document.getElementById("hobbyTags").innerHTML = p.hobbies
    .map((h) => `<span class="hobby-pill">${h}</span>`)
    .join("");

  // ---------- 7. Populate Family Background ----------
  document.getElementById("familyIntro").textContent = CFG.family.intro;
  document.getElementById("familyGrid").innerHTML = CFG.family.members
    .map(
      (m) => `
      <article class="card family-card reveal">
        <div>
          <p class="family-relation">${m.relation}</p>
          <h3 class="family-name">${m.name}</h3>
          <p class="family-detail">${m.detail}</p>
        </div>
        ${
          m.phone
            ? `<a href="tel:${m.phone.replace(/\s+/g, "")}" class="family-contact-link">Call: ${m.phone}</a>`
            : ""
        }
      </article>`
    )
    .join("");

  // ---------- 8. Render North Indian Diamond Kundali SVG & Specs ----------
  const h = CFG.kundali.houses;
  document.getElementById("kundaliChartWrap").innerHTML = `
    <svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" aria-label="North Indian Lagna Kundali Chart">
      <rect x="8" y="8" width="304" height="304" rx="8" fill="none" stroke="var(--gold)" stroke-width="2" />
      <line x1="8" y1="8" x2="312" y2="312" stroke="var(--gold)" stroke-width="1.3" />
      <line x1="312" y1="8" x2="8" y2="312" stroke="var(--gold)" stroke-width="1.3" />
      <polygon points="160,8 312,160 160,312 8,160" fill="none" stroke="var(--gold)" stroke-width="1.5" />
      <g font-family="var(--font-serif)" font-size="13" fill="var(--text)" text-anchor="middle" font-weight="600">
        <text x="160" y="84">${h[1]}</text>
        <text x="84" y="44">${h[2]}</text>
        <text x="42" y="86">${h[3]}</text>
        <text x="84" y="164">${h[4]}</text>
        <text x="42" y="242">${h[5]}</text>
        <text x="84" y="286">${h[6]}</text>
        <text x="160" y="242">${h[7]}</text>
        <text x="236" y="286">${h[8]}</text>
        <text x="278" y="242">${h[9]}</text>
        <text x="236" y="164">${h[10]}</text>
        <text x="278" y="86">${h[11]}</text>
        <text x="236" y="44">${h[12]}</text>
      </g>
    </svg>
  `;

  document.getElementById("kundaliNote").textContent = CFG.kundali.note;
  document.getElementById("kundaliSpecs").innerHTML = CFG.kundali.particulars
    .map(
      (item) => `
      <div class="spec-item">
        <span class="spec-key">${item.label}</span>
        <span class="spec-value">${item.value}</span>
      </div>`
    )
    .join("");

  if (CFG.kundali.documentUrl) {
    const actionsEl = document.getElementById("kundaliActions");
    actionsEl.innerHTML += `<a href="${CFG.kundali.documentUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">Open Kundali Chart &nearr;</a>`;
  }

  // ---------- 9. Interactive Photo Album (Slideshow + Grid + Lightbox) ----------
  let activeFilter = "all";
  let currentSlide = 0;
  let autoPlay = true;
  let slideInterval;

  const slideImg = document.getElementById("slideImg");
  const slideCounter = document.getElementById("slideCounter");
  const slideCaption = document.getElementById("slideCaption");
  const slidePlayBtn = document.getElementById("slidePlayBtn");
  const thumbStrip = document.getElementById("thumbStrip");
  const photoGrid = document.getElementById("photoGrid");

  function getFilteredPhotos() {
    return activeFilter === "all"
      ? CFG.photos
      : CFG.photos.filter((ph) => ph.category === activeFilter);
  }

  function updateSlideshow(idx) {
    const list = getFilteredPhotos();
    if (!list.length) return;
    currentSlide = (idx + list.length) % list.length;
    const item = list[currentSlide];
    slideImg.src = item.src;
    slideImg.alt = item.caption;
    slideCounter.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
    slideCaption.textContent = item.caption;

    thumbStrip.querySelectorAll(".thumb-item").forEach((el, i) => {
      el.classList.toggle("active", i === currentSlide);
    });
  }

  function renderAlbum() {
    const list = getFilteredPhotos();
    currentSlide = 0;

    thumbStrip.innerHTML = list
      .map(
        (ph, idx) => `
        <button class="thumb-item ${idx === 0 ? "active" : ""}" data-idx="${idx}" aria-label="View photo ${idx + 1}">
          <img src="${ph.src}" alt="${ph.caption}" loading="lazy" />
        </button>`
      )
      .join("");

    thumbStrip.querySelectorAll(".thumb-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateSlideshow(Number(btn.dataset.idx));
        resetAutoPlay();
      });
    });

    photoGrid.innerHTML = list
      .map(
        (ph, idx) => `
        <article class="grid-card" data-idx="${idx}">
          <div class="grid-photo-wrap">
            <img src="${ph.src}" alt="${ph.caption}" loading="lazy" />
          </div>
          <div class="grid-photo-meta">
            <p class="grid-photo-cat">${ph.category}</p>
            <p class="grid-photo-title">${ph.caption}</p>
          </div>
        </article>`
      )
      .join("");

    photoGrid.querySelectorAll(".grid-card").forEach((card) => {
      card.addEventListener("click", () => openLightbox(Number(card.dataset.idx)));
    });

    updateSlideshow(0);
  }

  function startAutoPlay() {
    clearInterval(slideInterval);
    if (!autoPlay) return;
    slideInterval = setInterval(() => updateSlideshow(currentSlide + 1), 4200);
  }

  function resetAutoPlay() {
    if (autoPlay) startAutoPlay();
  }

  document.getElementById("slidePrev").addEventListener("click", () => {
    updateSlideshow(currentSlide - 1);
    resetAutoPlay();
  });

  document.getElementById("slideNext").addEventListener("click", () => {
    updateSlideshow(currentSlide + 1);
    resetAutoPlay();
  });

  slidePlayBtn.addEventListener("click", () => {
    autoPlay = !autoPlay;
    slidePlayBtn.textContent = autoPlay ? "PAUSE" : "PLAY";
    autoPlay ? startAutoPlay() : clearInterval(slideInterval);
  });

  document.getElementById("slideFrame").addEventListener("click", () => openLightbox(currentSlide));
  document.getElementById("slideZoomBtn").addEventListener("click", () => openLightbox(currentSlide));

  document.querySelectorAll("#albumFilters .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#albumFilters .pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderAlbum();
      resetAutoPlay();
    });
  });

  renderAlbum();
  startAutoPlay();

  // ---------- 10. Fullscreen Lightbox ----------
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  let lbIndex = 0;

  function openLightbox(idx) {
    const list = getFilteredPhotos();
    if (!list.length) return;
    lbIndex = (idx + list.length) % list.length;
    lbImg.src = list[lbIndex].src;
    lbImg.alt = list[lbIndex].caption;
    lbCaption.textContent = `${list[lbIndex].caption} (${lbIndex + 1} of ${list.length})`;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => openLightbox(lbIndex - 1));
  document.getElementById("lbNext").addEventListener("click", () => openLightbox(lbIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lbIndex + 1);
  });

  // ---------- 11. Populate Contact Cards ----------
  document.getElementById("contactGrid").innerHTML = CFG.contacts
    .map((c) => {
      let actions = "";
      if (c.phoneRaw) {
        actions += `<a href="tel:+${c.phoneRaw}" class="mini-action">Call</a>`;
        actions += `<a href="https://wa.me/${c.phoneRaw}" target="_blank" rel="noopener noreferrer" class="mini-action wa">WhatsApp</a>`;
      }
      if (c.email) {
        actions += `<a href="mailto:${c.email}" class="mini-action">Send Email</a>`;
      }
      if (c.copyValue) {
        actions += `<button type="button" class="mini-action copy-action" data-copy="${c.copyValue}">Copy</button>`;
      }
      return `
        <article class="card contact-card reveal">
          <div>
            <p class="contact-role">${c.role}</p>
            <h3 class="contact-person">${c.person}</h3>
            <p class="contact-detail">${c.detail}</p>
          </div>
          <div class="contact-btn-row">${actions}</div>
        </article>`;
    })
    .join("");

  document.querySelectorAll(".copy-action").forEach((btn) => {
    btn.addEventListener("click", () => copyToClipboard(btn.dataset.copy, "Details"));
  });

  // ---------- 12. Scroll Progress, Reveal & Active Nav ----------
  const scrollLine = document.getElementById("scrollLine");
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
    scrollLine.style.width = `${pct}%`;

    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
    });
    navItems.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();
