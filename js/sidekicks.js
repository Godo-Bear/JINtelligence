/* =========================================================
   JINtelligence — sidekicks and the sidekick shop
   · Points are spent here. Spending never lowers the leaderboard score:
     the balance is points earned minus points spent (sk.spent).
   · What you own and what you have equipped is saved in
     profiles.game_data.sidekick (needs supabase/game-data.sql), and on
     this device as a back-up. Admins own everything for free.
   · Artwork lives in js/sidekick-art.js (window.SK).
========================================================= */

let sk = null; // { items: ["s:rex", "c:rex:2", "h:crown", "x:glass"], spent: 0, equip: {...} }
const SK_DEFAULT_EQUIP = { id: "pip", ci: 0, hat: "none", glass: false, phones: false, bow: false };
const skLocalKey = () => `apex-sidekick-${authUser.id}`;

function skClean(d) {
  const out = { items: [], spent: 0, equip: { ...SK_DEFAULT_EQUIP } };
  if (!d || typeof d !== "object") return out;
  out.items = Array.isArray(d.items) ? d.items.filter((x) => typeof x === "string").slice(0, 200) : [];
  out.spent = Math.max(0, Number(d.spent) || 0);
  const e = d.equip || {};
  out.equip = {
    id: SK.CH[e.id] ? e.id : "pip",
    ci: Math.max(0, Math.min(4, e.ci | 0)),
    hat: SK.HATS[e.hat] ? e.hat : "none",
    glass: !!e.glass, phones: !!e.phones, bow: !!e.bow,
  };
  return out;
}

// Called at login with the account's game_data (or null when the column isn't there yet).
function loadSidekick(gameData) {
  const local = store(skLocalKey());
  const cloud = gameData && gameData.sidekick;
  // Prefer the account's copy; if this device has spent more, it is newer.
  sk = skClean(cloud && (!local || (cloud.spent || 0) >= (local.spent || 0)) ? cloud : local || cloud);
}

async function saveSidekick() {
  store(skLocalKey(), sk);
  if (!cloudGame) return;
  try {
    const cloud = await fetchGameData();
    await sb.from("profiles").update({ game_data: { ...cloud, sidekick: sk } }).eq("id", authUser.id);
  } catch (e) { /* the device copy is kept; it saves again next time */ }
}

const skAllowed = (id) => !SK.CH[id].admin || me.isAdmin;
const skBalance = () => Math.max(0, (me.points || 0) - (sk ? sk.spent : 0));
function skOwns(key) {
  if (me.isAdmin) return true;
  if (key === "s:pip" || key === "h:none") return true;
  if (/^c:[a-z]+:0$/.test(key)) return true;
  if (key.startsWith("s:") && SK.CH[key.slice(2)]?.admin) return false;
  return sk.items.includes(key);
}
// The things a selection needs that you don't own yet: [{ key, label, price }]
function skNeeds(st) {
  const c = SK.CH[st.id], need = [];
  const add = (key, label, price) => { if (!skOwns(key)) need.push({ key, label, price }); };
  add(`s:${st.id}`, c.name, c.price);
  add(`c:${st.id}:${st.ci}`, "colour", SK.CPRICE);
  if (st.hat !== "none") add(`h:${st.hat}`, SK.HATS[st.hat][0], SK.HATS[st.hat][1]);
  ["glass", "phones", "bow"].forEach((x) => { if (st[x]) add(`x:${x}`, SK.EXTRAS[x][0], SK.EXTRAS[x][1]); });
  return need;
}
const skLook = (st, mood) => ({ color: SK.CH[st.id].colors[st.ci], hat: st.hat, glass: st.glass, phones: st.phones, bow: st.bow, mood: mood || st.mood || "idle" });

// The sidekick the student has equipped, as an <svg> string.
function skAvatar(mood) {
  if (!sk) return "";
  const e = skAllowed(sk.equip.id) ? sk.equip : { ...SK_DEFAULT_EQUIP };
  return SK.svg(e.id, skLook(e, mood));
}
const skName = () => (sk && skAllowed(sk.equip.id) ? SK.CH[sk.equip.id].name : "Pip");
function skBadge(mood, cls = "") { return `<span class="sk-badge ${cls}" data-sk-badge aria-hidden="true">${skAvatar(mood || "idle")}</span>`; }
function skSetMood(host, mood) {
  const s = host && host.querySelector("svg.sk");
  if (!s) return;
  s.classList.remove("mood-idle", "mood-think", "mood-happy", "mood-sad");
  s.classList.add("mood-" + mood);
}
// Cheer (or comfort) for a couple of seconds, then go back to idle.
function skReact(host, mood, ms = 2600) {
  skSetMood(host, mood);
  clearTimeout(host._skT);
  host._skT = setTimeout(() => skSetMood(host, "idle"), ms);
}

