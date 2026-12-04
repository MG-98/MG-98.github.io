const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Theme ---------- */
$("#theme").addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
});

/* ---------- Scroll progress, nav state, reveal ---------- */
const nav = $(".nav");
const bar = $(".progress");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  nav.classList.toggle("scrolled", scrollY > 10);
}, { passive: true });

const navLinks = $$(".nav nav a");
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  navLinks.forEach(a => a.toggleAttribute("aria-current", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));

const revealer = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); revealer.unobserve(e.target); }
}), { threshold: 0.04 });
$$(".reveal").forEach(s => { s.classList.add("armed"); revealer.observe(s); });

/* ---------- Copy BibTeX ---------- */
$$(".copy").forEach(b => b.addEventListener("click", async () => {
  const label = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied ✓"; }
  catch { b.textContent = "Copy failed"; }
  setTimeout(() => (b.textContent = label), 1600);
}));

/* ---------- Diagrams for projects without a figure ----------
   Drawn as inline SVG so they follow the light/dark theme. */
const A = "var(--accent)", A2 = "var(--accent2)", W = "var(--warn)", F = "var(--faint)", M = "var(--muted)", T = "var(--text)";
const box = (x, y, w, h, label, col = A, sub = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${col}" fill-opacity=".12" stroke="${col}" stroke-opacity=".7"/>
   <text x="${x + w / 2}" y="${y + h / 2 + (sub ? -2 : 4)}" text-anchor="middle" font-size="12" font-weight="600" fill="${T}">${label}</text>
   ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle" font-size="9.5" fill="${M}" font-family="JetBrains Mono, monospace">${sub}</text>` : ""}`;
const arrow = (x1, y1, x2, y2, col = F) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="1.5" marker-end="url(#ah)"/>`;
const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${F}"/></marker></defs>`;
function seeded(seed) { return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296); }

