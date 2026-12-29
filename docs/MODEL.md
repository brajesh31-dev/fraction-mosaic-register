# Rational fractions

State {a,b,c,d} represents a/b and c/d. Inputs must all be integers, 2≤b,d≤12, 0≤a≤b and0≤c≤d. Valid denominator edits clamp the corresponding existing integer numerator into its new range. Invalid typed values block applying. The greatest common divisor uses Euclidean remainder iteration; gcd(0,d)=d. Reduced numerators and denominators are exact integer quotients. Common denominator m=bd/gcd(b,d)≤132; left numerator a(m/b), right c(m/d). Ordering uses a×d and c×b. Each product is bounded and exactly representable as a JavaScript integer. No decimal fraction comparison is needed.

A strip SVG has viewBox 0 0 660 50. For d equal pieces, each actual rectangle has width660/d and x=i×width; the first n have filled=true. Common strips use exactly m pieces with integer filled counts left/right. Both original and common strips represent the same whole width. Fractional geometry is browser coordinate arithmetic and does not determine the ordering. Numeric receipts and cross-products are available independent of color.

Draft and applied snapshots are distinct. Apply validates and stores only a changed valid snapshot; history caps32. Undo restores earlier applied input and replaces draft. Reset clears everything. No persistence.
