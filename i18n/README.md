# 多語版本維護說明

| 語言 | 位置 | 產生方式 |
|---|---|---|
| 繁體中文（原文） | 根目錄 | `data/` 經 `scripts/build.mjs` 產生，加上手寫的 README、ETHICS、CONTRIBUTING |
| 简体中文 | `zh-CN/` | `scripts/i18n.mjs` 以 OpenCC（臺灣正體含慣用詞 → 簡體）自動轉換，**不要手改** |
| English | `en/` | 人工譯文（AI 起草、對照原文審過），譯名見 [glossary.md](glossary.md) |
| 日本語 | `ja/` | 同上 |

## 改了原文之後

```bash
npm ci                      # 第一次需要，安裝 opencc-js
node scripts/build.mjs      # 由 data/ 重產繁中檔
node scripts/i18n.mjs       # 重產 zh-CN/，並驗證四種語言的連結與錨點
```

`i18n.mjs` 會列出「原文已更新、譯文待同步」的 en／ja 檔。對照原文改好譯文後，記下它對應的原文版本：

```bash
node scripts/i18n.mjs --stamp en stages/02-find-literature.md
node scripts/i18n.mjs --stamp ja stages/02-find-literature.md
```

譯文過期只會在 CI 顯示警告，不會擋合併；缺譯文、連結或錨點壞掉、zh-CN 沒重產才會擋。

## 腳本替譯文維護的部分

- README 的語言切換列（`<!-- BEGIN:lang -->` 區塊）
- 指向 LICENSE、CITATION.cff 這類不翻譯檔案的連結，自動改成指回根目錄
- 譯文連到其他原文頁的連結，自動改成同語言的譯文頁

## 格式約定

- 站名：英文 `Stage 02 · Finding Literature: …`，日文 `ステージ 02｜文献を探す：…`
- 研究者基地的文章、課程、工具與手冊只有中文：英文標 *(in Chinese)*，日文標（中国語・繁体字）
- 商品連結的 `utm_campaign`：繁中 `handbooks`、簡體 `handbooks-zhcn`、英文 `handbooks-en`、日文 `handbooks-ja`
