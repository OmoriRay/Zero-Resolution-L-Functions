# Exact Bounded-Lipschitz Discrepancy and Spectral Resolution for Symmetric Power L-Function Zeros

[Read the v1.2.0 preprint (PDF)](paper/paper.pdf)

[![Preprint source](https://img.shields.io/badge/source-v1.2.0-blue)](paper/main.tex)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25842055.svg)](https://doi.org/10.5281/zenodo.25842055)
[![Companion Monograph](https://img.shields.io/badge/companion-Spectral--Resolution--SIT-informational)](https://github.com/OmoriRay/Spectral-Resolution-SIT)

> **Reading Guide (Companion Papers):**
> - The **standalone paper** has no SIT dependency. See the [previous v1.1.0 release](https://github.com/OmoriRay/Zero-Resolution-L-Functions/releases/tag/v1.1.0) for the earlier PDF.
> - The **[companion monograph](https://github.com/OmoriRay/Spectral-Resolution-SIT)** ([v6.0.2 on Zenodo](https://doi.org/10.5281/zenodo.25526028)) verifies the observation bound within Synthetic Intersection Theory (SIT) under its own hypotheses. It also develops arithmetic-bundle energy theory and reports **27 Mathlib4 real-analysis lemmas** (out of 83 audited Lean 4 theorems) supporting the cross-kernel, threshold, pair-tail, and phase identities.

**Version 1.2.0, December 31, 2026. Independent AI review passed.**
The DOI identifies the [v1.2.0 release](https://github.com/OmoriRay/Zero-Resolution-L-Functions/releases/tag/v1.2.0).

For a non-CM elliptic curve over the rationals, Theorem 1.1 assumes GRH
for the chosen symmetric power L-function. Symmetric power automorphy
and qualitative Sato-Tate are unconditional in this setting.

## Recovery from the whole scan

Theorem 1.3 and Corollary 1.4 retain the worst-case criterion for
thresholding the original scan. Theorem 1.5 first filters the whole
real line under the same pointwise bound (1.1). For
$\eta=\Lambda_T/L\to0$ and $n=\lceil\log(1/\eta)\rceil$, the new
peak has mass $2\pi$ and bandwidth $1/2$ before dilation by $L$.
With a sufficiently large fixed threshold factor the normalized
first-order error has order

$$
\min(1,B/L)+\eta\log(1/\eta).
$$

For $B=1$, the length $L=\Lambda_T^2\log\Lambda_T$ gives error of
order $1/\Lambda_T$, below the discrepancy in order. The original
criterion fails at that length. The bounds are specific to the two
estimators. The filter gives no squared-multiplicity or spacing
conclusion. Appendix A treats sampling, support gaps and non-attainment.

## Arithmetic sources

The following links pin the written OpenAI preprints at commit
`25d68c071b4859f800ddbe07a3d51f37830104d2`. We checked the statements and
normalizations. Independent verification of the upstream proofs is
pending. The conditional proof using GRH remains available.

- The December 19 [Definition 1.2 and Theorem 1.3](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L275-L321)
  place the arithmetic line at $(m+1)/2$, hence the unitary line at
  $1/2$ after subtracting $m/2$. The [unitary definition and non-CM case](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L47263-L47285)
  and [local bounds](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L47299-L47301)
  agree with Section 3 on degree, conductor, bad factors and gamma
  shifts. Only the untwisted symmetric power is used.
- The December 11 [Theorem 1.1](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L104-L107)
  concerns open-strip zeros of Dedekind zeta functions for every number
  field. The December 19 paper identifies its [auxiliary-field use](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L1438-L1441)
  and [Dedekind zero input](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/build/main.tex#L10226-L10243).
  The present argument needs no separate Dedekind hypothesis.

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

From the repository root run `node .github/check.mjs` and
`python -X utf8 scripts/verify_filter.py`. The standard-library
certificate checks exact rational box convolutions, the scaled
triangular inverse, tail and clipping inequalities, and rejects
deliberately altered inputs. These finite examples supplement the
analytic proof.

From `paper/` run `tectonic main.tex` and `tectonic tlms-submission.tex`.
Copy `main.pdf` to the tracked `paper.pdf`. Both edition-specific PDFs
and intermediate files are local build products.
