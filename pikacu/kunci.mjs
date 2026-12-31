// Mengunci dan membuka isi halaman. Isi asli dan kata sandi tidak pernah disimpan di repo.
//   KATA_SANDI=... node pikacu/kunci.mjs kunci <folder>   folder berisi isi.json dan foto/  ->  pikacu/isi.enc
//   KATA_SANDI=... node pikacu/kunci.mjs buka  <folder>   pikacu/isi.enc  ->  folder
import { webcrypto as w } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
const [, , aksi, dir] = process.argv, sandi = (process.env.KATA_SANDI || "").trim().toLowerCase();
const enc = path.join(import.meta.dirname, "isi.enc");
if (!sandi || !dir) throw new Error("butuh KATA_SANDI dan folder");
const kunci = async (salt) => w.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 1000000 },
  await w.subtle.importKey("raw", new TextEncoder().encode(sandi), "PBKDF2", false, ["deriveKey"]), { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
if (aksi === "kunci") {
  const isi = JSON.parse(fs.readFileSync(path.join(dir, "isi.json"), "utf8")), foto = {}, data = [];
  let at = 0;
  for (const n of new Set(JSON.stringify(isi).match(/foto\/[\w-]+\.\w+/g))) { const b = fs.readFileSync(path.join(dir, n)); foto[n] = [at, b.length]; at += b.length; data.push(b); }
  const kepala = Buffer.from(JSON.stringify({ isi, foto })), len = Buffer.alloc(4); len.writeUInt32BE(kepala.length);
  const salt = w.getRandomValues(new Uint8Array(16)), iv = w.getRandomValues(new Uint8Array(12));
  const out = await w.subtle.encrypt({ name: "AES-GCM", iv }, await kunci(salt), Buffer.concat([len, kepala, ...data]));
  fs.writeFileSync(enc, Buffer.concat([salt, iv, Buffer.from(out)])); console.log("terkunci:", Object.keys(foto).length, "foto,", Math.round(fs.statSync(enc).size / 1024), "KB");
} else {
  const f = fs.readFileSync(enc), p = Buffer.from(await w.subtle.decrypt({ name: "AES-GCM", iv: f.subarray(16, 28) }, await kunci(f.subarray(0, 16)), f.subarray(28)));
  const n = p.readUInt32BE(0), k = JSON.parse(p.subarray(4, 4 + n)); fs.mkdirSync(path.join(dir, "foto"), { recursive: true });
  fs.writeFileSync(path.join(dir, "isi.json"), JSON.stringify(k.isi, null, 1));
  for (const [x, [at, l]] of Object.entries(k.foto)) fs.writeFileSync(path.join(dir, x), p.subarray(4 + n + at, 4 + n + at + l));
  console.log("terbuka:", Object.keys(k.foto).length, "foto");
}