const DRAW = {
  // ADDA method (after Tzeng et al., 2017), drawn with coil-winding icons
  adda: () => {
    const mono = 'font-family="JetBrains Mono, monospace"';
    const coil = (x, y, s, col, wide) => {           // a winding coil on its bobbin
      const w = (wide ? 34 : 26) * s, h = 30 * s, cw = w * .72;
      let lines = "";
      const top = y + h * (wide ? .42 : .22), bot = y + h * .86;
      for (let yy = top; yy < bot; yy += 2.6 * s) lines += `<line x1="${x + (w - cw) / 2}" x2="${x + (w + cw) / 2}" y1="${yy}" y2="${yy}" stroke="${col}" stroke-width="${.9 * s}"/>`;
      return `<g><rect x="${x}" y="${y}" width="${w}" height="${3 * s}" rx="1" fill="${col}" fill-opacity=".9"/>
        <rect x="${x + (w - cw) / 2}" y="${y + 3 * s}" width="${cw}" height="${h - 6 * s}" fill="${col}" fill-opacity=".14"/>${lines}
        <rect x="${x}" y="${y + h - 3 * s}" width="${w}" height="${3 * s}" rx="1" fill="${col}" fill-opacity=".9"/></g>`;
    };
    const stack = (x, y, col, wide) => coil(x, y, 1.1, col, wide) + coil(x, y + 42, 1.1, col, wide);   // two separate coils
    const cnn = (x, y, label, col, dashed) =>
      `<path d="M${x} ${y} L${x + 52} ${y + 9} L${x + 52} ${y + 37} L${x} ${y + 46} Z" fill="${col}" fill-opacity=".13" stroke="${col}" stroke-width="1.4" ${dashed ? 'stroke-dasharray="4 3"' : ""}/>
       <text x="${x + 24}" y="${y + 21}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${T}">${label}</text>
       <text x="${x + 24}" y="${y + 33}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${T}">CNN</text>`;
    const vbox = (x, y, h, label, col, dashed) =>
      `<rect x="${x}" y="${y}" width="22" height="${h}" rx="5" fill="${col}" fill-opacity=".13" stroke="${col}" stroke-width="1.4" ${dashed ? 'stroke-dasharray="4 3"' : ""}/>
       <text transform="translate(${x + 15} ${y + h / 2}) rotate(-90)" text-anchor="middle" font-size="10" font-weight="600" fill="${T}">${label}</text>`;
    const out = (x, y, a, b) => `<text x="${x}" y="${y}" font-size="10" fill="${M}" ${mono}>${a}</text><text x="${x}" y="${y + 12}" font-size="10" fill="${M}" ${mono}>${b}</text>`;
    const panel = (x, w, n, title) =>
      `<rect x="${x}" y="34" width="${w}" height="268" rx="14" fill="${T}" fill-opacity=".025" stroke="${F}" stroke-opacity=".5"/>
       <text x="${x + 14}" y="24" font-size="12" font-weight="600" fill="${T}"><tspan fill="${A2}" ${mono}>${n}</tspan> ${title}</text>`;
    const ar = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2);
    return defs +
      // 1. pre-training on labeled source coils
      panel(8, 196, "1", "Pre-training") +
      `<text x="22" y="62" font-size="10" fill="${A}" ${mono}>source coils</text><text x="22" y="74" font-size="10" fill="${A}" ${mono}>+ labels</text>` +
      stack(24, 128, A) + ar(60, 166, 78, 166) + cnn(80, 143, "Source", A) + ar(134, 166, 144, 166) +
      vbox(146, 132, 68, "Classifier", A) + out(140, 218, "class", "label") +
      // 2. adversarial adaptation
      panel(214, 250, "2", "Adversarial adaptation") +
      `<text x="228" y="62" font-size="10" fill="${A}" ${mono}>source coils</text>` + stack(230, 72, A) +
      ar(266, 110, 284, 110) + cnn(286, 87, "Source", A, true) +
      `<text x="228" y="196" font-size="10" fill="${A2}" ${mono}>new coil type</text>` + stack(228, 200, A2, true) +
      ar(272, 238, 292, 238) + cnn(294, 215, "Target", A2) +
      `<path d="M340 110 H372 V150 H380 M348 238 H372 V178 H380" fill="none" stroke="${F}" stroke-width="1.5" marker-end="url(#ah)"/>` +
      vbox(382, 112, 104, "Discriminator", W) + ar(406, 164, 414, 164) + out(416, 160, "domain", "label") +
      `<text x="297" y="150" font-size="9" fill="${F}" ${mono}>fixed</text>` +
      // 3. testing on the new coil type
      panel(474, 158, "3", "Testing") +
      `<text x="488" y="62" font-size="10" fill="${A2}" ${mono}>new coil type</text>` + coil(488, 146, 1.2, A2, true) +
      ar(532, 164, 540, 164) +
      `<path d="M542 141 L584 148 L584 180 L542 187 Z" fill="${A2}" fill-opacity=".13" stroke="${A2}" stroke-width="1.4"/>
       <text x="561" y="161" text-anchor="middle" font-size="9.5" font-weight="600" fill="${T}">Target</text>
       <text x="561" y="173" text-anchor="middle" font-size="9.5" font-weight="600" fill="${T}">CNN</text>` +
      ar(586, 164, 594, 164) + vbox(596, 130, 68, "Classifier", A, true) + out(586, 218, "class", "label");
  },

  pipeline: () => {
    const steps = [["git push", ""], ["lint", "flake8"], ["test", "pytest"], ["Docker", "image"], ["/chat", "smollm2"]];
    return steps.map(([l, s], i) => box(8 + i * 63, 78, 54, 46, l, i === 4 ? A2 : A, s) + (i < 4 ? arrow(62 + i * 63, 101, 70 + i * 63, 101) : "")).join("") +
      `<text x="160" y="56" text-anchor="middle" font-size="10.5" fill="${M}" font-family="JetBrains Mono, monospace">GitHub Actions on every push</text>
       <path d="M8 66 H180" stroke="${A}" stroke-opacity=".5" stroke-dasharray="3 3"/>`;
  },
  maze: () => {
    const walls = ["M20 30H300V170H20Z", "M60 70H120M60 70V110", "M160 30V80", "M200 70H260V110", "M100 140H220", "M60 140V170", "M260 140V170"];
    let dots = "";
    for (let x = 40; x <= 280; x += 20) for (let y = 50; y <= 150; y += 20)
      if ((x * 7 + y * 3) % 5) dots += `<circle cx="${x}" cy="${y}" r="2" fill="${F}"/>`;
    return walls.map(d => `<path d="${d}" fill="none" stroke="${A}" stroke-width="5" stroke-linecap="round" stroke-opacity=".7"/>`).join("") + dots +
      `<path d="M150 120 L166 111 A18 18 0 1 0 166 129 Z" fill="${A2}" transform="rotate(180 150 120) translate(-12 0)"/>
       <path d="M228 128v-14a10 10 0 0 1 20 0v14l-4-4-3 4-3-4-3 4-3-4z" fill="${W}"/>
       <path d="M78 58v-14a10 10 0 0 1 20 0v14l-4-4-3 4-3-4-3 4-3-4z" fill="${A}"/>`;
  },
  aes: () => {
    const rows = [["single process", 432, F], ["multiprocessing", 133, A2]];
    return `<text x="20" y="40" font-size="11" fill="${M}" font-family="JetBrains Mono, monospace">1 MB · ECB-128 encrypt + decrypt</text>` +
      rows.map(([l, v, c], i) => {
        const y = 62 + i * 52, w = (v / 432) * 220;
        return `<text x="20" y="${y}" font-size="11.5" fill="${T}">${l}</text>
          <rect x="20" y="${y + 8}" width="${w}" height="20" rx="5" fill="${c}" fill-opacity="${i ? 1 : .5}"/>
          <text x="${28 + w}" y="${y + 23}" font-size="12" font-weight="600" fill="${T}">${v} s</text>`;
      }).join("") + `<text x="20" y="182" font-size="10" fill="${F}">Data from the project README</text>`;
  },
  intersection: () =>
    `<rect x="130" y="10" width="60" height="180" fill="${F}" fill-opacity=".18"/><rect x="10" y="70" width="300" height="60" fill="${F}" fill-opacity=".18"/>
     <path d="M160 10V70M160 130V190M10 100H130M190 100H310" stroke="${F}" stroke-dasharray="6 6"/>
     ${[[60, 108, A2], [96, 108, A2], [236, 80, A], [143, 30, A], [168, 160, W]].map(([x, y, c], i) =>
       `<rect x="${x}" y="${y}" width="${i > 2 ? 12 : 22}" height="${i > 2 ? 22 : 12}" rx="3" fill="${c}"/>`).join("")}
     <rect x="112" y="40" width="12" height="28" rx="4" fill="${T}" fill-opacity=".85"/><circle cx="118" cy="47" r="3.5" fill="${W}" fill-opacity=".4"/><circle cx="118" cy="60" r="3.5" fill="${A2}"/>
     <path d="M86 90 Q118 64 150 52" fill="none" stroke="${A2}" stroke-dasharray="2 3"/>
     <text x="250" y="180" font-size="10" fill="${M}" font-family="JetBrains Mono, monospace">V2I link</text>`,
  threads: () => {
    const r = seeded(5);
    let s = `<text x="20" y="28" font-size="10.5" fill="${M}" font-family="JetBrains Mono, monospace">#pragma omp parallel for</text>`;
    for (let t = 0; t < 4; t++) {
      let x = 70;
      s += `<text x="20" y="${58 + t * 34}" font-size="10.5" fill="${M}" font-family="JetBrains Mono, monospace">t${t}</text>`;
      while (x < 290) { const w = 18 + r() * 40; s += `<rect x="${x}" y="${46 + t * 34}" width="${Math.min(w, 292 - x) - 3}" height="18" rx="4" fill="${t % 2 ? A2 : A}" fill-opacity="${.35 + r() * .55}"/>`; x += w; }
    }
    return s;
  },
  proxy: () => defs + box(14, 76, 76, 48, "Client") + arrow(92, 100, 118, 100) + box(120, 66, 84, 68, "Proxy", A2, "cache hit?") +
    arrow(206, 100, 230, 100) + box(232, 76, 76, 48, "Server") +
    `<rect x="136" y="150" width="52" height="30" rx="6" fill="${A2}" fill-opacity=".2" stroke="${A2}" stroke-opacity=".6"/>
     <text x="162" y="169" text-anchor="middle" font-size="10" fill="${T}">cache</text>${arrow(162, 135, 162, 148, A2)}`,
  rsa: () => defs + box(14, 30, 80, 40, "p, q", A, "primes") + arrow(96, 50, 118, 50) + box(120, 30, 80, 40, "n = p·q", A) +
    arrow(202, 50, 224, 50) + box(226, 30, 80, 40, "e, d", A, "ext. GCD") +
    box(40, 120, 110, 44, "Public (e, n)", A2, "encrypt") + box(170, 120, 110, 44, "Private (d, n)", W, "decrypt") +
    arrow(250, 72, 225, 118) + arrow(250, 72, 110, 118),
  ofdm: () => {
    let s = `<line x1="16" y1="160" x2="304" y2="160" stroke="${F}"/>`;
    for (let k = 0; k < 9; k++) {
      const c = 40 + k * 30;
      let d = "";
      for (let x = 16; x <= 304; x += 2) { const u = (x - c) / 30 * Math.PI; const v = u === 0 ? 1 : Math.sin(u) / u; d += (x === 16 ? "M" : "L") + x + " " + (160 - v * 110).toFixed(1); }
      s += `<path d="${d}" fill="none" stroke="${k % 2 ? A2 : A}" stroke-width="1.6" stroke-opacity=".85"/>`;
    }
    return s + `<text x="16" y="184" font-size="10.5" fill="${M}" font-family="JetBrains Mono, monospace">orthogonal subcarriers</text>`;
  },
  domains: () => {
    const r = seeded(11); const g = () => (r() + r() + r() - 1.5);
    let s = "";
    for (let i = 0; i < 46; i++) s += `<circle cx="${95 + g() * 60}" cy="${100 + g() * 55}" r="3" fill="${A}" fill-opacity=".75"/>`;
    for (let i = 0; i < 46; i++) s += `<path d="M${228 + g() * 55} ${96 + g() * 50}l3 5h-6z" fill="${A2}" fill-opacity=".8"/>`;
    return defs + s + arrow(150, 100, 185, 100, T) +
      `<text x="60" y="186" font-size="10.5" fill="${A}" font-family="JetBrains Mono, monospace">source domain</text>
       <text x="195" y="186" font-size="10.5" fill="${A2}" font-family="JetBrains Mono, monospace">target domain</text>`;
  },
  edge: () => {                       // GatewAI pipeline: sensors -> edge device <-> cloud, decision -> pump
    const mono = 'font-family="JetBrains Mono, monospace"';
    const lbl = (x, y, t, anchor = "middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="9" fill="${M}" ${mono}>${t}</text>`;
    return defs +
      // plant with soil-moisture sensor
      `<path d="M30 150 C30 120 38 104 46 92" stroke="${A2}" stroke-width="2.4" fill="none"/>
       <path d="M44 112 C28 108 22 96 24 86 C36 88 44 98 44 112Z M46 98 C52 82 64 78 72 80 C70 92 60 100 46 98Z" fill="${A2}" fill-opacity=".8"/>
       <rect x="14" y="150" width="56" height="16" rx="4" fill="${F}" fill-opacity=".35"/>
       <rect x="58" y="128" width="5" height="30" rx="2" fill="${A}"/>
       <path d="M66 120 a8 8 0 0 1 0 12 M70 116 a13 13 0 0 1 0 20" stroke="${A}" fill="none" stroke-width="1.4"/>` +
      lbl(42, 184, "sensors") +
      arrow(80, 120, 108, 108) + lbl(90, 100, "data") +
      // edge device
      `<rect x="110" y="78" width="94" height="62" rx="10" fill="${A2}" fill-opacity=".14" stroke="${A2}" stroke-opacity=".8"/>
       <text x="157" y="102" text-anchor="middle" font-size="11.5" font-weight="600" fill="${T}">Edge device</text>
       <text x="157" y="117" text-anchor="middle" font-size="9" fill="${M}" ${mono}>on-device model</text>
       <path d="M128 78 v-12 M186 78 v-12" stroke="${A2}" stroke-width="1.6"/>` +
      // pump
      arrow(110, 132, 78, 150) + lbl(104, 162, "decision", "start") +
      `<rect x="100" y="168" width="40" height="18" rx="5" fill="${A}" fill-opacity=".15" stroke="${A}" stroke-opacity=".7"/>
       <text x="120" y="181" text-anchor="middle" font-size="9.5" font-weight="600" fill="${T}">pump</text>` +
      // cloud
      `<path d="M252 120 h40 a16 16 0 0 0 -4 -31 a22 22 0 0 0 -42 -4 a14 14 0 0 0 6 35z" fill="${A}" fill-opacity=".12" stroke="${A}" stroke-opacity=".8"/>
       <text x="270" y="108" text-anchor="middle" font-size="10.5" font-weight="600" fill="${T}">Cloud</text>` +
      arrow(206, 94, 238, 94) + lbl(222, 84, "sensor data") +
      arrow(240, 128, 206, 128) + lbl(222, 146, "trained params");
  },
};

