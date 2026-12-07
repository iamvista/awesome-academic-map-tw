<!-- Translated from stages/04-manage-citations.md (Traditional Chinese). Edit the Chinese source first, then update this file and run: node scripts/i18n.mjs --stamp en stages/04-manage-citations.md -->

# Stage 04 · Managing References and Citations: Let the Bibliography Build Itself

> This is an English translation of the [Traditional Chinese original](../../stages/04-manage-citations.md). The map was written for graduate students and researchers in Taiwan; most linked articles, free courses, tools and handbooks are in Traditional Chinese.

> **What this stage solves**: Using a reference manager to collect literature, annotate it, and insert citations in Word, so that the last mile does not mean staying up all night formatting the reference list.
>
> **By the end of this stage, you can**: have every citation come from your reference manager, generate the reference list in one click, and match the format your department or journal requires.

[← Back to the route overview](../README.md#the-research-route-ten-stages)

## You might be stuck here

From the [Thesis Stuck-Point Map](https://researcher.tw/thesis-map/) (論文卡關地圖) on Researcher Base *(in Chinese)*. Every item comes with a first step you can take today that needs no paid resources.

### "I'm afraid AI will give me references I can't find, or put words in my thesis that the author never said."

- **What's really going on**: Treating the AI's output as the literature itself, rather than as leads that still need verifying.
- **One step for today**: Paste every quoted sentence in the AI's output back into the full text of the original and search for it. If it cannot be found, it is not from the original.
- [See the full explanation in the Stuck-Point Map](https://researcher.tw/thesis-map/#fake-citation) *(in Chinese)*

## Read first (all free)

- 📄 [Stop Drowning in Literature: Getting Started with Zotero](https://researcher.tw/articles/zotero-beginner-guide/) *(in Chinese)*
- 📄 [A Complete Guide to Zotero MCP](https://researcher.tw/articles/zotero-mcp-guide/) *(in Chinese)*
- 📄 [Checking Footnotes Until Your Eyes Give Out?](https://researcher.tw/articles/thesis-citation-workflow/) *(in Chinese)*
- 📄 [You Don't Have to Memorize APA and MLA Formats](https://researcher.tw/articles/apa-mla-citation-tools/) *(in Chinese)*
- 🖥️ Teaching slides: [PaperBrain](https://deck.researcher.tw/decks/paperbrain/) *(in Chinese)*

## Tools you can use

### External tools: Managing references and citations (9 items)

Your reference manager decides whether you stay up all night formatting the reference list in the last stretch of writing, and whether the things you cite actually exist.

Filterable online version (free, open-source, Chinese-language): [Researcher Base Resource Library](https://researcher.tw/resources/#stage-manage-citations) *(in Chinese)*

#### [Zotero](https://www.zotero.org/)

- **What it does**: The open-source default choice for reference management
- **When to use it**: You are building your own library for the first time, or want to stop formatting references by hand
- **Pricing**: Free + paid | Open-source, Chinese interface, works offline
- **Caveats**: Capture bibliographic data and full-text attachments from the browser in one click, then insert citations directly in Word or Google Docs while you write and generate the reference list automatically. It is free and open-source, and your data can be fully exported, so you are not locked in to a single vendor.
- **Related Researcher Base articles**: [Further reading](https://researcher.tw/articles/zotero-beginner-guide/), [Further reading](https://researcher.tw/articles/zotero-mcp-guide/), [Further reading](https://researcher.tw/articles/research-hq-dashboard-build/), [Further reading](https://researcher.tw/articles/publish-or-perish-guide/), [Further reading](https://researcher.tw/articles/apa-mla-citation-tools/), [Further reading](https://researcher.tw/articles/thesis-citation-workflow/) *(in Chinese)*

#### [Zotero MCP](https://github.com/54yyyu/zotero-mcp)

- **What it does**: Lets an AI assistant read your library directly
- **When to use it**: You want the AI to answer questions about your own library, rather than searching the web at random
- **Pricing**: Free | Open-source, connects to Zotero, AI-powered
- **Caveats**: Connects Zotero to an AI assistant that supports MCP, so you can query bibliographic data, read full text and organize annotations in natural language, without copying and pasting paper by paper. Installation requires turning on Zotero's local API switch.
- **Related Researcher Base articles**: [Further reading](https://researcher.tw/articles/zotero-mcp-guide/) *(in Chinese)*

#### [Mendeley](https://www.mendeley.com/)

- **What it does**: Elsevier's reference manager
- **When to use it**: A lab or research team needs to share one library
- **Pricing**: Free + paid
- **Caveats**: Reference management with cloud sync and a Word citation plug-in; it integrates most smoothly with Scopus and ScienceDirect. Free storage is limited, and shared lab groups are its strength.

#### [EndNote](https://endnote.com/)

- **What it does**: The long-established commercial reference manager
- **When to use it**: Your department or advisor requires it, or the journal you are submitting to provides its style file only for EndNote
- **Pricing**: Paid | Chinese interface
- **Caveats**: Many university libraries hold institutional licenses, it has the most complete set of journal submission format templates, and some publishers provide style files only in EndNote format. The interface is dated, but it remains the convention in certain disciplines.

#### [JabRef](https://www.jabref.org/)

- **What it does**: Open-source reference management built purely on BibTeX
- **When to use it**: You write your thesis in LaTeX and want your bibliography file under Git version control
- **Pricing**: Free | Open-source, works offline
- **Caveats**: Works directly on BibTeX files, so it fits naturally into a LaTeX writing workflow, and the data format is transparent and versionable. Open-source, cross-platform and completely free.

#### [Scite](https://scite.ai/)

- **What it does**: Shows whether citing papers support or dispute a study
- **When to use it**: You want to confirm whether a classic paper you plan to cite has since been overturned
- **Pricing**: Paid | AI-powered, browser extension
- **Caveats**: Goes beyond counting citations and classifies each one as supporting, contrasting or merely mentioning. Before you cite a highly cited paper, check how many of those citations are actually pushing back against it.

#### [Retraction Watch Database](https://retractiondatabase.org/)

- **What it does**: Checks whether a paper has been retracted
- **When to use it**: A final reliability check of your references before submission
- **Pricing**: Free
- **Caveats**: A public database of retracted papers worldwide, with the reasons and dates of retraction. Scan your reference list once before you send it out, to avoid the serious mistake of citing research that has already been withdrawn. The data are also openly available from Crossref through a REST API and a CSV file, so you can match the DOIs of a whole reference list in one batch.
- **Related Researcher Base articles**: [Further reading](https://researcher.tw/articles/grad-students-use-ai/) *(in Chinese)*

#### [Crossref](https://www.crossref.org/)

- **What it does**: The authoritative registration agency for DOIs
- **When to use it**: You suspect that AI-generated references include fake ones and need to verify them one by one
- **Pricing**: Free | Open API
- **Caveats**: The official registry and lookup source for journal article DOIs, which you can use to verify entry by entry whether a reference really exists. Any reference list that AI has helped organize must be checked against this.
- **Related Researcher Base articles**: [Further reading](https://researcher.tw/articles/grad-students-use-ai/), [Further reading](https://researcher.tw/articles/ai-agent-literature-search/) *(in Chinese)*

#### [Paperpile](https://paperpile.com/)

- **What it does**: Reference management that lives inside Google Docs
- **When to use it**: Several people co-write the thesis in Google Docs, and you do not want to shuttle between Word and a reference manager
- **Pricing**: Paid | Browser extension
- **Caveats**: A reference manager built around a Chrome extension and deep Google Docs integration: inserting citations and updating the bibliography are done inside the document. Suited to teams whose whole lab collaborates in Google Docs.

## AI red lines

🚫 Bibliographic fields are determined by your reference manager and the original source. Do not let AI fill in an author, year or page number from memory.

For the full explanation, see [ETHICS.md](../ETHICS.md).

## Try it once

Randomly pick five citations from paragraphs you have already written, and open each original to find the cited page. The ones you cannot find are today's work.

## Self-check

- [ ] Every citation in my thesis matches an entry in my reference manager.
- [ ] The reference list was generated by the tool, not typed by hand or generated by AI.
- [ ] I picked five at random and went back to the originals to confirm that the claim being cited really comes from there.

## Going deeper (by the maintainer, paid)

The handbooks below were written by this repo's maintainer. They teach the same methods as this stage's free content, with more complete steps and testing records. You can finish this stage without buying them. They are written in Traditional Chinese.

### *AI Agents and Skills for Academic Work* (《AI Agent 與 skill 學術工作手冊》)

> The references AI gives you cannot be found and the numbers do not add up; you want it to actually do the work, but fear it will mess up your files?

Use Claude Code to delegate research work to an AI agent: review a skill before installing it, check every bibliographic entry against Crossref, and finally produce a correctly formatted, review-ready Word file. References and numbers that AI recites from memory are never used until they have been checked.

- Seven modules and 39 steps, from choosing and reviewing skills, reference verification, and drafting papers and proposals, to a review-ready Word file
- Includes 3 installable skills: reference verification, a Taiwanese academic terminology check, and a format check for the review-ready Word file
- A delegation brief, a reference verification log, a research project folder template, and three kinds of CLAUDE.md rules files

Tested: six rounds and 207 test runs on Claude. Counting the final version, 62 of 67 tests passed all check items; what remains unfixed, and the 8 prompts that were not tested, are listed in the appendix.

[See the product page and pricing](https://go.vista.tw/product/sWNk6K1WX1SOSV73fQjB?utm_source=github&utm_medium=awesome-list&utm_campaign=handbooks-en&utm_content=stage-04)

### *AI Academic Research Prompt Handbook* (《AI 學術研究 Prompt 手冊》)

> Worried that AI will hand you a reference that can't be found, or put words into a paper that the author never said?

30 academic research prompts, each with a use case and a verification reminder, so that when AI makes a mistake you can find where it went wrong.

- 30 prompts, covering finding literature, reading literature, writing, and citation checking
- Each comes with "how AI might go wrong and how you should check"
- A PDF e-book, with free updates for one year

Tested: refined through 120 test runs on 7 papers; what remains unfixed is written at the end of the book.

[See the product page and pricing](https://go.vista.tw/product/1GC8crW7CUCyMMKyFAC1?utm_source=github&utm_medium=awesome-list&utm_campaign=handbooks-en&utm_content=stage-04)

---

[← Stage 03 · Reading and Note-Taking: Understand, Remember, Retrieve](03-read-and-note.md)　｜　[Stage 05 · Writing the Literature Review: From a Chain of Summaries to an Argument →](05-literature-review.md)
