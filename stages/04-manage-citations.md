<!-- 本檔由 scripts/build.mjs 自動產生，請改 data/ 後重跑，不要手改 -->

# 第 04 站｜管文獻與引用：讓書目自己排好

> **這一站解決什麼**：用書目管理工具收文獻、做標註、在 Word 裡插入引用，最後一哩不用熬夜排參考文獻。
>
> **走完這一站，你能**：全部引用都來自書目管理工具，參考文獻清單一鍵產生，格式符合系所或期刊規定。

[← 回到路線總覽](../README.md#研究流程路線十站)

## 你可能正卡在這裡

出自研究者基地的[論文卡關地圖](https://researcher.tw/thesis-map/)。每一題都有不需要任何付費資源、今天就能做的第一步。

### 「怕 AI 給我查不到的文獻，或把作者沒說過的話寫進論文。」

- **背後真正的問題**：把 AI 的輸出當成文獻本身，而不是待查證的線索。
- **今天先做一步**：AI 輸出裡凡是加了引號的句子，都貼回原文全文搜尋；搜不到的，就不是原文。
- [在卡關地圖看完整說明](https://researcher.tw/thesis-map/#fake-citation)

## 先讀（全部免費）

- 📄 [別再讓文獻淹沒你：Zotero 入門](https://researcher.tw/articles/zotero-beginner-guide/)
- 📄 [Zotero MCP 完整教學](https://researcher.tw/articles/zotero-mcp-guide/)
- 📄 [註腳對到眼睛快瞎掉？](https://researcher.tw/articles/thesis-citation-workflow/)
- 📄 [APA、MLA 論文格式不用背](https://researcher.tw/articles/apa-mla-citation-tools/)
- 🖥️ 教學簡報：[PaperBrain 論文腦](https://deck.researcher.tw/decks/paperbrain/)

## 用得上的工具

### 外部工具：管文獻與引用（9 項）

書目管理決定你在寫作最後一哩路要不要熬夜排參考文獻，也決定你引到的東西是不是真的存在。

可篩選免費、開源、中文的線上版：[研究者基地資源庫](https://researcher.tw/resources/#stage-manage-citations)

#### [Zotero](https://www.zotero.org/)

- **做什麼**：文獻管理的開源預設選擇
- **什麼時候用**：第一次建立自己的文獻庫，或想擺脫手動排參考文獻
- **價格**：免費＋付費｜開源、中文介面、可離線
- **提醒**：瀏覽器一鍵擷取書目與全文附件，寫作時在 Word 或 Google Docs 直接插入引用並自動產生參考文獻。開源免費，資料可完整匯出，不會被單一廠商綁死。
- **研究者基地相關文章**：[延伸閱讀](https://researcher.tw/articles/zotero-beginner-guide/)、[延伸閱讀](https://researcher.tw/articles/zotero-mcp-guide/)、[延伸閱讀](https://researcher.tw/articles/research-hq-dashboard-build/)、[延伸閱讀](https://researcher.tw/articles/publish-or-perish-guide/)、[延伸閱讀](https://researcher.tw/articles/apa-mla-citation-tools/)、[延伸閱讀](https://researcher.tw/articles/thesis-citation-workflow/)

#### [Zotero MCP](https://github.com/54yyyu/zotero-mcp)

- **做什麼**：讓 AI 助理直接讀你的文獻庫
- **什麼時候用**：想讓 AI 針對自己的文獻庫回答問題，而不是去網路上亂查
- **價格**：免費｜開源、接 Zotero、AI 驅動
- **提醒**：把 Zotero 接上支援 MCP 的 AI 助理，用自然語言就能查詢書目、讀全文與整理標註，不必再一篇篇複製貼上。安裝需要開啟 Zotero 的本機 API 開關。
- **研究者基地相關文章**：[延伸閱讀](https://researcher.tw/articles/zotero-mcp-guide/)

#### [Mendeley](https://www.mendeley.com/)

- **做什麼**：Elsevier 陣營的文獻管理器
- **什麼時候用**：實驗室或研究團隊需要共用一個文獻庫
- **價格**：免費＋付費
- **提醒**：書目管理搭配雲端同步與 Word 引用外掛，與 Scopus 及 ScienceDirect 的整合最順。免費空間有限，實驗室共用群組是它的長處。

#### [EndNote](https://endnote.com/)

- **做什麼**：老牌商用書目管理軟體
- **什麼時候用**：系上或指導教授要求用它，或投稿期刊只給 EndNote 樣式檔
- **價格**：付費｜中文介面
- **提醒**：許多學校圖書館有機構授權，期刊投稿格式範本最齊全，部分出版社也只提供 EndNote 格式的樣式檔。介面較舊，但在特定學門仍是慣例。

#### [JabRef](https://www.jabref.org/)

- **做什麼**：純 BibTeX 的開源書目管理
- **什麼時候用**：用 LaTeX 寫論文，希望書目檔能進 Git 版控
- **價格**：免費｜開源、可離線
- **提醒**：直接操作 BibTeX 檔案，與 LaTeX 寫作流程天生相容，資料格式透明可版控。開源、跨平臺、完全免費。

#### [Scite](https://scite.ai/)

- **做什麼**：看出引用是支持還是質疑
- **什麼時候用**：想確認自己要引的那篇經典，後續有沒有被推翻
- **價格**：付費｜AI 驅動、瀏覽器外掛
- **提醒**：不只算被引次數，還判讀每一筆引用是支持、反駁還是單純提及。引用一篇高被引論文之前，先看看那些引用裡有多少其實是在打臉它。

#### [Retraction Watch Database](https://retractiondatabase.org/)

- **做什麼**：查一篇論文是否已被撤稿
- **什麼時候用**：投稿前最後一輪檢查參考文獻的可靠性
- **價格**：免費
- **提醒**：全球撤稿論文的公開資料庫，收錄撤稿原因與時間。引用清單送出前掃一次，可以避免引到已經被撤下的研究這種致命錯誤。這份資料也由 Crossref 以 REST API 與 CSV 公開提供，可批次比對整份參考文獻的 DOI。
- **研究者基地相關文章**：[延伸閱讀](https://researcher.tw/articles/grad-students-use-ai/)

#### [Crossref](https://www.crossref.org/)

- **做什麼**：DOI 的權威登錄機構
- **什麼時候用**：懷疑 AI 生成的參考文獻有假，需要逐筆查證
- **價格**：免費｜開放 API
- **提醒**：期刊論文 DOI 的官方登錄與查詢來源，可用來逐筆驗證書目是否真實存在。用 AI 整理過的參考文獻，一定要拿這裡對過一遍。
- **研究者基地相關文章**：[延伸閱讀](https://researcher.tw/articles/grad-students-use-ai/)、[延伸閱讀](https://researcher.tw/articles/ai-agent-literature-search/)

#### [Paperpile](https://paperpile.com/)

- **做什麼**：長在 Google 文件裡的書目管理
- **什麼時候用**：論文用 Google 文件多人共寫，不想在 Word 與書目軟體之間搬來搬去
- **價格**：付費｜瀏覽器外掛
- **提醒**：以 Chrome 外掛與 Google 文件深度整合為主打的文獻管理工具，插入引用與更新書目都在文件內完成。適合整個實驗室都用 Google 文件協作的團隊。

## AI 紅線

🚫 書目欄位由書目管理工具和原始出處決定，不讓 AI 憑印象補作者、年份或頁碼。

完整說明見 [ETHICS.md](../ETHICS.md)。

## 動手試一次

從你已寫好的段落裡隨機抽五個引用，逐一打開原文找到出處頁。找不到的那幾筆，就是今天要處理的事。

## 自我檢查

- [ ] 論文裡每一筆引用都對得到書目管理工具裡的條目。
- [ ] 參考文獻清單是工具產生的，不是手打或 AI 產生的。
- [ ] 隨機抽五筆，回到原文確認被引用的說法真的出自那裡。

## 想再走深一點（作者自製，付費）

以下是本 repo 維護者自己寫的手冊，和這一站的免費內容是同一套方法，只是步驟更完整、附實測紀錄。不買也能走完這一站。

### 《AI Agent 與 skill 學術工作手冊》

> AI 給的文獻查不到、數字對不上，想讓它實際動手又怕它亂改檔案？

用 Claude Code 把研究工作交辦給 AI Agent：先審查再安裝 skill，每一筆書目都向 Crossref 核對，最後產出符合格式的 Word 檔；AI 憑記憶說出的文獻與數字，核對前一律不用。

- 七個模組、39 個步驟，從挑選與審查 skill、文獻查證、論文與計畫書撰寫到送審 Word 檔
- 附 3 支可安裝的 skill：參考文獻查證、臺灣學術用語檢查、送審 Word 檔格式檢查
- 交辦說明單、文獻查證紀錄表、研究專案資料夾範本與三種 CLAUDE.md 規範檔

實測：Claude 上六輪 207 次實測，以最後一版計 67 個測試中 62 個通過全部檢查項目，沒修好的地方與沒實測的 8 條提示詞都寫在附錄。

[看商品頁與價格](https://go.vista.tw/product/sWNk6K1WX1SOSV73fQjB?utm_source=github&utm_medium=awesome-list&utm_campaign=handbooks&utm_content=stage-04)

### 《AI 學術研究 Prompt 手冊》

> 怕 AI 給你一篇查不到的文獻，或把作者沒說過的話寫進論文？

30 條學術研究提示詞，每條附使用情境與查核提醒，讓 AI 出錯時你找得到錯在哪。

- 30 條提示詞，涵蓋找文獻、讀文獻、寫作與引用查核
- 每條附「AI 可能怎麼出錯、你該怎麼核對」
- PDF 電子書，一年內免費更新

實測：7 篇論文、120 次實測修出來，沒修好的地方寫在書末。

[看商品頁與價格](https://go.vista.tw/product/1GC8crW7CUCyMMKyFAC1?utm_source=github&utm_medium=awesome-list&utm_campaign=handbooks&utm_content=stage-04)

---

[← 第 03 站｜讀文獻與筆記：讀得懂、記得住、找得回](03-read-and-note.md)　｜　[第 05 站｜寫文獻回顧：從摘要串燒到有論點 →](05-literature-review.md)
