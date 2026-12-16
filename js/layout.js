/* =========================================================
   JINtelligence — customise the layout
   · Settings → Sidebar: choose the order of the menu and hide items.
   · "↕ Rearrange this page" at the bottom of Home, Practice, Progress and
     Settings: move whole sections up or down.
   Saved on the account (profiles.game_data.ui, needs supabase/game-data.sql)
   and on this device as a back-up.
========================================================= */

let uiPrefs = { sidebar: { order: [], hidden: [] }, pages: {}, companion: true };
let uiSaveTimer = null;
const uiLocalKey = () => `apex-ui-${authUser.id}`;
const LAYOUT_PAGES = ["home", "practice", "progress", "settings", "test", "games", "tutor"];
// The tutor page is an app, so only the panels above the chat can move (the chat and the message box stay put).
const TUTOR_PANELS = [[".tutor-fb", "Level and feedback style"], [".tutor-files", "Files for the tutor"], [".tutor-pad", "Scratch pad"]];
const SIDEBAR_ITEMS = () => [...NAV, { route: "shop", label: "Sidekick shop", icon: "🐧" }, { route: "notes", label: "Notes & calendar", icon: "🗓️" }];

function uiClean(d) {
  const out = { sidebar: { order: [], hidden: [] }, pages: {}, companion: true };
  if (!d || typeof d !== "object") return out;
  out.companion = d.companion !== false;
  const strs = (a) => (Array.isArray(a) ? a.filter((x) => typeof x === "string").slice(0, 60) : []);
  out.sidebar.order = strs(d.sidebar?.order);
  out.sidebar.hidden = strs(d.sidebar?.hidden).filter((r) => r !== "home");
  Object.keys(d.pages || {}).slice(0, 20).forEach((k) => { out.pages[k] = strs(d.pages[k]); });
  return out;
}
function loadUiPrefs(gameData) {
  const local = store(uiLocalKey());
  uiPrefs = uiClean((gameData && gameData.ui) || local);
}
function saveUiSoon() {
  store(uiLocalKey(), uiPrefs);
  clearTimeout(uiSaveTimer);
  uiSaveTimer = setTimeout(async () => {
    if (!cloudGame || !authUser) return;
    try {
      const cloud = await fetchGameData();
      await sb.from("profiles").update({ game_data: { ...cloud, ui: uiPrefs } }).eq("id", authUser.id);
    } catch (e) { /* kept on this device */ }
  }, 600);
}

