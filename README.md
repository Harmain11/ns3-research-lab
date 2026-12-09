# NS³ Research Lab

**Neural symmetry as a physical coding resource**  
Research lead: Harmain Dastgir · Frozen research baseline: NN27-C (9 December 2026)

An interactive, standalone neural self-healing demonstration. No installation, Python, GPU, paid API, server or account required to run the page.

## Try the experiment

Open the GitHub Pages site once Pages is enabled, or download [index.html](index.html) and open it in your browser.

1. Generate a reproducible small neural model using a seed.
2. Encode it using function-preserving hidden-unit sign transformations.
3. Select a physical word and XOR a nonzero mask.
4. Decode and compare the recovered words and model output.
5. Try two distinct word errors as a negative control.
6. Export the experiment as JSON, or run the exhaustive single-error test and sampled controls.

## What actually runs

The live model has four inputs, 24 tanh hidden units and one scalar output, represented by 120 sign-magnitude byte words. Three weighted Vandermonde checks over GF(256) provide 24 syndrome bits. Public multipliers prescribe independent syndrome directions for all 24 hidden-unit sign actions.

The bounded-distance decoder corrects any one corrupted word and rejects exactly two corrupted words. It receives the current words and public coding layout only. Healthy weights are retained for evaluation and explicit test-fixture reset, not as decoder input. Three or more errors can be undetected or miscorrected. No added persistent per-model parity bytes; public coding coefficients and working memory are still required.

### Pre-publication arithmetic engine tests

| Test (seed 123) | Result |
|---|---:|
| Independent syndrome directions | 24/24 |
| All single-word location/mask pairs | 30,600/30,600 |
| Sampled two-word rejection | 500/500 |
| Output-preservation probes | 64/64 |

These are computational engine tests, not independent reproduction or a full browser UI test. The included test button reruns the calculations in the visitor's browser.

## Research scope

This small educational implementation is separate from the frozen pretrained experiments. The page distinguishes recorded historical results from live results. It does not run a pretrained transformer, protected optimizer training or arbitrary-architecture compilation. No world-first claim, production fault-tolerance guarantee or independent scientific qualification is asserted. The original NN27 research freeze is not modified.

## Hosting

GitHub Pages, static HTML only. In repository Settings → Pages, select Deploy from a branch, main, / (root). No Vercel or external scripts. The intended Pages URL is https://harmain11.github.io/ns3-research-lab/; availability must be verified after activation.

Original private research archives and unpublished source evidence are deliberately not included in this public demo repository.
