#!/usr/bin/env node
/**
 * 檢查研究者基地（researcher.tw）哪些頁面有英文版、日文版，寫進 data/translated-pages.json。
 *
 *   node scripts/check-translations.mjs
 *
 * 會連網，只給維護者在新增或改動研究者基地連結後手動跑；build 與 i18n.mjs 只讀結果檔，不連網。
 * 收集範圍：繁中原文與英日譯文裡所有 researcher.tw 連結（去掉 /en、/ja 前綴與 #錨點）。
 * 判斷標準（逐頁實測，不靠網址規則推測）：https://researcher.tw/<lang>/<路徑> 回 200、
 * 轉址後仍在 /<lang>/ 底下、<html lang> 是該語言，連結裡用到的 #錨點在譯文頁也找得到。
 * 同時最多 8 條連線。
 *
 * i18n.mjs 依結果檔把 en/、ja/ 裡的研究者基地連結改成同語言頁面，並拿掉緊貼在後面的
 * *(in Chinese)*／（中国語・繁体字）標記；不在名單上的維持中文連結。
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const LANGS = ["en", "ja"];
const OUT = "data/translated-pages.json";
const CONCURRENCY = 8;

const mdFiles = (dir) => readdirSync(join(root, dir), { withFileTypes: true }).flatMap((d) =>
  d.isDirectory() ? (["node_modules", ".git", "zh-CN"].includes(d.name) ? [] : mdFiles(join(dir, d.name)))
  : d.name.endsWith(".md") ? [join(dir, d.name)] : []);

// 路徑 → 連結裡用到的錨點
const paths = new Map();
for (const f of mdFiles(".")) {
  for (const m of readFileSync(join(root, f), "utf8").matchAll(/\]\(https:\/\/researcher\.tw(\/[^)\s#?]*)?(?:\?[^)\s#]*)?(?:#([^)\s]+))?\)/g)) {
    const p = (m[1] || "/").replace(/^\/(en|ja)(?=\/)/, "");
    if (!paths.has(p)) paths.set(p, new Set());
    if (m[2]) paths.get(p).add(m[2]);
  }
  // 裸網址（GitHub 會自動轉成連結）
  for (const m of readFileSync(join(root, f), "utf8").matchAll(/(?:^|[\s|：:（])https:\/\/researcher\.tw(\/[^\s)|#?]*)/gm)) {
    const p = m[1].replace(/^\/(en|ja)(?=\/)/, "");
    if (!paths.has(p)) paths.set(p, new Set());
  }
}

const jobs = [...paths.keys()].sort().flatMap((p) => LANGS.map((lang) => ({ p, lang })));
const result = Object.fromEntries(LANGS.map((l) => [l, []]));
const missing = Object.fromEntries(LANGS.map((l) => [l, []]));
const failed = [];

async function probe({ p, lang }) {
  const url = `https://researcher.tw/${lang}${p}`;
  try {
    const r = await fetch(url, { redirect: "follow", headers: { "Cache-Control": "no-cache", "User-Agent": "awesome-academic-map-tw translation check" } });
    const html = r.status === 200 ? await r.text() : "";
    const htmlLang = ((html.match(/<html[^>]*\slang="([^"]+)"/i) || [])[1] || "").toLowerCase();
    const lostAnchors = [...paths.get(p)].filter((h) => !new RegExp(`\\sid=["']${h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`).test(html));
    if (r.status === 200 && r.url.startsWith(`https://researcher.tw/${lang}/`) && htmlLang.startsWith(lang) && !lostAnchors.length) result[lang].push(p);
    else if ([200, 404, 410].includes(r.status)) missing[lang].push(`${p}（${r.status}，${r.url}，lang=${htmlLang || "無"}${lostAnchors.length ? `，缺錨點 ${lostAnchors.join("、")}` : ""}）`);
    else failed.push(`${url}：HTTP ${r.status}`);
  } catch (e) {
    failed.push(`${url}：${e.message}`);
  }
}

const queue = [...jobs];
await Promise.all(Array.from({ length: CONCURRENCY }, async () => { while (queue.length) await probe(queue.shift()); }));

// 連線失敗或非預期狀態碼時不寫檔，避免把暫時連不上的頁面當成沒有譯文
if (failed.length) {
  console.error(`✗ 有 ${failed.length} 個頁面檢查失敗，未寫入 ${OUT}：\n  ${failed.join("\n  ")}`);
  process.exit(1);
}

const data = {
  _note: "由 scripts/check-translations.mjs 實測 researcher.tw 產生，不要手改。i18n.mjs 依此把 en/、ja/ 的研究者基地連結改成同語言頁面。",
  ...Object.fromEntries(LANGS.map((l) => [l, result[l].sort()])),
};
writeFileSync(join(root, OUT), JSON.stringify(data, null, 2) + "\n");
console.log(`已寫入 ${OUT}：檢查 ${paths.size} 個路徑，${LANGS.map((l) => `${l} 有譯文 ${result[l].length} 個`).join("、")}`);
for (const l of LANGS) if (missing[l].length) console.log(`${l} 沒有譯文，維持中文連結：\n  ${missing[l].join("\n  ")}`);