function figureFor(p) {
  const f = p.figure || {};
  const fig = el("div", "card-fig");
  if (f.img) {
    fig.classList.add("img", f.fit || "contain");
    const img = el("img"); img.src = f.img; img.alt = p.title + " figure"; img.loading = "lazy";
    fig.append(img);
  } else if (f.script) {
    fig.classList.add("script");
    f.script.split("\n").forEach(line => {
      const [who, ...rest] = line.split(":");
      const row = el("p"); row.append(el("b", "", who.toUpperCase()), document.createTextNode(rest.join(":")));
      fig.append(row);
    });
    fig.append(el("span", "badge", "generated text"));
  } else if (f.draw && DRAW[f.draw]) {
    fig.classList.add("drawn");
    fig.innerHTML = `<svg viewBox="${f.vb || "0 0 320 200"}" font-family="Inter, sans-serif" aria-hidden="true">${DRAW[f.draw]()}</svg>`;
    fig.append(el("span", "badge", f.draw === "aes" ? "chart" : f.draw === "adda" ? "method diagram" : "diagram"));
  }
  return fig;
}

/* ---------- Main projects: draw diagrams into <svg data-draw="name"> ---------- */
$$("svg[data-draw]").forEach(svg => {
  const d = DRAW[svg.dataset.draw];
  if (d) { svg.setAttribute("font-family", "Inter, sans-serif"); svg.innerHTML = d(); }
});

