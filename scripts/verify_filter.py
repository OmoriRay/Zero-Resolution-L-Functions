"""Exact finite checks for (1.2) and the proof of filtered recovery."""

from fractions import Fraction as Q
from math import comb, factorial


def require(condition, name):
    if not condition:
        raise AssertionError(name)


def check(n, eta, *, width=8, power=2, mass=1, slope=1, scale=1,
          split=16, threshold=3, clip_noise=False):
    # (11/4)^(n-1) < 1/eta < (27/10)^n certifies the natural-log ceiling.
    require(Q(11, 4)**(n-1) < 1/eta < Q(27, 10)**n, "ceiling")
    a, b = Q(1, 16), Q(1, width*n)
    m = power*n
    radius = 4*a + m*b
    require(radius == Q(1, 2), "bandwidth")

    # Fourier transform divided by 2*pi before normalization is the
    # density of a sum of 4 and m centered uniform variables. Inclusion-
    # exclusion on the box gives truncated powers with these knots.
    knots = [(2*i*a + 2*j*b - radius, (-1)**(i+j)*comb(4, i)*comb(m, j))
             for i in range(5) for j in range(m+1)]

    def density(x, derivative=0):
        degree = m + 3 - derivative  # -1 gives the cumulative integral
        total = sum(w * max(0, x-k)**degree for k, w in knots)
        return total / (factorial(degree)*(2*a)**4*(2*b)**m)

    require(density(radius, -1) == 1 and density(0, -1) == Q(1, 2), "box mass")
    require(all(density(radius, j) == 0 for j in range(3)), "endpoint")
    require(density(0) > 0 and density(0, 1) == 0, "center")
    c = mass / density(0)
    require(c*density(0) == 1, "peak mass")
    # Probe physical frequencies L*x, including a band edge and exterior.
    L = 5/eta
    for x in (Q(0), Q(1, 16), Q(1, 4), radius, Q(3, 4)):
        target = c*density(x)
        require(target == c*density(-x) and (target > 0) == (x < radius),
                "support")
        u = L*x/(scale*L)
        inverse = c*density(u)/(1-slope*u) if u <= radius else 0
        require((1-x)*inverse == target, "triangular inverse")

    require((1/(split*n*b))**m <= Q(1, 4)**n <= eta, "tail")
    # C_0=2. Probe both noise signs and the two clipping breakpoints.
    lo, hi = (threshold-2)*eta, (threshold+2)*eta
    require(lo > 0, "margin")
    for signal in (0, lo/2, lo, threshold*eta, hi, 2*hi):
        for noise in (-2*eta, 0, 2*eta):
            observed = signal + (abs(noise) if clip_noise else noise)
            loss = signal - max(0, observed-threshold*eta)
            require(min(signal, lo) <= loss <= min(signal, hi), "sandwich")
            require(signal - max(0, observed-threshold*eta) ==
                    min(signal, threshold*eta-noise), "signed noise")


def main():
    cases = [(1, 2), (2, 4), (4, 32), (8, 2048)]
    for n, denominator in cases:
        check(n, Q(1, denominator))
    mutations = [
        ("ceiling", dict(n=3)),
        ("bandwidth", dict(width=4)),
        ("bandwidth", dict(power=1)),
        ("peak mass", dict(mass=2)),
        ("triangular inverse", dict(slope=0)),
        ("triangular inverse", dict(scale=2)),
        ("tail", dict(split=12)),
        ("margin", dict(threshold=2)),
        ("signed noise", dict(clip_noise=True)),
    ]
    for expected, change in mutations:
        try:
            check(**(dict(n=4, eta=Q(1, 32)) | change))
        except AssertionError as error:
            if error.args != (expected,):
                raise
        else:
            raise AssertionError(f"mutation survived {change}")
    print(f"PASS {len(cases)} rational cases, {len(mutations)} mutations rejected")


if __name__ == "__main__":
    main()
