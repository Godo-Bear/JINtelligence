/* More Year 10A (extension) maths, written fresh for JINtelligence from the Victorian Curriculum Year 10 and 10A strands:
   trigonometry, quadratics, indices and surds, logarithms, exponentials and compound interest, circle geometry,
   probability and statistics, and surface area and volume. Each topic has a lesson, three worked examples and 12 questions.
   Adds to the Year 10A group made in year10a.js, so it must load after that file and before app.js. */
(function () {
  "use strict";
  const { mc, num, build } = window.__moreTopicTools;
  const make = (id, name, icon, info, list) => ({ id, name, icon, ...info, questions: build(`${id}-`, list) });
  const group = YEAR_LEVELS.find((y) => y.id === "10a");
  if (!group) return;

  group.topics.push(
    make("y10a-trig", "Trigonometry", "📐", {
      blurb: "Sine, cosine and tangent in right-angled triangles: finding sides and angles, and angles of elevation.",
      recap: "In a right-angled triangle, sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse and tan θ = opposite ÷ adjacent. Use them to find a missing side, or use the inverse buttons on a calculator to find an angle.",
      example: "Surveyors measure the angle of elevation to the top of a building and the distance to its base, then use tan to work out how tall it is.",
      workedExample: {
        1: { question: "A right-angled triangle has an angle of 30° and a hypotenuse of 10 cm. Find the side opposite the 30° angle.", walkthrough: "Opposite and hypotenuse means sine. sin 30° = opposite ÷ 10, so opposite = 10 × sin 30° = 10 × 0.5 = 5 cm." },
        2: { question: "In a right-angled triangle the opposite side is 5 and the hypotenuse is 13. Find the angle θ to the nearest degree.", walkthrough: "sin θ = 5 ÷ 13 = 0.3846… Use the inverse: θ = sin⁻¹(0.3846) = 22.6°, which is 23° to the nearest degree." },
        3: { question: "From a point 50 m from the base of a tower, the angle of elevation of the top is 35°. How tall is the tower, to the nearest metre?", walkthrough: "The distance along the ground is the adjacent side and the height is the opposite side, so use tan. tan 35° = height ÷ 50, so height = 50 × tan 35° = 50 × 0.7002 ≈ 35 m." },
      },
    }, [
      mc(1, "In a right-angled triangle, tan θ equals:", ["opposite ÷ adjacent", "opposite ÷ hypotenuse", "adjacent ÷ hypotenuse", "hypotenuse ÷ opposite"], "tan θ = opposite ÷ adjacent (the memory aid SOH CAH TOA helps)."),
      num(1, "A right-angled triangle has an opposite side of 3 and a hypotenuse of 5. What is sin θ as a decimal?", 0.6, "sin θ = 3 ÷ 5 = 0.6."),
      num(1, "tan θ = 1. What is θ, in degrees?", 45, "tan 45° = 1, so θ = 45°."),
      num(2, "A right-angled triangle has an angle of 30° and a hypotenuse of 10 cm. How long is the side opposite the 30° angle, in cm?", 5, "10 × sin 30° = 10 × 0.5 = 5 cm."),
      num(2, "In a right-angled triangle the opposite side is 6 and the adjacent side is 8. What is tan θ as a decimal?", 0.75, "tan θ = 6 ÷ 8 = 0.75."),
      num(2, "A right-angled triangle has an angle of 60° and an adjacent side of 4 cm. How long is the hypotenuse, in cm?", 8, "cos 60° = 4 ÷ hypotenuse, so hypotenuse = 4 ÷ 0.5 = 8 cm."),
      num(2, "sin θ = 0.5 for an acute angle θ. What is θ, in degrees?", 30, "sin 30° = 0.5, so θ = 30°."),
      mc(2, "Which trigonometric ratio uses the side next to the angle and the hypotenuse?", ["Cosine", "Sine", "Tangent", "Secant"], "Cosine = adjacent ÷ hypotenuse."),
      num(3, "A 6 m ladder leans against a wall at 70° to the ground. How high up the wall does it reach, in metres to 1 decimal place?", 5.6, "height = 6 × sin 70° = 6 × 0.9397 ≈ 5.6 m.", 0.05),
      num(3, "From a point 50 m from the base of a tower, the angle of elevation of the top is 35°. How tall is the tower, to the nearest metre?", 35, "height = 50 × tan 35° ≈ 35 m.", 0.5),
      num(3, "A right-angled triangle has an opposite side of 5 and a hypotenuse of 13. Find the angle θ to the nearest degree.", 23, "sin θ = 5 ÷ 13, so θ = sin⁻¹(0.3846) ≈ 22.6°, which is 23°."),
      num(3, "A ship sails 12 km due east, then 5 km due north. How far is it from where it started, in km?", 13, "The two legs are at right angles: √(12² + 5²) = √169 = 13 km."),
    ]),

    make("y10a-quadratics", "Quadratics and Parabolas", "🏹", {
      blurb: "Expanding, factorising and solving quadratic equations, and reading turning points and intercepts of parabolas.",
      recap: "A quadratic equation can be solved by factorising and using the null factor law, or with the quadratic formula. The graph of a quadratic is a parabola, with a turning point and intercepts.",
      example: "A thrown ball follows a parabola. Solving the quadratic tells you when it lands, and the turning point tells you its maximum height.",
      workedExample: {
        1: { question: "Solve x² − 7x + 12 = 0.", walkthrough: "Find two numbers that multiply to 12 and add to −7: −3 and −4. So (x − 3)(x − 4) = 0 and x = 3 or x = 4." },
        2: { question: "What is the turning point of y = (x − 3)² + 2?", walkthrough: "In the form y = (x − h)² + k, the turning point is (h, k) = (3, 2). Since the x² term is positive the parabola opens upwards, so 2 is the minimum value of y." },
        3: { question: "Use the quadratic formula to solve x² − 2x − 3 = 0.", walkthrough: "a = 1, b = −2, c = −3. x = (2 ± √(4 + 12)) ÷ 2 = (2 ± 4) ÷ 2, so x = 3 or x = −1." },
      },
    }, [
      num(1, "Expand (x + 2)(x + 5). What is the coefficient of x?", 7, "x² + 5x + 2x + 10 = x² + 7x + 10, so the coefficient of x is 7."),
      num(1, "Solve x² = 49. What is the positive solution?", 7, "x = ±7, and the positive solution is 7."),
      mc(1, "Which is the factorised form of x² + 5x + 6?", ["(x + 2)(x + 3)", "(x + 1)(x + 6)", "(x − 2)(x − 3)", "(x + 5)(x + 1)"], "2 × 3 = 6 and 2 + 3 = 5."),
      num(2, "Solve x² − 7x + 12 = 0. What is the larger solution?", 4, "(x − 3)(x − 4) = 0, so x = 3 or x = 4. The larger is 4."),
      num(2, "Solve x² − 9 = 0. What is the negative solution?", -3, "x² = 9, so x = ±3. The negative solution is −3."),
      num(2, "What is the y-intercept of y = x² − 4x + 7?", 7, "Let x = 0: y = 7."),
      num(2, "The parabola y = (x − 3)² + 2 opens upwards. What is its minimum value of y?", 2, "The turning point is (3, 2), so the minimum y-value is 2."),
      num(3, "Solve 2x² − 8x = 0. What is the non-zero solution?", 4, "Factorise: 2x(x − 4) = 0, so x = 0 or x = 4."),
      num(3, "Use the quadratic formula to find the larger solution of x² − 2x − 3 = 0.", 3, "x = (2 ± √16) ÷ 2 = (2 ± 4) ÷ 2, so x = 3 or x = −1."),
      num(3, "A ball's height is h = −t² + 6t metres after t seconds. After how many seconds does it return to the ground (t > 0)?", 6, "−t² + 6t = 0 gives t(6 − t) = 0, so t = 6."),
      num(3, "A ball's height is h = −t² + 6t metres after t seconds. What is its maximum height, in metres?", 9, "The turning point is halfway between t = 0 and t = 6, at t = 3. h = −9 + 18 = 9 m."),
      mc(3, "The discriminant of x² − 4x + 4 = 0 is 0. This means the equation has:", ["one repeated solution", "two different solutions", "no solutions", "three solutions"], "b² − 4ac = 16 − 16 = 0, which gives exactly one (repeated) solution, x = 2."),
    ]),

    make("y10a-indices", "Indices and Surds", "√", {
      blurb: "Index laws, zero, negative and fractional indices, scientific notation, and simplifying surds.",
      recap: "Index laws let you simplify powers: add indices when multiplying, subtract when dividing, and multiply when raising a power to a power. A fractional index means a root, and a surd is a root that is not a whole number.",
      example: "Scientists use scientific notation such as 3 × 10⁸ m/s for the speed of light, and surds like √2 appear in the diagonal of a square.",
      workedExample: {
        1: { question: "Simplify a³ × a⁴ and (a²)³.", walkthrough: "Add the indices when multiplying: a³ × a⁴ = a⁷. Multiply the indices for a power of a power: (a²)³ = a⁶." },
        2: { question: "Evaluate 16^(3/4).", walkthrough: "The denominator 4 means the fourth root: 16^(1/4) = 2. The numerator 3 means cube it: 2³ = 8." },
        3: { question: "Simplify √50.", walkthrough: "Write 50 as 25 × 2 and take the square root of 25: √50 = √25 × √2 = 5√2." },
      },
    }, [
      num(1, "Evaluate 2⁵.", 32, "2 × 2 × 2 × 2 × 2 = 32."),
      num(1, "Evaluate 5⁰.", 1, "Any non-zero number to the power 0 is 1."),
      mc(1, "Simplify a³ × a⁴.", ["a⁷", "a¹²", "a¹", "2a⁷"], "Add the indices: 3 + 4 = 7."),
      mc(2, "Simplify (a²)³.", ["a⁶", "a⁵", "a⁸", "3a²"], "Multiply the indices: 2 × 3 = 6."),
      num(2, "Evaluate 2⁻³ as a decimal.", 0.125, "2⁻³ = 1 ÷ 2³ = 1 ÷ 8 = 0.125."),
      num(2, "Evaluate 27^(1/3).", 3, "The power 1/3 means the cube root: ∛27 = 3."),
      num(2, "√50 can be written as k√2. What is k?", 5, "√50 = √(25 × 2) = 5√2."),
      num(2, "Evaluate 16^(3/4).", 8, "16^(1/4) = 2, and 2³ = 8."),
      num(3, "Write 4.5 × 10⁻³ as a decimal.", 0.0045, "Move the decimal point 3 places to the left: 0.0045."),
      num(3, "Evaluate (3√2)².", 18, "(3√2)² = 3² × (√2)² = 9 × 2 = 18."),
      num(3, "Rationalise 6 ÷ √3. The answer is k√3. What is k?", 2, "6 ÷ √3 = 6√3 ÷ 3 = 2√3."),
      num(3, "Solve 3^x = 81.", 4, "81 = 3⁴, so x = 4."),
    ]),

    make("y10a-logs", "Logarithms", "🔢", {
      blurb: "What a logarithm means, the log laws, and using them to solve exponential equations.",
      recap: "A logarithm is the inverse of a power: log_a(x) = y means aʸ = x. The log laws are log(ab) = log a + log b, log(a/b) = log a − log b and log(aⁿ) = n log a.",
      example: "Earthquakes are measured on a logarithmic scale, so each step up the Richter scale means about 10 times more shaking.",
      workedExample: {
        1: { question: "Evaluate log₃ 81.", walkthrough: "Ask: 3 to what power gives 81? 3⁴ = 81, so log₃ 81 = 4." },
        2: { question: "Evaluate log₁₀ 2 + log₁₀ 5.", walkthrough: "Use log a + log b = log(ab): log₁₀(2 × 5) = log₁₀ 10 = 1." },
        3: { question: "Solve 2ˣ = 32.", walkthrough: "Write 32 as a power of 2: 32 = 2⁵. So 2ˣ = 2⁵ and x = 5, which is the same as x = log₂ 32." },
      },
    }, [
      num(1, "Evaluate log₁₀ 1000.", 3, "10³ = 1000, so the logarithm is 3."),
      num(1, "If 2⁴ = 16, what is log₂ 16?", 4, "The logarithm is the power: 4."),
      mc(1, "What is log_a(1) for any base a?", ["0", "1", "a", "It is undefined"], "a⁰ = 1, so log_a(1) = 0."),
      num(2, "Evaluate log₃ 81.", 4, "3⁴ = 81."),
      num(2, "Evaluate log₁₀ 2 + log₁₀ 5.", 1, "log₁₀(2 × 5) = log₁₀ 10 = 1."),
      num(2, "Evaluate log₂ 32 − log₂ 4.", 3, "5 − 2 = 3 (or log₂ 8 = 3)."),
      num(2, "Evaluate log₅ 125.", 3, "5³ = 125."),
      num(3, "Solve 2ˣ = 32.", 5, "32 = 2⁵, so x = 5."),
      num(3, "Evaluate log₂(1/8).", -3, "1/8 = 2⁻³, so the logarithm is −3."),
      num(3, "Solve log₃ x = 4.", 81, "x = 3⁴ = 81."),
      mc(3, "Which expression is equal to log a + log b?", ["log(ab)", "log(a + b)", "(log a)(log b)", "log(a/b)"], "Adding logs of the same base multiplies the numbers inside."),
      num(3, "Evaluate 3 log₂ 2 + log₂ 8.", 6, "3 × 1 + 3 = 6."),
    ]),

    make("y10a-exponential", "Exponentials and Compound Interest", "📊", {
      blurb: "Exponential growth and decay, and compound interest compared with simple interest.",
      recap: "In exponential growth or decay, a quantity is multiplied by the same factor each period. Compound interest uses A = P(1 + r)ⁿ, where P is the principal, r is the rate per period and n is the number of periods.",
      example: "A bank account that earns compound interest grows faster each year because the interest also earns interest.",
      workedExample: {
        1: { question: "$2000 is invested at 5% p.a. compound interest. What is it worth after 2 years?", walkthrough: "A = 2000 × 1.05² = 2000 × 1.1025 = $2205." },
        2: { question: "A car worth $20 000 loses 10% of its value each year. What is it worth after 2 years?", walkthrough: "Multiply by 0.9 each year: 20 000 × 0.9² = 20 000 × 0.81 = $16 200." },
        3: { question: "A radioactive sample of 80 g has a half-life of 5 years. How much remains after 15 years?", walkthrough: "15 years is 3 half-lives: 80 → 40 → 20 → 10. So 10 g remains." },
      },
    }, [
      num(1, "A population of 100 doubles every year. How many are there after 3 years?", 800, "100 × 2³ = 800."),
      num(1, "$1000 earns 10% interest in one year. What is the total at the end of the year, in dollars?", 1100, "1000 × 1.1 = $1100."),
      mc(1, "Exponential growth means a quantity:", ["is multiplied by a constant factor each period", "increases by a constant amount each period", "stays the same", "only ever decreases"], "In exponential growth the same multiplier is applied every period."),
      num(2, "$2000 is invested at 5% p.a. compound interest. What is it worth after 2 years, in dollars?", 2205, "2000 × 1.05² = 2000 × 1.1025 = $2205."),
      num(2, "A car worth $20 000 loses 10% of its value each year. What is it worth after 2 years, in dollars?", 16200, "20 000 × 0.9² = $16 200."),
      num(2, "For y = 3 × 2ˣ, find y when x = 4.", 48, "3 × 16 = 48."),
      num(2, "A colony of 10 bacteria triples every hour. How many are there after 2 hours?", 90, "10 × 3² = 90."),
      num(3, "$5000 is invested at 6% p.a. compounded annually for 3 years. How much interest is earned, to the nearest dollar?", 955, "5000 × 1.06³ ≈ 5955.08, so the interest is about $955.", 1),
      num(3, "$1000 is invested at 10% p.a. compound interest. After how many whole years is it first worth more than double?", 8, "1.1⁷ ≈ 1.949 and 1.1⁸ ≈ 2.144, so it takes 8 years."),
      num(3, "A quantity follows y = 100 × (0.5)ᵗ. Find y when t = 3.", 12.5, "100 × 0.125 = 12.5."),
      num(3, "A sample of 80 g has a half-life of 5 years. How many grams remain after 15 years?", 10, "That's 3 half-lives: 80 → 40 → 20 → 10."),
      mc(3, "Why does compound interest grow faster than simple interest?", ["Interest is also earned on the interest already added", "The interest rate is always higher", "It is paid more often by law", "The starting amount is bigger"], "With compound interest, each period's interest is added to the balance and then earns interest itself."),
    ]),

    make("y10a-circles", "Circle Geometry", "⭕", {
      blurb: "Angles in circles: centre and circumference, the same segment, semicircles, cyclic quadrilaterals and tangents.",
      recap: "The angle at the centre is twice the angle at the circumference on the same arc. Angles in the same segment are equal, the angle in a semicircle is 90°, opposite angles in a cyclic quadrilateral add to 180°, and a tangent is perpendicular to the radius.",
      example: "A security camera in the middle of a round courtyard sees the same arc at twice the angle of one standing on the edge.",
      workedExample: {
        1: { question: "The angle at the centre of a circle is 80°. What is the angle at the circumference standing on the same arc?", walkthrough: "The angle at the centre is twice the angle at the circumference, so the angle at the circumference is 80° ÷ 2 = 40°." },
        2: { question: "A cyclic quadrilateral has one angle of 110°. What is the opposite angle?", walkthrough: "Opposite angles of a cyclic quadrilateral add to 180°, so the opposite angle is 180° − 110° = 70°." },
        3: { question: "A chord is 16 cm long and is 6 cm from the centre of the circle. Find the radius.", walkthrough: "The perpendicular from the centre bisects the chord, giving a right-angled triangle with sides 8 and 6. Radius = √(8² + 6²) = √100 = 10 cm." },
      },
    }, [
      num(1, "What is the size, in degrees, of an angle in a semicircle (the angle at the circumference standing on a diameter)?", 90, "The angle in a semicircle is always 90°."),
      num(1, "A tangent to a circle meets the radius at the point of contact. What angle do they make, in degrees?", 90, "A tangent is perpendicular to the radius."),
      mc(1, "What is a line segment from the centre of a circle to its edge called?", ["A radius", "A chord", "A tangent", "An arc"], "A radius joins the centre to a point on the circle."),
      num(2, "The angle at the centre is 80°. What is the angle at the circumference on the same arc, in degrees?", 40, "80° ÷ 2 = 40°."),
      num(2, "Two angles stand on the same chord and are on the same side of it. One is 35°. What is the other, in degrees?", 35, "Angles in the same segment are equal."),
      num(2, "A cyclic quadrilateral has an angle of 110°. What is the opposite angle, in degrees?", 70, "180° − 110° = 70°."),
      num(2, "A right-angled triangle has its right angle at the point where a radius meets a tangent, and another angle of 40°. What is the third angle, in degrees?", 50, "180° − 90° − 40° = 50°."),
      mc(2, "Angles at the circumference standing on the same arc are:", ["equal", "supplementary", "right angles", "double each other"], "They are all equal, whichever point on the circumference you choose."),
      num(3, "The angle at the circumference is 52°. What is the angle at the centre on the same arc, in degrees?", 104, "52° × 2 = 104°."),
      num(3, "ABCD is a cyclic quadrilateral with angle A = 85° and angle B = 100°. Find angle D, in degrees.", 80, "Angle D is opposite angle B, so D = 180° − 100° = 80°."),
      num(3, "Two tangents are drawn to a circle from the same point outside it. One is 12 cm long. How long is the other, in cm?", 12, "Tangents from an external point are equal in length."),
      num(3, "A chord is 16 cm long and is 6 cm from the centre of the circle. What is the radius, in cm?", 10, "√(8² + 6²) = 10 cm."),
    ]),

    make("y10a-probability", "Probability and Statistics", "🎲", {
      blurb: "Multi-step probability with and without replacement, conditional probability, Venn diagrams, and measures of spread.",
      recap: "For independent events, multiply probabilities: P(A and B) = P(A) × P(B). Without replacement, the second probability changes. Conditional probability is P(B | A) = P(A and B) ÷ P(A). The interquartile range (Q3 − Q1) measures spread without being affected by outliers.",
      example: "Doctors use conditional probability to work out how likely a patient is to have an illness given a positive test.",
      workedExample: {
        1: { question: "A bag has 4 red and 6 blue marbles. Two are taken without replacement. What is P(both red)?", walkthrough: "P(first red) = 4/10. With one red gone, P(second red) = 3/9. So P(both red) = 4/10 × 3/9 = 12/90 = 2/15 ≈ 0.13." },
        2: { question: "30 students: 18 play netball, 15 play tennis and 5 play neither. How many play both?", walkthrough: "25 students play at least one sport. 18 + 15 − both = 25, so both = 8." },
        3: { question: "Find the interquartile range of 3, 5, 7, 9, 11, 13, 15.", walkthrough: "The median is 9. Q1 (middle of 3, 5, 7) is 5 and Q3 (middle of 11, 13, 15) is 13. IQR = 13 − 5 = 8." },
      },
    }, [
      num(1, "A bag has 3 red and 7 blue marbles. What is the probability of picking a red marble, as a decimal?", 0.3, "3 ÷ 10 = 0.3."),
      num(1, "What is the mean of 2, 4, 6 and 8?", 5, "(2 + 4 + 6 + 8) ÷ 4 = 20 ÷ 4 = 5."),
      mc(1, "The median of a set of data is:", ["the middle value when the data is in order", "the most common value", "the sum divided by the number of values", "the largest value minus the smallest"], "The median is the middle value of the ordered data."),
      num(2, "Two fair coins are tossed. What is the probability of getting two heads, as a decimal?", 0.25, "0.5 × 0.5 = 0.25."),
      num(2, "Find the interquartile range of 3, 5, 7, 9, 11, 13, 15.", 8, "Q1 = 5 and Q3 = 13, so IQR = 8."),
      num(2, "A and B are independent events with P(A) = 0.4 and P(B) = 0.5. What is P(A and B)?", 0.2, "0.4 × 0.5 = 0.2."),
      num(2, "A spinner has sectors numbered 1 to 8, all equally likely. What is the probability of a prime number, as a decimal?", 0.5, "The primes are 2, 3, 5 and 7, so 4 ÷ 8 = 0.5."),
      num(2, "A bag has 4 red and 6 blue marbles. Two are taken without replacement. What is P(both red), as a decimal to 2 decimal places?", 0.13, "4/10 × 3/9 = 12/90 ≈ 0.13.", 0.005),
      num(3, "30 students: 18 play netball, 15 play tennis and 5 play neither. How many play both?", 8, "25 play at least one: 18 + 15 − both = 25, so both = 8."),
      num(3, "P(A and B) = 0.12 and P(A) = 0.4. Find P(B | A).", 0.3, "P(B | A) = 0.12 ÷ 0.4 = 0.3."),
      num(3, "What is the range of 4, 8, 8, 10 and 15?", 11, "15 − 4 = 11."),
      mc(3, "Which measure is least affected by an outlier?", ["The median", "The mean", "The range", "The maximum"], "The median depends only on the middle of the ordered data, so one extreme value barely changes it."),
    ]),

    make("y10a-measurement", "Surface Area and Volume", "🧊", {
      blurb: "Surface area and volume of prisms, cylinders, cones, pyramids and spheres.",
      recap: "Volume of a prism or cylinder = base area × height. A cone or pyramid is one-third of the matching prism or cylinder. A sphere has volume 4/3 πr³ and surface area 4πr².",
      example: "A water tank is a cylinder, a party hat is a cone and a basketball is a sphere. Their volumes tell you how much they hold.",
      workedExample: {
        1: { question: "Find the volume of a cylinder with radius 3 cm and height 4 cm, in terms of π.", walkthrough: "V = πr²h = π × 3² × 4 = 36π cm³." },
        2: { question: "Find the volume of a cone with radius 3 cm and height 4 cm, in terms of π.", walkthrough: "V = ⅓πr²h = ⅓ × π × 9 × 4 = 12π cm³." },
        3: { question: "A cone has radius 6 cm and height 8 cm. Find its slant height.", walkthrough: "The radius, height and slant height form a right-angled triangle: slant height = √(6² + 8²) = √100 = 10 cm." },
      },
    }, [
      num(1, "Find the surface area of a cube with side length 3 cm, in cm².", 54, "6 faces × 3² = 54 cm²."),
      num(1, "Find the volume of a rectangular prism measuring 2 cm by 3 cm by 4 cm, in cm³.", 24, "2 × 3 × 4 = 24 cm³."),
      num(1, "A cylinder has radius 3 cm and height 4 cm. Its volume is kπ cm³. What is k?", 36, "V = π × 3² × 4 = 36π."),
      num(2, "A cone has radius 3 cm and height 4 cm. Its volume is kπ cm³. What is k?", 12, "V = ⅓ × π × 9 × 4 = 12π."),
      num(2, "A sphere has radius 3 cm. Its volume is kπ cm³. What is k?", 36, "V = 4/3 × π × 27 = 36π."),
      num(2, "The curved surface area of a cylinder with radius 5 cm and height 2 cm is kπ cm². What is k?", 20, "Curved surface area = 2πrh = 2 × π × 5 × 2 = 20π."),
      num(2, "A square pyramid has a base of side 6 cm and a height of 5 cm. What is its volume, in cm³?", 60, "V = ⅓ × 36 × 5 = 60 cm³."),
      num(3, "A sphere has radius 5 cm. Its surface area is kπ cm². What is k?", 100, "4πr² = 4 × π × 25 = 100π."),
      num(3, "A cylinder has volume 200π cm³ and radius 5 cm. What is its height, in cm?", 8, "π × 25 × h = 200π, so h = 8."),
      num(3, "A cone has radius 6 cm and height 8 cm. What is its slant height, in cm?", 10, "√(6² + 8²) = 10 cm."),
      num(3, "A closed cylinder has radius 3 cm and height 5 cm. Its total surface area is kπ cm². What is k?", 48, "2πr² + 2πrh = 18π + 30π = 48π."),
      mc(3, "If the radius of a sphere is doubled, its volume is multiplied by:", ["8", "2", "4", "6"], "Volume depends on r³, and 2³ = 8."),
    ]),
  );

  Object.assign(TOPIC_LESSONS, {
    "y10a-trig": [
      { title: "SOH CAH TOA", text: "In a right-angled triangle, label the sides from the angle you are using: opposite, adjacent and hypotenuse.", points: ["sin θ = opposite ÷ hypotenuse", "cos θ = adjacent ÷ hypotenuse", "tan θ = opposite ÷ adjacent"] },
      { title: "Finding a side or an angle", text: "To find a side, pick the ratio that uses the side you know and the side you want, then rearrange. To find an angle, use the inverse button (sin⁻¹, cos⁻¹ or tan⁻¹).", points: ["Opposite = hypotenuse × sin θ.", "sin θ = 5 ÷ 13 → θ = sin⁻¹(5 ÷ 13) ≈ 23°."] },
      { title: "Angles of elevation", text: "The angle of elevation is measured up from the horizontal. Draw a right-angled triangle and use tan when you know the distance along the ground.", tip: "Check your calculator is in degree mode." },
    ],
    "y10a-quadratics": [
      { title: "Solving by factorising", text: "Write the equation as ... = 0, factorise, then use the null factor law: if two things multiply to 0, one of them is 0.", points: ["x² − 7x + 12 = (x − 3)(x − 4) = 0 → x = 3 or x = 4."] },
      { title: "The quadratic formula", text: "For ax² + bx + c = 0, x = (−b ± √(b² − 4ac)) ÷ 2a.", points: ["The discriminant b² − 4ac tells you how many solutions: positive = two, zero = one, negative = none."] },
      { title: "Parabolas", text: "In y = (x − h)² + k the turning point is (h, k). Set x = 0 for the y-intercept and y = 0 for the x-intercepts.", tip: "A negative x² term makes the parabola open downwards, so the turning point is a maximum." },
    ],
    "y10a-indices": [
      { title: "Index laws", text: "aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ ÷ aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1 and a⁻ⁿ = 1 ÷ aⁿ.", points: ["a³ × a⁴ = a⁷.", "2⁻³ = 1/8."] },
      { title: "Fractional indices", text: "a^(1/n) is the nth root of a. a^(m/n) means take the nth root, then raise to the power m.", points: ["27^(1/3) = 3.", "16^(3/4) = 2³ = 8."] },
      { title: "Surds", text: "A surd is a root that is not a whole number. Simplify by pulling out square factors, and rationalise a denominator by multiplying top and bottom by the surd.", points: ["√50 = √25 × √2 = 5√2.", "6 ÷ √3 = 6√3 ÷ 3 = 2√3."] },
    ],
    "y10a-logs": [
      { title: "What is a logarithm?", text: "log_a(x) = y means aʸ = x. It answers the question 'what power of a gives x?'.", points: ["log₃ 81 = 4 because 3⁴ = 81.", "log_a 1 = 0 and log_a a = 1."] },
      { title: "Log laws", text: "log(ab) = log a + log b. log(a/b) = log a − log b. log(aⁿ) = n log a.", points: ["log₁₀ 2 + log₁₀ 5 = log₁₀ 10 = 1."] },
      { title: "Solving exponential equations", text: "Write both sides as powers of the same base, or take the logarithm of both sides.", tip: "2ˣ = 32 means x = log₂ 32 = 5." },
    ],
    "y10a-exponential": [
      { title: "Growth and decay", text: "A quantity that is multiplied by the same factor each period grows or decays exponentially. Growth has a factor above 1, decay has a factor between 0 and 1.", points: ["Doubling every year: multiply by 2.", "Losing 10% each year: multiply by 0.9."] },
      { title: "Compound interest", text: "A = P(1 + r)ⁿ where P is the amount invested, r is the rate per period as a decimal and n is the number of periods.", points: ["$2000 at 5% for 2 years: 2000 × 1.05² = $2205."] },
      { title: "Half-life", text: "The half-life is the time for a quantity to halve. Halve it once for every half-life that passes.", tip: "Compound interest earns interest on interest; simple interest does not." },
    ],
    "y10a-circles": [
      { title: "Angles and arcs", text: "The angle at the centre is twice the angle at the circumference on the same arc. Angles at the circumference on the same arc are equal.", points: ["Centre angle 80° → circumference angle 40°."] },
      { title: "Special angles", text: "The angle in a semicircle is 90°. Opposite angles of a cyclic quadrilateral add to 180°.", points: ["If one angle of a cyclic quadrilateral is 110°, the opposite angle is 70°."] },
      { title: "Tangents and chords", text: "A tangent meets the radius at 90°. Two tangents from the same outside point are equal in length. A perpendicular from the centre bisects a chord.", tip: "Look for a right-angled triangle to use Pythagoras' theorem." },
    ],
    "y10a-probability": [
      { title: "Multi-step probability", text: "For independent events multiply the probabilities. Without replacement, the numbers in the second step change.", points: ["P(two reds from 4 red, 6 blue) = 4/10 × 3/9."] },
      { title: "Conditional probability and Venn diagrams", text: "P(B | A) = P(A and B) ÷ P(A). In a Venn diagram, the overlap is 'both'.", points: ["Both = total in A + total in B − total in at least one."] },
      { title: "Spread", text: "The range is largest minus smallest. The interquartile range is Q3 − Q1, the spread of the middle half of the data.", tip: "The median and IQR aren't affected much by outliers; the mean and range are." },
    ],
    "y10a-measurement": [
      { title: "Prisms and cylinders", text: "Volume = area of the base × height. The curved surface of a cylinder is 2πrh.", points: ["Cylinder r = 3, h = 4: V = π × 9 × 4 = 36π."] },
      { title: "Cones, pyramids and spheres", text: "A cone or pyramid is one third of the matching cylinder or prism. A sphere has V = 4/3 πr³ and surface area 4πr².", points: ["Cone r = 3, h = 4: V = ⅓ × π × 9 × 4 = 12π."] },
      { title: "Slant height", text: "A cone's slant height, radius and height form a right-angled triangle, so use Pythagoras' theorem.", tip: "Doubling the radius multiplies volume by 8 and surface area by 4." },
    ],
  });
})();
