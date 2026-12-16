/* =========================================================
   JINtelligence — your sidekick on screen
   Your equipped sidekick floats in the corner of the page. Tap it and it
   cheers, then gives a tip (or suggests what to practise next). It reacts
   when you finish a practice set. It stays out of the way on the Tutor, Test
   and Games pages, and it can be switched off in Settings → Layout.
   No AI is used, so it costs nothing.
========================================================= */

const COMP_HIDDEN_PAGES = ["tutor", "test", "games", "assignment", "admin", "teacher"];
const COMP_TIPS = {
  any: [
    "Short, regular practice beats one big cram. Even 10 minutes a day adds up!",
    "Mistakes are how your brain learns. Read the explanation, then try a similar question.",
    "Explain a topic out loud like you're teaching a friend. If you get stuck, that's what to study.",
    "Take a short break every 25 minutes. Your brain remembers more that way.",
    "Sleep helps you remember what you studied. Don't skip it before a test!",
    "Keep your streak going: one practice set a day is all it takes. 🔥",
  ],
  home: [
    "Start with the suggested topic below. It's picked from the questions you find hardest.",
    "Check the leaderboard to see how you're going. Hide your name in Settings if you'd rather not show it.",
    "You can rearrange this page with the button at the bottom.",
  ],
  practice: [
    "Pick a topic you've never tried. New topics earn the most XP!",
    "Practise your weak topics first. That's where the biggest gains are.",
    "Each topic has a lesson at the top. Read it before you start if the topic is new to you.",
  ],
  progress: [
    "Look at 'Weak spots' to see what to practise next.",
    "Your rank goes up with XP. XP is never spent, so you only ever go up. ⭐",
    "Tap 'Share my progress' to make a card for your friends.",
  ],
  shop: [
    "Points are for spending, and XP is for ranks. Spending points never lowers your rank.",
    "Invite a friend: you both get 500 points when their plan is active.",
    "Try the Thinking and Sad moods in the preview. Your sidekick acts them out in the tutor!",
  ],
  settings: [
    "You can reorder or hide sidebar items in the Layout card.",
    "Turn me off here if I get in the way. I won't mind! 😄",
    "The AI feedback style changes how strict the tutor is when it marks your work.",
  ],
  notes: [
    "Put test dates in the calendar. The tutor can build you a study plan around them.",
    "Notes you write here can be given to the tutor to quiz you on.",
  ],
  runner: [
    "Read the question twice and underline the numbers and what it's asking for.",
    "For multiple choice, cross out the answers that can't be right first.",
    "Stuck? Try an easier version of the question with small numbers, then use the real ones.",
    "Check your units and ask: does my answer make sense?",
    "Got one wrong? The explanation tells you why. Read it before moving on.",
  ],
};

let compTipIndex = 0, compHideTimer = null, compReactTimer = null;
const compPage = () => location.hash.replace(/^#\/?/, "").split("/");

function compTipFor() {
  const [page, arg] = compPage();
  const pool = [...(COMP_TIPS[page === "practice" && arg ? "runner" : page] || []), ...COMP_TIPS.any];
  const i = compTipIndex++;
  // Every few taps on the home or practice lists, suggest something real to practise.
  if ((page === "home" || (page === "practice" && !arg)) && i % 3 === 1 && typeof suggestTopic === "function") {
    try {
      const s = suggestTopic();
      if (s && s.topic) return { text: `I'd practise ${s.topic.icon || ""} ${s.topic.name} next. ${s.reason}`, action: { label: "Practise it", href: `#/practice/${s.topic.id}` } };
    } catch (e) { /* fall through to a normal tip */ }
  }
  if (page !== "shop" && i % 5 === 4 && typeof skBalance === "function" && !me.isAdmin && skBalance() >= 100) return { text: `You have ${skBalance()} points to spend in the Sidekick shop!`, action: { label: "Open the shop", href: "#/shop" } };
  const text = pool[i % pool.length];
  return { text, action: page === "practice" && arg ? { label: "Ask the tutor", href: "#/tutor" } : null };
}

function compShow(text, action, mood = "happy") {
  const el = $("#companion");
  if (!el) return;
  const bubble = $(".sk-bubble", el);
  bubble.innerHTML = `<div class="sk-bubble-text"></div><div class="row sk-bubble-actions"><button type="button" class="btn ghost sm" data-comp="next">Another tip</button>${action ? `<a class="btn sm" href="${esc(action.href)}">${esc(action.label)}</a>` : ""}<button type="button" class="btn ghost sm" data-comp="hide" title="Hide me until you next log in">Hide</button></div>`;
  bubble.firstChild.textContent = text;
  bubble.classList.remove("hidden");
  skReact($(".sk-comp-btn", el), mood, 2200);
  clearTimeout(compHideTimer);
  compHideTimer = setTimeout(() => bubble.classList.add("hidden"), 14000);
}
function compSay(text, mood) { // other pages can make the sidekick react, e.g. after a practice set
  if (!$("#companion")) return;
  compShow(text, null, mood || "happy");
}

function renderCompanion() {
  $("#companion")?.remove();
  clearTimeout(compHideTimer);
  const [page] = compPage();
  let off = false;
  try { off = sessionStorage.getItem("apex-comp-off") === "1"; } catch (e) { /* ignore */ }
  if (!me || !sk || isParent() || off || uiPrefs.companion === false || COMP_HIDDEN_PAGES.includes(page)) return;
  const el = document.createElement("div");
  el.id = "companion"; el.className = "sk-comp";
  el.innerHTML = `<div class="sk-bubble hidden" role="status" aria-live="polite"></div><button type="button" class="sk-comp-btn" aria-label="${esc(skName())}, your sidekick. Tap for a tip." title="Tap me!">${skAvatar("idle")}</button>`;
  document.body.appendChild(el);
  el.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.classList.contains("sk-comp-btn")) { const t = compTipFor(); compShow(t.text, t.action); }
    else if (b.dataset.comp === "next") { const t = compTipFor(); compShow(t.text, t.action); }
    else if (b.dataset.comp === "hide") { try { sessionStorage.setItem("apex-comp-off", "1"); } catch (err) { /* ignore */ } el.remove(); }
  });
  el.addEventListener("click", (e) => { if (e.target.closest("a")) $(".sk-bubble", el).classList.add("hidden"); });
}
