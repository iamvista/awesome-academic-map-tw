#!/usr/bin/env node
/**
 * 從研究者基地（researcher.tw）的原始碼同步資料到 data/。
 *
 * 研究者基地的 src/data/*.ts 與 src/content/resources/resources.json 是單一資料來源，
 * 本 repo 的 data/*.json 只是快照，NEVER 手改 data/ 底下的同步檔，改了下次同步會被蓋掉。
 * 要更正內容，請改研究者基地的原始檔，再跑：
 *
 *   node scripts/sync-from-site.mjs <researcher-tw 原始碼路徑>
 *   node scripts/build.mjs
 *
 * 外部貢獻者不需要跑這支，直接開 issue 或改 data/curated.json 即可。
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createRequire } from "node:module";

const src = resolve(process.argv[2] ?? "../researcher-tw");
const require = createRequire(join(src, "package.json"));
const { createJiti } = require("jiti");
const jiti = createJiti(import.meta.url);
const load = (f) => jiti.import(join(src, "src/data", f));

const out = (name, data) => {
  writeFileSync(new URL(`../data/${name}`, import.meta.url), JSON.stringify(data, null, 2) + "\n");
  console.log(`data/${name}`, Array.isArray(data) ? data.length : Object.keys(data).length);
};

const resources = JSON.parse(readFileSync(join(src, "src/content/resources/resources.json"), "utf8"));
const { RESEARCH_STAGES } = await load("researchStages.ts");
const { HANDBOOKS, HANDBOOK_ORDER, HANDBOOK_BUNDLE, RESEARCH_CALENDAR, HANDBOOK_PROMISES } = await load("handbooks.ts");
const { FREE_COURSES, FREE_COURSE_HUB } = await load("freeCourses.ts");
const { TOOLS } = await load("tools.ts");
const { LEARN_UNITS } = await load("learn.ts");
const { MAP_STAGES, SYMPTOMS } = await load("thesisMap.ts");

out("research-stages.json", RESEARCH_STAGES);
out("resources.json", resources
  .sort((a, b) => a.order - b.order)
  .map(({ id, name, url, stage, tagline, note, useCase, pricing, tags, articles }) =>
    ({ id, name, url, stage, tagline, note, useCase, pricing, tags, articles })));
// 只取公開商品頁上看得到的欄位；價格刻意不同步，會隨創始名額變動，一律以商品頁為準
out("handbooks.json", {
  promises: HANDBOOK_PROMISES,
  books: HANDBOOK_ORDER.map((k) => {
    const { key, id, title, stage, pain, promise, points, proof } = HANDBOOKS[k];
    return { key, id, title, stage, pain, promise, points, proof };
  }),
  bundle: { id: HANDBOOK_BUNDLE.id, title: HANDBOOK_BUNDLE.title, pitch: HANDBOOK_BUNDLE.pitch },
  calendar: { id: RESEARCH_CALENDAR.id, title: RESEARCH_CALENDAR.title, pitch: RESEARCH_CALENDAR.pitch },
});
out("free-courses.json", { hub: FREE_COURSE_HUB, courses: FREE_COURSES.map(({ title, meta, desc, href }) => ({ title, meta, desc, href })) });
out("tools.json", TOOLS.map(({ slug, name, tagline, desc, stage }) => ({ slug, name, tagline, desc, stage })));
out("learn.json", LEARN_UNITS.map(({ slug, title, tagline, desc, stops }) => ({ slug, title, tagline, desc, stops })));
// 卡關地圖只取「研究生心裡那句話」與「今天先做一步」，提示詞與手冊條號不外流
out("thesis-map.json", {
  stages: MAP_STAGES.map(({ id, label }) => ({ id, label })),
  symptoms: SYMPTOMS.map(({ id, stage, says, stuck, firstStep }) => ({ id, stage, says, stuck, firstStep })),
});