// ---------------- The shop ----------------
function pageShop(view) {
  if (!sk) loadSidekick(null);
  const fmtN = (n) => Number(n).toLocaleString("en-AU");
  let st = { ...skClean({ equip: sk.equip }).equip, mood: "idle" };
  if (!skAllowed(st.id)) st = { ...SK_DEFAULT_EQUIP, mood: "idle" };
  let filt = "all", busy = false;

  view.innerHTML = `<div id="sk-root">
    <div class="page-head"><h1>🐧 Sidekick shop</h1><p>Spend the points you earn on a sidekick that cheers you on. Yours shows up in the AI Tutor, when you finish a practice set and on your home page. <b>Spending points never changes your leaderboard score.</b> Need more points? <a href="#/settings">Invite a friend</a> for 500.</p><button class="btn secondary sm" type="button" data-share-card style="margin-top:10px;">📤 Share my progress</button></div>
    <div class="sk-bal card" id="sk-bal"></div>
    <div class="sk-studio">
      <div class="sk-preview" id="sk-preview"></div>
      <div class="card sk-panel" id="sk-panel"></div>
    </div>
    <div class="section-label">All sidekicks</div>
    <div class="row sk-filters" id="sk-filters"></div>
    <div class="sk-gallery" id="sk-gallery"></div></div>`;
  const root = $("#sk-root", view);

  const chip = (label, sub, on, attrs, dis) => `<button type="button" class="sk-chip" aria-pressed="${!!on}" ${attrs}${dis ? " disabled" : ""}>${label}${sub ? `<small>${sub}</small>` : ""}</button>`;
  const priceTag = (key, price) => (skOwns(key) ? "Owned" : price ? fmtN(price) : "Free");

  function drawBalance() {
    $("#sk-bal", view).innerHTML = `<div><span class="muted small">You can spend</span><b class="sk-bal-n">${me.isAdmin ? "Unlimited" : fmtN(skBalance()) + " pts"}</b></div><div class="muted small">${me.isAdmin ? "Admins get everything free." : `Earned ${fmtN(me.points || 0)} · spent ${fmtN(sk.spent)}`}</div>`;
  }
  function drawPreview() {
    const c = SK.CH[st.id];
    $("#sk-preview", view).innerHTML = `<div class="sk-pname">${c.name}<small>${c.kind}${sk.equip.id === st.id ? " · equipped" : ""}</small></div>${SK.svg(st.id, skLook(st))}
      <div class="sk-moods">${["idle", "think", "happy", "sad"].map((m) => `<button type="button" class="sk-chip on-stage" aria-pressed="${st.mood === m}" data-mood="${m}">${{ idle: "Idle", think: "Thinking", happy: "Happy", sad: "Sad" }[m]}</button>`).join("")}</div>`;
  }
  function drawPanel() {
    const c = SK.CH[st.id], need = skNeeds(st), cost = need.reduce((n, x) => n + x.price, 0);
    const free = me.isAdmin;
    const short = !free && cost > skBalance();
    const equipped = JSON.stringify({ ...sk.equip }) === JSON.stringify({ id: st.id, ci: st.ci, hat: st.hat, glass: st.glass, phones: st.phones, bow: st.bow });
    $("#sk-panel", view).innerHTML = `
      <div><div class="sk-lab">Colour</div><div class="row">${c.colors.map((col, i) => `<button type="button" class="sk-swatch" style="background:${col}" aria-pressed="${st.ci === i}" data-ci="${i}" aria-label="Colour ${i + 1}${skOwns(`c:${st.id}:${i}`) ? "" : ", " + SK.CPRICE + " points"}">${skOwns(`c:${st.id}:${i}`) ? "" : "🔒"}</button>`).join("")}</div></div>
      <div><div class="sk-lab">Hat</div><div class="row">${Object.keys(SK.HATS).map((h) => chip(SK.HATS[h][0], h === "none" ? "" : priceTag(`h:${h}`, SK.HATS[h][1]), st.hat === h, `data-hat="${h}"`)).join("")}</div></div>
      <div><div class="sk-lab">Extras</div><div class="row">${Object.keys(SK.EXTRAS).map((x) => chip(SK.EXTRAS[x][0], priceTag(`x:${x}`, SK.EXTRAS[x][1]), st[x], `data-x="${x}"`)).join("")}</div></div>
      <div class="sk-buy">
        <div class="muted small">${need.length ? `<b class="sk-total">${free ? "Free for admins" : fmtN(cost) + " pts"}</b><br>${need.map((x) => x.label).join(", ")}` : equipped ? "This is your equipped sidekick." : "You own all of this."}</div>
        <button class="btn" type="button" id="sk-go" ${(busy || equipped || short) ? "disabled" : ""}>${need.length ? "Buy & equip" : "Equip"}</button>
      </div>
      ${short ? `<div class="banner info small">You need ${fmtN(cost - skBalance())} more points. Practise, play games or take tests to earn them.</div>` : ""}`;
  }
  function drawGallery() {
    $("#sk-filters", view).innerHTML = [["all", "All"], ["cute", "Cute"], ["tough", "Tough"]].map(([k, l]) => chip(l, "", filt === k, `data-filter="${k}"`)).join("");
    $("#sk-gallery", view).innerHTML = SK.ORDER.filter((id) => filt === "all" || SK.CH[id].style === filt).map((id) => {
      const c = SK.CH[id], locked = !skAllowed(id), own = skOwns(`s:${id}`) && !locked;
      const price = locked ? "Admins only" : own ? (sk.equip.id === id ? "Equipped" : "Owned") : c.price ? fmtN(c.price) + " pts" : "Free";
      return `<button type="button" class="sk-card${locked ? " locked" : ""}${st.id === id ? " on" : ""}" data-pick="${id}">
        <span class="sk-stage">${SK.svg(id, { mood: "idle" })}</span>
        <span class="sk-meta"><span class="sk-nm"><b>${c.name}</b><span class="sk-pr${own ? " own" : ""}">${price}</span></span><span class="muted small">${c.kind} · ${c.style === "tough" ? "Tough" : "Cute"}</span><span class="small">${c.blurb}</span></span></button>`;
    }).join("");
  }
  const redraw = () => { drawBalance(); drawPreview(); drawPanel(); drawGallery(); };
  redraw();

  root.addEventListener("click", async (e) => {
    const t = e.target.closest("button");
    if (!t || t.disabled) return;
    if (t.dataset.mood) { st.mood = t.dataset.mood; drawPreview(); return; }
    if (t.dataset.filter) { filt = t.dataset.filter; drawGallery(); return; }
    if (t.dataset.pick) {
      if (!skAllowed(t.dataset.pick)) return toast(`${SK.CH[t.dataset.pick].name} is for admins only.`);
      st = { ...st, id: t.dataset.pick, ci: 0, mood: "happy" };
      redraw();
      $("#sk-preview", view).scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => { if (root.isConnected) { st.mood = "idle"; drawPreview(); } }, 2200);
      return;
    }
    if (t.dataset.ci != null) { st.ci = +t.dataset.ci; drawPreview(); drawPanel(); return; }
    if (t.dataset.hat) { st.hat = t.dataset.hat; drawPreview(); drawPanel(); return; }
    if (t.dataset.x) { st[t.dataset.x] = !st[t.dataset.x]; drawPreview(); drawPanel(); return; }
    if (t.id === "sk-go") {
      const need = skNeeds(st), cost = need.reduce((n, x) => n + x.price, 0);
      if (!me.isAdmin && cost > skBalance()) return toast("Not enough points yet.");
      busy = true; drawPanel();
      if (!me.isAdmin) { need.forEach((x) => sk.items.push(x.key)); sk.spent += cost; }
      sk.equip = { id: st.id, ci: st.ci, hat: st.hat, glass: st.glass, phones: st.phones, bow: st.bow };
      await saveSidekick();
      busy = false;
      toast(need.length ? `${SK.CH[st.id].name} is yours! 🎉` : `${SK.CH[st.id].name} equipped.`);
      if (typeof renderCompanion === "function") renderCompanion();
      st.mood = "happy"; redraw();
      setTimeout(() => { if (root.isConnected) { st.mood = "idle"; drawPreview(); } }, 2600);
    }
  });
}
