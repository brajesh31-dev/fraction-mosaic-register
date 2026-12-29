# Fraction Mosaic Register

A local mathematical study of fractions as partitions of equal wholes. Compare two bounded fractions exactly with visual tiles, reduced form, least common denominator and cross-products. The original interface is a two-color geometry proof, not an assessment.

![Original equal-whole mosaic illustration](site/art/register.svg)

[Open the register](https://brajesh31-dev.github.io/fraction-mosaic-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Explore the partitions
Use two numerator and denominator controls. Denominators are integers from 2 through 12; each numerator is an integer from zero through its denominator. Changing a denominator clamps its existing numerator. Invalid typed values cannot apply; draft visuals are cleared and the last applied values remain. Apply adopts a valid distinct draft, Undo restores the prior applied pair, and Reset returns to 1/2 and 2/4. Each original strip occupies an identical 660-unit viewbox with equal-size parts. Filled tiles indicate the numerator. A second pair of strips uses the least common denominator, so corresponding tiles represent the same fraction of each whole. Numeric receipts make the result explicit without depending on color.

| A | B | Relation | Common partition |
|---|---|---|---|
| 1/2 | 2/4 | = | 2/4 and 2/4 |
| 2/3 | 3/5 | > | 10/15 and 9/15 |
| 0/4 | 4/4 | < | 0/4 and 4/4 |
| 10/11 | 11/12 | < | 120/132 and121/132 |

The comparison assumes both wholes have equal size. Fractions representing different real objects cannot be compared physically without context. Reduction uses the greatest common divisor, and the least common denominator is the denominator product divided by their greatest common divisor. Cross-products a×d versus c×b establish ordering without floating point approximations. Zero reduces to 0/1 and full coverage to 1/1. Visual SVG geometry may use fractional coordinate numbers; arithmetic remains integer exact.

```mermaid
flowchart TD
 A[Draft numerators and denominators] --> B{Valid bounded integers?}
 B -- No --> C[Applied state retained]
 B -- Yes --> D[GCD reduction and LCM]
 D --> E[Exact cross multiplication]
 E --> F[Draft tiles and receipts]
 F --> G[Apply]
 G --> H[Applied original and common mosaic]
 H --> I[Undo or reset]
```

## Run and verify
Serve static site directory over HTTP; runtime is dependency-free. Node24 npm test checks every 88×88=7744 ordered pair with independent divisor/multiple enumeration and BigInt cross-products, tile counts, bounds and transaction history. Hosted browser gates exercise actual SVG elements, filled counts and geometry, native numeric controls, keyboard/touch, narrow viewports, long common denominator and invalid draft behavior. Actual hosted and independent public verification is recorded below.

## Sources and limits
[Common Core Grade 4 Number and Operations—Fractions](https://www.thecorestandards.org/Math/Content/4/NF/) emphasizes fraction equivalence, order and equal-whole models. This is broad educational context; no copied exercises, diagrams or curriculum alignment claim. The bounded denominator choice is an original model and is not presented as a grade-level standard. All examples, source and illustration are independently authored. NASA Space Apps Create Your Own Challenge is broad educational inspiration, not official entry or affiliation. No personal data, measurement, assessment, financing, storage, external runtime or audio.

See [security](SECURITY.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md) and [notice](NOTICE.md). Public source availability does not grant a distribution license.

## Verified results · 29 December 2026

- [Pages run 52497279711](https://github.com/brajesh31-dev/fraction-mosaic-register/actions/runs/52497279711): all three Node suites passed, including all 7,744 bounded valid ordered pairs with independent integer oracle; hosted Chromium browser matrix, artifact and deployment passed. Separate verification of the exact published model checked an additional 61,952 assertions for all pairs by independent divisor/multiple enumeration and BigInt comparison.
- [CodeQL run 52497279655](https://github.com/brajesh31-dev/fraction-mosaic-register/actions/runs/52497279655): JavaScript/TypeScript and Actions analyses successfully uploaded; actual scan logs reported 4/4 JavaScript, 2/2 Actions and 1/1 HTML; Actions invocation separately reported 2/2.
- Independent [live register](https://brajesh31-dev.github.io/fraction-mosaic-register/): default 1/2 = 2/4 with actual six SVG strips; draft 2/3 > 3/5 left applied default until Apply, then 10/15 > 9/15 exact shared tiles and cross products. At 10/11 < 11/12, actual common strips rendered 132 rectangles apiece, with 120 and 121 filled respectively, ending at coordinate 660. Zero/full 0/4 < 4/4 reduced 0/1 and 1/1. Undo and Reset restored prior state and default. Changing denominator 11 to 3 clamped numerator 10 to 3; manually typing 8 disabled Apply and preserved applied state. Observed desktop document did not exceed viewport width.
- Repository main only, zero open PRs/issues. Actual Malware, Dependabot, Code scanning and Secret scanning alert lists showed zero open findings at inspection; a point-in-time observation, not a guarantee of perfect security. No distribution license or registry publication asserted.
