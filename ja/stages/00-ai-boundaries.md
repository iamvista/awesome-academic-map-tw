<!-- stages/00-ai-boundaries.md（繁体字中国語）からの翻訳です。まず中国語の原文を修正し、この訳文を更新してから node scripts/i18n.mjs --stamp ja stages/00-ai-boundaries.md を実行してください。 -->

# ステージ 00｜準備編：研究における AI の境界線

> 本ページは[繁体字中国語の原文](../../stages/00-ai-boundaries.md)の日本語訳です。このマップは台湾の大学院生と研究者向けに作られており、研究者基地へのリンクは日本語版があるページでは日本語版につながり、無料講座やハンドブックなど（中国語・繁体字）と記したリンク先は繁体字中国語です。

> **このステージで解決すること**：AI を使い始める前に、何を任せてよく、何を必ず自分でやるべきかを知り、使った後にどう説明するかまで押さえます。
>
> **このステージを終えると**：学術界の三つのレッドラインを説明でき、自分の研究について「自分が主導」「AI が補助」「AI が代行」の境界線図を描けるようになります。

[← 研究プロセスの10ステージに戻る](../README.md#研究プロセスの10ステージ)

## まず読む（すべて無料）

- 📄 [大学院生が AI を使うとき、一線を越えないために](https://researcher.tw/ja/articles/grad-students-use-ai/)
- 📄 [博士の「P」は prompt ではない](https://researcher.tw/ja/articles/phd-not-prompt/)
- 📄 [AI で研究を進める前に通したい 7 つのチェック](https://researcher.tw/ja/articles/ai-research-seven-checks/)
- 📄 [AI エージェントはおしゃべりな ChatGPT ではない：仕事を任せる前に知っておきたい 5 つのこと](https://researcher.tw/ja/articles/ai-agent-research-delegation/)
- 📄 [論文の脚注に残った Gemini の共有リンク](https://researcher.tw/ja/articles/dont-copy-ai-citations/)
- 📄 [論文の冒頭に消し忘れた ChatGPT の前置き](https://researcher.tw/ja/articles/chatgpt-intro-retracted-paper/)
- 📄 [2027 年の大学院生のための AI 研究オペレーティングシステム](https://researcher.tw/ja/articles/ai-research-os/)
- 📄 [大学院生のための 3 人の AI 研究アシスタント：Claude Duet、Muse、ChatGPT Dots で論文を読み、研究を進める](https://researcher.tw/ja/articles/duet-muse-dots-research-assistants/)
- 📄 [大学院生と大学教員のための AI 研究活用：チャットから「任せる」仕事へ](https://researcher.tw/ja/articles/ai-agent-for-researchers/)
- 🧭 インタラクティブ学習ユニット：[博士の「P」は prompt ではない](https://researcher.tw/ja/learn/phd-not-prompt/)：大学院生は思考を AI に外注すべきではない、全 8 ステップ、スマートフォン対応
- 🎓 無料オンライン講座〈見分ける〉（分得清）（全 3 章・12 ユニット）：[受講する](https://share.minicoursegenerator.com/ai-38378725)。副操縦士と代筆の境界線をどこに引くか、学術界の三つのレッドライン、AI 利用の開示の書き方を扱います。6 問の状況判断インタラクティブ付きで、回答するとすぐに判断理由を確認できます。（中国語・繁体字）
- 🎬 動画：[大学院生が AI を使う前に通したい 7 つのチェック](https://www.youtube.com/watch?v=f8Fxn4p7Foc)（中国語・繁体字）
- 🖥️ 授業スライド：[博士の「P」は prompt ではない：大学院生の判断力を守る戦い](https://deck.researcher.tw/decks/phd-not-prompt/)（中国語・繁体字）
- 🖥️ 授業スライド：[「1 時間で論文を書き上げる」プロンプトの何が間違っているのか](https://deck.researcher.tw/decks/ai-academic-pitfalls/)（中国語・繁体字）

## 役立つツール

### 研究者基地制作の無料ミニツール

ブラウザ上で動作し、登録は不要です。（作者制作）

- 🏠 [AI 協働の境界カード](https://researcher.tw/ja/tools/ai-boundary/)（AI 協作界線卡）：自主性指数を算出します。研究の 8 つの局面を洗い出し、「自分が主導／AI が補助／AI が代行」のスペクトル上に自分の位置を定め、AI に任せてはならない学術倫理上のレッドラインがどれかも示します。

### 外部ツール：汎用 AI アシスタント（5 件）

ステージを問わず使える対話型アシスタントです。推敲や言い換えは得意ですが、いずれも文献データベースではないため、参考文献は必ず自分で確認してください。

無料・オープンソース・中国語対応で絞り込めるオンライン版：[研究者基地リソースライブラリ](https://researcher.tw/ja/resources/#stage-ai-assistants)

#### [Claude](https://claude.ai/)

- **できること**：長い文脈の把握と論証の推敲に強い
- **使いどころ**：初稿を書き終え、論理の途切れている箇所を指摘してほしいとき
- **料金**：無料＋有料｜AI 搭載、中国語 UI 対応
- **注意点**：コンテキストウィンドウが大きく、1 章分の草稿をまとめて渡して構成の見直しや論証の推敲ができます。中国語の表現も自然で、厳しい査読者の役を演じて論述の穴を指摘させることもできます。文献の真偽は確認してくれないため、参考文献は必ず自分で照合してください。
- **研究者基地の関連記事**：[関連記事](https://researcher.tw/ja/articles/ai-academic-research-copilot-system/)、[関連記事](https://researcher.tw/ja/articles/research-prompt-scaffold/)

#### [ChatGPT](https://chatgpt.com/)

- **できること**：最も汎用性の高い AI 対話アシスタント
- **使いどころ**：タイトルの修正からプログラミングまで、何でも相談できる汎用アシスタントがほしいとき
- **料金**：無料＋有料｜AI 搭載、中国語 UI 対応
- **注意点**：言い換え、翻訳、ブレインストーミング、プログラミング支援のいずれもこなし、エコシステムとプラグインも最も充実しています。ただし文献データベースではありません。参考文献のリストを作らせると、存在しない文献を生成しやすい点に注意してください。
- **研究者基地の関連記事**：[関連記事](https://researcher.tw/ja/articles/ai-agent-literature-search/)、[関連記事](https://researcher.tw/ja/articles/research-prompt-scaffold/)

#### [Gemini](https://gemini.google.com/)

- **できること**：Google のサービスと連携するアシスタント
- **使いどころ**：研究資料を Google ドライブに置いていて、AI に直接読ませたいとき
- **料金**：無料＋有料｜AI 搭載、中国語 UI 対応
- **注意点**：Google ドキュメント、ドライブ、検索と深く統合されており、長文ドキュメントやマルチモーダルな資料の処理に強みがあります。Deep Research モードでは、出典付きの調査レポートを作成できます。

#### [Claude Code](https://claude.com/product/claude-code)

- **できること**：自ら手を動かすターミナル型の AI エージェント
- **使いどころ**：繰り返しのデータ整理や図表作成を、ワンクリックで再実行できるワークフローにしたいとき
- **料金**：有料｜AI 搭載
- **注意点**：回答するだけでなく、ファイルの読み書き、プログラムの実行、外部サービスの呼び出しまで行い、研究プロセスを繰り返し実行できるパイプラインとして自動化できます。学習曲線はやや急ですが、対話型ツールより上限は明らかに高くなります。
- **研究者基地の関連記事**：[関連記事](https://researcher.tw/ja/articles/paper-academic-poster-skill/)、[関連記事](https://researcher.tw/ja/articles/research-hq-dashboard-build/)

#### [Perplexity](https://www.perplexity.ai/)

- **できること**：すべての文に出典が付く AI 検索
- **使いどころ**：見慣れない概念をすばやく理解したい、しかも出典を確認したいとき
- **料金**：無料＋有料｜AI 搭載、中国語 UI 対応
- **注意点**：回答と同時に引用元の URL が示されるため、その場で原典を確認できます。背景知識をざっと把握するのに向いていますが、正式な文献レビューでは学術データベースに戻る必要があります。

## AI のレッドライン

🚫 研究課題、解釈の判断、著者としての名義、引用の確認と確定。この 4 つは AI に任せてはいけません。

詳しくは [ETHICS.md](../ETHICS.md) をご覧ください。

## 実際にやってみる

AI 協働の境界カードを開き、いま取り組んでいる研究の 8 つの局面を、それぞれスペクトル上に置いてみてください。「AI が代行」に入った局面は、多くの場合、自分の手に取り戻す必要があります。それらを書き出して、来週、指導教員とどう調整するか相談しましょう。

## セルフチェック

- [ ] 今回 AI を使って何をしたかを説明でき、そのすべてについて記録を残している。
- [ ] 提出した文章のすべてについて、一字一句に責任を持てる。
- [ ] 所属する学科・研究科、投稿先の学術誌や学会の AI 利用に関する規定がどこに書かれているかを把握している。

---

[ステージ 01｜テーマ設定：思いつきを研究課題に変える →](01-topic.md)
