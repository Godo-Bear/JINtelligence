/* =========================================================
   JINtelligence — invite friends (referral reward)
   · Everyone has an invite link: <site>/?ref=<first 8 letters of their id>.
   · A friend who signs up through it is recorded once (needs supabase/referrals.sql).
   · When the friend's plan is active, BOTH of them get REFERRAL_BONUS points
     (the inviter can collect up to 20 rewards). Points are added by the app and
     saved as usual; the database only makes sure each reward is given once.
========================================================= */

const REFERRAL_BONUS = 500;
const REFERRAL_MAX = 20;
const refStoreKey = "apex-ref";

// Remember an invite code from the link, so it survives sign-up and the email verification step.
(function captureReferral() {
  try {
    const m = /[?&#]ref=([0-9a-fA-F]{8})\b/.exec(location.search + location.hash);
    if (m) localStorage.setItem(refStoreKey, m[1].toLowerCase());
    if (localStorage.getItem(refStoreKey)) document.querySelectorAll("[data-ref-note]").forEach((el) => el.classList.remove("hidden"));
  } catch (e) { /* storage blocked */ }
})();

const myRefCode = () => String(authUser.id).replace(/-/g, "").slice(0, 8);
const myRefLink = () => `${location.origin}${location.pathname.replace(/index\.html$/, "")}?ref=${myRefCode()}`;

// After login: record an invite code, then collect any rewards that are due. Returns a message to show, or "".
async function referralSync() {
  if (!me || isParent()) return "";
  let added = 0, msg = "";
  try {
    const code = localStorage.getItem(refStoreKey);
    if (code) {
      const { error } = await sb.rpc("apply_referral", { code });
      if (!error) localStorage.removeItem(refStoreKey); // used (or not valid): don't try again
    }
    const bonus = await sb.rpc("claim_referral_bonus");
    if (!bonus.error && bonus.data === true) { added += REFERRAL_BONUS; msg = `🎁 Welcome bonus: +${REFERRAL_BONUS} points from your friend's invite!`; }
    const rewards = await sb.rpc("claim_referral_rewards");
    const n = !rewards.error && Number(rewards.data) > 0 ? Number(rewards.data) : 0;
    if (n) { added += n * REFERRAL_BONUS; msg = `🎁 ${n === 1 ? "A friend you invited" : n + " friends you invited"} joined: +${n * REFERRAL_BONUS} points!`; }
  } catch (e) { return ""; /* referrals.sql hasn't been run yet */ }
  if (added) {
    me.points = (me.points || 0) + added;
    await sb.from("profiles").update({ points: me.points }).eq("id", authUser.id);
  }
  return msg;
}

function inviteCardHTML() {
  return `<div class="section-label">Invite friends</div>
    <div class="card stack" id="set-invite">
      <div><b>🎁 Get ${REFERRAL_BONUS} points for every friend you invite</b>
        <div class="muted small">Send a friend your link. When they sign up and their plan is active, you <b>both</b> get ${REFERRAL_BONUS} points to spend in the Sidekick shop. You can earn this for up to ${REFERRAL_MAX} friends.</div></div>
      <div class="row" style="flex-wrap:nowrap;"><input type="text" id="inv-link" readonly value="${esc(myRefLink())}" aria-label="Your invite link"><button class="btn secondary" type="button" id="inv-copy">Copy</button></div>
      <div class="row"><button class="btn" type="button" id="inv-share">Share my link</button></div>
      <div class="muted small" id="inv-stats">Checking your invites…</div>
    </div>`;
}
function wireInviteCard(view) {
  const box = $("#set-invite", view);
  if (!box) return;
  const link = myRefLink(), text = `Come and study with me on JINtelligence! Sign up with my link and we both get ${REFERRAL_BONUS} points:`;
  $("#inv-link", box).addEventListener("focus", (e) => e.target.select());
  $("#inv-copy", box).addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(link); toast("Link copied"); } catch (e) { $("#inv-link", box).select(); toast("Press Copy on your keyboard to copy it"); }
  });
  $("#inv-share", box).addEventListener("click", async () => {
    try {
      if (navigator.share) await navigator.share({ title: "JINtelligence", text, url: link });
      else { await navigator.clipboard.writeText(`${text} ${link}`); toast("Message copied. Paste it to a friend!"); }
    } catch (e) { /* closed */ }
  });
  sb.rpc("referral_status").then(({ data, error }) => {
    const s = Array.isArray(data) ? data[0] : data;
    $("#inv-stats", box).textContent = error || !s
      ? "Invite stats will show here once the site owner has switched referrals on."
      : `${s.invited} friend${s.invited === 1 ? "" : "s"} signed up · ${s.active} with an active plan · ${s.rewarded} reward${s.rewarded === 1 ? "" : "s"} collected (${s.rewarded * REFERRAL_BONUS} points)`;
  }, () => { $("#inv-stats", box).textContent = ""; });
}
