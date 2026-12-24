#!/usr/bin/env node
/**
 * 由 data/*.json 產生 stages/、roles/、RESOURCES.md、HANDBOOKS.md，
 * 並代換 README.md 裡 <!-- BEGIN:x --> 與 <!-- END:x --> 之間的區塊。
 *
 * 產生的檔案開頭有「自動產生」註記，NEVER 手改，改 data/ 後重跑：
 *   node scripts/build.mjs
 * 加 --check 只比對不寫入（CI 用），有差異時以非零狀態結束。
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const CHECK = process.argv.includes("--check");
const root = new URL("../", import.meta.url);
const read = (p) => JSON.parse(readFileSync(new URL(p, root), "utf8"));

const curated = read("data/curated.json");
const stagesMeta = read("data/research-stages.json");
const resources = read("data/resources.json");
const hb = read("data/handbooks.json");
const free = read("data/free-courses.json");
const tools = read("data/tools.json");
const learn = read("data/learn.json");
const map = read("data/thesis-map.json");

// 同步資料的措辭覆寫（見 curated.json 的 overrides）
const ov = curated.overrides ?? {};
// 研究者基地資源庫還沒收的自家頁面，寫在 curated.json 的 extraResources；同步資料已有同 id 時以同步資料為準
resources.push(...(curated.extraResources ?? []).filter((x) => !resources.some((r) => r.id === x.id)));
const applyOv = (list, key, table) => list.forEach((x) => Object.assign(x, table?.[x[key]] ?? {}));
applyOv(resources, "id", ov.resources);
applyOv(tools, "slug", ov.tools);
applyOv(free.courses, "title", ov.courses);
const isOwn = (r) => r.tags?.includes("自製工具");
const externalCount = resources.filter((r) => !isOwn(r)).length;

const SITE = "https://researcher.tw";
const DECK = "https://deck.researcher.tw";
const GEN = "<!-- 本檔由 scripts/build.mjs 自動產生，請改 data/ 後重跑，不要手改 -->";

const url = {
  article: (s) => `${SITE}/articles/${s}/`,
  tool: (s) => `${SITE}/tools/${s}/`,
  learn: (s) => `${SITE}/learn/${s}/`,
  deck: (s) => `${DECK}/decks/${s}/`,
  video: (id) => `https://www.youtube.com/watch?v=${id}`,
  symptom: (id) => `${SITE}/thesis-map/#${id}`,
  resStage: (slug) => `${SITE}/resources/#stage-${slug}`,
  // Portaly 訂單不記來源，靠 UTM 在 GA4 看是哪一站帶出去的
  product: (id, content) =>
    `https://go.vista.tw/product/${id}?utm_source=github&utm_medium=awesome-list&utm_campaign=handbooks&utm_content=${content}`,
};

const byKey = (arr, k) => Object.fromEntries(arr.map((x) => [x[k], x]));
const TOOLS = byKey(tools, "slug");
const LEARN = byKey(learn, "slug");
const SYM = byKey(map.symptoms, "id");
const COURSE = byKey(free.courses, "title");
const BOOK = byKey(hb.books, "key");
const STAGE_META = byKey(stagesMeta, "name");
const STAGES = curated.stages;
const fileOf = (s) => `stages/${s.no}-${s.slug}.md`;
const stageByNo = byKey(STAGES, "no");

const must = (obj, key, where) => {
  if (!obj[key]) throw new Error(`${where} 指到不存在的項目：${key}`);
  return obj[key];
};

const written = [];
function emit(path, body) {
  const target = new URL(path, root);
  const prev = existsSync(target) ? readFileSync(target, "utf8") : null;
  if (prev === body) return;
  written.push(path);
  if (!CHECK) writeFileSync(target, body);
}

/* ---------- 共用片段 ---------- */

