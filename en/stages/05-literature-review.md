<!-- Translated from stages/05-literature-review.md (Traditional Chinese). Edit the Chinese source first, then update this file and run: node scripts/i18n.mjs --stamp en stages/05-literature-review.md -->

# Stage 05 · Writing the Literature Review: From a Chain of Summaries to an Argument

> This is an English translation of the [Traditional Chinese original](../../stages/05-literature-review.md). The map was written for graduate students and researchers in Taiwan; most linked articles, free courses, tools and handbooks are in Traditional Chinese.

> **What this stage solves**: Turning "A said this, B said that, C said something else" into a literature review that is organized around concepts, makes comparisons, and takes a position.
>
> **By the end of this stage, you can**: open every paragraph with a claim, compare agreement and disagreement within the paragraph, and state how the literature relates to your own study.

[← Back to the route overview](../README.md#the-research-route-ten-stages)

## You might be stuck here

From the [Thesis Stuck-Point Map](https://researcher.tw/thesis-map/) (論文卡關地圖) on Researcher Base *(in Chinese)*. Every item comes with a first step you can take today that needs no paid resources.

### "My literature review reads like one summary after another."

- **What's really going on**: The subject of each paragraph is a source, not a claim.
- **One step for today**: Rewrite the first sentence of each paragraph as your own claim, for example "Most studies support a relationship between X and Y, but the samples are concentrated in one group," and put the sources in parentheses as evidence.
- [See the full explanation in the Stuck-Point Map](https://researcher.tw/thesis-map/#summary-chain) *(in Chinese)*

### "I don't know how to divide the literature review into sections."

- **What's really going on**: The sections follow authors or years instead of the question you need to answer.
- **One step for today**: Sort what you have read into piles by the sub-question each source answers. Each pile is a candidate section. If something fits no pile, ask yourself whether you need it at all.
- [See the full explanation in the Stuck-Point Map](https://researcher.tw/thesis-map/#review-structure) *(in Chinese)*

## Read first (all free)

- 📄 [What Is a Literature Review Actually for?](https://researcher.tw/articles/literature-review-guide/) *(in Chinese)*
- 📄 [How Do You Say "Literature Review" in Chinese?](https://researcher.tw/articles/literature-review-chinese-terms/) *(in Chinese)*
- 📄 [A Brief Note on Literature Reviews: The Well-Digger's Three Springs](https://researcher.tw/articles/literature-review-well-parable/) *(in Chinese)*
- 📄 [Ten Claude Prompts for Literature Reviews](https://researcher.tw/articles/claude-literature-review-prompts/) *(in Chinese)*
- 🖥️ Teaching slides: [What Is a Literature Review Actually for?](https://deck.researcher.tw/decks/literature-review-guide/) *(in Chinese)*
- 🖥️ Teaching slides: [How Do You Say "Literature Review" in Chinese?](https://deck.researcher.tw/decks/literature-review-chinese-terms/) *(in Chinese)*

## Tools you can use

### Free tools built by Researcher Base

They run in your browser; no sign-up needed. (by the maintainer)

- 🏠 [Summary-Chain Detector](https://researcher.tw/tools/summary-chain/) (摘要串燒偵測): Finds paragraphs that are one summary after another so you can turn them into a literature review that compares sources. Paste in a passage of your literature review and it marks, sentence by sentence, which sentences merely paraphrase a single study and which compare or synthesize. It flags "A said, B said, C said" chains and paragraphs with no topic sentence, and suggests a direction for rewriting each paragraph. *(in Chinese)*

### External tools: Systematic reviews and screening (3 items)

You need these screening and collaboration platforms only when your literature is large enough that you must account for inclusion and exclusion by a formal procedure (systematic reviews, scoping reviews). A typical thesis literature review can do without them.

#### [Rayyan](https://www.rayyan.ai/)

- **What it does**: A screening workbench for systematic reviews
- **When to use it**: Two people need to screen thousands of records independently and then compare their decisions
- **Pricing**: Free + paid | Systematic review, AI-powered
- **Caveats**: A platform for title and abstract screening in systematic reviews, with support for blinded screening by multiple reviewers, conflict resolution and PRISMA flow data. The free tier is enough for a review at the scale of a degree thesis.

#### [ASReview](https://asreview.nl/)

- **What it does**: Uses active learning to prioritize records for screening
- **When to use it**: The number of records to screen is too large to scan by hand, and you do not want to upload your data to the cloud
- **Pricing**: Free | Open source, systematic review, works offline
- **Caveats**: An open-source screening tool developed at Utrecht University. After you label a few records, the algorithm moves the ones most likely to be relevant to the front. It can run entirely on your own machine, so your data never leaves your computer.

#### [Covidence](https://www.covidence.org/)

- **What it does**: A review platform in the Cochrane tradition
- **When to use it**: You are conducting a systematic review or meta-analysis that must follow Cochrane standards
- **Pricing**: Institutional license | Systematic review
- **Caveats**: A systematic review tool recommended by Cochrane, covering the whole workflow from deduplication and full-text screening to data extraction and risk-of-bias assessment. Many medical schools and nursing departments in Taiwan have institutional licenses, so ask your library first.

## AI red lines

🚫 Comparison and interpretation are your contribution. AI can point out which paragraph is a chain of summaries, but what these studies add up to is yours to write.

For the full explanation, see [ETHICS.md](../ETHICS.md).

## Try it once

Paste a passage of your literature review into the Summary-Chain Detector and see which sentences only paraphrase a single study. Pick one paragraph, write a topic sentence of your own and put it first, then reorganize the sentences that follow.

## Self-check

- [ ] The subject of each paragraph's first sentence is a concept or a claim, not an author's name.
- [ ] Every paragraph compares the similarities and differences of at least two studies.
- [ ] The last paragraph can state what existing research has not yet answered and what I will answer.

## Going deeper (by the maintainer, paid)

The handbook below was written by this repo's maintainer. It teaches the same methods as this stage's free content, with more complete steps and testing records. You can finish this stage without buying it. It is written in Traditional Chinese.

### *Gemini Notebook Research Workflow Handbook* (《Gemini Notebook 研究工作流手冊》)

> You have read 20 papers, and when you write the literature review you can still only summarize them one after another?

Use Gemini Notebook (formerly NotebookLM) to turn a whole batch of literature into a research notebook where you can cross-compare and find gaps.

- 8 workflows and 36 steps, from building the library and extraction to writing the literature review
- Every step comes with a prompt and a verification reminder
- A prompt library to copy from, a library-building checklist, and a literature matrix spreadsheet

Tested: four rounds and 112 test runs, with all 31 known limitations written out.

[See the product page and pricing](https://go.vista.tw/product/4ZwSxl00RxvUMUZULBvf?utm_source=github&utm_medium=awesome-list&utm_campaign=handbooks-en&utm_content=stage-05)

---

[← Stage 04 · Managing References and Citations: Let the Bibliography Build Itself](04-manage-citations.md)　｜　[Stage 06 · Research Design and Data Analysis: Aligning Questions, Data, and Analysis →](06-method-and-analysis.md)
