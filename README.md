# Exact Bounded-Lipschitz Discrepancy and Spectral Resolution for Symmetric Power L-Function Zeros

[![Preprint source](https://img.shields.io/badge/source-v1.0.0-blue)](paper/main.tex)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25526439.svg)](https://doi.org/10.5281/zenodo.25526439)
[![Companion Monograph](https://img.shields.io/badge/companion-Spectral--Resolution--SIT-informational)](https://github.com/OmoriRay/Spectral-Resolution-SIT)

> **Reading Guide (Companion Papers):**
> - **This Repository (29 pages, zero SIT dependency):** Standalone harmonic-analysis and classical analytic number theory paper (assuming only GRH for $\mathrm{Sym}^m E$ and qualitative Sato-Tate for the arithmetic discrepancy, plus an explicit observation bound for arithmetic scan recovery). Download the compiled 29-page PDF from the [v1.0.1 Release](https://github.com/OmoriRay/Zero-Resolution-L-Functions/releases/tag/v1.0.1) ([DOI: 10.5281/zenodo.25526439](https://doi.org/10.5281/zenodo.25526439)).
> - **Full SIT Companion Monograph & Lean 4 Verification:** For the Synthetic Intersection Theory (SIT) verification of the observation bound, deeper arithmetic-bundle energy theory, and the **27 Mathlib4 real-analysis lemmas** (out of 83 audited Lean 4 theorems) supporting the cross-kernel, threshold, pair-tail, and phase identities, see **[OmoriRay/Spectral-Resolution-SIT](https://github.com/OmoriRay/Spectral-Resolution-SIT)** ([DOI: 10.5281/zenodo.25526028](https://doi.org/10.5281/zenodo.25526028)).

Version 1.0.0, December 22, 2026

The paper compares the zero measure with a continuous density and studies
recovery from squared sinc peaks. The abstract sampling and recovery results
use only their stated analytic hypotheses. The arithmetic discrepancy
assumes GRH for the chosen symmetric power and qualitative Sato-Tate.
The recovery application also assumes the displayed one-sided observation
bound. It does not establish a spacing law for the zeros.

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