const resourceEntry = (r) => {
  const tags = r.tags?.length ? `｜${r.tags.join("、")}` : "";
  const reads = (r.articles ?? []).map((s) => `[延伸閱讀](${url.article(s)})`).join("、");
  return [
    `#### ${isOwn(r) ? "🏠 " : ""}[${r.name}](${r.url})${isOwn(r) ? "（作者自製）" : ""}`,
    "",
    `- **做什麼**：${r.tagline}`,
    `- **什麼時候用**：${r.useCase}`,
    `- **價格**：${r.pricing}${tags}`,
    `- **提醒**：${r.note}`,
    reads ? `- **研究者基地相關文章**：${reads}` : null,
    "",
  ].filter((x) => x !== null).join("\n");
};

const handbookBlock = (key, content) => {
  const b = must(BOOK, key, "handbooks");
  return [
    `### 《${b.title}》`,
    "",
    `> ${b.pain}`,
    "",
    b.promise,
    "",
    ...b.points.map((p) => `- ${p}`),
    "",
    `實測：${b.proof}`,
    "",
    `[看商品頁與價格](${url.product(b.id, content)})`,
    "",
  ].join("\n");
};

/* ---------- 各站頁 ---------- */

STAGES.forEach((s, i) => {
  const prev = STAGES[i - 1];
  const next = STAGES[i + 1];
  const L = [GEN, "", `# 第 ${s.no} 站｜${s.title}`, ""];
  L.push(`> **這一站解決什麼**：${s.solves}`, ">", `> **走完這一站，你能**：${s.outcome}`, "");
  L.push(`[← 回到路線總覽](../README.md#研究流程路線十站)`, "");

  if (s.symptoms.length) {
    L.push("## 你可能正卡在這裡", "");
    L.push("出自研究者基地的[論文卡關地圖](https://researcher.tw/thesis-map/)。每一題都有不需要任何付費資源、今天就能做的第一步。", "");
    for (const id of s.symptoms) {
      const y = must(SYM, id, `${s.no} symptoms`);
      L.push(`### 「${y.says.replace(/「/g, "『").replace(/」/g, "』")}」`, "", `- **背後真正的問題**：${y.stuck}`, `- **今天先做一步**：${y.firstStep}`, `- [在卡關地圖看完整說明](${url.symptom(id)})`, "");
    }
  }

  L.push("## 先讀（全部免費）", "");
  for (const [slug, title] of s.articles) L.push(`- 📄 [${title}](${url.article(slug)})`);
  for (const slug of s.learn) {
    const u = must(LEARN, slug, `${s.no} learn`);
    L.push(`- 🧭 互動學習單元：[${u.title}](${url.learn(slug)})：${u.tagline}，${u.stops} 站，手機可用`);
  }
  for (const t of s.courses) {
    const c = must(COURSE, t, `${s.no} courses`);
    L.push(`- 🎓 免費線上課〈${c.title}〉（${c.meta.replace(/^第.課　/, "")}）：[開始上課](${c.href})。${c.desc}`);
  }
  for (const [id, title] of s.videos) L.push(`- 🎬 影片：[${title}](${url.video(id)})`);
  for (const [slug, title] of s.decks) L.push(`- 🖥️ 教學簡報：[${title}](${url.deck(slug)})`);
  L.push("");

  const ownTools = s.tools.map((t) => must(TOOLS, t, `${s.no} tools`));
  const skip = new Set(s.excludeResources ?? []);
  const ext = s.resourceStages.flatMap((name) => resources.filter((r) => r.stage === name && !skip.has(r.id)));
  const groups = (s.extraGroups ?? []).map((g) => ({ ...g, list: g.ids.map((id) => must(byKey(resources, "id"), id, `${s.no} extraGroups`)) }));
  if (ownTools.length || ext.length || groups.length) L.push("## 用得上的工具", "");
  if (ownTools.length) {
    L.push("### 研究者基地自製的免費小工具", "", "在瀏覽器裡執行，不用註冊。（作者自製）", "");
    for (const t of ownTools) L.push(`- 🏠 [${t.name}](${url.tool(t.slug)})：${t.tagline}。${t.desc}`);
    L.push("");
  }
  for (const name of s.resourceStages) {
    const meta = must(STAGE_META, name, `${s.no} resourceStages`);
    const list = resources.filter((r) => r.stage === name && !skip.has(r.id));
    L.push(`### 外部工具：${name}（${list.length} 項）`, "", meta.intro, "", `可篩選免費、開源、中文的線上版：[研究者基地資源庫](${url.resStage(meta.slug)})`, "");
    for (const r of list) L.push(resourceEntry(r));
  }
  for (const g of groups) {
    L.push(`### 外部工具：${g.title}（${g.list.length} 項）`, "", g.intro, "");
    for (const r of g.list) L.push(resourceEntry(r));
  }

  L.push("## AI 紅線", "", `🚫 ${s.redline}`, "", "完整說明見 [ETHICS.md](../ETHICS.md)。", "");
  L.push("## 動手試一次", "", s.tryIt, "");
  L.push("## 自我檢查", "", ...s.selfCheck.map((c) => `- [ ] ${c}`), "");

  if (s.handbooks.length) {
    L.push("## 想再走深一點（作者自製，付費）", "");
    L.push("以下是本 repo 維護者自己寫的手冊，和這一站的免費內容是同一套方法，只是步驟更完整、附實測紀錄。不買也能走完這一站。", "");
    for (const k of s.handbooks) L.push(handbookBlock(k, `stage-${s.no}`));
  }

  const nav = [prev && `[← 第 ${prev.no} 站｜${prev.title}](${prev.no}-${prev.slug}.md)`, next && `[第 ${next.no} 站｜${next.title} →](${next.no}-${next.slug}.md)`].filter(Boolean);
  L.push("---", "", nav.join("　｜　"), "");
  emit(fileOf(s), L.join("\n"));
});

