#!/usr/bin/env node
/**
 * 多語版本維護。繁體中文（repo 根目錄）是唯一的原文。
 *
 *   node scripts/i18n.mjs            產生 zh-CN/（OpenCC 自動轉換），並驗證全部語言的連結與錨點
 *   node scripts/i18n.mjs --check    只比對不寫入（CI 用）：zh-CN 不一致、en/ja 缺檔或連結壞掉 → 非零結束；
 *                                    en/ja 的原文已改但譯文未更新 → 只列警告
 *   node scripts/i18n.mjs --stamp en [檔案…]   譯文更新完後，記下對應原文的雜湊（不給檔案就整個語言）
 *
 * en/、ja/ 是人工翻譯（可由 AI 起草、人審），i18n/manifest.json 記錄每份譯文對應的原文版本，
 * 原文一改，--check 就會列出哪些譯文過期。
 *
 * en/、ja/ 裡的研究者基地連結由本腳本依 data/translated-pages.json 改成同語言頁面
 * （該檔由 scripts/check-translations.mjs 實測產生，本腳本不連網）。
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, relative, posix } from "node:path";
import * as OpenCC from "opencc-js";

const root = new URL("../", import.meta.url).pathname;
const args = process.argv.slice(2);
const CHECK = args.includes("--check");
const abs = (p) => join(root, p);
const read = (p) => readFileSync(abs(p), "utf8");
const sha = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);

const SOURCES = [
  "README.md", "ETHICS.md", "CONTRIBUTING.md", "RESOURCES.md", "HANDBOOKS.md", "MAINTAINER.md",
  ...readdirSync(abs("stages")).filter((f) => f.endsWith(".md")).sort().map((f) => `stages/${f}`),
  ...readdirSync(abs("roles")).filter((f) => f.endsWith(".md")).sort().map((f) => `roles/${f}`),
];
const TRANSLATED = ["en", "ja"];
const LOCALES = ["zh-CN", ...TRANSLATED];
const LANG_LINKS = [["", "繁體中文"], ["zh-CN", "简体中文"], ["en", "English"], ["ja", "日本語"]];
const MANIFEST = "i18n/manifest.json";
const manifest = existsSync(abs(MANIFEST)) ? JSON.parse(read(MANIFEST)) : { en: {}, ja: {} };

/** 語言切換列：放在每個 README 的 <!-- BEGIN:lang --> 區塊 */
function langBar(locale) {
  const here = locale || "";
  return LANG_LINKS.map(([loc, label]) => {
    if (loc === here) return `**${label}**`;
    const target = here ? (loc ? `../${loc}/README.md` : "../README.md") : `${loc}/README.md`;
    return `[${label}](${target})`;
  }).join("｜");
}
const setLangBar = (md, locale) =>
  md.replace(/(<!-- BEGIN:lang -->)[\s\S]*?(<!-- END:lang -->)/, `$1\n${langBar(locale)}\n$2`);

/**
 * 譯文裡的相對連結照抄原文；若指向沒有翻譯的檔（LICENSE、CITATION.cff、data/…），
 * 在語言資料夾裡會找不到，改寫成指回根目錄。已經連得到的連結不動，所以重跑不會越改越深。
 */
function fixRootOnly(body, path, locale) {
  const out = `${locale}/${path}`;
  return body.replace(/\]\(([^)\s#]+)(#[^)\s]*)?\)/g, (m, p, hash = "") => {
    if (/^(https?:|mailto:)/.test(p)) return m;
    if (existsSync(abs(join(dirname(out), p)))) return m;
    const target = join(dirname(path), p);
    // 會被翻譯的檔一律留在語言資料夾內（譯文晚點才補上也一樣），只有不翻譯的檔才指回根目錄
    if (SOURCES.includes(target) || !existsSync(abs(target))) return m;
    return `](${relative(dirname(out), target)}${hash})`;
  });
}

/** 譯文裡連到根目錄其他原文頁的連結，改成同語言的譯文頁（指回自己原文的頁首說明與語言列不動） */
function fixLocaleLinks(body, path, locale) {
  const out = `${locale}/${path}`;
  return body.replace(/\]\(([^)\s#]+)(#[^)\s]*)?\)/g, (m, p, hash = "") => {
    if (/^(https?:|mailto:)/.test(p)) return m;
    const target = join(dirname(out), p);
    if (target === path || !SOURCES.includes(target)) return m;
    return `](${relative(dirname(out), `${locale}/${target}`)}${hash})`;
  });
}

/**
 * 研究者基地有同語言譯文的頁面，en/ja 連結改到 https://researcher.tw/<lang>/…，
 * 並拿掉緊貼在連結（或包住連結的粗斜體記號）後面的「只有中文」標記。
 * 名單外的連結不動；已改過的連結再跑一次不會變，所以可以重複執行。
 */
