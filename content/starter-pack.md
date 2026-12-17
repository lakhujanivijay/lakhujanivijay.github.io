---
title: "Bioinformatics starter pack"
layout: "starter-pack"
description: "Free roadmap, 30-day checklist, curated videos, and portfolio ideas for bioinformatics students."
url: /starter-pack/
aliases:
  - /starter-pack/guide/
---

Welcome to the **bioinformatics starter pack**—a practical starting point if you’re in an MSc program, finishing a biotech degree, or trying to move into dry-lab work. This isn’t a replacement for your coursework or for personalized mentorship; it’s the same *shape* of advice I give in [1:1 sessions on Topmate](https://topmate.io/lakhujanivijay).

**Bookmark this page.** Your email confirmation should also link here: `https://lakhujanivijay.github.io/starter-pack/`

---

## How to use this pack

1. Skim the **skills sequence** so you see the big picture.  
2. Pick **one track** (Python *or* R first—not both at expert level).  
3. Follow the **30-day checklist** at a humane pace (double the timeline if you’re studying full-time elsewhere).  
4. Start **one portfolio project** and stop collecting random course certificates.  
5. When you’re stuck on *your* situation, [book a roadmap call](https://topmate.io/lakhujanivijay).

---

## Skills sequence (what hiring managers roughly expect you to be working toward)

| Order | Skill | Why it matters |
|-------|--------|----------------|
| 01 | **Terminal confidence** | Almost every NGS job assumes Linux, files, and basic shell. |
| 02 | **Scripting (Python or R)** | Glue analyses, parse outputs, automate boring steps. |
| 03 | **NGS foundations** | FASTQ → QC → align/quantify or variant call—and *what each step means* biologically. |
| 04 | **One end-to-end project** | README, reproducibility, clear biological question. |
| 05 | **Story + applications** | Resume, GitHub, and interview narrative aligned to roles you want. |

---

## 30-day checklist (adjust to your schedule)

### Week 1 — Environment & habits

- [ ] Install or access **Linux** (lab server, WSL on Windows, or a cheap cloud VM).  
- [ ] Complete a beginner **shell** tutorial (see videos below).  
- [ ] Create a **GitHub** account; make one repo for your learning notes.  
- [ ] Write down your **goal** in one sentence (job / PhD / transition from wet lab).

### Week 2 — Scripting basics

- [ ] Pick **Python *or* R** as your main language for the next 90 days.  
- [ ] Write 3 tiny scripts: parse a text file, summarize a table, plot one figure.  
- [ ] Read one FASTQ/BAM/VCF overview (links below)—focus on *biology*, not flags.

### Week 3 — NGS intuition

- [ ] Follow one **RNA-seq** or **DNA-seq** overview video end-to-end.  
- [ ] Run a published **tutorial pipeline** (even a small public dataset).  
- [ ] Document **one QC decision** you made and why (for future interviews).

### Week 4 — Portfolio seed

- [ ] Choose **one project idea** from the list below.  
- [ ] Draft a **README** with question, data source, steps, and how to reproduce.  
- [ ] Update LinkedIn/GitHub bio to match the role you want—not every tool you’ve touched.

---

## Curated videos (YouTube)

### Big picture & statistics (start here)

- [StatQuest — playlist index](https://www.youtube.com/@statquest) — especially classification, PCA, and RNA-seq explainers.  
- [StatQuest — RNA-seq (high level)](https://www.youtube.com/watch?v=meFI2nrCfRs)  
- [StatQuest — PCA clearly explained](https://www.youtube.com/watch?v=FgakZw6K1Qc)  

### Linux & command line

- [Bioinformatics.ca — workshop channel](https://www.youtube.com/user/BioinformaticsCA) — NGS and tools (pick one workshop matching your assay).  
- [freeCodeCamp — Linux & Bash (full course)](https://www.youtube.com/watch?v=sWbUDq4S6Y8) — long but solid if you’re new to terminal.  

### Python for data analysis

- [Corey Schafer — Python tutorials](https://www.youtube.com/playlist?list=PL-osiE80ETtvt_9Xt5SYfvDMKT8iB4WSv) — basics through useful scripting.  

### R / Bioconductor (if you chose R)

- [How do I start with R programming?](https://www.linkedin.com/pulse/how-do-i-start-r-programming-vijay-lakhujani) — Vijay’s LinkedIn primer.  
- [Bioconductor YouTube](https://www.youtube.com/user/Bioconductor) — workflows once you have R basics.  

### NGS pipelines & automation

- [3 reasons bash scripts are preferable for NGS pipelines](https://www.linkedin.com/pulse/3-reasons-why-bash-scripts-are-preferable-ngs-analysis-vijay-lakhujani) — Vijay on reproducible glue.  
- [4 skills for sequencing data analysis](https://www.linkedin.com/pulse/4-skills-you-need-master-sequencing-data-analysis-vijay-lakhujani) — Linux, R, shell, programming mindset.  

---

## Free courses & reference (non-YouTube)

- [Software Carpentry — lessons](https://softwarecarpentry.org/lessons/) — shell, Git, Python/R for researchers.  
- [Rosalind](http://rosalind.info/) — bioinformatics programming exercises (great for Python practice).  
- [EMBL-EBI Train online](https://www.ebi.ac.uk/training/online/) — short NGS and genomics modules.  
- [NCBI E-utilities & resources](https://www.ncbi.nlm.nih.gov/home/learn/) — how public genomics data is organized.  
- [Biostars](https://www.biostars.org/) — search before you panic; [Vijay’s profile](https://www.biostars.org/user/lakhujanivijay/) for community Q&A.  

---

## Articles & career context (Vijay)

- [Beyond the black box: why bioinformatics tools need better design](https://www.linkedin.com/pulse/beyond-black-box-why-bioinformatics-tools-need-better-design-bxtsf/)  
- [Bioinformatician interview — The Interview Portal](https://theinterviewportal.com/2025/04/02/bioinformatician-interview-6/)  
- [More on LinkedIn](https://www.linkedin.com/in/lakhujanivijay/recent-activity/articles/)  

---

## Portfolio project ideas (pick one; go deep)

**1. Public RNA-seq mini-study**  
Download a small GEO dataset; document QC, alignment/quantification choices, one plot that answers a clear question. README must explain *biological* motivation.

**2. Variant annotation vignette**  
Start from VCF (tutorial or public); summarize variant classes, interpret one gene you care about, note limitations of annotation tools.

**3. Reproducible “pipeline sketch”**  
Shell + one scripting language; config file; single command to rerun; focus on clarity over fancy orchestration.

**4. Biotech → bioinformatics transition sample**  
If you come from wet lab, map one experiment you know to **what dry-lab data would look like** and which QC checks you’d insist on.

Recruiters prefer **one honest, explained project** over five half-finished repos.

---

## Interview talking points (junior / trainee roles)

Be ready to explain, in plain language:

- **One project** end-to-end (data → QC → method → limitation).  
- **Why** you chose a tool (not only that you ran it).  
- **One failure mode** you’ve seen (batch effects, mapping bias, low coverage) and what you’d check.  
- **How you learn** (courses are fine; show curiosity and documentation habits).

For a deeper career map, see the [career section on the home page](/#genomics-careers) or book a [1:1](https://topmate.io/lakhujanivijay).

---

## What to learn later (not week one)

- Cloud (AWS/GCP) orchestration, Kubernetes, Snakemake/Nextflow at scale.  
- Deep learning on genomics without classical QC intuition.  
- Hyper-specialized assay formats before you can explain FASTQ → results on a standard RNA-seq set.

Learn those **after** you can sanity-check a basic pipeline on real data.

---

## Questions or stuck?

- **Email:** [lakhujanivijay@gmail.com](mailto:lakhujanivijay@gmail.com)  
- **Personalized plan:** [Book on Topmate](https://topmate.io/lakhujanivijay)  
- **Home:** [lakhujanivijay.github.io](/)  

*Last updated: December 2025. Links were checked when this pack was published; if a video moves, search the channel name.*