/* ---------- 身分路線 ---------- */

for (const r of curated.roles) {
  const L = [GEN, "", `# 給${r.title}的路線`, "", `**你可能是**：${r.who}`, "", `**重點**：${r.focus}`, "", `**從這裡開始**：${r.start}`, "", "## 建議順序", ""];
  r.path.forEach((no, i) => {
    const s = must(stageByNo, no, `role ${r.slug}`);
    L.push(`${i + 1}. [第 ${s.no} 站｜${s.title}](../${fileOf(s)})：${s.solves}`);
  });
  L.push("", "其他站不是不重要，而是可以等遇到了再回來看。", "", "[← 回到總覽](../README.md)", "");
  emit(`roles/${r.slug}.md`, L.join("\n"));
}

/* ---------- RESOURCES.md ---------- */

{
  const L = [GEN, "", "# 學術研究工具總表", ""];
  L.push(`依研究流程的 ${stagesMeta.length} 個階段整理 ${resources.length} 項工具，其中 ${externalCount} 項外部工具、${resources.length - externalCount} 項標示 🏠 的是本 repo 維護者自製的免費工具。收錄標準與更新原則見研究者基地的[內容方法](https://researcher.tw/methodology/)；線上版可以篩選免費、開源、中文：[研究者基地資源庫](https://researcher.tw/resources/)。`, "");
  L.push("> 列在這裡不代表推薦你全部用。每個階段挑一兩個順手的就夠了。所有 AI 工具都不是文獻資料庫，書目一律要自己查證。", "");
  L.push("## 目錄", "");
  for (const m of stagesMeta) L.push(`- [${m.name}](#${m.name.toLowerCase().replace(/\s/g, "-")})（${resources.filter((r) => r.stage === m.name).length} 項）`);
  L.push("");
  for (const m of stagesMeta) {
    const list = resources.filter((r) => r.stage === m.name);
    L.push(`## ${m.name}`, "", m.intro, "", "| 工具 | 做什麼 | 什麼時候用 | 價格 |", "|---|---|---|---|");
    for (const r of list) L.push(`| ${isOwn(r) ? "🏠 " : ""}[${r.name}](${r.url})${isOwn(r) ? "（作者自製）" : ""} | ${r.tagline} | ${r.useCase} | ${r.pricing} |`);
    L.push("", `每項的限制與提醒見[研究者基地資源庫](${url.resStage(m.slug)})。`, "");
  }
  emit("RESOURCES.md", L.join("\n"));
}

/* ---------- HANDBOOKS.md ---------- */