const TRANSLATED_PAGES = existsSync(abs("data/translated-pages.json")) ? JSON.parse(read("data/translated-pages.json")) : {};
const ZH_ONLY = { en: String.raw`(?: \*\(in Chinese\)\*| \(in Chinese\))`, ja: "（中国語・繁体字）" };
const SITE_LINK = (lang) => new RegExp(String.raw`\]\(https:\/\/researcher\.tw(\/(?!${lang}\/)[^)\s#?]*)?([?#][^)\s]*)?\)(\**)(${ZH_ONLY[lang]})?`, "g");
function localizeSiteLinks(body, lang) {
  const pages = new Set(TRANSLATED_PAGES[lang] || []);
  body = body.replace(SITE_LINK(lang), (m, p = "/", rest = "", stars) =>
    pages.has(p) ? `](https://researcher.tw/${lang}${p}${rest})${stars}` : m);
  // 表格或內文裡的裸網址（GitHub 會自動轉成連結）
  body = body.replace(new RegExp(String.raw`(^|[\s|：:（(])https:\/\/researcher\.tw(\/(?!${lang}\/)[^\s)|#?]*)`, "gm"), (m, pre, p) =>
    pre !== "(" && pages.has(p) ? `${pre}https://researcher.tw/${lang}${p}` : m);
  // 已經連到譯文頁、後面卻還留著「只有中文」標記的，也一併拿掉
  body = body.replace(new RegExp(String.raw`(\]\(https:\/\/researcher\.tw\/${lang}\/[^)\s]*\)\**)${ZH_ONLY[lang]}`, "g"), "$1");
  // 一行（一個段落或表格列）裡的外部連結全都是研究者基地譯文頁時，段尾或括號裡的「只有中文」標記也拿掉；
  // 行內還有其他外部連結（免費課、影片、簡報庫等仍是中文）就不動，交給譯者判斷
  return body.split("\n").map((line) => {
    const ext = [...line.matchAll(/\]\((https?:[^)\s]+)\)/g)].map((m) => m[1]);
    if (!ext.length || !ext.every((u) => u.startsWith(`https://researcher.tw/${lang}/`))) return line;
    return lang === "en"
      ? line.replace(/ \*\(in Chinese\)\*| \(in Chinese\)/g, "").replace(/, in Chinese\)/g, ")")
      : line.replace(/（(?:いずれも)?中国語・繁体字）/g, "").replace(/、中国語・繁体字）/g, "）");
  }).join("\n");
}

/* ---------- zh-CN：OpenCC 臺灣正體（含慣用詞）→ 簡體 ---------- */

const toCN = OpenCC.Converter({ from: "twp", to: "cn" });
const URL_RE = /\]\((https?:\/\/[^)\s]+)\)/g;

function convertCN(src, path) {
  // 網址不轉（OpenCC 會改到網址裡的中文），先抽出、轉完再放回
  const urls = [];
  let body = src.replace(URL_RE, (_, u) => `](\u0000${urls.push(u) - 1}\u0000)`);
  body = toCN(body).replace(/\u0000(\d+)\u0000/g, (_, i) => urls[+i]);
  body = body
    .replace(/<!-- 本[档檔]由 scripts\/build\.mjs[^>]*-->/, "<!-- 本档由 scripts/i18n.mjs 从繁体中文版自动转换，请改繁体原文后重跑，不要手改 -->")
    .replace(/utm_campaign=handbooks\b/g, "utm_campaign=handbooks-zhcn")
    .replace(/\[!\[[^\]]*\]\(https:\/\/img\.shields\.io\/badge\/語言-繁體中文-blue\.svg\)\]/, "[![语言：简体中文](https://img.shields.io/badge/语言-简体中文-blue.svg)]");
  const back = posix.relative(posix.dirname(`zh-CN/${path}`), path);
  const note = `> 本页由[繁体中文原文](${back})以 OpenCC 自动转换，内容以繁体版为准。文中链接的研究者基地网站与手册为繁体中文。`;
  body = body.replace(/^(# .+\n)/m, `$1\n${note}\n`);
  if (path === "README.md") body = setLangBar(body, "zh-CN");
  return fixRootOnly(body, path, "zh-CN");
}

/* ---------- 連結與錨點驗證（四個語言共用） ---------- */

// GitHub 標題錨點：小寫、去掉標點（保留字母、數字、底線、連字號、空白）、空白換連字號
const slug = (h) => h.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}_\- ]/gu, "").replace(/ /g, "-");
function anchorsOf(md) {
  const seen = {};
  const out = new Set();
  for (const m of md.matchAll(/^#{1,6} (.+)$/gm)) {
    const text = m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "");
    let s = slug(text);
    if (seen[s] !== undefined) s = `${s}-${++seen[s]}`;
    else seen[s] = 0;
    out.add(s);
  }
  return out;
}