// ---------------- Sidebar ----------------
function orderedSidebar() {
  const all = SIDEBAR_ITEMS(), order = uiPrefs.sidebar.order;
  const rank = (r) => { const i = order.indexOf(r); return i < 0 ? 1000 + all.findIndex((n) => n.route === r) : i; };
  return [...all].sort((a, b) => rank(a.route) - rank(b.route));
}
function renderNavs() {
  const parent = isParent();
  const link = (cls) => (n) => `<a ${cls ? `class="${cls}" ` : ""}href="#/${n.route}" data-route="${n.route}"><span class="ico">${n.icon}</span><span>${n.label}</span></a>`;
  let side, tabs;
  if (parent) {
    tabs = [{ route: "home", label: "Home", icon: "🏠" }, { route: "practice", label: "Topics", icon: "📚" }, { route: "progress", label: "Grades", icon: "📈" }, { route: "schedule", label: "Schedule", icon: "🗓️" }];
    side = tabs;
  } else {
    const hidden = uiPrefs.sidebar.hidden;
    side = orderedSidebar().filter((n) => !hidden.includes(n.route));
    tabs = side.filter((n) => NAV.some((x) => x.route === n.route));
  }
  $("#nav").innerHTML = side.map(link("nav-link")).join("");
  $("#tabbar").innerHTML = tabs.map(link("")).join("");
  $("#tabbar").style.gridTemplateColumns = `repeat(${Math.max(1, tabs.length)}, 1fr)`;
  const cur = location.hash.replace(/^#\/?/, "").split("/")[0] || "home";
  $$("[data-route]").forEach((a) => a.classList.toggle("active", a.dataset.route === cur));
}

function sidebarSettingsHTML() {
  return `<div class="section-label">Layout</div>
    <div class="card stack" id="set-layout">
      <div><b>Sidebar</b><div class="muted small">Choose which menu items you see and what order they are in. On a phone, the bottom bar follows the same order. You can also rearrange the sections of Home, Practice, Progress and Settings using the button at the bottom of each page.</div></div>
      <label class="sb-show" style="gap:10px;"><input type="checkbox" id="comp-on" ${uiPrefs.companion === false ? "" : "checked"}> <span><b>Show my sidekick on screen.</b> Tap it for a tip. It stays hidden on the Tutor, Test and Games pages.</span></label>
      <div id="sb-list"></div>
      <div class="row"><button class="btn ghost sm" type="button" id="sb-reset">Reset sidebar</button><button class="btn ghost sm" type="button" id="pg-reset-all">Reset all page layouts</button></div>
    </div>`;
}
function wireSidebarSettings(view) {
  const box = $("#set-layout", view);
  if (!box) return;
  const draw = () => {
    const items = orderedSidebar();
    $("#sb-list", box).innerHTML = items.map((n, i) => `<div class="sb-row">
      <span class="sb-name"><span class="ico">${n.icon}</span> ${esc(n.label)}</span>
      <button type="button" class="btn ghost sm" data-up="${n.route}" aria-label="Move ${esc(n.label)} up" ${i === 0 ? "disabled" : ""}>▲</button>
      <button type="button" class="btn ghost sm" data-down="${n.route}" aria-label="Move ${esc(n.label)} down" ${i === items.length - 1 ? "disabled" : ""}>▼</button>
      <label class="sb-show"><input type="checkbox" data-show="${n.route}" ${uiPrefs.sidebar.hidden.includes(n.route) ? "" : "checked"} ${n.route === "home" ? "disabled" : ""}> Show</label></div>`).join("");
  };
  const commit = () => { saveUiSoon(); renderNavs(); draw(); };
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const items = orderedSidebar().map((n) => n.route);
    const move = (r, d) => { const i = items.indexOf(r), j = i + d; if (j < 0 || j >= items.length) return; [items[i], items[j]] = [items[j], items[i]]; uiPrefs.sidebar.order = items; commit(); };
    if (b.dataset.up) move(b.dataset.up, -1);
    else if (b.dataset.down) move(b.dataset.down, 1);
    else if (b.id === "sb-reset") { uiPrefs.sidebar = { order: [], hidden: [] }; commit(); toast("Sidebar reset"); }
    else if (b.id === "pg-reset-all") { uiPrefs.pages = {}; saveUiSoon(); toast("Page layouts reset"); }
  });
  box.addEventListener("change", (e) => {
    if (e.target.id === "comp-on") { uiPrefs.companion = e.target.checked; try { sessionStorage.removeItem("apex-comp-off"); } catch (err) { /* ignore */ } saveUiSoon(); renderCompanion(); return; }
    const r = e.target.dataset.show;
    if (!r) return;
    const h = new Set(uiPrefs.sidebar.hidden);
    e.target.checked ? h.delete(r) : h.add(r);
    uiPrefs.sidebar.hidden = [...h];
    commit();
  });
  draw();
}

// ---------------- Rearranging a page ----------------
// A page is a list of sections. A "section label" (and the card right after it) move together; anything else is its own section.
function pageBlocks(view, opts = {}) {
  if (opts.pick) return opts.pick(view);
  const kids = [...view.children].filter((n) => !n.classList.contains("pg-bar") && !n.classList.contains("pg-ctl"));
  const head = kids.findIndex((n) => n.classList.contains("page-head"));
  const blocks = [], used = {};
  let cur = null;
  const NAMES = { "grid cols-3": "Your stats", "home-cal": "Calendar", "home-review": "Today's review", "home-assignments-wrap": "Assignments", "card suggest": "Suggested next", "card sk-home": "Your sidekick", "progress-children": "Children", "grid topics": "Topics", "card stack": "Settings card", "test-results": "Test results", "weak-spots": "Weak spots", "t-mode": "Test types", "mode-host": "Test setup", "card stack game-setup": "Game setup" };
  const titleOf = (n) => {
    const named = NAMES[n.id] || NAMES[[...n.classList].join(" ")];
    if (named) return named;
    const t = n.querySelector?.("h1, h2, h3, .section-label, strong, b");
    const s = (t ? t.textContent : n.id || [...n.classList].join(" ") || "Section").trim().replace(/\s+/g, " ");
    return s.length > 42 ? s.slice(0, 40) + "…" : s;
  };
  const add = (nodes, base, title) => { used[base] = (used[base] || 0) + 1; blocks.push({ nodes, key: used[base] > 1 ? `${base}#${used[base]}` : base, title }); };
  kids.slice(head + 1).forEach((n) => {
    if (n.classList.contains("section-label") || n.classList.contains("g-section")) {
      const text = n.textContent.trim().replace(/\s+/g, " ").replace(/\s*See all.*$/, "");
      cur = { nodes: [n], base: "L:" + text, title: text };
      add(cur.nodes, cur.base, cur.title); // the nodes array is shared, so the card after the label can join it
    } else if (cur && cur.nodes.length === 1) cur.nodes.push(n);
    else { cur = null; add([n], "E:" + (n.id || n.tagName.toLowerCase() + "." + [...n.classList].join(".")), titleOf(n)); }
  });
  return blocks;
}
const blockShown = (b) => b.nodes.some((n) => !n.classList.contains("hidden") && n.textContent.trim() || n.querySelector("img, svg, canvas, input"));

