#!/usr/bin/env node
/**
 * 中文用字檢查：掃所有 .md 與 data/curated.json。
 * 失敗訊息用「期望 vs 實際」格式，CI 與本機共用。
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    if (f.startsWith(".") && f !== ".github" || ["node_modules", "zh-CN", "en", "ja"].includes(f)) continue;
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if ((/\.md$/.test(f) && f !== "glossary.md") || f === "curated.json") files.push(p); // 譯名表含日文「台」
  }
})(root);

const HAN = "\\p{Script=Han}";
const rules = [
  [/台(?!灣大學|大|北|中|南|東)/gu, "「臺」", "「台」"],
  [/批量/g, "「批次」", "「批量」"],
  [/(?<!—)—(?!—)/g, "冒號或全形標點", "單線 em dash「—」"],
  [new RegExp(`${HAN}[,:;?!](?![/\\d])`, "gu"), "全形標點", "中文後接半形標點"],
  [/幫你寫論文|一鍵生成論文|代寫論文(?!」)/g, "不使用代寫框架的說法", "代寫用語"],
];

let fail = 0;
for (const f of files) {
  const lines = readFileSync(f, "utf8").split("\n");
  lines.forEach((line, i) => {
    if (/^\s*(```|https?:)/.test(line)) return;
    for (const [re, want, got] of rules) {
      for (const m of line.matchAll(re)) {
        if (line[m.index - 1] === "「") continue; // 規則說明裡引用的範例字
        fail++;
        console.log(`${f.replace(root, "")}:${i + 1}　期望 ${want}，實際 ${got}：…${line.slice(Math.max(0, m.index - 12), m.index + 12)}…`);
      }
    }
  });
}
if (fail) { console.log(`\n共 ${fail} 處需要修正`); process.exit(1); }
console.log(`用字檢查通過（${files.length} 個檔案）`);
