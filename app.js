/* ============================================================
   Sreenivas Sadhu Prabhakara — interactive data resume
   Employers & institutes are named; client banks are described
   by sector + market only — never named.
   ============================================================ */
(function () {
  "use strict";

  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const C = { cyan: "#2ee6d6", sky: "#45b6f5", gold: "#f5b942", violet: "#9d8bf2", coral: "#ff7d8a" };

  /* ---------------- DATA ---------------- */

  const NUMBERS = [
    { value: 19,  suffix: "+",  label: "Years in technology" },
    { value: 300, suffix: "+",  label: "Largest team led" },
    { prefix: "$", value: 20, suffix: "M+", label: "Technology budget owned" },
    { value: 1,   suffix: "",   label: "Digital bank launched" },
    { value: 5,   suffix: "×",  label: "User growth · 1.7M → 8.7M (Philippines)" },
    { prefix: "<", value: 2, suffix: "s", label: "Response time, down from 18.7s" },
    { value: 9,   suffix: "+",  label: "Tier-1 banks · API programme owner" },
  ];

  const MARKETS = [
    { name: "India",          city: "Bengaluru",    code: "IN", lat: 12.97, lon: 77.59,  hub: true, color: C.cyan,   note: "Home hub — private-sector banking & securities API programmes" },
    { name: "United States",  city: "New Jersey",   code: "US", lat: 40.73, lon: -74.17,            color: C.sky,    note: "Global card & payments network — enterprise architecture" },
    { name: "Singapore",      city: "Singapore",    code: "SG", lat: 1.35,  lon: 103.82,            color: C.gold,   note: "Digital-native bank — end-to-end API delivery" },
    { name: "Philippines",    city: "Manila",       code: "PH", lat: 14.60, lon: 120.98,            color: C.violet, note: "Universal bank — platform setup & legacy migration" },
    { name: "Argentina",      city: "Buenos Aires", code: "AR", lat: -34.60, lon: -58.38,           color: C.coral,  note: "Early-career international delivery market" },
  ];
  // names as they appear in the Natural Earth admin-0 (India POV) data
  const MARKET_GEO = new Set(["India", "United States of America", "Singapore", "Philippines", "Argentina"]);

  // Most recent first (reverse-chronological)
  const CAREER = [
    { year: 2024, industry: "Capgemini",                     role: "Senior Director — API CoE & Architecture Head", place: "Bengaluru, India", star: true },
    { year: 2020, industry: "SIDGlobal",                     role: "Head of Engineering",                           place: "Global" },
    { year: 2019, industry: "DigitalAPICraft",               role: "Principal Architect",                           place: "India" },
    { year: 2018, industry: "Syntel",                        role: "API Architect",                                 place: "India" },
    { year: 2014, industry: "Cognizant",                     role: "API Architect",                                 place: "United States" },
    { year: 2011, industry: "Cognizant",                     role: "Integration Lead · TIBCO",                      place: "New Jersey, USA" },
    { year: 2007, industry: "Cognizant",                     role: "Java Developer",                                place: "India" },
  ];

  const SKILLS = [
    { label: "Technology strategy & bank roadmaps",     short: "Strategy",       value: 92 },
    { label: "Platform & API architecture (BIAN, Open Banking)", short: "Architecture", value: 95 },
    { label: "Org building · teams of 300+",            short: "Org building",   value: 88 },
    { label: "Scale & performance engineering",         short: "Scale",          value: 90 },
    { label: "Cloud · GCP (certified) / AWS / IaC",     short: "Cloud",          value: 85 },
    { label: "AI-native engineering",                   short: "AI-native",      value: 82 },
  ];

  const PROGRAMMES = [
    { sector: "Universal Bank",               market: "Philippines", code: "PH", color: C.violet, role: "Head of API Engineering",   programme: "API platform, legacy migration & scale-out — 1.7M → 8.7M users; response times 18.7s → <2s", tag: "Platform · Scale" },
    { sector: "Private-Sector Retail Bank",   market: "India",       code: "IN", color: C.cyan,   role: "Head of API Engineering",   programme: "API platform setup & full legacy migration", tag: "Platform · Migration" },
    { sector: "Digital-Native Bank",          market: "Singapore",   code: "SG", color: C.gold,   role: "Overall API Programme Lead", programme: "Launched a digital-native bank — end-to-end API delivery", tag: "Bank launch" },
    { sector: "Private-Sector Universal Bank", market: "India",      code: "IN", color: C.cyan,   role: "API Programme Principal",   programme: "Technology roadmap, API patterns & governance framework", tag: "Roadmap · Governance" },
    { sector: "Securities & Brokerage",       market: "India",       code: "IN", color: C.cyan,   role: "API Principal · Lead Cloud", programme: "API programme + public-cloud landing zone",  tag: "Cloud · Landing Zone" },
    { sector: "Global Card & Payments Network", market: "USA",       code: "US", color: C.sky,    role: "Enterprise Architect",      programme: "Global client-acquisition API platform",     tag: "Enterprise" },
  ];

  const CREDENTIALS = [
    { title: "Master in Innovation & Business (MIB) — Gold Medalist", org: "Asian Institute of Management · 2026", type: "Postgraduate", icon: "globe" },
    { title: "Business Analytics — Executive Programme", org: "IISc Bangalore",                       type: "Executive Ed.", icon: "chart" },
    { title: "Professional Cloud Architect — Certified", org: "Google Cloud",                         type: "Certification", icon: "cloud" },
    { title: "Apigee — Certified API Engineer",          org: "Google Cloud",                         type: "Certification", icon: "api" },
    { title: "ITIL V3 · ISTQB · SCJP 1.4 · Axway",       org: "Industry frameworks & vendors",        type: "Professional",  icon: "badge" },
    { title: "B.E. Electronics & Communication",         org: "VTU · 2007",                           type: "Degree",        icon: "cap" },
  ];

  // Ventures; role defaults to Co-founder & CTO
  const VENTURES = [
    { name: "Apolaki",  market: "Philippines", code: "PH", color: C.violet, what: "Solar marketplace connecting homeowners with certified installers", how: "Multi-service platform on GCP with in-country data residency", tag: "Live · app.apolaki.ai" },
    { name: "VaxLink",  market: "Philippines", code: "PH", color: C.violet, role: "Co-founder &amp; Head of Engineering", what: "Workplace-vaccination platform for employers", how: "Go microservices, Cloud SQL, Firebase auth", tag: "Live · GCP" },
    { name: "BurnZone", market: "India",       code: "IN", color: C.cyan,   what: "Gym-management SaaS — member and admin apps", how: "Backend, member web and admin web in production", tag: "Live · burnzone.in" },
    { name: "Kriya",    market: "Global",      code: "AI", color: C.gold,   what: "Self-improving agentic SDLC orchestrator", how: "Runs my own builds — specs, agents, gates", tag: "AI-native engineering" },
    { name: "Open MSME", market: "India · Philippines", code: "OSS", color: C.cyan, role: "Creator &amp; maintainer", what: "Open-source framework of 500 tools for small businesses across 16 sectors", how: "279 built so far, each with its own public repo and explainer site", tag: "Open source · 279 tools" },
    { name: "GitHub portfolio", market: "Global", code: "OSS", color: C.sky, role: "1,000+ public repositories", what: "Banking reference builds: BIAN service domains, UK Open Banking, Islamic banking", how: "Plus Apigee courses and tooling, and every Open MSME tool", tag: "github.com/Sreenivas-Sadhu-Prabhakara" },
  ];

  const LANGUAGES = ["English", "French", "Spanish", "Hindi", "Kannada", "Telugu", "Tamil"];

  /* ---------------- helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function countUp(node, target, suffix, dur = 1600, prefix = "") {
    if (REDUCED) { node.textContent = prefix + target + suffix; return; }
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      node.textContent = prefix + Math.round(easeOutCubic(p) * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // run a callback once when an element scrolls into view
  function onView(node, cb, threshold = 0.3) {
    if (REDUCED) { cb(); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { cb(); io.disconnect(); } });
    }, { threshold });
    io.observe(node);
  }

  /* ---------------- animated API-mesh background ---------------- */
  function mountBackground() {
    const canvas = $("#mesh");
    if (!canvas || REDUCED) return;
    const ctx = canvas.getContext("2d");
    let w, h, dpr, nodes, raf;
    const COUNT = () => Math.min(70, Math.floor(window.innerWidth / 22));

    function seed() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.width = innerWidth * dpr;
      h = canvas.height = innerHeight * dpr;
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      nodes = Array.from({ length: COUNT() }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16 * dpr,
        vy: (Math.random() - 0.5) * 0.16 * dpr,
        r: (Math.random() * 1.4 + 0.6) * dpr,
        c: i % 9 === 0 ? C.gold : (i % 3 === 0 ? C.sky : C.cyan),
      }));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      const linkDist = 150 * dpr;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            ctx.globalAlpha = (1 - d / linkDist) * 0.16;
            ctx.strokeStyle = C.cyan; ctx.lineWidth = 0.6 * dpr;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = a.c;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    seed(); frame();
    let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { cancelAnimationFrame(raf); seed(); frame(); }, 200); });
  }

  /* ---------------- numbers strip ---------------- */
  function renderNumbers() {
    const wrap = $("#numbers");
    NUMBERS.forEach((n) => {
      const s = el("div", "stat");
      s.innerHTML = `<div class="stat__num"><span data-count="${n.value}" data-prefix="${n.prefix || ""}" data-suffix="${n.suffix}">0</span></div>
                     <div class="stat__label">${n.label}</div>`;
      wrap.appendChild(s);
    });
  }

  function setupCounters() {
    document.querySelectorAll("[data-count]").forEach((node) => {
      const target = +node.getAttribute("data-count");
      const suffix = node.getAttribute("data-suffix") || "";
      const prefix = node.getAttribute("data-prefix") || "";
      onView(node, () => countUp(node, target, suffix, 1600, prefix), 0.6);
    });
  }

  /* ---------------- hero dial ---------------- */
  function setupDial() {
    const svg = $(".dial__ring");
    if (svg) {
      const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
      defs.innerHTML = `<linearGradient id="dialGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${C.cyan}"/><stop offset="0.6" stop-color="${C.sky}"/><stop offset="1" stop-color="${C.violet}"/>
      </linearGradient>`;
      svg.prepend(defs);
    }
    const fill = $("#dialFill");
    if (fill) {
      const len = 2 * Math.PI * 108;
      fill.style.strokeDasharray = len;
      fill.style.strokeDashoffset = len;
      // sweep to ~88% — a near-complete career arc
      onView($(".dial"), () => { fill.style.strokeDashoffset = len * 0.12; }, 0.4);
    }
  }

  /* ---------------- timeline ---------------- */
  function renderTimeline() {
    const root = $("#timeline");
    const track = el("div", "timeline__track");
    const line = el("div", "tl-line", "<span></span>");
    const items = el("div", "tl-items");
    CAREER.forEach((c) => {
      const it = el("div", "tl-item" + (c.star ? " tl-item--star" : ""));
      it.innerHTML = `
        <div class="tl-item__node"></div>
        <div class="tl-year">${c.year}${c.star ? ' <span aria-hidden="true" style="font-size:.6em;color:var(--gold)">★</span>' : ""}</div>
        <div class="tl-company">${c.industry}</div>
        <div class="tl-role">${c.role}</div>
        <div class="tl-place">${c.place}</div>`;
      items.appendChild(it);
    });
    track.appendChild(line); track.appendChild(items);
    root.appendChild(track);

    onView(root, () => { line.querySelector("span").style.width = "100%"; line.querySelector("span").style.height = "100%"; }, 0.2);
    items.querySelectorAll(".tl-item").forEach((it, i) => {
      onView(it, () => setTimeout(() => it.classList.add("is-in"), i * 120), 0.2);
    });
  }

  /* ---------------- skills: bars + radar ---------------- */
  function renderSkills() {
    const bars = $("#skillBars");
    SKILLS.forEach((s) => {
      const row = el("div", "skill");
      row.innerHTML = `
        <div class="skill__top"><span class="skill__name">${s.label}</span><span class="skill__pct" data-pct="${s.value}">0%</span></div>
        <div class="skill__bar"><span class="skill__fill" data-fill="${s.value}"></span></div>`;
      bars.appendChild(row);
    });
    onView(bars, () => {
      bars.querySelectorAll(".skill__fill").forEach((f) => { f.style.width = f.getAttribute("data-fill") + "%"; });
      bars.querySelectorAll(".skill__pct").forEach((p) => { countUp(p, +p.getAttribute("data-pct"), "%", 1500); });
    }, 0.3);

    drawRadar();
  }

  function drawRadar() {
    const host = $("#radar");
    if (!host || !window.d3) return;
    const size = 360, cx = size / 2, cy = size / 2 + 4, R = 120;
    const svg = d3.select(host).append("svg")
      .attr("viewBox", `-66 -6 ${size + 132} ${size + 18}`)
      .attr("width", "100%").attr("preserveAspectRatio", "xMidYMid meet");
    const n = SKILLS.length;
    const ang = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;

    // grid rings
    [0.25, 0.5, 0.75, 1].forEach((r) => {
      const pts = d3.range(n).map((i) => [cx + Math.cos(ang(i)) * R * r, cy + Math.sin(ang(i)) * R * r]);
      svg.append("polygon").attr("class", "r-grid").attr("points", pts.map((p) => p.join(",")).join(" "));
    });
    // axes + labels
    SKILLS.forEach((s, i) => {
      const x = cx + Math.cos(ang(i)) * R, y = cy + Math.sin(ang(i)) * R;
      svg.append("line").attr("class", "r-axis").attr("x1", cx).attr("y1", cy).attr("x2", x).attr("y2", y);
      const lx = cx + Math.cos(ang(i)) * (R + 22), ly = cy + Math.sin(ang(i)) * (R + 22);
      const anchor = Math.abs(Math.cos(ang(i))) < 0.3 ? "middle" : (Math.cos(ang(i)) > 0 ? "start" : "end");
      const t = svg.append("text").attr("class", "r-label").attr("x", lx).attr("y", ly).attr("text-anchor", anchor).attr("dy", "0.35em");
      t.append("tspan").attr("x", lx).text(s.short);
      t.append("tspan").attr("x", lx).attr("dy", "1.2em").attr("class", "r-tick").text(s.value + "%");
    });
    // data polygon (animated)
    const target = SKILLS.map((s, i) => [cx + Math.cos(ang(i)) * R * (s.value / 100), cy + Math.sin(ang(i)) * R * (s.value / 100)]);
    const center = SKILLS.map((_, i) => [cx, cy]);
    const poly = svg.append("polygon").attr("class", "r-area").attr("points", center.map((p) => p.join(",")).join(" "));
    const verts = SKILLS.map((s, i) => svg.append("circle").attr("class", "r-vertex").attr("r", 3.5).attr("cx", cx).attr("cy", cy));

    function place(points) {
      poly.attr("points", points.map((p) => p.join(",")).join(" "));
      verts.forEach((v, i) => v.attr("cx", points[i][0]).attr("cy", points[i][1]));
    }
    if (REDUCED) { place(target); return; }
    onView(host, () => {
      const dur = 1300, t0 = performance.now();
      (function anim(now) {
        const p = easeOutCubic(Math.min(1, (now - t0) / dur));
        place(target.map((tp, i) => [center[i][0] + (tp[0] - center[i][0]) * p, center[i][1] + (tp[1] - center[i][1]) * p]));
        if (p < 1) requestAnimationFrame(anim);
      })(t0);
    }, 0.4);
  }

  /* ---------------- world map ---------------- */
  function renderMap() {
    const host = $("#map");
    const legend = $("#mapLegend");

    // legend always renders (independent of D3/data fetch)
    MARKETS.forEach((m) => {
      const li = el("li");
      li.dataset.code = m.code;
      li.innerHTML = `<span class="lg-dot" style="background:${m.color}"></span>
        <span class="lg-name">${m.name}${m.hub ? ' <span style="color:var(--gold)">★ hub</span>' : ""}</span>
        <span class="lg-note">${m.note}</span>`;
      legend.appendChild(li);
    });

    if (!window.d3 || !window.topojson) return;
    const tip = el("div", "map-tip"); host.appendChild(tip);

    function build(world) {
      host.querySelectorAll("svg").forEach((s) => s.remove());
      const rect = host.getBoundingClientRect();
      const W = rect.width, H = Math.max(rect.height, 440);
      const svg = d3.select(host).append("svg").attr("viewBox", `0 0 ${W} ${H}`).attr("width", "100%").attr("height", "100%");
      const land = topojson.feature(world, world.objects.countries);
      const proj = d3.geoNaturalEarth1().fitExtent([[10, 14], [W - 10, H - 10]], land);
      const path = d3.geoPath(proj);

      svg.append("path").datum(d3.geoGraticule10()).attr("class", "graticule").attr("d", path);
      svg.append("g").selectAll("path").data(land.features).join("path")
        .attr("class", (d) => "country" + (MARKET_GEO.has(d.properties.name) ? " is-market" : ""))
        .attr("d", path);

      // arcs from hub to each market
      const hub = MARKETS.find((m) => m.hub);
      const arcG = svg.append("g");
      MARKETS.filter((m) => !m.hub).forEach((m, i) => {
        const line = { type: "LineString", coordinates: [[hub.lon, hub.lat], [m.lon, m.lat]] };
        const p = arcG.append("path").attr("class", "arc").attr("stroke", m.color).attr("d", path(line));
        const len = p.node().getTotalLength();
        if (!REDUCED) {
          p.attr("stroke-dasharray", len).attr("stroke-dashoffset", len);
          onView(host, () => p.transition().delay(300 + i * 220).duration(1100).ease(d3.easeCubicOut).attr("stroke-dashoffset", 0), 0.25);
        }
      });

      // pins
      const pinG = svg.append("g");
      MARKETS.forEach((m) => {
        const [x, y] = proj([m.lon, m.lat]);
        const g = pinG.append("g").attr("transform", `translate(${x},${y})`).attr("class", "pin-dot").style("cursor", "pointer");
        const ring = g.append("circle").attr("r", 5).attr("fill", "none").attr("stroke", m.color).attr("stroke-width", 1).attr("opacity", 0.5);
        g.append("circle").attr("r", m.hub ? 5 : 4).attr("fill", m.color).attr("stroke", "#060912").attr("stroke-width", 1.4);
        if (m.hub) g.append("circle").attr("r", 8).attr("fill", "none").attr("stroke", C.gold).attr("stroke-width", 1.2).attr("opacity", 0.7);
        g.append("text").attr("class", "pin-label").attr("x", m.lon > 150 || m.code === "SG" ? -8 : 9)
          .attr("y", 3).attr("text-anchor", m.lon > 150 || m.code === "SG" ? "end" : "start").text(m.name);
        if (!REDUCED) (function pulse() { ring.attr("r", 5).attr("opacity", 0.6).transition().duration(2200).ease(d3.easeCubicOut).attr("r", 17).attr("opacity", 0).on("end", pulse); })();

        function show(ev) {
          tip.innerHTML = `<strong>${m.name} <span class="market-flag">${m.code}</span></strong>${m.city} · ${m.note}`;
          const hr = host.getBoundingClientRect();
          let lx = x + 14, ly = y - 10;
          if (lx > W - 170) lx = x - 164;
          tip.style.left = lx + "px"; tip.style.top = ly + "px";
          tip.classList.add("is-on");
          legend.querySelectorAll("li").forEach((li) => li.classList.toggle("is-hot", li.dataset.code === m.code));
        }
        function hide() { tip.classList.remove("is-on"); legend.querySelectorAll("li").forEach((li) => li.classList.remove("is-hot")); }
        g.on("mouseenter", show).on("mousemove", show).on("mouseleave", hide);
      });
    }

    d3.json("assets/data/countries-india-pov.json").then((world) => {
      build(world);
      let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => build(world), 220); });
    }).catch(() => { host.innerHTML = '<p style="padding:2rem;color:var(--ink-3);font-family:var(--mono);font-size:.85rem">Map data unavailable — see markets list.</p>'; });
  }

  /* ---------------- programmes ---------------- */
  function renderProgrammes() {
    const grid = $("#programmes-grid");
    const filters = $("#filters");
    const markets = [...new Set(PROGRAMMES.map((p) => p.market))];

    function chip(label, code, count, active) {
      const c = el("button", "filter-chip" + (active ? " is-active" : ""));
      c.setAttribute("role", "tab");
      c.innerHTML = `${label} <span class="count">${count}</span>`;
      c.dataset.market = code;
      return c;
    }
    filters.appendChild(chip("All markets", "ALL", PROGRAMMES.length, true));
    markets.forEach((m) => filters.appendChild(chip(m, m, PROGRAMMES.filter((p) => p.market === m).length, false)));

    PROGRAMMES.forEach((p, i) => {
      const card = el("div", "card");
      card.dataset.market = p.market;
      card.style.setProperty("--bx", i);
      card.innerHTML = `
        <div class="card__top">
          <div class="card__inst">${p.sector}</div>
          <span class="card__flag"><i style="background:${p.color}"></i>${p.code}</span>
        </div>
        <div class="card__role">${p.role}</div>
        <div class="card__prog">${p.programme}</div>
        <span class="card__tag">${p.tag}</span>`;
      grid.appendChild(card);
      onView(card, () => setTimeout(() => card.classList.add("is-in"), (i % 3) * 90), 0.15);
    });

    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-chip");
      if (!btn) return;
      filters.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("is-active"));
      btn.classList.add("is-active");
      const m = btn.dataset.market;
      grid.querySelectorAll(".card").forEach((c) => {
        c.classList.toggle("is-dim", !(m === "ALL" || c.dataset.market === m));
      });
    });
  }

  /* ---------------- credentials + languages ---------------- */
  const ICONS = {
    cloud: '<path fill="currentColor" d="M6.5 19a4.5 4.5 0 0 1-.5-8.97A6 6 0 0 1 17.7 9.3 4.5 4.5 0 0 1 17 19H6.5Z"/>',
    api: '<path fill="currentColor" d="M8 4 4 8l4 4-1.4 1.4L1 8l5.6-5.4L8 4Zm8 0 1.4-1.4L23 8l-5.6 5.4L16 12l4-4-4-4ZM13.6 3l1.9.5-4 17.5-1.9-.5 4-17.5Z"/>',
    chart: '<path fill="currentColor" d="M4 20V4h2v14h14v2H4Zm4-3 4-5 3 3 4-6 1.6 1.2L16 18l-3-3-3.5 4.5L8 17Z"/>',
    globe: '<path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 9h-3a15 15 0 0 0-1-4.6A8 8 0 0 1 18.9 11ZM12 4c.9 1.2 1.6 2.9 1.9 5H10.1C10.4 6.9 11.1 5.2 12 4ZM4.3 13h3a15 15 0 0 0 1 4.6A8 8 0 0 1 4.3 13Zm3-2h-3a8 8 0 0 1 4-4.6 15 15 0 0 0-1 4.6Zm4.7 9c-.9-1.2-1.6-2.9-1.9-5h3.8c-.3 2.1-1 3.8-1.9 5Zm2.7-.4a15 15 0 0 0 1-4.6h3a8 8 0 0 1-4 4.6Z"/>',
    badge: '<path fill="currentColor" d="m12 2 2.4 1.8 3 .1 1 2.8 2.4 1.7-.9 2.9.9 2.9-2.4 1.7-1 2.8-3 .1L12 22l-2.4-1.8-3-.1-1-2.8L3.2 15.6l.9-2.9-.9-2.9L5.6 8l1-2.8 3-.1L12 2Zm-1 12.5 5-5L14.6 8 11 11.6 9.4 10 8 11.4l3 3.1Z"/>',
    cap: '<path fill="currentColor" d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3Zm0 13.3L4 12v3.5C4 17.4 7.6 19 12 19s8-1.6 8-3.5V12l-8 4.3Z"/>',
  };

  function renderCredentials() {
    const list = $("#credentials-list");
    CREDENTIALS.forEach((c, i) => {
      const row = el("div", "cred reveal");
      row.setAttribute("data-reveal", "");
      row.innerHTML = `
        <span class="cred__icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[c.icon] || ICONS.badge}</svg></span>
        <div class="cred__title">${c.title}</div>
        <span class="cred__type">${c.type}</span>
        <div class="cred__org">${c.org}</div>`;
      list.appendChild(row);
    });
  }

  function renderLanguages() {
    const wrap = $("#languages");
    LANGUAGES.forEach((l) => { const c = el("span", "lang-chip", `<i></i>${l}`); wrap.appendChild(c); });
  }

  /* ---------------- nav, scroll-spy, progress ---------------- */
  function setupNav() {
    const nav = $("#nav");
    const bar = $("#scrollbar");
    const links = [...document.querySelectorAll("[data-nav]")];
    const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);

    function onScroll() {
      const y = window.scrollY;
      nav.classList.toggle("is-stuck", y > 40);
      const doc = document.documentElement;
      const p = y / (doc.scrollHeight - doc.clientHeight || 1);
      if (bar) bar.style.width = (p * 100).toFixed(2) + "%";
      let active = null;
      sections.forEach((s) => { if (s.getBoundingClientRect().top <= 140) active = s.id; });
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + active));
    }
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function setupReveal() {
    if (REDUCED) { document.querySelectorAll(".reveal").forEach((n) => n.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add("is-in"), (i % 6) * 90); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
  }

  function renderVentures() {
    const grid = $("#ventures-grid");
    VENTURES.forEach((v, i) => {
      const card = el("div", "card");
      card.style.setProperty("--bx", i);
      card.innerHTML = `
        <div class="card__top">
          <div class="card__inst">${v.name}</div>
          <span class="card__flag"><i style="background:${v.color}"></i>${v.code}</span>
        </div>
        <div class="card__role">${v.role || "Co-founder &amp; CTO"}</div>
        <div class="card__prog">${v.what}. ${v.how}.</div>
        <span class="card__tag">${v.tag}</span>`;
      grid.appendChild(card);
      onView(card, () => setTimeout(() => card.classList.add("is-in"), (i % 3) * 90), 0.15);
    });
  }

  /* ---------------- parallax ---------------- */
  // Uses the CSS `translate` property so it composes with reveal/hover `transform`s.
  function setupParallax() {
    if (REDUCED) return;
    const root = document.documentElement;
    const items = [
      [".hero__dial", 0.14], [".hero__intro", -0.05], [".section__head", 0.08],
      [".expertise__radar", 0.1], [".map-canvas", 0.04], [".timeline", -0.04],
    ].flatMap(([sel, k]) => [...document.querySelectorAll(sel)].map((n) => ({ n, k, t: 0 })));
    let queued = false;
    function update() {
      queued = false;
      const vh = innerHeight, max = root.scrollHeight - vh;
      root.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
      items.forEach((it) => {
        // subtract the offset already applied, so it never feeds back into itself
        const r = it.n.getBoundingClientRect(), top = r.top - it.t;
        if (top + r.height < -vh || top > 2 * vh) return;
        it.t = (top + r.height / 2 - vh / 2) * it.k;
        it.n.style.translate = `0 ${it.t.toFixed(1)}px`;
      });
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    update();
  }

  /* ---------------- init ---------------- */
  function init() {
    const y = $("#year"); if (y) y.textContent = "2026";
    renderNumbers();
    renderTimeline();
    renderSkills();
    renderMap();
    renderProgrammes();
    renderVentures();
    renderCredentials();
    renderLanguages();
    setupCounters();
    setupParallax();
    setupDial();
    setupNav();
    mountBackground();
    // reveal after dynamic nodes exist
    requestAnimationFrame(setupReveal);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