function applyPageLayout(view, page) {
  if (!LAYOUT_PAGES.includes(page) || isParent()) return;
  let root = view, anchor = null, opts = {};
  if (page === "tutor") {
    root = $(".tutor-main", view);
    if (!root) return;
    anchor = $("#chat", root);
    opts.pick = () => TUTOR_PANELS.map(([sel, title]) => ({ nodes: [$(sel, root)], key: "T:" + sel, title })).filter((b) => b.nodes[0]);
  }
  const blocks = pageBlocks(view, opts), saved = uiPrefs.pages[page] || [];
  const rank = (b) => { const i = saved.indexOf(b.key); return i < 0 ? 1e6 + blocks.indexOf(b) : i; };
  const ordered = [...blocks].sort((a, b) => rank(a) - rank(b));
  const bar = document.createElement("div");
  bar.className = "pg-bar";
  let editing = false;
  const ctls = new Map();
  const place = () => {
    ordered.forEach((b) => {
      const ctl = ctls.get(b);
      if (ctl) root.insertBefore(ctl, anchor);
      b.nodes.forEach((n) => root.insertBefore(n, anchor));
    });
    view.appendChild(bar);
  };
  const save = () => { uiPrefs.pages[page] = ordered.map((b) => b.key); saveUiSoon(); };
  const makeCtl = (b) => {
    const el = document.createElement("div");
    el.className = "pg-ctl";
    el.innerHTML = `<span class="pg-ctl-name">${esc(b.title)}</span><span><button type="button" class="btn ghost sm" data-d="-1" aria-label="Move ${esc(b.title)} up">▲ Up</button> <button type="button" class="btn ghost sm" data-d="1" aria-label="Move ${esc(b.title)} down">▼ Down</button></span>`;
    el.addEventListener("click", (e) => {
      const d = +(e.target.closest("button")?.dataset.d || 0);
      if (!d) return;
      const shown = ordered.filter(blockShown);
      const at = shown.indexOf(b), other = shown[at + d];
      if (!other) return;
      ordered.splice(ordered.indexOf(b), 1);
      ordered.splice(ordered.indexOf(other) + (d > 0 ? 1 : 0), 0, b);
      save(); place();
      el.scrollIntoView({ block: "center", behavior: "smooth" });
    });
    return el;
  };
  const drawBar = () => {
    bar.innerHTML = editing
      ? `<span class="muted small">Use ▲ ▼ on each section to move it. It is saved automatically.</span><span class="row"><button class="btn ghost sm" type="button" data-reset>Reset this page</button><button class="btn sm" type="button" data-done>Done</button></span>`
      : `<button class="btn ghost sm" type="button" data-edit>↕ Rearrange this page</button>`;
  };
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.hasAttribute("data-edit")) {
      editing = true;
      ordered.filter(blockShown).forEach((blk) => ctls.set(blk, makeCtl(blk)));
      view.classList.add("pg-editing"); drawBar(); place();
      view.querySelector(".pg-ctl")?.scrollIntoView({ block: "center", behavior: "smooth" });
    } else if (b.hasAttribute("data-done")) {
      editing = false; ctls.forEach((c) => c.remove()); ctls.clear(); view.classList.remove("pg-editing"); drawBar(); toast("Layout saved");
    } else if (b.hasAttribute("data-reset")) {
      delete uiPrefs.pages[page]; saveUiSoon(); route(); toast("Page reset");
    }
  });
  drawBar(); place();
}
