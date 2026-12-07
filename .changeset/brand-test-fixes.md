---
'@halftone-ds/tokens': patch
---

A Google Fonts family outside the curated list now loads only the weights it has from 400 to 700 (Lato: 400 and 700;
Fragment Mono: 400), from a table of every family's weights (`lib/theme/google-weights.mjs`, `familyWeights`). Before,
every such family asked for 400 to 700, and `next/font` and `@expo-google-fonts` failed on the missing ones.
`halftone-tokens import` also seeds the neutral ramp from a grey dark page, so a warm light page no longer tints dark
surfaces. Where the brand colour reads below 4.5:1 as text on its page, primary becomes the brand's own nearest step
that reads (SwissBorg's green 700 for its green 500), or with none, the generator's choice, kept at AA. The colour stays
the ramp's seed.
