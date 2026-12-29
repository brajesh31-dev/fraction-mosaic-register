# Testing

Node24 npm test checks all 88×88=7744 ordered valid fraction pairs using independent divisor and least-multiple enumeration plus BigInt cross-products; reductions, relation, exact common counts, tile array sizes and bounds. Additional tests cover zero/full, maximum LCM132, invalid values, clamping, distinct Apply, Undo and history cap. No standards fixtures copied.

Hosted Pages tests real site at widths1280,768,390,320 and reduce/no-preference. Assertions cover actual SVG rectangle count/fill/coordinates, equal original wholes, initial equivalent fractions, draft isolation, Apply/Undo, common denominator15 and132, rightmost extent660, native number control keyboard/clamp, invalid numerator, zero/full, reset, strict document overflow,404/no page errors. These are intended gates until hosted success. CodeQL JS/TS and Actions full extractor opt-in.