/* ---------- Main projects: compact card that expands to the full write-up ---------- */
$$(".study").forEach(card => {
  const body = $(".study-body", card);
  let row = $(":scope > .actions", body);
  if (!row) { row = el("div", "actions"); body.append(row); }
  const b = el("button", "btn more-btn", "Read more ↓");
  b.setAttribute("aria-expanded", "false");
  row.prepend(b);
  b.addEventListener("click", () => {
    const open = card.classList.toggle("open");
    b.setAttribute("aria-expanded", open);
    b.textContent = open ? "Show less ↑" : "Read more ↓";
    card.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  });
});

/* ---------- Code samples & skills: filter by area and by skill ---------- */
const LIMIT = 9;
let expanded = false;
const state = { area: "All", skill: null };
const known = new Set(SKILL_GROUPS.flatMap(g => g.skills));
CODE_SAMPLES.forEach(p => p.skills.forEach(k => known.has(k) || console.warn(`"${k}" (${p.title}) is not in SKILL_GROUPS`)));

const inArea = (p, area) => area === "All" || p.areas.includes(area);
const matches = p => inArea(p, state.area) && (!state.skill || p.skills.includes(state.skill));

function renderProjects() {
  const all = CODE_SAMPLES.filter(matches);
  const list = expanded ? all : all.slice(0, LIMIT);
  const more = $("#more");
  more.hidden = all.length <= LIMIT;
  more.textContent = expanded ? "Show fewer" : `Show all ${all.length} code samples`;
  more.onclick = () => { expanded = !expanded; renderProjects(); };
  $("#cards").replaceChildren(...list.map((p, i) => {
    const href = p.repo ? "https://github.com/MG-98/" + p.repo : p.link;
    const card = el(href ? "a" : "article", "card" + (p.wide ? " wide" : ""));
    if (href) card.href = href;
    card.style.setProperty("--i", i % LIMIT);

    const body = el("div", "card-body");
    const top = el("div", "card-top");
    top.append(el("span", "card-cat", p.areas.join(" · ")), el("span", "card-year", p.year || ""));
    const obj = el("div", "card-sec");
    obj.append(el("p", "lbl", "Objective"), el("p", "", p.objective));
    const res = el("div", "card-sec result" + (p.result ? "" : " outcome"));
    res.append(el("p", "lbl", p.result ? "Result" : "Outcome"), el("p", "", p.result || p.outcome));
    if (p.bars) {
      const chart = el("div", "bars");
      p.bars.forEach(([label, v, kind]) => {
        const row = el("div", "bar " + (kind || ""));
        const track = el("span", "track"); const fill = el("span", "fill"); fill.style.width = (v * 100).toFixed(1) + "%";
        track.append(fill);
        row.append(el("span", "name", label), track, el("span", "val", v.toFixed(2)));
        chart.append(row);
      });
      res.append(chart, el("p", "bars-note", "F1 score on the test set"));
    }
    // card labels; the selected skill is shown first and highlighted
    const s = state.skill;
    const labels = s ? [s, ...p.tags.filter(t => t !== s)] : p.tags;
    const tags = el("ul", "chips small");
    tags.append(...labels.map(t => el("li", t === s ? "hit" : "", t)));
    const foot = el("div", "card-foot");
    foot.append(el("span", "", p.where || ""),
      href ? el("span", "go", p.repo ? "View code ↗" : "Open ↗") : "");
    body.append(top, el("h3", "", p.title), obj, res, tags, foot);
    card.append(figureFor(p), body);

    card.addEventListener("pointermove", ev => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ev.clientX - r.left + "px");
      card.style.setProperty("--my", ev.clientY - r.top + "px");
    });
    return card;
  }));
}

