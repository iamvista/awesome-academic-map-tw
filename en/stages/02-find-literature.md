<!-- Translated from stages/02-find-literature.md (Traditional Chinese). Edit the Chinese source first, then update this file and run: node scripts/i18n.mjs --stamp en stages/02-find-literature.md -->

# Stage 02 · Finding Literature: From Keywords to Citation Networks

> This is an English translation of the [Traditional Chinese original](../../stages/02-find-literature.md). The map was written for graduate students and researchers in Taiwan; most linked articles, free courses, tools and handbooks are in Traditional Chinese.

> **What this stage solves**: Breaking your research question into search strings, searching at least two kinds of sources, and then following the citation network to find the key nodes.
>
> **By the end of this stage, you can**: have a candidate bibliography in which every entry has been checked against its DOI or source, and for which you can say why each item was included.

[← Back to the route overview](../README.md#the-research-route-ten-stages)

## You might be stuck here

From the [Thesis Stuck-Point Map](https://researcher.tw/thesis-map/) (論文卡關地圖) on Researcher Base *(in Chinese)*. Every item comes with a first step you can take today that needs no paid resources.

### "My keyword search returns either tens of thousands of papers or none."

- **What's really going on**: Synonyms were not expanded, or too many conditions were stacked in at once.
- **One step for today**: Break your research question into two or three concepts and list Chinese and English synonyms for each. Use OR within a concept, and AND only between concepts.
- [See the full explanation in the Stuck-Point Map](https://researcher.tw/thesis-map/#search-keywords) *(in Chinese)*

## Read first (all free)

- 📄 [What Is "Literature"?](https://researcher.tw/articles/what-is-literature/) *(in Chinese)*
- 📄 [Finding Literature with AI: Stop Asking It for "Ten Papers"](https://researcher.tw/articles/ai-literature-exploration-five-steps/) *(in Chinese)*
- 📄 [Why You Should Use an AI Agent to Find Literature](https://researcher.tw/articles/ai-agent-literature-search/) *(in Chinese)*
- 📄 [How to Use Research Rabbit](https://researcher.tw/articles/research-rabbit-guide/) *(in Chinese)*
- 📄 [How to Use Publish or Perish](https://researcher.tw/articles/publish-or-perish-guide/) *(in Chinese)*
- 📄 [Should Graduate Students Buy or Borrow Academic Books?](https://researcher.tw/articles/buy-or-borrow-academic-books/) *(in Chinese)*
- 📄 [How I Let Muse Collect Journal Articles Every Day and File Them in Obsidian](https://researcher.tw/articles/daily-academic-papers-obsidian/) *(in Chinese)*
- 🎬 Video: [Finding Literature with AI: Stop Asking It for "Ten Papers"](https://www.youtube.com/watch?v=IC7ZZ9wDJu4) *(in Chinese)*
- 🖥️ Teaching slides: [What Is "Literature"?](https://deck.researcher.tw/decks/what-is-literature/) *(in Chinese)*
- 🖥️ Teaching slides: [Building a Literature Search Skill from Scratch](https://deck.researcher.tw/decks/lit-search-skill/) *(in Chinese)*

## Tools you can use

### External tools: Finding literature (21 items)

From a vague hunch to a defensible bibliography. A keyword search is only the starting point; the citation network is what shows you who the key nodes are.

Filterable online version (free, open-source, Chinese-language): [Researcher Base Resource Library](https://researcher.tw/resources/#stage-find-literature) *(in Chinese)*

#### [Google Scholar](https://scholar.google.com/)

- **What it does**: The broadest starting point for academic search
- **When to use it**: You are new to a topic and want to know first whether anyone has worked on it
- **Pricing**: Free | Chinese-language literature
- **Caveats**: The widest-coverage free academic search, including Chinese and English journals, theses and dissertations, book chapters and conference papers. The downside is its lenient inclusion criteria: predatory journals also appear in the results, so you have to judge the sources yourself.
- **Related Researcher Base articles**: [Further reading](https://researcher.tw/articles/publish-or-perish-guide/) *(in Chinese)*

#### [Semantic Scholar](https://www.semanticscholar.org/)

- **What it does**: A search engine that shows citation context
- **When to use it**: You want to see quickly who cites whom in a field and which papers are the key nodes
- **Pricing**: Free | Open API
- **Caveats**: Run by the Allen Institute for AI. Besides search, it offers citation graphs, influential-citation markers and TLDR summaries. Its open API makes it the data source behind many academic AI tools.
- **Related Researcher Base articles**: [Further reading](https://researcher.tw/articles/ai-agent-literature-search/) *(in Chinese)*

#### [OpenAlex](https://openalex.org/)

- **What it does**: A fully open scholarly knowledge graph
- **When to use it**: You are doing bibliometric analysis, or want to pull literature data in bulk with code
- **Pricing**: Free | Open-source, open API
- **Caveats**: An open database of more than 200 million scholarly works, with authors, institutions, journals and topics all built into a linked graph; the API can be called without a key. Its coverage of the social sciences and education is especially worth trying.
- **Related Researcher Base articles**: [Further reading](https://researcher.tw/articles/publish-or-perish-guide/) *(in Chinese)*

#### [Publish or Perish](https://harzing.com/resources/publish-or-perish)

- **What it does**: Pulls citation data to your desktop so you can compute things yourself
- **When to use it**: You are checking whether a topic has been done, comparing candidate journals, or computing a citation metric for a scholar that you can account for
- **Pricing**: Free
- **Caveats**: A free desktop program developed by Anne-Wil Harzing. It does not store data itself; it sends your query to nine sources, including Google Scholar, Crossref, OpenAlex and Scopus, lays out the raw results as a table you can tick through entry by entry, and computes citation metrics such as the h-index on the fly. Because the list is editable, the numbers reflect your own judgment, so clean the list before you report anything.
- **Related Researcher Base articles**: [Further reading](https://researcher.tw/articles/publish-or-perish-guide/) *(in Chinese)*

#### [Connected Papers](https://www.connectedpapers.com/)

- **What it does**: Grows a relationship graph from a single paper
- **When to use it**: You have only one paper and want to follow its trail to the whole research cluster
- **Pricing**: Free + paid
- **Caveats**: Enter one seed paper and it draws a similarity graph of the roughly forty papers around it, based on co-citation and bibliographic coupling. Node size shows citation count and color depth shows publication year, so you can see the classics and the newer work at a glance.

#### [Research Rabbit](https://www.researchrabbit.ai/)

- **What it does**: A literature radar that keeps tracking for you
- **When to use it**: Your thesis will take a full year to write and you need to keep up with newly published related research
- **Pricing**: Free + paid | Connects to Zotero
- **Caveats**: Turns the literature review from a one-off task into a subscription: once you build a collection, it keeps pushing new papers by the same authors and on the same topics. You can import from Zotero, but at present sync is one-way and manual. Good for cultivating a research line over the long term.
- **Related Researcher Base articles**: [Further reading](https://researcher.tw/articles/research-rabbit-guide/) *(in Chinese)*

#### [Elicit](https://elicit.com/)

- **What it does**: A research assistant that automatically extracts fields from papers
- **When to use it**: You are doing a systematic review and need to lay out the methods and results of dozens of papers in one table
- **Pricing**: Free + paid | AI-powered
- **Caveats**: Enter a research question and it finds relevant papers, extracts fields such as research method, sample size and main findings, and arranges them into a comparable table. It can save a great deal of time in the preparatory organizing for a systematic review.

#### [Consensus](https://consensus.app/)

- **What it does**: Checks whether a claim has empirical support
- **When to use it**: You want to confirm whether the empirical evidence behind a frequently cited claim really holds up
- **Pricing**: Free + paid | AI-powered
- **Caveats**: For yes/no research questions, it extracts conclusions from papers and tallies the proportion that support and oppose. It answers "what does the literature say", not "what does the AI think", and every conclusion links back to the original paper.

#### [Undermind](https://www.undermind.ai/)

- **What it does**: A deep-search agent that is willing to take its time
- **When to use it**: You have tried every keyword and still cannot find the right literature
- **Pricing**: Free + paid | AI-powered
- **Caveats**: It does not aim for instant answers. Instead it spends several minutes iterating on its search strategy and reports an estimate of how complete the search was. For niche or cross-disciplinary topics, its hit rate is clearly higher than ordinary keyword search.
- **Related Researcher Base articles**: [Further reading](https://researcher.tw/articles/ai-agent-literature-search/) *(in Chinese)*

#### [STORM](https://storm.genie.stanford.edu/)

- **What it does**: Produces a topic overview with citations
- **When to use it**: A topic is entirely unfamiliar and you first need to map out its subtopics and usable sources
- **Pricing**: Free | Open-source, AI-powered
- **Caveats**: An open-source system from Stanford's OVAL lab. It first retrieves from the web and simulates questions from multiple perspectives, then produces a long, Wikipedia-style article with cited sources. Its developers state themselves that it cannot produce publication-ready content, so its place is the knowledge-exploration phase before writing.

#### [arXiv](https://arxiv.org/)

- **What it does**: The major preprint hub for science, engineering and computing
- **When to use it**: You are tracking the latest progress in AI or computational methods and cannot wait for journal publication
- **Pricing**: Free | Preprints
- **Caveats**: A preprint platform for physics, mathematics, computer science and statistics; almost all AI research appears here first. Because preprints have not been peer reviewed, check whether a paper has since been formally published before you cite it.

#### [SSRN](https://www.ssrn.com/)

- **What it does**: A preprint platform for the social sciences
- **When to use it**: You are working on a social science topic and want to see the newest research that is not yet published
- **Pricing**: Free | Preprints
- **Caveats**: A gathering place for working papers and preprints in economics, finance, law, management and communication. Many important studies can be read here a year or two before formal publication.

#### [臺灣博碩士論文知識加值系統 (National Digital Library of Theses and Dissertations in Taiwan)](https://ndltd.ncl.edu.tw/)

- **What it does**: The official portal for degree theses and dissertations in Taiwan
- **When to use it**: Before you propose, to check whether your topic has already been studied to saturation in Taiwan
- **Pricing**: Free | Chinese-language literature
- **Caveats**: Run by the National Central Library, it holds bibliographic records and some full texts of master's and doctoral theses from universities across Taiwan. When you write on a domestic topic, you can see here who has already studied the same subject and from which angle.

#### [Airiti Library (華藝線上圖書館)](https://www.airitilibrary.com/)

- **What it does**: The main database for Chinese-language journal articles
- **When to use it**: Your literature review needs to account for existing research in Chinese-language scholarship
- **Pricing**: Institutional license | Chinese-language literature
- **Caveats**: Covers scholarly journals, conference papers and theses from Taiwan and the Chinese-speaking world, and is a stop you cannot skip for a Chinese-language literature review. Most full texts are available through your university library's institutional license.

#### [Unpaywall](https://unpaywall.org/)

- **What it does**: Automatically finds legal free full texts
- **When to use it**: You have no institutional subscription but need to read a paper that is locked behind a paywall
- **Pricing**: Free | Open-source, browser extension
- **Caveats**: A browser extension that, on a paywalled page, automatically searches for legal open versions, such as author-archived copies or institutional repository copies, and shows a green unlock icon when it finds one. Entirely legal; no pirated sources involved.

#### [PubMed](https://pubmed.ncbi.nlm.nih.gov/)

- **What it does**: The standard starting point for biomedical literature
- **When to use it**: You are building your first bibliography on a biomedical topic, or want to narrow a search precisely with MeSH
- **Pricing**: Free | Domain database, open API
- **Caveats**: A biomedical bibliographic database maintained by the U.S. National Library of Medicine, with more than 30 million records indexed by MeSH subject headings. Together with PubMed Central, it gives direct access to a large amount of full text, and is basic infrastructure for medicine, nursing, public health and life sciences.

#### [bioRxiv and medRxiv](https://www.biorxiv.org/)

- **What it does**: Preprints for the life sciences and medicine
- **When to use it**: You want to follow the latest progress on a topic before the formal journals have published it
- **Pricing**: Free | Preprints, domain database
- **Caveats**: Two preprint servers run by Cold Spring Harbor Laboratory: bioRxiv covers biology, and medRxiv covers clinical medicine and public health. Papers are made public before peer review, usually six months to a year ahead of formal publication.

#### [CORE](https://core.ac.uk/)

- **What it does**: Aggregated search of open-access full texts
- **When to use it**: You found a paper you have no subscription access to and want to know whether a legal public full text exists
- **Pricing**: Free | Open API
- **Caveats**: Gathers open-access papers from thousands of university and institutional repositories worldwide, so one search reaches full texts stored in many places. When a commercial database locks you out, the same paper is often legally sitting in some institutional repository.

#### [Litmaps](https://www.litmaps.com/)

- **What it does**: A literature map that keeps updating
- **When to use it**: Your topic is settled and you want newly appearing related literature to be caught automatically over the coming months
- **Pricing**: Free + paid | Connects to Zotero
- **Caveats**: Draws an interactive literature map from a timeline and citation relationships, and monitors in the background for newly published related research. Connected Papers gives you a single snapshot; this gives you a map that grows.

#### [PubScholar](https://pubscholar.cn/)

- **What it does**: The Chinese Academy of Sciences' public-interest academic portal
- **When to use it**: You are doing cross-strait comparative research, or your Chinese-language literature review needs to cover journals and theses from mainland China
- **Pricing**: Free | Chinese-language literature, Chinese interface
- **Caveats**: A public-interest platform built by the Chinese Academy of Sciences that integrates Chinese journals, theses and preprints, with free search. Together with Airiti and the Taiwan theses system, it completes your coverage of Chinese-language literature. Use it only to search public literature; do not upload unpublished research data. If you work in the public sector or on a government-funded project, first check your agency's rules on using mainland China websites.

#### [National Central Library Periodical Literature Index (國家圖書館期刊文獻資訊網)](https://tpl.ncl.edu.tw/NclService/)

- **What it does**: Look up the index and abstracts of journal articles published in Taiwan
- **When to use it**: Your topic concerns a Taiwanese phenomenon, and Google Scholar and the international databases do not turn up enough Chinese-language journal articles
- **Pricing**: Free | Chinese-language literature, Chinese interface
- **Caveats**: Indexes articles from journals published in Taiwan. The university bulletins, special issues and institutional journals that often come up in local topics are frequently missing from international databases but can be found here. Whether you can read the full text depends on the publisher and on library licenses, so after finding an article, get it from the journal or your school library.

## AI red lines

🚫 Treat every reference an AI lists from memory as unverified. Check every entry against a database, a DOI or the original text to confirm it exists; until then, it does not go into your bibliography.

For the full explanation, see [ETHICS.md](../ETHICS.md).

## Try it once

Break your research question into two or three concepts and list Chinese and English synonyms for each. Ask the AI to check whether you missed any synonyms, but do the search itself in the databases; do not ask the AI to hand you a bibliography.

## Self-check

- [ ] I can write out my search string: AND between concepts, OR between synonyms.
- [ ] I have searched at least two kinds of sources for the same topic, and I know what each one misses.
- [ ] Every entry on my candidate list has been checked for DOI, journal, year and authors.

## Going deeper (by the maintainer, paid)

The handbook below was written by this repo's maintainer. It teaches the same methods as this stage's free content, with more complete steps and testing records. You can finish this stage without buying it. It is written in Traditional Chinese.

### *AI Agents and Skills for Academic Work* (《AI Agent 與 skill 學術工作手冊》)

> The references AI gives you cannot be found and the numbers do not add up; you want it to actually do the work, but fear it will mess up your files?

Use Claude Code to delegate research work to an AI agent: review a skill before installing it, check every bibliographic entry against Crossref, and finally produce a correctly formatted, review-ready Word file. References and numbers that AI recites from memory are never used until they have been checked.

- Seven modules and 39 steps, from choosing and reviewing skills, reference verification, and drafting papers and proposals, to a review-ready Word file
- Includes 3 installable skills: reference verification, a Taiwanese academic terminology check, and a format check for the review-ready Word file
- A delegation brief, a reference verification log, a research project folder template, and three kinds of CLAUDE.md rules files

Tested: six rounds and 207 test runs on Claude. Counting the final version, 62 of 67 tests passed all check items; what remains unfixed, and the 8 prompts that were not tested, are listed in the appendix.

[See the product page and pricing](https://go.vista.tw/product/sWNk6K1WX1SOSV73fQjB?utm_source=github&utm_medium=awesome-list&utm_campaign=handbooks-en&utm_content=stage-02)

---

[← Stage 01 · Choosing a Topic: Turning a Hunch into a Research Question](01-topic.md)　｜　[Stage 03 · Reading and Note-Taking: Understand, Remember, Retrieve →](03-read-and-note.md)
