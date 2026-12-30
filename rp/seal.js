// 쪽지 봉하기 v1 — 앱 core/Seal.kt 와 같은 규격(기획서 §3-2).
// ECDH P-256 임시 키 → HKDF-SHA256(salt 없음 · info "rp1") → AES-256-GCM(aad "rp1:"+판 id).
// 실어 보내는 것 = 머리 글자(z 압축 · p 압축 없음) + base64url(임시 공개키 65 ‖ iv 12 ‖ 암호문 ‖ 태그 16).
const te = new TextEncoder(), td = new TextDecoder();
export function b64u(bytes) {
  let s = ""; for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function unb64u(str) {
  const s = atob(str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}
async function pipe(bytes, stream) {
  const r = new Blob([bytes]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(r).arrayBuffer());
}
export const canCompress = () => typeof CompressionStream !== "undefined";
export async function aesKey(shared) {
  const ikm = await crypto.subtle.importKey("raw", shared, "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: new Uint8Array(0), info: te.encode("rp1") },
    ikm, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
/** note = {i,f,t,p,g,s,ts} · lockB64 = 판 자물쇠(65바이트 공개키 base64url) · board = 판 8자 */
export async function seal(note, lockB64, board, opts = {}) {
  const pub = await crypto.subtle.importKey("raw", unb64u(lockB64), { name: "ECDH", namedCurve: "P-256" }, false, []);
  const eph = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const shared = await crypto.subtle.deriveBits({ name: "ECDH", public: pub }, eph.privateKey, 256);
  const key = await aesKey(shared);
  let plain = te.encode(JSON.stringify(note)), head = "p";
  if (canCompress() && !opts.noCompress) { plain = await pipe(plain, new CompressionStream("deflate-raw")); head = "z"; }
  const iv = opts.iv || crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: te.encode("rp1:" + board) }, key, plain));
  const ephRaw = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey));
  const all = new Uint8Array(65 + 12 + ct.length); all.set(ephRaw, 0); all.set(iv, 65); all.set(ct, 77);
  return head + b64u(all);
}
/** 시험용(노드) — 앱이 하는 일을 웹 쪽에서도 해 보는 풀기 */
export async function open(code, privKey, board) {
  const head = code[0], raw = unb64u(code.slice(1));
  const eph = await crypto.subtle.importKey("raw", raw.slice(0, 65), { name: "ECDH", namedCurve: "P-256" }, false, []);
  const shared = await crypto.subtle.deriveBits({ name: "ECDH", public: eph }, privKey, 256);
  const key = await aesKey(shared);
  let plain = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: raw.slice(65, 77), additionalData: te.encode("rp1:" + board) }, key, raw.slice(77)));
  if (head === "z") plain = await pipe(plain, new DecompressionStream("deflate-raw"));
  return JSON.parse(td.decode(plain));
}
export function randomId() { return Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, "0")).join(""); }
export function parseHash(h) {
  const o = {}; (h || "").replace(/^#/, "").split("&").forEach((kv) => { const i = kv.indexOf("="); if (i > 0) o[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); });
  return o;
}
