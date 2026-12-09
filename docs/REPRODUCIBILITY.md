# Reproducibility protocol

Open [the research lab](https://harmain11.github.io/ns3-research-lab/) and select Advanced workbench. No backend, API key, GPU or Python is required. The site can also be served from a local checkout using any static web server. Keep the src directory beside workbench.html.

## Prespecified examples

| Configuration | Seed | Trials / steps | Expected bounded outcome |
|---|---:|---:|---|
| 3 checks, one random word | 123 | 500 trials | Exact embedded and external recovery |
| 3 checks, two random words | 123 | 500 trials | Reject both |
| 5 checks, two random words | 123 | 500 trials | Exact embedded and external recovery |
| 5 checks, three random words | 123 | 500 trials | Reject both |
| Momentum training, every third update | 2701 | 50 updates | Exact canonical state, successful in-budget recovery |

Use random nonzero XOR masks for the table. Also test adjacent locations and sign-only masks. Run a boundary sweep beyond the guarantee; retain failures and accepted-but-not-exact cases. Report environment, browser version, commit SHA, seed, settings, raw JSON, and optional CSV. Export data before navigating away; the browser does not persist sessions or transmit them.

The software engine can also be tested using Node.js:

    node tests/qualification.cjs

The dependency-free script reproduces eight 500-trial configurations and twelve 50-update learning runs. The tested expectations concern the bounded code, not a universal empirical success rate. Higher-budget observations are printed but not pass criteria.

## How to report a counterexample

Open a GitHub issue with the exact commit, seed, configuration, browser or Node version, expected versus observed outcome, and a public-safe exported trace. Do not upload personal data, private checkpoints, unpublished manuscripts or credentials.

Browser GUI verification is separate from arithmetic-engine qualification. The original archived pretrained studies require their own scripts, models, protocols and evidence; this public repository is not the full raw-data archive.
