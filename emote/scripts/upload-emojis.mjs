#!/usr/bin/env node
// Upload assets/emojis to Discord as *application emojis* (max 2000 per app).
// No dependencies (Node 18+). Safe to re-run: emojis that already exist (same name) are skipped.
//
//   node scripts/upload-emojis.mjs              upload everything missing
//   node scripts/upload-emojis.mjs --dry-run    only check files, upload nothing
//   node scripts/upload-emojis.mjs --only a_    only names starting with a prefix
//   node scripts/upload-emojis.mjs --limit 50   stop after N uploads
//
// Token: DISCORD_TOKEN in the environment, emote/.env, or repo-root .env.
// Output: assets/emojis/emoji-ids.json  ->  { "i_settings": { id, animated, tag: "<:i_settings:ID>" }, ... }

import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const EMOJI_DIR = join(ROOT, "assets/emojis");
const OUT_FILE = join(EMOJI_DIR, "emoji-ids.json");
const API = process.env.DISCORD_API || "https://discord.com/api/v10";
const MAX_APP_EMOJIS = 2000;
const MAX_BYTES = 256 * 1024;
const NAME_RE = /^[A-Za-z0-9_]{2,32}$/;

// ---------- args & token ----------
const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const opt = (f) => (args.includes(f) ? args[args.indexOf(f) + 1] : undefined);
const DRY = flag("--dry-run");
const ONLY = opt("--only") || "";
const LIMIT = Number(opt("--limit") || Infinity);

function loadToken() {
  if (process.env.DISCORD_TOKEN) return process.env.DISCORD_TOKEN.trim();
  for (const envFile of [join(ROOT, ".env"), join(ROOT, "..", ".env")]) {
    if (existsSync(envFile)) {
      const m = readFileSync(envFile, "utf8").match(/^\s*DISCORD_TOKEN\s*=\s*["']?([^"'\r\n]+)/m);
      if (m) return m[1].trim();
    }
  }
  return null;
}

// ---------- HTTP with rate-limit handling ----------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let TOKEN;

async function api(method, path, body, attempt = 0) {
  const res = await fetch(API + path, {
    method,
    headers: { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  // proactive pacing: bucket empty -> wait until it resets
  if (res.headers.get("x-ratelimit-remaining") === "0") {
    await sleep(Number(res.headers.get("x-ratelimit-reset-after") || 1) * 1000 + 100);
  }
  if (res.status === 429) {
    const data = await res.json().catch(() => ({}));
    const wait = Number(data.retry_after ?? res.headers.get("retry-after") ?? 5);
    console.log(`  rate limited${data.global ? " (global)" : ""}: waiting ${wait.toFixed(1)}s`);
    await sleep(wait * 1000 + 250);
    return api(method, path, body, attempt);
  }
  if (res.status >= 500 && attempt < 4) {
    await sleep(2000 * (attempt + 1));
    return api(method, path, body, attempt + 1);
  }
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const err = new Error(`${method} ${path} -> ${res.status}: ${data?.message || text}`);
    err.status = res.status;
    err.code = data?.code;
    throw err;
  }
  return data;
}

// ---------- helpers ----------
const tag = (e) => `<${e.animated ? "a" : ""}:${e.name}:${e.id}>`;
const record = (map, e) => (map[e.name] = { id: e.id, animated: !!e.animated, tag: tag(e) });
const save = (map) =>
  writeFileSync(OUT_FILE, JSON.stringify(Object.fromEntries(Object.entries(map).sort()), null, 1));

function loadManifest() {
  const list = JSON.parse(readFileSync(join(EMOJI_DIR, "manifest.json"), "utf8"));
  const problems = [];
  for (const e of list) {
    const p = join(EMOJI_DIR, e.file);
    if (!existsSync(p)) problems.push(`${e.name}: file missing`);
    else if (statSync(p).size > MAX_BYTES) problems.push(`${e.name}: larger than 256 KiB`);
    if (!NAME_RE.test(e.name)) problems.push(`${e.name}: invalid name`);
  }
  return { list: list.filter((e) => e.name.startsWith(ONLY)), problems };
}

function dataUri(file) {
  const mime = { ".png": "image/png", ".gif": "image/gif", ".jpg": "image/jpeg", ".webp": "image/webp" }[
    extname(file).toLowerCase()
  ];
  return `data:${mime};base64,${readFileSync(join(EMOJI_DIR, file)).toString("base64")}`;
}

// ---------- main ----------
async function main() {
  const { list, problems } = loadManifest();
  if (problems.length) {
    console.error(`File check failed (${problems.length}):\n  ` + problems.slice(0, 20).join("\n  "));
    process.exit(1);
  }
  console.log(`Manifest OK: ${list.length} emojis${ONLY ? ` matching "${ONLY}"` : ""}.`);
  if (DRY) return console.log("Dry run: nothing uploaded.");

  TOKEN = loadToken();
  if (!TOKEN) {
    console.error("Missing DISCORD_TOKEN. Put it in .env (DISCORD_TOKEN=...) or the environment.");
    process.exit(1);
  }

  const app = await api("GET", "/applications/@me");
  console.log(`Application: ${app.name ?? ""} (${app.id})`);

  const existing = (await api("GET", `/applications/${app.id}/emojis`)).items ?? [];
  const map = {}; // rebuilt from Discord each run, so deleted emojis never linger
  const have = new Set();
  for (const e of existing) {
    record(map, e);
    have.add(e.name);
  }
  save(map);

  const todo = list.filter((e) => !have.has(e.name)).slice(0, LIMIT);
  console.log(`Already on Discord: ${existing.length}. To upload: ${todo.length}.`);
  if (existing.length + todo.length > MAX_APP_EMOJIS) {
    console.warn(`Warning: this would exceed ${MAX_APP_EMOJIS} app emojis; uploads stop when Discord refuses.`);
  }

  let ok = 0, failed = 0;
  const started = Date.now();
  for (const [i, e] of todo.entries()) {
    try {
      const created = await api("POST", `/applications/${app.id}/emojis`, { name: e.name, image: dataUri(e.file) });
      record(map, created);
      ok++;
      if (ok % 10 === 0 || i === todo.length - 1) save(map);
      const eta = ((Date.now() - started) / (i + 1)) * (todo.length - i - 1);
      console.log(`[${i + 1}/${todo.length}] ${e.name}  (eta ${Math.round(eta / 60000)} min)`);
    } catch (err) {
      failed++;
      console.error(`[${i + 1}/${todo.length}] ${e.name} FAILED: ${err.message}`);
      if (err.status === 401 || err.status === 403) break; // bad token / no access: stop
      if (err.code >= 30001 && err.code <= 30099) break; // "maximum number of ... reached"
    }
  }
  save(map);
  console.log(`Done. Uploaded ${ok}, failed ${failed}. IDs saved to ${OUT_FILE}`);
  if (failed) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
