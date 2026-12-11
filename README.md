# NS³ Research Lab

**Neural symmetry as a physical coding resource**  
Harmain Dastgir · Research software v0.2.0 · Frozen research baseline NN27-C

[Interactive laboratory](https://harmain11.github.io/ns3-research-lab/) · [Advanced workbench](https://harmain11.github.io/ns3-research-lab/workbench.html) · [Method](docs/METHOD.md) · [Reproducibility](docs/REPRODUCIBILITY.md) · [Citation](CITATION.cff)

Explore the [live fault-sweep chart](https://harmain11.github.io/ns3-research-lab/#explore): select a seed and compare recovery, rejection and other outcomes across increasing numbers of corrupted words. Each plot is computed in your browser from the demonstrator; it is not a pretrained-model benchmark.

[Fusion Apex — industrial evaluation & benchmark explorer](https://harmain11.github.io/ns3-research-lab/apex.html) · Results-only summary of the frozen FA05 prototype; distinct from the executable toy-model laboratory.

## Abstract

This repository provides small, executable demonstrations of neural symmetry coding: use function-preserving parameter transformations to satisfy physical error-correction constraints, then verify recovery under a defined fault contract. The advanced workbench also tests joint protection of quantized weights, momentum and an optimizer counter. The demonstrations run locally in the browser, without remote compute, paid APIs or Python. They are not the original pretrained experiments or evidence of independently established novelty.

## Experiments

| Experiment | Configuration | Intended use |
|---|---|---|
| Guided self-healing | 120 words, 3 checks, 24 sign dimensions | Inspect weights, select a physical bit mask, decode and export |
| Interactive fault sweep | 80 seeded patterns per fault count | Visualize recovery and rejection across 0–4 corrupted words |
| Matched fault study | 120 or 240 words; 3 or 5 checks | Repeat seeded trials against matched external parity |
| Correction-boundary sweep | 0–6 corrupted words | Inspect successes, rejections and miscorrections |
| Protected learning | 242 joint numerical words; quantized momentum | Compare ordinary and protected canonical optimization state |

The 3-check code corrects one arbitrary word and rejects exactly two; the 5-check code corrects two and rejects exactly three. Beyond those contracts, failures and undetected corruption are possible. The decoder does not access the healthy reference; the reference is retained for evaluation. Public coefficients and working memory are required. The external parity comparison is algebraically matched, not a published-method performance benchmark.

## Reproduction

Open the live workbench, specify the seed and configuration, run the experiment, and export JSON or CSV. For programmatic reproduction from a checkout:

    node tests/qualification.cjs
    node tests/sweep.cjs

The qualification protocol consists of 4,000 fault trials across eight configurations and 600 paired learning updates across twelve seed/domain combinations. Pre-commit engine execution passed the defined correction and rejection gates; all 600 updates matched canonical states and evaluated losses in that runtime. Higher-budget results are observational only. Browser GUI verification is separate from these engine tests.

## Repository structure

| Path | Purpose |
|---|---|
| [index.html](index.html) | Overview, guided experiment and historical result summary |
| [workbench.html](workbench.html) | Configurable fault trials and protected learning |
| [src/lab.js](src/lab.js) | Standalone finite-field and numerical learning implementation |
| [src/fault-sweep.js](src/fault-sweep.js) | Seeded in-browser fault sweep and chart |
| [tests/qualification.cjs](tests/qualification.cjs) | Dependency-free qualification script |
| [tests/sweep.cjs](tests/sweep.cjs) | Fault-sweep contract and input checks |
| [docs/METHOD.md](docs/METHOD.md) | Algorithm, assumptions and limitations |
| [docs/REPRODUCIBILITY.md](docs/REPRODUCIBILITY.md) | Experimental protocol and counterexample reporting |
| [CITATION.cff](CITATION.cff) | Software citation metadata |
| [CHANGELOG.md](CHANGELOG.md) | Public demonstrator version history |

## Research status and data availability

The public page summarizes selected previously recorded results from NN23–NN27 and labels them as historical, internally qualified evidence. The original raw data, unpublished proofs, model checkpoints and frozen research archives are not included here; they remain in a separate private research archive. The public demonstration is independently rerunnable, but it does not reproduce the entire pretrained program. Full external novelty review, independent reproduction and competitive qualification are pending.

## Citation and scientific feedback

Use the [citation metadata](CITATION.cff) and record the exact commit used. No DOI or formal peer-reviewed publication is claimed for this software. Submit a [reproduction issue](https://github.com/Harmain11/ns3-research-lab/issues/new/choose) with a seed, configuration, observed result and public-safe trace. Counterexamples and negative results are welcome.

**Keywords:** neural-network symmetry · error-correcting codes · neural self-healing · fault tolerance · finite fields · protected optimization · machine learning · reproducible research.

## Hosting

Static GitHub Pages; no external backend or tracking. To run locally, retain the repository layout and open index.html or serve the directory using a static server. No license grant is implied by public visibility; reuse terms have not yet been selected by the research lead.
