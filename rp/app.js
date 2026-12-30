// 웹 쪽지지 — 초대 링크(#v=1&b=&n=&th=&k=&d=)를 열면 쓰고, 봉한 답장 링크를 보여 준다. 서버로 보내는 것 없음.
import { THEMES, PAPERS, FONTS, STICKERS, LIMITS, PHRASES } from "./catalog.js";
import { seal, parseHash, randomId } from "./seal.js";
import { T, ko } from "./i18n.js";
import QRLib from "./qr.js";

const $ = (id) => document.getElementById(id);
const h = parseHash(location.hash);
const valid = h.v === "1" && /^[A-Za-z0-9]{8}$/.test(h.b || "") && /^[A-Za-z0-9_-]{80,90}$/.test(h.k || "");
const toName = (h.n || "").slice(0, LIMITS.name) || T.anon;
const theme = THEMES.find((t) => t.id === h.th) || THEMES[THEMES.length - 1];
document.documentElement.lang = ko ? "ko" : "en";
function toast(t) { const e = $("toast"); e.textContent = t; e.style.display = "block"; clearTimeout(toast.t); toast.t = setTimeout(() => (e.style.display = "none"), 3200); }

if (!valid) {
  $("bad").classList.remove("hidden"); $("badT").textContent = T.bad; $("badS").textContent = T.badSub;
} else {
  const KEY = "rp_draft_" + h.b;
  let st = { i: randomId(), f: "", t: "", p: "yellow", g: "pen", s: "" };
  try { const d = JSON.parse(localStorage.getItem(KEY) || "null"); if (d && d.i) { st = Object.assign(st, d); setTimeout(() => d.t && toast(T.draftKept), 300); } } catch (e) {}
  let timer = 0;
  const saveDraft = () => { clearTimeout(timer); timer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }, 500); };
  document.title = T.title(toName);
  $("title").textContent = T.title(toName); $("sub").textContent = T.sub; $("lName").textContent = T.name;
  $("from").placeholder = T.nameHint; $("text").placeholder = T.hint; $("phr").textContent = T.phrases;
  $("lPaper").textContent = T.paper; $("lFont").textContent = T.font; $("lSticker").textContent = T.sticker;
  $("done").textContent = T.done; $("kind").textContent = T.kind; $("priv").textContent = T.privacy;
  $("copy").textContent = T.copy; $("share").textContent = T.send; $("edit").textContent = T.edit; $("qrCap").textContent = T.qrCap(toName);
  $("write").classList.remove("hidden");
  $("from").value = st.f; $("text").value = st.t;
  function clampText(v) { let lines = v.replace(/\r/g, "").split("\n"); if (lines.length > LIMITS.lines) lines = lines.slice(0, LIMITS.lines - 1).concat(lines.slice(LIMITS.lines - 1).join(" ")); return lines.join("\n").slice(0, LIMITS.text); }
  function paint() {
    const p = PAPERS.find((x) => x.id === st.p) || PAPERS[0];
    $("note").style.background = p.c; const f = FONTS.find((x) => x.id === st.g) || FONTS[0];
    $("text").style.fontFamily = f.css + ", sans-serif"; $("text").style.fontSize = st.g === "pen" ? "26px" : "21px";
    $("count").textContent = `${st.t.length}/${LIMITS.text}`;
    const img = $("stImg"); if (st.s) { img.src = "stickers/" + st.s + ".png"; img.classList.remove("hidden"); } else img.classList.add("hidden");
    document.querySelectorAll(".dot").forEach((e) => e.classList.toggle("on", e.dataset.id === st.p));
    document.querySelectorAll(".chip").forEach((e) => e.classList.toggle("on", e.dataset.id === st.g));
    document.querySelectorAll(".stk").forEach((e) => e.classList.toggle("on", e.dataset.id === st.s));
    $("done").classList.toggle("dim", !st.t.trim());
  }
  PAPERS.forEach((p) => { const d = document.createElement("div"); d.className = "dot"; d.dataset.id = p.id; d.style.background = p.c; d.onclick = () => { st.p = p.id; paint(); saveDraft(); }; $("papers").append(d); });
  FONTS.forEach((f) => { const b = document.createElement("button"); b.className = "chip"; b.dataset.id = f.id; b.textContent = T.sample; b.style.fontFamily = f.css + ", sans-serif"; b.onclick = () => { st.g = f.id; paint(); saveDraft(); }; $("fonts").append(b); });
  ["", ...STICKERS].forEach((s) => { const b = document.createElement("div"); b.className = "stk"; b.dataset.id = s; if (s) { const i = document.createElement("img"); i.src = "stickers/" + s + ".png"; i.alt = s; b.append(i); } else b.textContent = T.none; b.onclick = () => { st.s = s; paint(); saveDraft(); }; $("stickers").append(b); });
  $("from").oninput = (e) => { st.f = e.target.value.replace(/\n/g, " ").slice(0, LIMITS.name); saveDraft(); };
  $("text").oninput = (e) => { const v = clampText(e.target.value); if (v.length < e.target.value.length) { e.target.value = v; toast(T.cap); } st.t = v; paint(); saveDraft(); };
  $("phr").onclick = () => {
    const dlg = $("phrases"); dlg.innerHTML = "";
    (PHRASES[theme.id] || PHRASES.cheer).forEach((pair) => { const p = document.createElement("p"); p.textContent = ko ? pair[0] : pair[1]; p.onclick = () => { st.t = clampText(st.t.trim() ? st.t.trimEnd() + "\n" + p.textContent : p.textContent); $("text").value = st.t; paint(); saveDraft(); dlg.close(); }; dlg.append(p); });
    dlg.showModal(); dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };
  };
  let link = "";
  $("done").onclick = async () => {
    if (!st.t.trim()) { toast(T.needText); return; }
    const note = { i: st.i, f: st.f.trim(), t: st.t, p: st.p, g: st.g, s: st.s, ts: Date.now() };
    const code = await seal(note, h.k, h.b);
    link = location.origin + location.pathname.replace(/[^/]*$/, "") + "r/#v=1&b=" + h.b + "&c=" + code;
    $("notSent").innerHTML = T.notSent(escapeHtml(toName)); $("linkBox").textContent = link;
    drawQr(link);
    $("write").classList.add("hidden"); $("send").classList.remove("hidden"); window.scrollTo(0, 0);
    if (!navigator.share) $("share").classList.add("hidden");
  };
  $("copy").onclick = async () => {
    try { await navigator.clipboard.writeText(link); toast(T.copied); }
    catch (e) { const r = document.createRange(); r.selectNodeContents($("linkBox")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand("copy"); toast(T.copied); }
  };
  $("share").onclick = () => navigator.share({ text: T.shareText(toName) + "\n" + link }).catch(() => {});
  $("edit").onclick = () => { $("send").classList.add("hidden"); $("write").classList.remove("hidden"); };
  paint();
}
function escapeHtml(s) { return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
function drawQr(text) {
  const q = new QRLib.QRCode(-1, QRLib.QRErrorCorrectLevel.L); q.addData(text); q.make();
  const n = q.getModuleCount(), m = 4, sc = 6, cv = $("qr"); cv.width = cv.height = (n + m * 2) * sc;
  const x = cv.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, cv.width, cv.height); x.fillStyle = "#000";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect((c + m) * sc, (r + m) * sc, sc, sc);
}