function checkLinks(file, md, problems, source) {
  const dir = dirname(file);
  // 每份譯文頁首都要能連回自己的原文
  if (source && ![...md.matchAll(/\]\(([^)\s#]+)/g)].some((m) => join(dir, m[1]) === source))
    problems.push(`${file}：頁首沒有連回原文 ${source}`);
  for (const m of md.matchAll(/\]\(([^)\s]+)\)/g)) {
    const link = m[1];
    // 連到研究者基地的譯文頁，必須是 check-translations.mjs 實測過存在的頁面
    const site = link.match(/^https:\/\/researcher\.tw\/(en|ja)(\/[^#?]*)/);
    if (site && !(TRANSLATED_PAGES[site[1]] || []).includes(site[2]))
      problems.push(`${file}：${link} 不在 data/translated-pages.json 的 ${site[1]} 名單，請先跑 node scripts/check-translations.mjs 確認譯文存在`);
    if (/^(https?:|mailto:)/.test(link)) continue;
    const [p, hash] = link.split("#");
    const target = p ? join(dir, p) : file;
    // 譯文只能連回自己對應的原文（頁首說明與語言列），其他頁要連同語言的譯文
    if (source && target !== source && SOURCES.includes(target)) problems.push(`${file}：連到根目錄的原文頁 ${link}，應連同語言的譯文`);
    if (!existsSync(abs(target))) { problems.push(`${file}：連到不存在的檔案 ${link}`); continue; }
    if (hash && target.endsWith(".md")) {
      const set = anchorsOf(target === file ? md : read(target));
      if (!set.has(decodeURIComponent(hash).toLowerCase())) problems.push(`${file}：錨點不存在 ${link}`);
    }
  }
}

/* ---------- 主流程 ---------- */

const problems = [];
const stale = [];
const changed = [];

// 原文 README 自己的語言列
{
  const md = read("README.md");
  if (!md.includes("<!-- BEGIN:lang -->")) problems.push("README.md 缺少 <!-- BEGIN:lang --> 區塊");
  const next = setLangBar(md, "");
  if (next !== md) { changed.push("README.md"); if (!CHECK) writeFileSync(abs("README.md"), next); }
}

if (args[0] === "--stamp") {
  const lang = args[1];
  if (!TRANSLATED.includes(lang)) throw new Error(`--stamp 只接受 ${TRANSLATED.join("、")}`);
  const files = args.slice(2).length ? args.slice(2) : SOURCES;
  manifest[lang] ??= {};
  for (const f of files) {
    if (!SOURCES.includes(f)) throw new Error(`不是原文檔：${f}`);
    if (!existsSync(abs(`${lang}/${f}`))) throw new Error(`還沒有譯文：${lang}/${f}`);
    manifest[lang][f] = sha(read(f));
  }
  mkdirSync(abs("i18n"), { recursive: true });
  writeFileSync(abs(MANIFEST), JSON.stringify(manifest, null, 2) + "\n");
  console.log(`已記錄 ${lang} ${files.length} 份譯文對應的原文版本`);
  process.exit(0);
}

for (const f of SOURCES) {
  const src = read(f);
  // zh-CN
  const out = `zh-CN/${f}`;
  const body = convertCN(src, f);
  const prev = existsSync(abs(out)) ? read(out) : null;
  if (prev !== body) {
    changed.push(out);
    if (!CHECK) { mkdirSync(dirname(abs(out)), { recursive: true }); writeFileSync(abs(out), body); }
  }
  // en / ja
  for (const lang of TRANSLATED) {
    const t = `${lang}/${f}`;
    if (!existsSync(abs(t))) problems.push(`缺譯文：${t}`);
    else if (manifest[lang]?.[f] !== sha(src)) stale.push(t);
  }
}

// en/ja：語言列與指回根目錄的連結由腳本維護，其餘內容是人工譯文
for (const lang of TRANSLATED) for (const f of SOURCES) {
  const t = `${lang}/${f}`;
  if (!existsSync(abs(t))) continue;
  const cur = read(t);
  let next = localizeSiteLinks(fixRootOnly(fixLocaleLinks(cur, f, lang), f, lang), lang);
  if (f === "README.md") next = setLangBar(next, lang);
  if (next !== cur) { changed.push(t); if (!CHECK) writeFileSync(abs(t), next); }
}

// 連結驗證在寫入之後做，才看得到新產生的檔
for (const f of SOURCES) {
  for (const loc of ["", ...LOCALES]) {
    const file = loc ? `${loc}/${f}` : f;
    if (existsSync(abs(file))) checkLinks(file, read(file), problems, loc ? f : null);
  }
}

if (stale.length) console.warn(`⚠ 以下譯文對應的原文已更新，譯文待同步（不擋 CI）：\n  ${stale.join("\n  ")}`);
if (CHECK && changed.length) problems.unshift(`以下檔案和原文不一致，請跑 node scripts/i18n.mjs：${changed.join("、")}`);
if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  process.exit(1);
}
console.log(CHECK ? "多語版本一致" : `已更新 ${changed.length} 個檔案`);
