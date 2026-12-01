(function () {
  const STORAGE_KEY = "kp-theme";

  // Load Pretendard for sharper, more readable typography across all pages
  const fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href = "https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css";
  document.head.appendChild(fontLink);

  const style = document.createElement("style");
  style.textContent = `
    /* High-legibility global typography */
    body {
      font-family: "Pretendard", "Noto Sans KR", "Noto Sans SC", "Noto Sans JP", "Inter", -apple-system, BlinkMacSystemFont, sans-serif !important;
      font-size: 16.5px !important;
      font-weight: 500 !important;
      color: #0f172a !important;
      line-height: 1.72 !important;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
    }
    h1, h2, h3, h4 {
      font-weight: 800 !important;
      letter-spacing: -0.02em !important;
    }
    h1 {
      line-height: 1.25 !important;
    }
    p, li, dd {
      color: #1e293b;
      font-weight: 500;
    }
    .hero p, .hero li, .hero-lead, .hero h1, .hero h2,
    .footer p, .footer a, .footer strong {
      color: #ffffff;
    }
    .nav a, .btn, .topbar .lang-link, .topbar .lang-btn {
      font-weight: 700 !important;
    }

    /* Prominent centered topbar contact */
    .topbar {
      padding: 0.65rem 0 !important;
    }
    .topbar-inner {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 0.55rem !important;
      text-align: center !important;
    }
    .topbar-contact {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      flex-wrap: wrap !important;
      gap: 0.75rem !important;
      padding: 0.45rem 1.25rem !important;
      border-radius: 999px !important;
      background: rgba(197, 155, 71, 0.22) !important;
      border: 1.5px solid #c59b47 !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25) !important;
    }
    .topbar-contact a {
      color: #ffffff !important;
      font-size: 1.08rem !important;
      font-weight: 700 !important;
      letter-spacing: 0.01em !important;
      text-decoration: none !important;
    }
    .topbar-contact a[href^="tel:"] {
      color: #fde68a !important;
      font-size: 1.15rem !important;
    }
    .topbar-contact a:hover {
      text-decoration: underline !important;
    }
    .topbar-contact span,
    .topbar-contact .divider {
      color: rgba(255, 255, 255, 0.55) !important;
      font-weight: 700 !important;
    }
    .topbar .lang-switcher,
    .topbar .lang-nav {
      justify-content: center !important;
    }

    .floating-utils {
      position: fixed;
      right: 18px;
      bottom: 84px;
      z-index: 999;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .floating-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid rgba(15, 23, 42, 0.16);
      background: #ffffff;
      color: #0f172a;
      box-shadow: 0 6px 18px rgba(15, 23, 42, 0.16);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 1.15rem;
      line-height: 1;
      transition: transform 0.18s ease, background-color 0.2s ease, color 0.2s ease, opacity 0.2s ease;
    }
    .floating-btn:hover {
      transform: translateY(-2px);
      background: #0b1628;
      color: #ffffff;
    }
    .floating-btn:focus-visible {
      outline: 2px solid #c59b47;
      outline-offset: 2px;
    }
    .floating-top {
      opacity: 0;
      pointer-events: none;
    }
    .floating-top.visible {
      opacity: 1;
      pointer-events: auto;
    }

    /* Dark mode theme */
    html[data-theme="dark"] {
      color-scheme: dark;
    }
    html[data-theme="dark"] body {
      background: #0b1220 !important;
      color: #e2e8f0 !important;
    }
    html[data-theme="dark"] .header {
      background: rgba(11, 18, 32, 0.94) !important;
      border-bottom-color: rgba(148, 163, 184, 0.2) !important;
    }
    html[data-theme="dark"] .nav a,
    html[data-theme="dark"] .brand-text strong {
      color: #f1f5f9 !important;
    }
    html[data-theme="dark"] .brand-text small,
    html[data-theme="dark"] p,
    html[data-theme="dark"] li,
    html[data-theme="dark"] dd {
      color: #cbd5e1 !important;
    }
    html[data-theme="dark"] h1,
    html[data-theme="dark"] h2,
    html[data-theme="dark"] h3,
    html[data-theme="dark"] h4,
    html[data-theme="dark"] dt,
    html[data-theme="dark"] strong {
      color: #f8fafc !important;
    }
    html[data-theme="dark"] .section,
    html[data-theme="dark"] .section-alt,
    html[data-theme="dark"] .section-soft {
      background: #0f172a !important;
    }
    html[data-theme="dark"] .card,
    html[data-theme="dark"] .service-card,
    html[data-theme="dark"] .step-card,
    html[data-theme="dark"] .summary-list li,
    html[data-theme="dark"] .contact-form,
    html[data-theme="dark"] .email-box,
    html[data-theme="dark"] .info-card,
    html[data-theme="dark"] .leader-card,
    html[data-theme="dark"] .portal-card {
      background: #162136 !important;
      border-color: rgba(148, 163, 184, 0.22) !important;
      color: #e2e8f0 !important;
    }
    html[data-theme="dark"] .floating-btn {
      background: #1e293b;
      color: #f8fafc;
      border-color: rgba(148, 163, 184, 0.35);
    }
    html[data-theme="dark"] .floating-btn:hover {
      background: #c59b47;
      color: #0b1628;
    }

    /* World Map + South Korea Hub Hero Background */
    .hero {
      position: relative;
      overflow: hidden;
      background-image:
        linear-gradient(135deg, rgba(7, 17, 36, 0.78) 0%, rgba(15, 35, 71, 0.68) 55%, rgba(7, 17, 36, 0.82) 100%),
        url("global-korea-map-bg.svg?v=20261129") !important;
      background-size: cover !important;
      background-position: center center !important;
      background-repeat: no-repeat !important;
    }
    .hero > .container,
    .footer > .container,
    .topbar > .container,
    .section > .container,
    .section-alt > .container,
    .section-soft > .container {
      position: relative;
      z-index: 2;
    }
    .topbar,
    .section,
    .section-alt,
    .section-soft {
      position: relative;
      overflow: hidden;
    }
    .hero-canvas,
    .global-net-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }

    /* Subtle Global Map Watermark behind all banners & sections */
    .section,
    .section-alt,
    .section-soft {
      position: relative;
      background-image:
        linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(245, 248, 252, 0.92) 100%),
        url("global-korea-map-bg.svg?v=20261129") !important;
      background-size: cover !important;
      background-position: center center !important;
      background-repeat: no-repeat !important;
    }
    html[data-theme="dark"] .section,
    html[data-theme="dark"] .section-alt,
    html[data-theme="dark"] .section-soft {
      background-image:
        linear-gradient(180deg, rgba(15, 23, 42, 0.92) 0%, rgba(11, 18, 32, 0.94) 100%),
        url("global-korea-map-bg.svg?v=20261129") !important;
    }
    .footer {
      position: relative;
      overflow: hidden;
      background-image:
        linear-gradient(135deg, rgba(7, 17, 36, 0.88) 0%, rgba(11, 22, 40, 0.92) 100%),
        url("global-korea-map-bg.svg?v=20261129") !important;
      background-size: cover !important;
      background-position: center center !important;
      background-repeat: no-repeat !important;
    }
    .topbar,
    .global-trade-caption,
    .specialist-badges,
    .security-strip {
      background-image:
        linear-gradient(135deg, rgba(7, 17, 36, 0.86) 0%, rgba(15, 35, 71, 0.88) 100%),
        url("global-korea-map-bg.svg?v=20261129") !important;
      background-size: cover !important;
      background-position: center center !important;
      background-repeat: no-repeat !important;
    }

    /* Global Trade & Business Specialist Visual Banner */
    .global-trade-banner {
      padding: 2.2rem 0 0;
      background: transparent;
    }
    .global-trade-card {
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid rgba(197, 155, 71, 0.42);
      box-shadow: 0 16px 38px rgba(11, 22, 40, 0.18);
      background: #09152b;
    }
    .global-trade-card img {
      display: block;
      width: 100%;
      height: auto;
      max-height: 360px;
      object-fit: cover;
    }
    .global-trade-caption {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
      padding: 1.05rem 1.5rem;
      background: linear-gradient(90deg, #0b1628 0%, #132c57 100%);
      color: #ffffff;
    }
    .global-trade-caption strong {
      color: #fde68a !important;
      font-size: 1.04rem;
      letter-spacing: -0.01em;
    }
    .global-trade-caption span {
      color: #dbeafe;
      font-size: 0.9rem;
    }
    .specialist-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      padding: 0.85rem 1.5rem;
      background: #071124;
      border-top: 1px solid rgba(197, 155, 71, 0.25);
    }
    .specialist-badge {
      display: inline-flex;
      align-items: center;
      padding: 0.28rem 0.72rem;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 700;
      background: rgba(197, 155, 71, 0.16);
      border: 1px solid rgba(197, 155, 71, 0.45);
      color: #fde68a;
    }

    /* Executive Global Business Specialist CSS Theme */
    .header {
      border-bottom: 2px solid rgba(197, 155, 71, 0.35) !important;
      box-shadow: 0 6px 22px rgba(11, 22, 40, 0.06) !important;
    }
    .hero-card,
    .hero-panel {
      background: rgba(11, 22, 40, 0.72) !important;
      backdrop-filter: blur(12px) !important;
      border: 1px solid rgba(197, 155, 71, 0.45) !important;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.35) !important;
    }
    .section-tag,
    .section .eyebrow {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      background: rgba(197, 155, 71, 0.14);
      border: 1px solid rgba(197, 155, 71, 0.35);
      color: #9a6e1c !important;
      font-weight: 800 !important;
      letter-spacing: 0.08em;
    }
    html[data-theme="dark"] .section-tag,
    html[data-theme="dark"] .section .eyebrow {
      background: rgba(197, 155, 71, 0.18);
      color: #fde68a !important;
    }
    .section-header h2::after,
    .section-head h2::after {
      content: "";
      display: block;
      width: 52px;
      height: 3px;
      margin-top: 0.65rem;
      border-radius: 999px;
      background: linear-gradient(90deg, #c59b47 0%, #2563eb 100%);
    }
    .card,
    .service-card,
    .pillar-card,
    .step-card,
    .leader-card,
    .portal-card,
    .network-card {
      border-top: 3px solid rgba(197, 155, 71, 0.55) !important;
      box-shadow: 0 8px 24px rgba(11, 22, 40, 0.06) !important;
      transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease !important;
    }
    .card:hover,
    .service-card:hover,
    .pillar-card:hover,
    .step-card:hover,
    .leader-card:hover,
    .portal-card:hover,
    .network-card:hover {
      transform: translateY(-4px) !important;
      border-top-color: #c59b47 !important;
      box-shadow: 0 18px 38px rgba(11, 22, 40, 0.12) !important;
    }
    .btn-primary {
      box-shadow: 0 6px 18px rgba(197, 155, 71, 0.28) !important;
    }
    .btn-primary:hover {
      transform: translateY(-1px);
      box-shadow: 0 10px 24px rgba(11, 22, 40, 0.22) !important;
    }
    .footer {
      border-top: 3px solid #c59b47 !important;
    }
  `;
  document.head.appendChild(style);

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "dark") {
    applyTheme("dark");
  }

  const wrap = document.createElement("div");
  wrap.className = "floating-utils";
  wrap.setAttribute("aria-label", "Quick utilities");

  const themeBtn = document.createElement("button");
  themeBtn.type = "button";
  themeBtn.className = "floating-btn floating-theme";
  themeBtn.setAttribute("aria-label", "다크모드 전환");
  themeBtn.title = "다크모드 / 라이트모드 전환";

  function updateThemeIcon() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.textContent = isDark ? "☀" : "☾";
  }
  updateThemeIcon();

  themeBtn.addEventListener("click", function () {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
    updateThemeIcon();
  });

  const topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "floating-btn floating-top";
  topBtn.setAttribute("aria-label", "맨 위로 이동");
  topBtn.title = "맨 위로";
  topBtn.textContent = "↑";

  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function toggleTopBtn() {
    if (window.scrollY > 200) {
      topBtn.classList.add("visible");
    } else {
      topBtn.classList.remove("visible");
    }
  }
  window.addEventListener("scroll", toggleTopBtn, { passive: true });
  toggleTopBtn();

  wrap.appendChild(themeBtn);
  wrap.appendChild(topBtn);
  document.body.appendChild(wrap);

  // Inject Global Trade & Business Specialist Visual Banner right after hero
  const heroEl = document.querySelector(".hero");
  if (heroEl && !document.querySelector(".global-trade-banner")) {
    const lang = (document.documentElement.lang || "ko").toLowerCase();
    const copy = lang.indexOf("zh") === 0
      ? {
          title: "韩国全球商务与国际贸易专家 · Global Business Specialist",
          sub: "连接世界与韩国：外资法人(FDI) · K-IFRS英文合并报表 · 进出口贸易 · 金融财务税务一站式",
          badges: ["FDI 外资法人设立", "K-IFRS 英文合并报表", "国际贸易·进出口", "金融·财务·税务专家", "中·英·韩全业务"]
        }
      : lang.indexOf("ja") === 0
      ? {
          title: "韓国グローバルビジネス・国際貿易の専門家 · Global Business Specialist",
          sub: "世界と韓国をつなぐ：FDI外資系法人設立 · K-IFRS英文連結財務諸表 · 国際貿易 · 金融・財務・税務ワンストップ",
          badges: ["FDI 外資系法人設立", "K-IFRS 英文連結財務諸表", "国際貿易・輸出入", "金融・財務・税務専門家", "日・英・中・韓対応"]
        }
      : lang.indexOf("en") === 0
      ? {
          title: "Global Business & International Trade Specialists in South Korea",
          sub: "Connecting the World to South Korea: FDI Incorporation · K-IFRS English Consolidated Accounting · Global Trade · Tax & Finance. Finance experts aspiring to be your AI Agent financial services partner.",
          badges: ["FDI Incorporation", "K-IFRS English Accounting", "Global Trade & Import/Export", "CFA Finance Experts", "EN · CN · KR All Services"]
        }
      : {
          title: "대한민국 글로벌 비즈니스 · 국제무역 전문가 (Global Business Specialist)",
          sub: "세계와 한국을 잇는 원스톱 파트너: FDI 외국계 법인설립 · K-IFRS 영어 연결재무제표 · 글로벌 무역 · 회계·금융·재무·세무·노무·국제무역 전문가",
          badges: ["FDI 외국계 법인설립", "K-IFRS 영어 연결재무제표", "글로벌 무역", "회계·금융·재무·세무·노무·국제무역 전문가", "노무 전문가"]
        };

    const banner = document.createElement("section");
    banner.className = "global-trade-banner";
    banner.setAttribute("aria-label", copy.title);
    banner.innerHTML =
      '<div class="container">' +
        '<div class="global-trade-card">' +
          '<img src="global-trade-korea.svg?v=20261129" alt="' + copy.title + '" loading="lazy" />' +
          '<div class="global-trade-caption">' +
            '<strong>' + copy.title + '</strong>' +
            '<span>' + copy.sub + '</span>' +
          '</div>' +
          '<div class="specialist-badges">' +
            copy.badges.map(function (b) { return '<span class="specialist-badge">' + b + '</span>'; }).join("") +
          '</div>' +
        '</div>' +
      '</div>';
    heroEl.insertAdjacentElement("afterend", banner);
  }

  // Animated Global Network Canvas (same effect as zh.html) on every hero & footer banner
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    function attachNetworkCanvas(containerEl, maxParticles, isLight) {
      if (!containerEl || containerEl.querySelector("#heroCanvas, .global-net-canvas")) return;
      const canvas = document.createElement("canvas");
      canvas.className = "global-net-canvas";
      canvas.setAttribute("aria-hidden", "true");
      containerEl.insertBefore(canvas, containerEl.firstChild);
      if (!canvas.getContext) return;
      const ctx = canvas.getContext("2d");
      let particles = [], w = 0, h = 0;

      function resize() {
        w = canvas.width = containerEl.offsetWidth || window.innerWidth;
        h = canvas.height = containerEl.offsetHeight || 260;
        const count = Math.min(maxParticles, Math.max(12, Math.floor(w / 46)));
        particles = Array.from({ length: count }, function () {
          return {
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.42,
            vy: (Math.random() - 0.5) * 0.42,
            r: Math.random() * 1.8 + 1.2
          };
        });
      }

      function loop() {
        ctx.clearRect(0, 0, w, h);
        const isDarkTheme = document.documentElement.getAttribute("data-theme") === "dark";
        const useLightPalette = isLight && !isDarkTheme;
        const dotColor = useLightPalette ? "rgba(197, 155, 71, 0.52)" : "rgba(212, 175, 55, 0.82)";
        const lineRgb = useLightPalette ? "197, 155, 71" : "255, 255, 255";
        const lineAlpha = useLightPalette ? 0.24 : 0.22;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = dotColor;
          ctx.fill();
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dist = Math.hypot(p.x - q.x, p.y - q.y);
            if (dist < 130) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = "rgba(" + lineRgb + ", " + ((1 - dist / 130) * lineAlpha) + ")";
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(loop);
      }

      resize();
      window.addEventListener("resize", resize);
      loop();
    }

    document.querySelectorAll(".topbar").forEach(function (el) {
      attachNetworkCanvas(el, 16, false);
    });
    document.querySelectorAll(".hero").forEach(function (el) {
      attachNetworkCanvas(el, 36, false);
    });
    document.querySelectorAll(".section, .section-alt, .section-soft").forEach(function (el) {
      attachNetworkCanvas(el, 22, true);
    });
    document.querySelectorAll(".footer").forEach(function (el) {
      attachNetworkCanvas(el, 22, false);
    });
  }
})();

// Conversion event tracking (Google tag). Sends events only when gtag is loaded.
(function () {
  function track(eventName, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params || {});
    }
  }

  document.addEventListener("click", function (e) {
    const link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (href.indexOf("tel:") === 0) {
      track("phone_click", { link_url: href, page_path: location.pathname });
    } else if (href.indexOf("mailto:") === 0) {
      track("email_click", { link_url: href, page_path: location.pathname });
    }
  }, true);

  document.addEventListener("submit", function (e) {
    const form = e.target;
    if (form && form.id === "koContactForm") {
      track("contact_form_submit", { page_path: location.pathname });
    }
  }, true);
})();