// Area buttons
const areas = ["All", ...new Set(CODE_SAMPLES.flatMap(p => p.areas))];
areas.forEach(name => {
  const b = el("button", "chip-btn", name);
  b.type = "button";
  b.dataset.area = name;
  b.addEventListener("click", () => { state.area = name; update(); });
  $("#filters").append(b);
});

// Skill buttons, grouped. Counts follow the selected area.
SKILL_GROUPS.forEach(g => {
  const box = el("div", "skill-group");
  const ul = el("ul", "chips skill-chips");
  g.skills.forEach(name => {
    const li = el("li");
    if (g.filter === false) { li.textContent = name; li.className = "plain"; }
    else {
      const b = el("button", "skill-btn");
      b.type = "button";
      b.dataset.skill = name;
      b.append(el("span", "", name), el("span", "count"));
      b.addEventListener("click", () => { state.skill = state.skill === name ? null : name; update(); });
      li.append(b);
    }
    ul.append(li);
  });
  box.append(el("h4", "", g.group), ul);
  $("#skill-filters").append(box);
});

function update(fromHash) {
  expanded = false;
  $$("#filters button").forEach(b => b.setAttribute("aria-pressed", b.dataset.area === state.area));
  $$("#skill-filters .skill-btn").forEach(b => {
    const name = b.dataset.skill;
    const n = CODE_SAMPLES.filter(p => inArea(p, state.area) && p.skills.includes(name)).length;
    const anywhere = CODE_SAMPLES.some(p => p.skills.includes(name));
    b.setAttribute("aria-pressed", state.skill === name);
    b.classList.toggle("none", !anywhere);
    b.disabled = n === 0 && state.skill !== name;
    b.title = !anywhere ? "Used in research and work; no public code sample"
      : n === 0 ? "No code sample in this area" : `${n} code sample${n > 1 ? "s" : ""}`;
    b.querySelector(".count").textContent = anywhere && n ? n : "";
  });
  const n = CODE_SAMPLES.filter(matches).length;
  const status = $("#filter-status");
  status.replaceChildren();
  if (state.area !== "All" || state.skill) {
    const what = [state.area !== "All" && state.area, state.skill].filter(Boolean).join(" + ");
    const clear = el("button", "clear", "Clear filters ×");
    clear.type = "button";
    clear.addEventListener("click", () => { state.area = "All"; state.skill = null; update(); });
    status.append(`${n} code sample${n === 1 ? "" : "s"} · ${what} `, clear);
  }
  renderProjects();
  // shareable link, e.g. …/#code?skill=PyTorch&area=NLP
  if (!fromHash) {
    const q = new URLSearchParams();
    if (state.area !== "All") q.set("area", state.area);
    if (state.skill) q.set("skill", state.skill);
    history.replaceState(null, "", q.size ? "#code?" + q : location.pathname + location.search + (location.hash.startsWith("#code") ? "#code" : location.hash));
  }
}
function readHash() {
  const m = location.hash.match(/^#code\?(.*)$/);
  if (!m) return false;
  const q = new URLSearchParams(m[1]);
  state.area = areas.includes(q.get("area")) ? q.get("area") : "All";
  state.skill = known.has(q.get("skill")) ? q.get("skill") : null;
  return true;
}
const linked = readHash();
update(true);
if (linked) requestAnimationFrame(() => $("#code").scrollIntoView());
addEventListener("hashchange", () => { if (readHash()) update(true); });

/* ---------- Research: thesis figure (illustration) ----------
   speech -> hearing aid -> identified language, plus model size before/after */
(function thesisFigure() {
  const svg = $("#lid");
  if (!svg) return;
  const langs = ["EN", "DE", "FR", "ES", "AR"];
  const mono = 'font-family="JetBrains Mono, monospace"';
  let bars = "";
  for (let i = 0; i < 26; i++) {
    const h = 10 + 46 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37));
    bars += `<rect class="wave" x="${34 + i * 6}" y="${100 - h / 2}" width="3.2" height="${h}" rx="1.6" style="animation-delay:${(i % 9) * -0.13}s"/>`;
  }
  const chips = langs.map((l, i) =>
    `<g class="lang" data-i="${i}"><rect x="${372 + i * 44}" y="80" width="38" height="30" rx="8"/><text x="${391 + i * 44}" y="100" text-anchor="middle" font-size="12" ${mono}>${l}</text></g>`).join("");
  svg.innerHTML = `
    <defs><marker id="lah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--faint)"/></marker></defs>
    <text x="34" y="44" font-size="11" fill="var(--muted)" ${mono}>speech</text>
    ${bars}
    <line x1="200" y1="100" x2="232" y2="100" stroke="var(--faint)" stroke-width="1.5" marker-end="url(#lah)"/>
    <g transform="translate(244 48)">
      <path d="M30 0c26 0 44 20 42 46c-2 22-16 34-28 46l-6 22c-2 7-12 7-13 0l-1-24C10 78 0 62 2 42C4 18 12 0 30 0z" fill="var(--accent)" fill-opacity=".14" stroke="var(--accent)" stroke-width="1.6"/>
      <rect x="16" y="30" width="30" height="22" rx="5" fill="var(--accent2)" fill-opacity=".9"/>
      <text x="31" y="45" text-anchor="middle" font-size="9" font-weight="700" fill="var(--bg)" ${mono}>LID</text>
      <path d="M44 110c10 6 22 6 30-2" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round"/>
    </g>
    <text x="244" y="44" font-size="11" fill="var(--muted)" ${mono}>on-device</text>
    <line x1="328" y1="100" x2="360" y2="100" stroke="var(--faint)" stroke-width="1.5" marker-end="url(#lah)"/>
    <text x="372" y="66" font-size="11" fill="var(--muted)" ${mono}>language</text>
    ${chips}
    <text x="372" y="138" font-size="12" fill="var(--text)"><tspan font-weight="700" fill="var(--accent2)">&gt; 85%</tspan> accuracy</text>

    <line x1="34" y1="172" x2="566" y2="172" stroke="var(--line2)"/>
    <text x="34" y="200" font-size="11" fill="var(--muted)" ${mono}>model size</text>
    <text x="34" y="226" font-size="12" fill="var(--text)">original model</text>
    <rect class="size-full" x="190" y="213" width="376" height="16" rx="5" fill="var(--accent)" fill-opacity=".35"/>
    <text x="34" y="263" font-size="12" fill="var(--text)">after NAS + quantization</text>
    <rect class="size-small" x="190" y="252" width="5" height="16" rx="2.5" fill="var(--accent2)"/>
    <text x="206" y="264" font-size="12" fill="var(--text)"><tspan font-weight="700" fill="var(--accent2)">&lt; 1 MB</tspan> · about 100× smaller</text>`;
  const items = $$(".lang", svg);
  let k = 1;
  const pick = () => items.forEach((g, i) => g.classList.toggle("on", i === k));
  pick();
  if (!reduced) setInterval(() => { k = (k + 1 + Math.floor(Math.random() * 3)) % items.length; pick(); }, 1600);
})();
