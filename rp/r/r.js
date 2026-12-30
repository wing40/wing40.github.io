// 답장 링크가 열린 곳 — 글은 이 페이지가 읽지 못한다(받는 사람 폰의 열쇠로만 열린다). 앱으로 넘기기만 한다.
import { parseHash } from "../seal.js";
import { T } from "../i18n.js";
const $ = (id) => document.getElementById(id);
const h = parseHash(location.hash);
const ok = /^[A-Za-z0-9]{8}$/.test(h.b || "") && /^[zp][A-Za-z0-9_-]{120,}$/.test(h.c || "");
const android = /android/i.test(navigator.userAgent), ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
const store = "https://play.google.com/store/apps/details?id=com.thefacegood.rollingpaper";
function toast(t) { const e = $("toast"); e.textContent = t; e.style.display = "block"; clearTimeout(toast.t); toast.t = setTimeout(() => (e.style.display = "none"), 3600); }
$("only").innerHTML = ok ? T.rOnly : T.rBad;
$("add").textContent = T.rAdd; $("get").textContent = T.rGet; $("copy").textContent = T.rCopy;
$("android").textContent = ios ? T.rIos : T.rAndroid;
if (!ok) { $("add").classList.add("hidden"); $("copy").classList.add("hidden"); }
const q = "v=1&b=" + h.b + "&c=" + h.c;
$("add").href = android
  ? "intent://add?" + q + "#Intent;scheme=rollingpaper;package=com.thefacegood.rollingpaper;S.browser_fallback_url=" + encodeURIComponent(store) + ";end"
  : "rollingpaper://add?" + q;
$("copy").onclick = async () => {
  try { await navigator.clipboard.writeText(location.href); toast(T.rCopied); }
  catch (e) { $("codeBox").textContent = location.href; $("codeBox").classList.remove("hidden"); toast(T.rCopied); }
};