{
  const L = [GEN, "", "# 延伸：研究者手冊與課程（作者自製）", ""];
  L.push("> **利益揭露**：這一頁列的是本 repo 維護者 Vista（研究者基地站長）自己做的付費商品與課程。放在這裡，是因為它們和本 repo 的免費內容用的是同一套方法；不代表比其他資源好，也不是走完路線的必要條件。", "");
  L.push("## 這八本手冊的共同承諾", "", ...hb.promises.filter((p) => !p.includes("付款")).map((p) => `- ${p}`), "");
  L.push("價格以商品頁為準。全部手冊的介紹也可以在研究者基地的[手冊頁](https://researcher.tw/handbooks/)看。", "");
  L.push("## 八本手冊（依研究流程排序）", "");
  hb.books.forEach((b) => L.push(handbookBlock(b.key, "handbooks-page").replace(/^### /, `### ${b.stage}｜`)));
  L.push("## 合購與搭配工具", "");
  L.push(`### ${hb.bundle.title}`, "", hb.bundle.pitch, "", `[看合購頁](${url.product(hb.bundle.id, "handbooks-page")})`, "");
  L.push(`### 《${hb.calendar.title}》`, "", "不算在八本手冊裡，是搭配用的寫作日曆。", "", hb.calendar.pitch, "", `[看商品頁](${url.product(hb.calendar.id, "handbooks-page")})`, "");
  L.push("## 課程與工作坊", "");
  L.push(`- 🎓 **六堂免費線上課**：不需要帳號也不需要付費，共 ${free.courses.length} 堂。[完整大綱](${free.hub})`);
  for (const c of free.courses) L.push(`  - 〈${c.title}〉${c.meta.replace(/^第.課　/, "")}：[開始上課](${c.href})`);
  L.push("- 🧑‍🏫 **AI 賦能學術研究與寫作實戰工作坊**（實體，付費）：帶自己的題目與草稿到現場，走完一遍 Agent 工作流。梯次與報名見 [課程介紹頁](https://researcher.tw/courses/ai-academic-workshop/)。");
  L.push("- 🏫 **邀約授課與演講**：給大學、研究機構與學術單位，主題與聯絡方式見 [服務頁](https://researcher.tw/services/)；實際講過的教學簡報在 [教學簡報庫](https://deck.researcher.tw/)。");
  L.push("", "[← 回到總覽](README.md)", "");
  emit("HANDBOOKS.md", L.join("\n"));
}

/* ---------- README 區塊 ---------- */

{
  const blocks = {
    tasks: ["| 你現在想…… | 從這一站開始 |", "|---|---|", ...curated.tasks.map(([t, no]) => { const s = must(stageByNo, no, "tasks"); return `| ${t} | [第 ${s.no} 站｜${s.title}](${fileOf(s)}) |`; })].join("\n"),
    stages: ["| 站 | 主題 | 走完你能 |", "|---|---|---|", ...STAGES.map((s) => `| ${s.no} | [${s.title}](${fileOf(s)}) | ${s.outcome} |`)].join("\n"),
    roles: curated.roles.map((r) => `- **[${r.title}](roles/${r.slug}.md)**：${r.focus}`).join("\n"),
    stats: `${STAGES.length} 站路線｜${externalCount} 項外部工具｜${tools.length} 支免費小工具｜${free.courses.length} 堂免費課｜${map.symptoms.length} 個卡關情境`,
  };
  const path = "README.md";
  let md = readFileSync(new URL(path, root), "utf8");
  for (const [k, v] of Object.entries(blocks)) {
    const re = new RegExp(`(<!-- BEGIN:${k} -->)[\\s\\S]*?(<!-- END:${k} -->)`);
    if (!re.test(md)) throw new Error(`README 缺少區塊 ${k}`);
    md = md.replace(re, `$1\n${v}\n$2`);
  }
  emit(path, md);
}

if (CHECK && written.length) {
  console.error("以下檔案和 data/ 不一致，請跑 node scripts/build.mjs：\n" + written.join("\n"));
  process.exit(1);
}
console.log(CHECK ? "一致" : `已更新 ${written.length} 個檔案`, written.join(" "));
