<!-- 本档由 scripts/i18n.mjs 从繁体中文版自动转换，请改繁体原文后重跑，不要手改 -->

# 第 04 站｜管文献与引用：让书目自己排好

> 本页由[繁体中文原文](../../stages/04-manage-citations.md)以 OpenCC 自动转换，内容以繁体版为准。文中链接的研究者基地网站与手册为繁体中文。

> **这一站解决什么**：用书目管理工具收文献、做标注、在 Word 里插入引用，最后一哩不用熬夜排参考文献。
>
> **走完这一站，你能**：全部引用都来自书目管理工具，参考文献清单一键产生，格式符合系所或期刊规定。

[← 回到路线总览](../README.md#研究流程路线十站)

## 你可能正卡在这里

出自研究者基地的[论文卡关地图](https://researcher.tw/thesis-map/)。每一题都有不需要任何付费资源、今天就能做的第一步。

### 「怕 AI 给我查不到的文献，或把作者没说过的话写进论文。」

- **背后真正的问题**：把 AI 的输出当成文献本身，而不是待查证的线索。
- **今天先做一步**：AI 输出里凡是加了引号的句子，都贴回原文全文搜索；搜不到的，就不是原文。
- [在卡关地图看完整说明](https://researcher.tw/thesis-map/#fake-citation)

## 先读（全部免费）

- 📄 [别再让文献淹没你：Zotero 入门](https://researcher.tw/articles/zotero-beginner-guide/)
- 📄 [Zotero MCP 完整教学](https://researcher.tw/articles/zotero-mcp-guide/)
- 📄 [注脚对到眼睛快瞎掉？](https://researcher.tw/articles/thesis-citation-workflow/)
- 📄 [APA、MLA 论文格式不用背](https://researcher.tw/articles/apa-mla-citation-tools/)
- 🖥️ 教学演示文稿：[PaperBrain 论文脑](https://deck.researcher.tw/decks/paperbrain/)

## 用得上的工具

### 外部工具：管文献与引用（9 项）

书目管理决定你在写作最后一哩路要不要熬夜排参考文献，也决定你引到的东西是不是真的存在。

可筛选免费、开源、中文的在线版：[研究者基地资源库](https://researcher.tw/resources/#stage-manage-citations)

#### [Zotero](https://www.zotero.org/)

- **做什么**：文献管理的开源预设选择
- **什么时候用**：第一次创建自己的文献库，或想摆脱手动排参考文献
- **价格**：免费＋付费｜开源、中文界面、可脱机
- **提醒**：浏览器一键截取书目与全文附件，写作时在 Word 或 Google Docs 直接插入引用并自动产生参考文献。开源免费，数据可完整导出，不会被单一厂商绑死。
- **研究者基地相关文章**：[延伸阅读](https://researcher.tw/articles/zotero-beginner-guide/)、[延伸阅读](https://researcher.tw/articles/zotero-mcp-guide/)、[延伸阅读](https://researcher.tw/articles/research-hq-dashboard-build/)、[延伸阅读](https://researcher.tw/articles/publish-or-perish-guide/)、[延伸阅读](https://researcher.tw/articles/apa-mla-citation-tools/)、[延伸阅读](https://researcher.tw/articles/thesis-citation-workflow/)

#### [Zotero MCP](https://github.com/54yyyu/zotero-mcp)

- **做什么**：让 AI 助理直接读你的文献库
- **什么时候用**：想让 AI 针对自己的文献库回答问题，而不是去网络上乱查
- **价格**：免费｜开源、接 Zotero、AI 驱动
- **提醒**：把 Zotero 接上支持 MCP 的 AI 助理，用自然语言就能查找书目、读全文与整理标注，不必再一篇篇拷贝粘贴。安装需要打开 Zotero 的本机 API 开关。
- **研究者基地相关文章**：[延伸阅读](https://researcher.tw/articles/zotero-mcp-guide/)

#### [Mendeley](https://www.mendeley.com/)

- **做什么**：Elsevier 阵营的文献管理器
- **什么时候用**：实验室或研究团队需要共用一个文献库
- **价格**：免费＋付费
- **提醒**：书目管理搭配云端同步与 Word 引用插件，与 Scopus 及 ScienceDirect 的集成最顺。免费空间有限，实验室共用群组是它的长处。

#### [EndNote](https://endnote.com/)

- **做什么**：老牌商用书目管理软件
- **什么时候用**：系上或指导教授要求用它，或投稿期刊只给 EndNote 样式档
- **价格**：付费｜中文界面
- **提醒**：许多学校图书馆有机构授权，期刊投稿格式范本最齐全，部分出版社也只提供 EndNote 格式的样式档。界面较旧，但在特定学门仍是惯例。

#### [JabRef](https://www.jabref.org/)

- **做什么**：纯 BibTeX 的开源书目管理
- **什么时候用**：用 LaTeX 写论文，希望书目档能进 Git 版控
- **价格**：免费｜开源、可脱机
- **提醒**：直接操作 BibTeX 文件，与 LaTeX 写作流程天生兼容，数据格式透明可版控。开源、跨平台、完全免费。

#### [Scite](https://scite.ai/)

- **做什么**：看出引用是支持还是质疑
- **什么时候用**：想确认自己要引的那篇经典，后续有没有被推翻
- **价格**：付费｜AI 驱动、浏览器插件
- **提醒**：不只算被引次数，还判读每一笔引用是支持、反驳还是单纯提及。引用一篇高被引论文之前，先看看那些引用里有多少其实是在打脸它。

#### [Retraction Watch Database](https://retractiondatabase.org/)

- **做什么**：查一篇论文是否已被撤稿
- **什么时候用**：投稿前最后一轮检查参考文献的可靠性
- **价格**：免费
- **提醒**：全球撤稿论文的公开数据库，收录撤稿原因与时间。引用清单送出前扫一次，可以避免引到已经被撤下的研究这种致命错误。这份数据也由 Crossref 以 REST API 与 CSV 公开提供，可批量比对整份参考文献的 DOI。
- **研究者基地相关文章**：[延伸阅读](https://researcher.tw/articles/grad-students-use-ai/)

#### [Crossref](https://www.crossref.org/)

- **做什么**：DOI 的权威登录机构
- **什么时候用**：怀疑 AI 生成的参考文献有假，需要逐笔查证
- **价格**：免费｜开放 API
- **提醒**：期刊论文 DOI 的官方登录与查找来源，可用来逐笔验证书目是否真实存在。用 AI 整理过的参考文献，一定要拿这里对过一遍。
- **研究者基地相关文章**：[延伸阅读](https://researcher.tw/articles/grad-students-use-ai/)、[延伸阅读](https://researcher.tw/articles/ai-agent-literature-search/)

#### [Paperpile](https://paperpile.com/)

- **做什么**：长在 Google 文档里的书目管理
- **什么时候用**：论文用 Google 文档多人共写，不想在 Word 与书目软件之间搬来搬去
- **价格**：付费｜浏览器插件
- **提醒**：以 Chrome 插件与 Google 文档深度集成为主打的文献管理工具，插入引用与更新书目都在文档内完成。适合整个实验室都用 Google 文档协作的团队。

## AI 红线

🚫 书目字段由书目管理工具和原始出处决定，不让 AI 凭印象补作者、年份或页码。

完整说明见 [ETHICS.md](../ETHICS.md)。

## 动手试一次

从你已写好的段落里随机抽五个引用，逐一打开原文找到出处页。找不到的那几笔，就是今天要处理的事。

## 自我检查

- [ ] 论文里每一笔引用都对得到书目管理工具里的条目。
- [ ] 参考文献清单是工具产生的，不是手打或 AI 产生的。
- [ ] 随机抽五笔，回到原文确认被引用的说法真的出自那里。

## 想再走深一点（作者自制，付费）

以下是本 repo 维护者自己写的手册，和这一站的免费内容是同一套方法，只是步骤更完整、附实测纪录。不买也能走完这一站。

### 《AI Agent 与 skill 学术工作手册》

> AI 给的文献查不到、数字对不上，想让它实际动手又怕它乱改文件？

用 Claude Code 把研究工作交办给 AI Agent：先审查再安装 skill，每一笔书目都向 Crossref 核对，最后产出符合格式的 Word 档；AI 凭记忆说出的文献与数字，核对前一律不用。

- 七个模块、39 个步骤，从挑选与审查 skill、文献查证、论文与计划书撰写到送审 Word 档
- 附 3 支可安装的 skill：参考文献查证、台湾学术用语检查、送审 Word 档格式检查
- 交办说明单、文献查证纪录表、研究项目文件夹范本与三种 CLAUDE.md 规范档

实测：Claude 上六轮 207 次实测，以最后一版计 67 个测试中 62 个通过全部检查项目，没修好的地方与没实测的 8 条提示词都写在附录。

[看商品页与价格](https://go.vista.tw/product/sWNk6K1WX1SOSV73fQjB?utm_source=github&utm_medium=awesome-list&utm_campaign=handbooks-zhcn&utm_content=stage-04)

### 《AI 学术研究 Prompt 手册》

> 怕 AI 给你一篇查不到的文献，或把作者没说过的话写进论文？

30 条学术研究提示词，每条附使用情境与查核提醒，让 AI 出错时你找得到错在哪。

- 30 条提示词，涵盖找文献、读文献、写作与引用查核
- 每条附「AI 可能怎么出错、你该怎么核对」
- PDF 电子书，一年内免费更新

实测：7 篇论文、120 次实测修出来，没修好的地方写在书末。

[看商品页与价格](https://go.vista.tw/product/1GC8crW7CUCyMMKyFAC1?utm_source=github&utm_medium=awesome-list&utm_campaign=handbooks-zhcn&utm_content=stage-04)

---

[← 第 03 站｜读文献与笔记：读得懂、记得住、找得回](03-read-and-note.md)　｜　[第 05 站｜写文献回顾：从摘要串烧到有论点 →](05-literature-review.md)
