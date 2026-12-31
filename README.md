# Exact Bounded-Lipschitz Discrepancy and Spectral Resolution for Symmetric Power L-Function Zeros

[Read the v1.1.0 preprint (PDF)](paper/paper.pdf)

[![Preprint source](https://img.shields.io/badge/source-v1.1.0-blue)](paper/main.tex)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25526439.svg)](https://doi.org/10.5281/zenodo.25526439)
[![Companion Monograph](https://img.shields.io/badge/companion-Spectral--Resolution--SIT-informational)](https://github.com/OmoriRay/Spectral-Resolution-SIT)

> **Reading Guide (Companion Papers):**
> - The **standalone paper** has no SIT dependency. See the [v1.1.0 Release](https://github.com/OmoriRay/Zero-Resolution-L-Functions/releases/tag/v1.1.0) for the PDF.
> - The **[companion monograph](https://github.com/OmoriRay/Spectral-Resolution-SIT)** ([v6.0.2 on Zenodo](https://doi.org/10.5281/zenodo.25526028)) verifies the observation bound within Synthetic Intersection Theory (SIT) under its own hypotheses. It also develops arithmetic-bundle energy theory and reports **27 Mathlib4 real-analysis lemmas** (out of 83 audited Lean 4 theorems) supporting the cross-kernel, threshold, pair-tail, and phase identities.

Version 1.1.0, December 22, 2026

For a non-CM elliptic curve over the rationals, Theorem 1.1 assumes only
GRH for the chosen symmetric power L-function. Symmetric power automorphy
and qualitative Sato-Tate are unconditional in this setting.

Theorem 1.3 studies recovery from squared sinc peaks under an explicit
one-sided observation bound. Corollary 1.4 determines exactly when the
worst-case thresholded scan error is of smaller order than the discrepancy
from the continuous density. The results give no spacing law for the zeros.
Appendix A treats sampling, support gaps and non-attainment.

## Editions

- [Public manuscript](paper/main.tex) credits OpenAI, Gemini and omoriray.
- [Submission template](paper/tlms-submission.tex) has a human byline
  placeholder. Before submission, supply the human authors and PDF metadata,
  verify attribution and model identifiers, review the proofs and overlap
  with the companion, and check the [LMS ethical policy](https://www.lms.ac.uk/publications/policies/ethicalpolicy).

Each source includes its bibliography. Neither requires another checkout,
generated data or Lean. The introduction describes the companion project's
limited formal verification.

## Verification

From the repository root, run `node .github/check.mjs` for static checks.
The PDF workflow compiles both sources with Tectonic from the paper directory.
PDFs and intermediate files are build products.
