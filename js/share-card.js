/* =========================================================
   JINtelligence — share cards
   "📤 Share my progress" draws a picture (rank, streak, XP, points, accuracy
   and your sidekick) on a canvas, then shares it with the phone's share
   sheet, or downloads it as a PNG. Nothing is uploaded anywhere.
   If you hide your points on the leaderboard, your name is left off too.
========================================================= */

const SHARE_W = 1080, SHARE_H = 1350;

// The sidekick as a stand-alone picture: the page's CSS isn't available inside an image, so the happy mood is baked in.
function skStandaloneSVG() {
  const svg = skAvatar("happy");
  const css = ".sk .eye-open,.sk .eye-sad,.sk .thought,.sk .sweat{display:none}.sk .eye-happy{display:inline}.sk .sparkles{display:inline}.sk.has-hat .antenna,.sk.has-hat .spike{display:none}.sk .flame{opacity:0}";
  return svg.replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" `).replace(/(<svg[^>]*>)/, `$1<style>${css}</style>`).replace(/var\(--surface\)/g, "#ffffff").replace(/var\(--line\)/g, "#e0c8cf");
}
const loadCardImage = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

function cardRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

async function buildShareCard() {
  try { await Promise.all([document.fonts.load("700 80px 'Space Grotesk'"), document.fonts.load("500 30px Inter")]); } catch (e) { /* use the fallback font */ }
  const c = document.createElement("canvas");
  c.width = SHARE_W; c.height = SHARE_H;
  const ctx = c.getContext("2d");
  const display = "'Space Grotesk', system-ui, sans-serif", body = "Inter, system-ui, sans-serif";

  // background
  const g = ctx.createLinearGradient(0, 0, 0, SHARE_H);
  g.addColorStop(0, "#a82b47"); g.addColorStop(1, "#3d0818");
  ctx.fillStyle = g; ctx.fillRect(0, 0, SHARE_W, SHARE_H);
  const glow = ctx.createRadialGradient(540, 560, 40, 540, 560, 560);
  glow.addColorStop(0, "rgba(255,255,255,.22)"); glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, SHARE_W, SHARE_H);
  ctx.fillStyle = "rgba(255,255,255,.06)";
  [[120, 150, 90], [960, 260, 60], [900, 1050, 120], [90, 980, 70]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); });

  // brand
  ctx.textAlign = "center"; ctx.fillStyle = "#fff";
  ctx.font = `700 54px ${display}`;
  ctx.fillText("JINtelligence", 540, 110);
  ctx.font = `500 26px ${body}`; ctx.globalAlpha = .8;
  ctx.fillText("Study smarter. Level up.", 540, 152); ctx.globalAlpha = 1;

  // sidekick
  try {
    const img = await loadCardImage("data:image/svg+xml;charset=utf-8," + encodeURIComponent(skStandaloneSVG()));
    const w = 560, h = w * 1.1;
    ctx.drawImage(img, 540 - w / 2, 190, w, h);
  } catch (e) { /* card still works without the picture */ }

  // name and rank
  const { current } = levelInfo(me.xp, me.isAdmin);
  const who = me.showPoints === false ? "A JINtelligence student" : me.name;
  ctx.fillStyle = "#fff"; ctx.font = `700 78px ${display}`;
  let nm = who; while (ctx.measureText(nm).width > 900 && nm.length > 4) nm = nm.slice(0, -2);
  ctx.fillText(nm === who ? who : nm + "…", 540, 880);
  ctx.font = `600 40px ${body}`; ctx.fillStyle = "#ffd98a";
  ctx.fillText(`${current.icon} ${current.name} · ${skName()} the sidekick`, 540, 940);

  // stat tiles
  const t = totals();
  const stats = [["🔥", String(currentStreak()), "day streak"], ["⭐", Number(me.xp).toLocaleString("en-AU"), "XP"], ["✦", Number(me.points).toLocaleString("en-AU"), "points"], ["🎯", t.attempted ? t.accuracy + "%" : "–", "accuracy"]];
  const tw = 228, gap = 20, x0 = (SHARE_W - (tw * 4 + gap * 3)) / 2;
  stats.forEach(([icon, val, label], i) => {
    const x = x0 + i * (tw + gap);
    ctx.fillStyle = "rgba(255,255,255,.14)"; cardRoundRect(ctx, x, 1000, tw, 200, 28); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = `500 38px ${body}`; ctx.fillText(icon, x + tw / 2, 1052);
    ctx.font = `700 56px ${display}`; ctx.fillText(val, x + tw / 2, 1124);
    ctx.font = `500 26px ${body}`; ctx.globalAlpha = .8; ctx.fillText(label, x + tw / 2, 1168); ctx.globalAlpha = 1;
  });

  // footer
  ctx.fillStyle = "#fff"; ctx.font = `600 32px ${body}`;
  ctx.fillText(`Join me at ${location.host}`, 540, 1274);
  return c;
}

async function openShareCard() {
  if (!me || !sk) return;
  $("#modal-share-card")?.remove();
  const modal = document.createElement("div");
  modal.id = "modal-share-card"; modal.className = "modal";
  modal.innerHTML = `<div class="card stack" style="max-width:460px; max-height:94vh; overflow:auto;">
    <div class="row between"><h2 style="margin:0;">📤 Share my progress</h2><button class="btn ghost" type="button" data-close>✕</button></div>
    <div id="sc-box" class="muted small" style="text-align:center;">Drawing your card…</div>
    <p class="muted small" style="margin:0;">This only shares a picture. It shows your name, rank, streak, XP, points and accuracy${me.showPoints === false ? " — your name is left off because you hide your points" : ""}.</p>
    <div class="row" style="justify-content:flex-end;"><button class="btn ghost" type="button" id="sc-dl" disabled>⬇️ Save picture</button><button class="btn" type="button" id="sc-share" disabled>Share</button></div>
  </div>`;
  document.body.appendChild(modal);
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest("[data-close]")) modal.remove(); });
  let canvas, blob;
  try {
    canvas = await buildShareCard();
    blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
  } catch (e) { $("#sc-box", modal).textContent = "Sorry, the card couldn't be drawn on this device."; return; }
  const url = URL.createObjectURL(blob);
  $("#sc-box", modal).innerHTML = `<img src="${url}" alt="Your JINtelligence progress card" style="width:100%; border-radius:14px; display:block;">`;
  const file = new File([blob], "my-jintelligence-progress.png", { type: "image/png" });
  const dl = $("#sc-dl", modal), sh = $("#sc-share", modal);
  dl.disabled = sh.disabled = false;
  dl.addEventListener("click", () => { const a = document.createElement("a"); a.href = url; a.download = file.name; a.click(); });
  sh.addEventListener("click", async () => {
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: "My JINtelligence progress", text: `Come study with me on JINtelligence! ${typeof myRefLink === "function" ? myRefLink() : location.origin}` });
      else if (navigator.share) await navigator.share({ title: "My JINtelligence progress", text: "Come study with me on JINtelligence!", url: typeof myRefLink === "function" ? myRefLink() : location.origin });
      else { dl.click(); toast("Saved. Post the picture anywhere you like!"); }
    } catch (e) { /* the share sheet was closed */ }
  });
}
document.addEventListener("click", (e) => { if (e.target.closest("[data-share-card]")) openShareCard(); });
