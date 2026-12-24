/* ==========================================================================
   SIDDHARTH BORGAVE — PORTFOLIO ENGINE (Mobile & Desktop 60fps, Zero Deps)
   Pinned Sticky Statement + Circuit Trace Draw + Creative Hardware/Music Toys
   ========================================================================== */
(function () {
  const D = window.SITE_DATA;
  if (!D) return;

  const VISUALS = {
    radar: `<svg viewBox="0 0 240 175" width="100%" height="175" aria-hidden="true">
      <circle cx="120" cy="88" r="24" stroke="#d9480f" stroke-width="1.5" fill="none" stroke-dasharray="4 4">
        <animateTransform attributeName="transform" type="rotate" from="0 120 88" to="360 120 88" dur="14s" repeatCount="indefinite" />
      </circle>
      <circle cx="120" cy="88" r="50" stroke="#1d4e89" stroke-opacity="0.35" fill="none" />
      <circle cx="120" cy="88" r="76" stroke="#1d4e89" stroke-opacity="0.18" fill="none" />
      <circle cx="58" cy="46" r="4.5" fill="#1d4e89" />
      <circle cx="184" cy="54" r="4.5" fill="#1d4e89" />
      <circle cx="128" cy="150" r="4.5" fill="#1d4e89" />
      <line x1="58" y1="46" x2="120" y2="88" stroke="#1d4e89" stroke-opacity="0.3" stroke-dasharray="3 3" />
      <line x1="184" y1="54" x2="120" y2="88" stroke="#1d4e89" stroke-opacity="0.3" stroke-dasharray="3 3" />
      <line x1="128" y1="150" x2="120" y2="88" stroke="#1d4e89" stroke-opacity="0.3" stroke-dasharray="3 3" />
      <circle cx="120" cy="88" r="5.5" fill="#d9480f" />
    </svg>`,
    wave: `<svg viewBox="0 0 240 160" width="100%" height="160" aria-hidden="true">
      <path d="M12 108 Q 48 44, 88 86 T 164 66 T 228 90" stroke="#1b6346" stroke-width="2.2" fill="none" />
      <path d="M12 126 Q 56 82, 98 104 T 176 94 T 228 112" stroke="#1d4e89" stroke-width="1.5" stroke-dasharray="4 4" fill="none" />
      <text x="14" y="24" fill="#4b5058" font-family="JetBrains Mono, monospace" font-size="10">pH 6.1 · EC 1.8 mS · MQTT</text>
    </svg>`,
    bars: `<svg viewBox="0 0 240 160" width="100%" height="160" aria-hidden="true">
      <rect x="24" y="96" width="20" height="44" rx="3" fill="#1d4e89" fill-opacity="0.4" />
      <rect x="56" y="72" width="20" height="68" rx="3" fill="#1d4e89" fill-opacity="0.65" />
      <rect x="88" y="40" width="20" height="100" rx="3" fill="#d9480f" />
      <rect x="120" y="64" width="20" height="76" rx="3" fill="#1d4e89" fill-opacity="0.7" />
      <rect x="152" y="84" width="20" height="56" rx="3" fill="#1b6346" />
      <rect x="184" y="54" width="20" height="86" rx="3" fill="#1b6346" fill-opacity="0.8" />
      <text x="24" y="24" fill="#4b5058" font-family="JetBrains Mono, monospace" font-size="10">Solar vs MSEB Grid (kWh)</text>
    </svg>`
  };

  /* ==================== 1. RENDER CONTENT ==================== */
  function renderSite() {
    document.getElementById("heroMeta").textContent = `${D.profile.role} at ${D.profile.company}, ${D.profile.location}`;
    document.getElementById("heroCopy").textContent = D.profile.subhead;
    document.getElementById("heroResume").href = D.profile.resume;
    document.getElementById("heroGithub").href = D.profile.github;

    document.getElementById("statementWords").innerHTML = D.statement
      .map(s => `<span class="sw${s.c ? " c-" + s.c : ""}">${s.w}</span>`)
      .join(" ");

    document.getElementById("expGrid").innerHTML = D.experience
      .map((job, idx) => `
        <article class="exp-card" data-reveal style="transition-delay:${idx * 80}ms">
          <div class="exp-top">
            <span class="exp-tag">${job.tag}</span>
            <span class="exp-period">${job.period} · ${job.location}</span>
          </div>
          <h3>${job.company}</h3>
          <div class="exp-role">${job.role}</div>
          <ul class="exp-bullets">${job.highlights.map(h => `<li>${h}</li>`).join("")}</ul>
        </article>
      `)
      .join("");

    document.getElementById("projList").innerHTML = D.projects
      .map((p, idx) => `
        <article class="proj-card" data-reveal="scale" style="transition-delay:${idx * 60}ms">
          <div>
            <div class="proj-meta"><span>${p.category}</span><span>${p.year}</span></div>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <div class="stack-row">${p.stack.map(s => `<span class="stack-pill">${s}</span>`).join("")}</div>
            <button class="arch-toggle" aria-expanded="false" data-target="arch-${p.id}">Inspect architecture +</button>
            <div class="arch-drawer" id="arch-${p.id}">
              <div class="arch-drawer-inner"><div class="arch-box">${p.architecture}</div></div>
            </div>
          </div>
          <div class="proj-art"><div class="proj-art-inner" data-parallax>${VISUALS[p.visual] || ""}</div></div>
        </article>
      `)
      .join("");

    document.getElementById("skillsGrid").innerHTML = D.skills
      .map((g, idx) => `
        <div class="skill-panel" data-reveal style="transition-delay:${idx * 60}ms">
          <div class="skill-head"><h3>${g.group}</h3><span class="skill-code">${g.code}</span></div>
          <div class="skill-items">${g.items.map(item => `<span class="skill-chip">${item}</span>`).join("")}</div>
        </div>
      `)
      .join("");

    document.getElementById("eduList").innerHTML = D.education
      .map(e => `
        <div class="edu-item" data-reveal>
          <div class="row-top"><h3>${e.degree}</h3><span>${e.years}</span></div>
          <div class="row-sub">${e.school} · ${e.gpa}</div>
          <p>${e.notes}</p>
        </div>
      `)
      .join("");

    document.getElementById("beyondList").innerHTML = D.beyond
      .map(b => `
        <div class="life-item" data-reveal>
          <div class="row-top"><h3>${b.title}</h3></div>
          <div class="row-sub" style="color:var(--signal)">${b.role}</div>
          <p>${b.desc}</p>
        </div>
      `)
      .join("");

    document.getElementById("footerLinks").innerHTML = `
      <a href="mailto:${D.profile.email}" class="f-btn primary">${D.profile.email}</a>
      <a href="${D.profile.phoneHref}" class="f-btn">${D.profile.phone}</a>
      <a href="${D.profile.github}" target="_blank" rel="noopener" class="f-btn">GitHub</a>
      <a href="${D.profile.linkedin}" target="_blank" rel="noopener" class="f-btn">LinkedIn</a>
      <a href="${D.profile.resume}" target="_blank" rel="noopener" class="f-btn">Resume (PDF)</a>
    `;
  }

  /* ==================== 2. HERO BOX: STUCK / SOLVED LOGS ==================== */
  function initBench() {
    const widget = document.getElementById("benchWidget");
    const tabsEl = document.getElementById("benchTabs");
    const casesEl = document.getElementById("benchCases");
    const headingEl = document.getElementById("benchHeading");
    const flipBtn = document.getElementById("benchFlip");
    const canvas = document.getElementById("benchCanvas");
    const traceEl = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const lineHTML = (l, i) => {
      const key = l.startsWith("!");
      const text = esc(key ? l.slice(1) : l);
      return `<div class="log-line${key ? " is-key" : ""}" style="--i:${i}">${text}</div>`;
    };

    tabsEl.innerHTML = D.benchModes
      .map(m => `<button class="bench-tab" type="button" role="tab" id="tab-${m.id}" aria-controls="case-${m.id}" data-mode="${m.id}">${m.label}</button>`)
      .join("");

    // Every case sits in the same grid cell, so the box never changes height
    casesEl.innerHTML = D.benchModes
      .map(m => `<div class="bench-case" role="tabpanel" id="case-${m.id}" aria-labelledby="tab-${m.id}">
        <h3>${m.title}</h3>
        ${["stuck", "solved"].map(s => `<div class="bench-state" data-state="${s}">
          <div class="bench-log">${m[s].map(lineHTML).join("")}</div>
          <p class="bench-note">${m[s + "Note"]}</p>
        </div>`).join("")}
      </div>`)
      .join("");

    let active = D.benchModes[0];
    let solved = false;
    let joined = 0; // 0 = line is broken, 1 = line is whole
    let breakAt = 0;
    let raf = 0;

    // Each problem breaks the line at a different spot
    const breakTarget = () => (D.benchModes.indexOf(active) + 0.5) / D.benchModes.length;

    function update() {
      const state = solved ? "solved" : "stuck";
      headingEl.textContent = D.benchHeading[state];
      widget.classList.toggle("is-solved", solved);
      flipBtn.textContent = solved ? "Show the error" : "Show the fix";
      tabsEl.querySelectorAll(".bench-tab").forEach(b => b.setAttribute("aria-selected", String(b.dataset.mode === active.id)));
      casesEl.querySelectorAll(".bench-case").forEach(c => {
        const on = c.id === "case-" + active.id;
        c.querySelectorAll(".bench-state").forEach(s => s.classList.toggle("is-on", on && s.dataset.state === state));
        c.classList.toggle("is-on", on);
      });
      if (still) { joined = solved ? 1 : 0; breakAt = breakTarget(); draw(); }
      else if (!raf) raf = requestAnimationFrame(tick);
    }

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".bench-tab");
      if (!btn) return;
      active = D.benchModes.find(m => m.id === btn.dataset.mode) || active;
      solved = false;
      update();
    });
    flipBtn.addEventListener("click", () => { solved = !solved; update(); });

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = traceEl.clientWidth * dpr;
      canvas.height = traceEl.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    // Two halves of a wire: apart while stuck, one straight line once solved
    function draw() {
      const w = traceEl.clientWidth;
      const mid = traceEl.clientHeight / 2;
      const open = 1 - joined;
      const x = w * breakAt;
      const ink = ctx.createLinearGradient(0, 0, w, 0);
      ink.addColorStop(0, "#1e5bff");
      ink.addColorStop(1, "#ff4d1c");
      ctx.clearRect(0, 0, w, mid * 2);
      ctx.strokeStyle = ctx.fillStyle = ink;
      ctx.lineWidth = 2;
      [[0, x - 13 * open, mid - 5 * open], [w, x + 13 * open, mid + 5 * open]].forEach(([from, to, y]) => {
        ctx.beginPath();
        ctx.moveTo(from, y);
        ctx.lineTo(to, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(to, y, 3.5 * open, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function tick() {
      const dJoin = (solved ? 1 : 0) - joined;
      const dBreak = breakTarget() - breakAt;
      const settled = Math.abs(dJoin) < 0.002 && Math.abs(dBreak) < 0.0005;
      joined += settled ? dJoin : dJoin * 0.12;
      breakAt += settled ? dBreak : dBreak * 0.12;
      draw();
      raf = settled ? 0 : requestAnimationFrame(tick);
    }

    if (typeof ResizeObserver !== "undefined") new ResizeObserver(resize).observe(traceEl);
    else window.addEventListener("resize", resize);
    resize();
    update();
  }

  /* ==================== 3. CIDR SUBNET CALCULATOR ==================== */
  function initCidrCalc() {
    const slider = document.getElementById("cidrSlider");
    const badge = document.getElementById("cidrBadge");
    const maskEl = document.getElementById("cidrMask");
    const hostsEl = document.getElementById("cidrHosts");
    const bcastEl = document.getElementById("cidrBcast");
    const barEl = document.getElementById("cidrBarNet");
    const testEl = document.getElementById("cidrTest");
    if (!slider) return;

    const baseIp = ((10 << 24) | (20 << 16)) >>> 0;

    function ipStr(num) {
      return [24, 16, 8, 0].map(s => (num >>> s) & 255).join(".");
    }

    // Host octet comes live from the 8-bit register toy
    let hostOctet = 83;
    document.addEventListener("register:change", (e) => {
      hostOctet = e.detail.val;
      update();
    });

    function update() {
      const prefix = parseInt(slider.value, 10);
      const maskNum = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
      const netNum = (baseIp & maskNum) >>> 0;
      const bcastNum = (baseIp | (~maskNum >>> 0)) >>> 0;
      const hosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : Math.pow(2, 32 - prefix) - 2;
      badge.textContent = `10.20.0.0/${prefix}`;
      if (maskEl) maskEl.textContent = ipStr(maskNum);
      if (hostsEl) hostsEl.textContent = hosts.toLocaleString();
      if (bcastEl) bcastEl.textContent = ipStr(bcastNum);
      if (barEl) barEl.style.width = ((prefix / 32) * 100).toFixed(1) + "%";

      if (testEl) {
        const ipNum = (baseIp | hostOctet) >>> 0;
        const inSub = ((ipNum & maskNum) >>> 0) === netNum;
        const reserved = inSub && (ipNum === netNum || ipNum === bcastNum);
        let verdict;
        if (!inSub) verdict = "OUT of subnet";
        else if (ipNum === netNum) verdict = "network address, unusable";
        else if (ipNum === bcastNum) verdict = "broadcast, unusable";
        else verdict = "IN subnet, usable";
        testEl.textContent = `Register host ${ipStr(ipNum)} → ${verdict}`;
        testEl.classList.toggle("is-ok", inSub && !reserved);
        testEl.classList.toggle("is-out", !inSub || reserved);
      }
    }
    slider.addEventListener("input", update);
    update();
  }

  /* ==================== 4. 8-BIT FIRMWARE REGISTER TOY ==================== */
  function initBitRegister() {
    const row = document.getElementById("bitRow");
    const ledStrip = document.getElementById("ledStrip");
    const dacFill = document.getElementById("dacFill");
    const voltEl = document.getElementById("regVolt");
    const hexEl = document.getElementById("regHex");
    const decEl = document.getElementById("regDec");
    const ascEl = document.getElementById("regAscii");
    if (!row) return;

    // Start with ASCII 'S' (0x53 = 01010011) for Siddharth
    const bits = [0, 1, 0, 1, 0, 0, 1, 1];

    function renderBits() {
      if (ledStrip) {
        ledStrip.innerHTML = bits
          .map(b => `<span class="led-dot${b ? " on" : ""}"></span>`)
          .join("");
      }
      row.innerHTML = bits
        .map((b, i) => `<button class="bit-btn${b ? " on" : ""}" data-bit="${i}" aria-pressed="${Boolean(b)}">${b}</button>`)
        .join("");
      const val = bits.reduce((acc, b) => (acc << 1) | b, 0);
      const pct = (val / 255) * 100;
      const volts = (val / 255) * 3.3;
      if (dacFill) dacFill.style.width = pct.toFixed(1) + "%";
      if (voltEl) voltEl.textContent = volts.toFixed(2) + "V";
      hexEl.textContent = "0x" + val.toString(16).toUpperCase().padStart(2, "0");
      decEl.textContent = String(val);
      ascEl.textContent = val >= 32 && val <= 126 ? `'${String.fromCharCode(val)}'` : "CTRL";
      document.dispatchEvent(new CustomEvent("register:change", { detail: { val } }));
    }

    row.addEventListener("click", (e) => {
      const btn = e.target.closest(".bit-btn");
      if (!btn) return;
      const i = parseInt(btn.dataset.bit, 10);
      bits[i] = bits[i] ? 0 : 1;
      renderBits();
    });

    renderBits();
  }

  /* ==================== 5. PROJECT DRAWERS & MOBILE MENU ==================== */
  function initDrawers() {
    document.getElementById("projList").addEventListener("click", (e) => {
      const btn = e.target.closest(".arch-toggle");
      if (!btn) return;
      const drawer = document.getElementById(btn.dataset.target);
      if (!drawer) return;
      const open = drawer.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Hide architecture −" : "Inspect architecture +";
    });
  }

  function initMobileMenu() {
    const burger = document.getElementById("burgerBtn");
    const sheet = document.getElementById("mobileSheet");
    if (!burger || !sheet) return;
    function close() {
      sheet.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Open menu");
      document.body.style.overflow = "";
    }
    burger.addEventListener("click", () => {
      const open = sheet.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
    sheet.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
  }

  /* ==================== 6. DESKTOP MAGNETIC BUTTONS ==================== */
  function initMagnetic() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.querySelectorAll(".btn, .nav-cta").forEach(el => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.16;
        const dy = (e.clientY - r.top - r.height / 2) * 0.16;
        el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  /* ==================== 7. 60FPS SCROLL ENGINE (PINNED STATEMENT + CIRCUIT LINES + PARALLAX) ==================== */
  function initScrollEngine() {
    const reveals = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -16px 0px" }
    );
    reveals.forEach(el => io.observe(el));

    const railFill = document.getElementById("scrollFill");
    const header = document.getElementById("siteHeader");
    const heroLine1 = document.getElementById("heroLine1");
    const heroLine2 = document.getElementById("heroLine2");
    const wireSplit = document.getElementById("wireSplit");
    const darkSections = [document.getElementById("work"), document.getElementById("contact")];

    // Pinned statement & SVG circuit traces
    const stTrack = document.getElementById("statementTrack");
    const words = Array.from(document.querySelectorAll("#statementWords .sw"));
    const meterFill = document.getElementById("statementMeterFill");
    const meterPct = document.getElementById("statementMeterPct");
    const traces = Array.from(document.querySelectorAll(".trace-path")).map(p => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = len;
      return { el: p, len };
    });

    const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));

    function onFrame() {
      const sy = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      railFill.style.width = ((sy / maxScroll) * 100).toFixed(2) + "%";

      // Hero headline two-half split + live copper wire expansion from scroll 0
      if (heroLine1 && heroLine2 && wireSplit) {
        const hp = Math.max(0, Math.min(1, sy / (vh * 0.3)));
        const shift = hp * (window.innerWidth < 600 ? 32 : 84);
        const rot = hp * 1.6;
        const fade = Math.max(0.18, 1 - hp * 0.82);
        heroLine1.style.transform = `translate3d(${(-shift).toFixed(1)}px, ${(-hp * 14).toFixed(1)}px, 0) rotate(${(-rot).toFixed(2)}deg)`;
        heroLine2.style.transform = `translate3d(${shift.toFixed(1)}px, ${(hp * 14).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        heroLine1.style.opacity = fade.toFixed(2);
        heroLine2.style.opacity = fade.toFixed(2);
        wireSplit.style.width = Math.min(100, hp * 135).toFixed(1) + "%";
        wireSplit.style.opacity = Math.min(1, hp * 2.2).toFixed(2);
      }

      // Header scroll elevation, dark-section inversion & active section underline
      header.classList.toggle("is-scrolled", sy > 24);

      let overDark = false;
      for (const sec of darkSections) {
        if (!sec) continue;
        const r = sec.getBoundingClientRect();
        if (r.top <= 62 && r.bottom >= 62) { overDark = true; break; }
      }
      header.classList.toggle("is-dark", overDark);

      const navLinks = header.querySelectorAll(".nav-desktop a[data-nav]");
      let activeNav = "";
      navLinks.forEach(a => {
        const target = document.getElementById(a.dataset.nav);
        if (!target) return;
        const r = target.getBoundingClientRect();
        if (r.top <= vh * 0.35 && r.bottom >= 80) activeNav = a.dataset.nav;
      });
      navLinks.forEach(a => a.classList.toggle("is-active", a.dataset.nav === activeNav));

      // Pinned Sticky Statement: illuminates 0 -> 100%, then pauses pinned before unpinning
      if (stTrack && words.length) {
        const rect = stTrack.getBoundingClientRect();
        const scrollable = Math.max(1, stTrack.offsetHeight - vh);
        const rawProgress = Math.max(0, Math.min(1, -rect.top / scrollable));
        const progress = Math.min(1, rawProgress / 0.6);

        const litCount = Math.round(progress * words.length);
        for (let i = 0; i < words.length; i++) {
          words[i].classList.toggle("lit", i < litCount);
        }

        for (let i = 0; i < traces.length; i++) {
          const t = traces[i];
          const localP = Math.max(0, Math.min(1, (progress * 1.15) - i * 0.06));
          t.el.style.strokeDashoffset = (t.len * (1 - localP)).toFixed(1);
        }

        if (meterFill) meterFill.style.width = (progress * 100).toFixed(1) + "%";
        if (meterPct) meterPct.textContent = Math.round(progress * 100) + "%";
      }

      // Subtle scroll-linked parallax on project diagrams (mobile & desktop)
      for (let i = 0; i < parallaxItems.length; i++) {
        const el = parallaxItems[i];
        const r = el.getBoundingClientRect();
        if (r.bottom >= 0 && r.top <= vh) {
          const centerOffset = ((r.top + r.height / 2) / vh - 0.5) * 26;
          el.style.transform = `translate3d(0, ${centerOffset.toFixed(1)}px, 0)`;
        }
      }

      requestAnimationFrame(onFrame);
    }
    requestAnimationFrame(onFrame);
  }

  /* ==================== 8. POCKET KEYS SYNTH (Cm9 + ARPEGGIO) ==================== */
  function initSynth() {
    const keys = document.querySelectorAll(".synth-key");
    const chordBtn = document.getElementById("chordBtn");
    const arpBtn = document.getElementById("arpBtn");
    if (!keys.length) return;
    let audioCtx = null;
    // Chord and arp read the notes from the keys in index.html
    const notes = Array.from(keys, k => parseFloat(k.dataset.freq));

    function tone(freq, delay = 0, vol = 0.15) {
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === "suspended") audioCtx.resume();
        const now = audioCtx.currentTime + delay;
        const osc = audioCtx.createOscillator();
        const ov = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const ovGain = audioCtx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);
        ov.type = "sine";
        ov.frequency.setValueAtTime(freq * 2, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.0);
        ovGain.gain.setValueAtTime(0.04, now);

        osc.connect(gain); ov.connect(ovGain); ovGain.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now); ov.start(now);
        osc.stop(now + 1.05); ov.stop(now + 1.05);
      } catch (e) {}
    }

    keys.forEach(btn => {
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        tone(parseFloat(btn.dataset.freq));
        btn.classList.add("playing");
        setTimeout(() => btn.classList.remove("playing"), 180);
      });
    });

    if (chordBtn) {
      chordBtn.addEventListener("click", () => {
        [...notes].sort((a, b) => a - b).forEach((f, i) => tone(f, i * 0.045, 0.08));
      });
    }

    if (arpBtn) {
      arpBtn.addEventListener("click", () => {
        notes.forEach((f, i) => {
          tone(f, i * 0.13, 0.12);
          const match = Array.from(keys).find(k => Math.abs(parseFloat(k.dataset.freq) - f) < 1);
          if (match) {
            setTimeout(() => {
              match.classList.add("playing");
              setTimeout(() => match.classList.remove("playing"), 130);
            }, i * 130);
          }
        });
      });
    }
  }

  /* ==================== 9. PERSISTENT PAINTBALL IMPACT SPLATS ==================== */
  function initColorSplash() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = [
      { id: "work", color: "#ff4d1c", x: 0.86, y: 0.16, alpha: 0.22 },
      { id: "projects", color: "#1e5bff", x: 0.12, y: 0.14, alpha: 0.16 },
      { id: "skills", color: "#7c3aed", x: 0.88, y: 0.18, alpha: 0.16 },
      { id: "background", color: "#00a86b", x: 0.14, y: 0.16, alpha: 0.16 },
      { id: "contact", color: "#f59e0b", x: 0.84, y: 0.22, alpha: 0.22 }
    ];

    function buildSplatData(w, h, cfg) {
      const isNarrow = w < 640;
      const cx = w * cfg.x;
      const cy = Math.min(h * cfg.y, isNarrow ? 150 : 210);
      const baseR = isNarrow ? Math.max(54, w * 0.145) : Math.min(w, 520) * 0.13;

      const lobes = 24;
      const corePts = [];
      for (let i = 0; i < lobes; i++) {
        const a = (Math.PI * 2 * i) / lobes;
        const rad = baseR * (0.68 + Math.random() * 0.62);
        corePts.push({ a, rad });
      }

      const streaks = Array.from({ length: 18 }, () => {
        const ang = Math.random() * Math.PI * 2;
        return {
          ang,
          maxLen: baseR * (1.2 + Math.random() * 2.1),
          width: 3 + Math.random() * 8,
          tipR: 2 + Math.random() * 5
        };
      });

      const specks = Array.from({ length: 42 }, () => {
        const ang = Math.random() * Math.PI * 2;
        const dist = baseR * (1.1 + Math.random() * 2.8);
        return { ang, dist, r: 1.2 + Math.random() * 4.2 };
      });

      const drips = Array.from({ length: 5 }, () => ({
        xOff: (Math.random() - 0.5) * baseR * 1.15,
        startY: cy + baseR * (0.2 + Math.random() * 0.3),
        maxDrop: (isNarrow ? 40 : 55) + Math.random() * (isNarrow ? 75 : 115),
        width: 3 + Math.random() * 4.5
      }));

      return { cx, cy, baseR, corePts, streaks, specks, drips };
    }

    function drawSplat(ctx, w, h, cfg, data, impactT, dripT) {
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.fillStyle = cfg.color;
      ctx.globalAlpha = w < 640 ? Math.min(0.32, cfg.alpha + 0.05) : cfg.alpha;

      const easeImpact = 1 - Math.pow(1 - Math.min(1, impactT), 4);
      const easeDrip = 1 - Math.pow(1 - Math.min(1, dripT), 2);

      // 1. Organic jagged paintball core
      ctx.beginPath();
      data.corePts.forEach((pt, i) => {
        const r = pt.rad * easeImpact;
        const x = data.cx + Math.cos(pt.a) * r;
        const y = data.cy + Math.sin(pt.a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else {
          const prev = data.corePts[i - 1];
          const midA = (prev.a + pt.a) / 2;
          const midR = ((prev.rad + pt.rad) / 2) * 1.12 * easeImpact;
          ctx.quadraticCurveTo(
            data.cx + Math.cos(midA) * midR,
            data.cy + Math.sin(midA) * midR,
            x, y
          );
        }
      });
      ctx.closePath();
      ctx.fill();

      // 2. Tapered radial splash streaks
      for (const st of data.streaks) {
        const len = st.maxLen * easeImpact;
        const ex = data.cx + Math.cos(st.ang) * len;
        const ey = data.cy + Math.sin(st.ang) * len;
        const px = -Math.sin(st.ang) * (st.width * 0.5);
        const py = Math.cos(st.ang) * (st.width * 0.5);

        ctx.beginPath();
        ctx.moveTo(data.cx + px, data.cy + py);
        ctx.lineTo(ex, ey);
        ctx.lineTo(data.cx - px, data.cy - py);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.arc(ex, ey, st.tipR * easeImpact, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Peripheral fine spray specks
      for (const sp of data.specks) {
        const d = sp.dist * easeImpact;
        ctx.beginPath();
        ctx.arc(
          data.cx + Math.cos(sp.ang) * d,
          data.cy + Math.sin(sp.ang) * d,
          sp.r * easeImpact,
          0, Math.PI * 2
        );
        ctx.fill();
      }

      // 4. Slow gravity drips that sustain permanently
      for (const dr of data.drips) {
        const curDrop = dr.maxDrop * easeDrip;
        if (curDrop < 2) continue;
        const x = data.cx + dr.xOff;
        ctx.beginPath();
        ctx.roundRect(x - dr.width / 2, dr.startY, dr.width, curDrop, dr.width / 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, dr.startY + curDrop, dr.width * 0.78, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function animatePaintball(canvas, cfg) {
      const ctx = canvas.getContext("2d");
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      if (!w || !h) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const data = buildSplatData(w, h, cfg);
      let impactT = 0;
      let dripT = 0;

      canvas._splatState = { cfg, settled: false };

      function renderFrame() {
        drawSplat(ctx, w, h, cfg, data, impactT, dripT);
        if (impactT < 1 || dripT < 1) {
          impactT = Math.min(1, impactT + 0.042);
          if (impactT > 0.35) dripT = Math.min(1, dripT + 0.01);
          requestAnimationFrame(renderFrame);
        } else {
          canvas._splatState.settled = true;
        }
      }

      renderFrame();
    }

    function redrawSettled(canvas) {
      if (!canvas._splatState || !canvas._splatState.settled) return;
      const cfg = canvas._splatState.cfg;
      const ctx = canvas.getContext("2d");
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      if (!w || !h) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const data = buildSplatData(w, h, cfg);
      drawSplat(ctx, w, h, cfg, data, 1, 1);
    }

    const fired = new Set();
    const onHit = (entries) => {
      entries.forEach(entry => {
        const id = entry.target.id;
        if (entry.isIntersecting && !fired.has(id)) {
          fired.add(id);
          const cfg = targets.find(t => t.id === id);
          const canvas = entry.target.querySelector(".splat-layer");
          if (cfg && canvas) setTimeout(() => animatePaintball(canvas, cfg), 150);
        }
      });
    };
    // Fires when a section's top reaches 45% of the way down the screen
    const io = new IntersectionObserver(onHit, { threshold: 0, rootMargin: "-25% 0px -55% 0px" });
    // The footer ends the page and can't scroll that high, so it fires once half of it shows
    const footerIo = new IntersectionObserver(onHit, { threshold: 0.5 });

    const ro = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver((entries) => {
          entries.forEach(e => {
            const c = e.target.querySelector(".splat-layer");
            if (c) redrawSettled(c);
          });
        })
      : null;

    targets.forEach(t => {
      const sec = document.getElementById(t.id);
      if (!sec) return;
      sec.classList.add("has-splat");
      const c = document.createElement("canvas");
      c.className = "splat-layer";
      c.setAttribute("aria-hidden", "true");
      sec.prepend(c);
      (t.id === "contact" ? footerIo : io).observe(sec);
      if (ro) ro.observe(sec);
    });
  }

  renderSite();
  initBench();
  initCidrCalc();
  initBitRegister();
  initColorSplash();
  initDrawers();
  initMobileMenu();
  initMagnetic();
  initScrollEngine();
  initSynth();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => document.body.classList.add("is-ready"));
  });
})();
