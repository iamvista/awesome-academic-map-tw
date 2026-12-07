<!-- Translated from stages/06-method-and-analysis.md (Traditional Chinese). Edit the Chinese source first, then update this file and run: node scripts/i18n.mjs --stamp en stages/06-method-and-analysis.md -->

# Stage 06 · Research Design and Data Analysis: Aligning Questions, Data, and Analysis

> This is an English translation of the [Traditional Chinese original](../../stages/06-method-and-analysis.md). The map was written for graduate students and researchers in Taiwan; most linked articles, free courses, tools and handbooks are in Traditional Chinese.

> **What this stage solves**: Making sure your research questions, data, analytic methods and conclusions line up with one another, that your analysis is reproducible, and that your figures are readable.
>
> **By the end of this stage, you can**: show a research alignment table in which every research question maps to one kind of data and one kind of analysis, with records kept of your analysis code and data.

[← Back to the route overview](../README.md#the-research-route-ten-stages)

## You might be stuck here

From the [Thesis Stuck-Point Map](https://researcher.tw/thesis-map/) (論文卡關地圖) on Researcher Base *(in Chinese)*. Every item comes with a first step you can take today that needs no paid resources.

### "I have a mountain of interview transcripts and don't know how to start coding."

- **What's really going on**: You are trying to find the themes in one pass and skipping descriptive, segment-by-segment work.
- **One step for today**: First de-identify the transcripts (names, school names, job titles that point to a specific person). Then pick the richest transcript and, segment by segment, write only what each segment is saying, setting theory aside for now.
- [See the full explanation in the Stuck-Point Map](https://researcher.tw/thesis-map/#coding-start) *(in Chinese)*

### "I'm not sure my research method can answer my research question."

- **What's really going on**: There is a missing link between the research question and the data and analytic method.
- **One step for today**: For each research question, write down which data, which analysis, and which kind of conclusion it leads to. Wherever the mapping breaks, you have found a gap.
- [See the full explanation in the Stuck-Point Map](https://researcher.tw/thesis-map/#design-mismatch) *(in Chinese)*

## Read first (all free)

- 📄 [Asking AI to Check a Questionnaire Gave Three Different Results in Three Runs](https://researcher.tw/articles/ai-survey-interview-check/) *(in Chinese)*
- 📄 [How to Use JASP](https://researcher.tw/articles/jasp-statistics-guide/) *(in Chinese)*
- 📄 [An Introduction to Vibe Coding for Graduate Students and University Faculty](https://researcher.tw/articles/vibe-coding-research-tools/) *(in Chinese)*
- 🎓 Free online course *Get It Done* (做得動) (4 chapters, 7 units): [Start the course](https://share.minicoursegenerator.com/-30393949). When the results look wrong, rerunning the analysis is the costliest response. The course covers a diagnostic discipline, a four-stage verification pipeline, and, for qualitative researchers, iterative coding and the red lines of data ethics. *(in Chinese)*
- 🖥️ Teaching slides: [Let an AI Agent Be Your Research Copilot](https://deck.researcher.tw/decks/research-copilot/) *(in Chinese)*

## Tools you can use

### External tools: Data analysis and methods (11 items)

Quantitative and qualitative analysis tools, plus the infrastructure that makes research reproducible and able to withstand scrutiny.

Filterable online version (free, open-source, Chinese-language): [Researcher Base Resource Library](https://researcher.tw/resources/#stage-analysis-and-methods) *(in Chinese)*

#### [jamovi](https://www.jamovi.org/)

- **What it does**: Free, open-source statistical software
- **When to use it**: Your school has no SPSS license, but your coursework requires running statistics
- **Pricing**: Free | Open source, works offline
- **Caveats**: The interface resembles SPSS but is completely free. It runs R underneath, and every analysis shows the corresponding R syntax with one click. A good first choice for self-study in graduate quantitative courses.
- **Related Researcher Base article**: [Further reading](https://researcher.tw/articles/jasp-statistics-guide/) *(in Chinese)*

#### [JASP](https://jasp-stats.org/)

- **What it does**: Free software that also supports Bayesian statistics
- **When to use it**: A reviewer asks you to add a Bayesian analysis, or you want to save time reformatting tables
- **Pricing**: Free | Open source, works offline
- **Caveats**: Developed by a team at the University of Amsterdam. The same dataset can be run with both classical and Bayesian analyses, and the output is already in APA-format tables. It is free and open source, reads SPSS .sav files directly, and its tables can be copied straight into a paper.
- **Related Researcher Base article**: [Further reading](https://researcher.tw/articles/jasp-statistics-guide/) *(in Chinese)*

#### [G*Power](https://www.psychologie.hhu.de/arbeitsgruppen/allgemeine-psychologie-und-arbeitspsychologie/gpower)

- **What it does**: Statistical power and sample size estimation
- **When to use it**: A defense committee member asks, "How did you arrive at your sample size?"
- **Pricing**: Free | Works offline
- **Caveats**: Calculates the minimum sample size a study needs. It can also run a sensitivity analysis in reverse, working out how large an effect your current design can reliably detect, which makes it standard equipment for the methods chapter of a quantitative thesis. Free and lightweight, though the interface looks dated.
- **Related Researcher Base article**: [Further reading](https://researcher.tw/articles/jasp-statistics-guide/) *(in Chinese)*

#### [Taguette](https://www.taguette.org/)

- **What it does**: Open-source tool for coding qualitative data
- **When to use it**: You have a dozen or so interviews to code and cannot afford NVivo
- **Pricing**: Free | Open source, works offline
- **Caveats**: A tool for tagging and coding interview transcripts. It is free and open source, and you can self-host it or use the cloud version. It has fewer features than commercial software but is entirely adequate for a small qualitative study.

#### [ATLAS.ti](https://atlasti.com/)

- **What it does**: The mainstream commercial choice for qualitative analysis
- **When to use it**: Your doctoral dissertation has a large volume of qualitative data and needs a rigorous coding audit trail
- **Pricing**: Paid | Chinese interface
- **Caveats**: Supports multimodal qualitative coding of text, audio, video and images, and its network view shows relationships among codes. It has recently added AI-assisted coding, but coding judgments should remain led by the researcher.

#### [Posit (RStudio)](https://posit.co/)

- **What it does**: The standard development environment for the R language
- **When to use it**: You want data processing and thesis tables to rerun with one click, so you never update numbers by hand
- **Pricing**: Free + paid | Open source, works offline
- **Caveats**: The main working environment for statistical analysis in R. Combined with Quarto, it lets analysis, figures and writing live in a single document, achieving truly reproducible research. The desktop version is free.

#### [Google Colab](https://colab.research.google.com/)

- **What it does**: A cloud Python environment with nothing to install
- **When to use it**: You need to run Python analyses but do not want to wrestle with setting up an environment on your own computer
- **Pricing**: Free + paid
- **Caveats**: Runs Python in the browser, and the free tier even includes a GPU, which suits text mining and machine-learning analyses. Notebooks can be shared directly, which makes attaching your analysis code to a submission convenient. It runs in Google's cloud, so put only de-identified data there and never upload interview or survey data that can identify individuals.

#### [Open Science Framework](https://osf.io/)

- **What it does**: A platform for preregistration and open data
- **When to use it**: You want to strengthen the credibility of your research, or a journal requires a link to open data
- **Pricing**: Free | Open source
- **Caveats**: Lets you preregister your study for free, store data and code, and obtain a DOI. More and more journals treat preregistration as a plus, and some even make it a submission requirement.
- **Related Researcher Base article**: [Further reading](https://researcher.tw/articles/jasp-statistics-guide/) *(in Chinese)*

#### [REDCap](https://projectredcap.org/)

- **What it does**: Data collection for clinical and research use
- **When to use it**: You are collecting survey or clinical data and your IRB requires an auditable data workflow
- **Pricing**: Institutional license
- **Caveats**: A research data collection platform developed at Vanderbilt University, with a built-in audit trail and access controls that meet most IRB requirements for data custody. Member academic institutions can use it free of charge.

#### [Survey Research Data Archive, SRDA (學術調查研究資料庫)](https://srda.sinica.edu.tw/)

- **What it does**: Apply for the raw data of social science surveys in Taiwan
- **When to use it**: You want nationally representative survey data to answer your research question, and a questionnaire of your own could never reach that sample size or sampling quality
- **Pricing**: Free (registration required) | Domain database, Chinese interface
- **Caveats**: Academia Sinica archives the data and questionnaires of academic surveys in Taiwan. You can browse the catalog and apply to use datasets for secondary analysis, so you do not have to collect data from scratch. Each dataset has its own application conditions and terms of use, and some are restricted data: register and accept the terms first, and cite the data source in your paper as required.

#### [Academia Sinica Human Research Ethics Governance (中央研究院人類研究倫理治理架構)](https://irb.sinica.edu.tw/)

- **What it does**: Understand which studies need ethics review
- **When to use it**: Before interviews or surveys begin, you are not sure whether your study needs ethics review or which documents to prepare
- **Pricing**: Free | Chinese interface
- **Caveats**: Academia Sinica's public explanations and FAQ on research ethics review, covering which studies involving human participants must be submitted and which may apply for exemption. These are Academia Sinica's own rules. Which review committee your study goes to and which forms it uses are always determined by the research ethics office of your own university or institution.

### External tools: Figures and Data Sharing (5 items)

Finishing the analysis does not mean you are done. Journals want figures people can read and data that can be cited. This section decides whether others can verify your results and whether your data will be reused.

Filterable online version (free, open-source, Chinese-language): [Researcher Base Resource Library](https://researcher.tw/resources/#stage-figures-and-data) *(in Chinese)*

#### [BioRender](https://www.biorender.com/)

- **What it does**: Publication-quality scientific illustrations
- **When to use it**: You need to draw a mechanism diagram or a graphical abstract for a submission
- **Pricing**: Free + paid
- **Caveats**: A drawing tool built from tens of thousands of scientific icons, made for mechanism diagrams, experimental workflows and graphical abstracts. The free tier works but limits output resolution; the high-resolution files needed for submission require a paid plan.

#### [ggplot2](https://ggplot2.tidyverse.org/)

- **What it does**: A grammar for reproducible statistical graphics
- **When to use it**: Reviewer comments ask you to redo a figure, and the original was dragged together with a mouse three months ago
- **Pricing**: Free | Open source, works offline, reproducible
- **Caveats**: The standard plotting library in the R ecosystem. Using a grammar of graphics, it describes data, geometric objects and axes separately. The same code can be rerun later, so changing the theme or meeting a different journal's specifications does not mean starting a figure from scratch.

#### [GraphPad Prism](https://www.graphpad.com/features)

- **What it does**: The standard figure-making tool in biomedical labs
- **When to use it**: Your lab habitually makes figures in Prism, and you need to keep up with the file format your group uses
- **Pricing**: Paid | Works offline
- **Caveats**: Commercial software that ties statistical tests and plotting together, with dose-response curves, survival curves and significance markers all built in. Many biomedical labs and hospital research offices in Taiwan hold licenses.

#### [Zenodo](https://zenodo.org/)

- **What it does**: Issues DOIs for data and code
- **When to use it**: A submission requires a data availability statement and you need a URL that can be cited for the long term
- **Pricing**: Free | Open API, reproducible
- **Caveats**: A general-purpose repository run by CERN and OpenAIRE. You can upload datasets, code, posters and slides and receive a permanent DOI. More and more journals require data availability statements to point to this kind of repository.

#### [GitHub](https://github.com/)

- **What it does**: Version control for analysis code
- **When to use it**: Your analysis script is on its eighth version and you want to know which version produced the results you submitted
- **Pricing**: Free + paid | Reproducible, open API
- **Caveats**: The public standard for code hosting and version control, recording every change to your analysis scripts so you can go back to any of them. Linked with Zenodo, a given version can receive a DOI that your paper can cite.

## AI red lines

🚫 AI must not produce any of your numbers. Never upload data that can identify individuals to a cloud AI or into a cloud execution environment. Run the analysis yourself and check every output, and name and interpret qualitative themes yourself.

For the full explanation, see [ETHICS.md](../ETHICS.md).

## Try it once

Draw a four-column table: research question, data, analysis, conclusion. Ask AI to act only as a review committee member and point out which rows have four cells that do not line up. Do not ask it to choose methods or write up results.

## Self-check

- [ ] Every research question maps to one kind of data and one analytic method.
- [ ] Every number in the thesis can be traced back to software output.
- [ ] Interview or survey data was de-identified before being given to any tool, and stays within the scope approved by the IRB.

## Going deeper (by the maintainer, paid)

The handbook below was written by this repo's maintainer. It teaches the same methods as this stage's free content, with more complete steps and testing records. You can finish this stage without buying it. It is written in Traditional Chinese.

### *Research Methods and Data Analysis Checklist Handbook* (《研究方法與資料分析檢核手冊》)

> The analysis is done, but you can't say which research question it answers?

Let AI act as a methodology reviewer who points out, cell by cell, where the research question, data, analysis and conclusions fail to line up. AI generates no numbers; the analysis is run locally in your own software.

- Five modules and 20 steps, with a quantitative and a qualitative route, from the alignment matrix and reading the output to the qualitative audit trail and the methods chapter
- A research alignment matrix, a checklist for reporting quantitative results, a qualitative codebook template, plus demo code in Python and R
- AI does not choose the method, write the results section or name themes; every number must trace back to the output you pasted

Tested: this handbook's 17 prompts went through three rounds and 89 independent calls (to the same AI model). Counting the final version (for each prompt, only the test after its last modification), 21 of 39 tests passed all check items.

[See the product page and pricing](https://go.vista.tw/product/iUZjqerJ4KdhkH1OAlr0?utm_source=github&utm_medium=awesome-list&utm_campaign=handbooks-en&utm_content=stage-06)

---

[← Stage 05 · Writing the Literature Review: From a Chain of Summaries to an Argument](05-literature-review.md)　｜　[Stage 07 · Writing and Revising: Getting Words Down, Making Them Better →](07-writing.md)
