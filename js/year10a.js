/* Year 10A (extension) maths: Algebra, equations and linear relationships.
   Written fresh for JINtelligence, following the topic order of Essential Mathematics for the Victorian Curriculum
   Year 10 & 10A, Chapter 1 (review of algebra, linear equations, inequalities, straight lines, line segments, parallel and
   perpendicular lines, simultaneous equations, regions). The lessons, examples and questions are our own, not copied from the book.
   Year 10A is only available to accounts an admin gives it to (see Admin → Manage → Year level).
   Reuses mc()/num() from topics-more.js (the correct choice is always listed first and then shuffled).
   Runs after year8-10.js, before app.js. */
(function () {
  "use strict";
  const { mc, num, build } = window.__moreTopicTools;
  const make = (id, name, icon, info, list) => ({ id, name, icon, ...info, questions: build(`${id}-`, list) });

  const topics = [
    make("y10a-algebra", "Review of Algebra", "🔤", {
      blurb: "Terms, coefficients, like terms, expanding brackets, factorising with the highest common factor, and substituting.",
      recap: "Algebra uses pronumerals for unknown numbers. Collect like terms, expand brackets with the distributive law, factorise by taking out the highest common factor, and substitute carefully with the order of operations.",
      example: "A phone plan costs $20 plus $3 for each gigabyte. The expression 20 + 3g gives the cost for any number of gigabytes g.",
      workedExample: {
        1: { question: "Simplify 5x + 3y − 2x + 4y.", walkthrough: "Collect like terms: 5x − 2x = 3x and 3y + 4y = 7y. So the answer is 3x + 7y." },
        2: { question: "Expand and simplify 2(x + 5) − 3(x − 1).", walkthrough: "Expand each bracket: 2x + 10 − 3x + 3. Collect like terms: (2x − 3x) + (10 + 3) = −x + 13." },
        3: { question: "Factorise 12ab − 18b fully, then evaluate it when a = 2 and b = −1.", walkthrough: "The highest common factor of 12ab and 18b is 6b, so 12ab − 18b = 6b(2a − 3). Substitute: 6(−1)(2 × 2 − 3) = −6 × 1 = −6." },
      },
    }, [
      num(1, "Simplify 7a + 5a. What is the coefficient of a in your answer?", 12, "7a + 5a = 12a, so the coefficient is 12."),
      mc(1, "What is the coefficient of x² in the expression 5 − 3x²?", ["−3", "3", "5", "−5"], "The term is −3x², so the coefficient of x² is −3."),
      num(1, "Evaluate 3x − 4 when x = 5.", 11, "3 × 5 − 4 = 15 − 4 = 11."),
      num(1, "Expand 4(x + 3). What is the constant term?", 12, "4(x + 3) = 4x + 12, so the constant term is 12."),
      mc(2, "Which of these is 6x + 9 factorised fully?", ["3(2x + 3)", "6(x + 9)", "3(2x + 9)", "2(3x + 9)"], "The highest common factor of 6x and 9 is 3, and 6x + 9 = 3(2x + 3)."),
      num(2, "Expand and simplify 3(x + 2) − 2(x − 4). What is the constant term?", 14, "3x + 6 − 2x + 8 = x + 14, so the constant term is 14."),
      num(2, "Evaluate a² − 2bc when a = −3, b = 4 and c = 1.", 1, "(−3)² − 2 × 4 × 1 = 9 − 8 = 1."),
      mc(2, "Which pair of terms are like terms?", ["5ab² and −2b²a", "3xy and 3x", "4a²b and 4ab²", "x² and 2x"], "Like terms have exactly the same pronumerals with the same powers. b²a is the same as ab²."),
      num(3, "Simplify 12xy ÷ 4x, then evaluate the result when y = 5.", 15, "12xy ÷ 4x = 3y. When y = 5, 3 × 5 = 15."),
      num(3, "Factorise 8x²y − 12xy² fully. It equals 4xy(ax − by). What is a + b?", 5, "The highest common factor is 4xy. 8x²y ÷ 4xy = 2x and 12xy² ÷ 4xy = 3y, so the answer is 4xy(2x − 3y) and a + b = 2 + 3 = 5."),
      num(3, "Evaluate (x + y) ÷ 2 − xy when x = −2 and y = 6.", 14, "(−2 + 6) ÷ 2 − (−2)(6) = 2 − (−12) = 2 + 12 = 14."),
      mc(3, "When a = −2, which statement is true?", ["a³ < 0", "a² < 0", "−a² > 0", "a² = −4"], "a² = 4, −a² = −4 and a³ = −8. Only a³ < 0 is true."),
    ]),

    make("y10a-equations", "Solving Linear Equations", "⚖️", {
      blurb: "Solving equations with brackets, unknowns on both sides, and algebraic fractions.",
      recap: "To solve an equation, do the same operation to both sides to get the pronumeral by itself. With fractions, multiply every term by the lowest common denominator first.",
      example: "A plumber charges a $60 call-out fee plus $45 an hour. Solving 60 + 45h = 150 gives how long the job lasted.",
      workedExample: {
        1: { question: "Solve 4x − 7 = 2x + 9.", walkthrough: "Subtract 2x from both sides: 2x − 7 = 9. Add 7: 2x = 16. Divide by 2: x = 8." },
        2: { question: "Solve 3(2x − 1) = 21.", walkthrough: "Expand: 6x − 3 = 21. Add 3: 6x = 24. Divide by 6: x = 4." },
        3: { question: "Solve (x + 1)/2 = (2x − 3)/5.", walkthrough: "Cross-multiply: 5(x + 1) = 2(2x − 3). Expand: 5x + 5 = 4x − 6. Subtract 4x: x + 5 = −6. So x = −11." },
      },
    }, [
      num(1, "Solve 2x − 6 = 10.", 8, "Add 6: 2x = 16. Divide by 2: x = 8."),
      num(1, "Solve x ÷ 4 = 7.", 28, "Multiply both sides by 4: x = 28."),
      mc(1, "What is the first step to solve (x + 1) ÷ 5 = 3?", ["Multiply both sides by 5", "Subtract 1 from both sides", "Divide both sides by 5", "Add 5 to both sides"], "The whole left side is divided by 5, so multiply both sides by 5 first: x + 1 = 15."),
      num(2, "Solve 5x + 3 = 2x + 18.", 5, "Subtract 2x: 3x + 3 = 18. Subtract 3: 3x = 15. So x = 5."),
      num(2, "Solve 3(x − 2) = 15.", 7, "x − 2 = 5, so x = 7."),
      num(2, "Solve 2(3x + 1) = 4x + 12.", 5, "6x + 2 = 4x + 12, so 2x = 10 and x = 5."),
      num(2, "Solve 7 − 2x = 1.", 3, "Subtract 7: −2x = −6. Divide by −2: x = 3."),
      num(2, "Solve (x + 3) ÷ 2 = 6.", 9, "Multiply by 2: x + 3 = 12, so x = 9."),
      num(3, "Solve x/3 + x/2 = 10.", 12, "Multiply every term by 6: 2x + 3x = 60, so 5x = 60 and x = 12."),
      num(3, "Solve (2x − 1)/3 = (x + 4)/2.", 14, "Cross-multiply: 2(2x − 1) = 3(x + 4). So 4x − 2 = 3x + 12 and x = 14."),
      num(3, "Solve 3/(x − 1) = 6/(x + 2).", 4, "Cross-multiply: 3(x + 2) = 6(x − 1). So 3x + 6 = 6x − 6, giving 12 = 3x and x = 4."),
      num(3, "I think of a number, triple it, then subtract 4. The result is 17. What was my number?", 7, "3x − 4 = 17, so 3x = 21 and x = 7."),
    ]),

    make("y10a-inequalities", "Linear Inequalities", "↔️", {
      blurb: "Solving inequalities, reversing the sign for negatives, and showing solutions on a number line.",
      recap: "Solve an inequality like an equation, but reverse the inequality sign whenever you multiply or divide both sides by a negative number. Solutions can be shown on a number line with open or closed circles.",
      example: "A lift can carry at most 600 kg. If each person weighs about 75 kg, the inequality 75n ≤ 600 tells us how many people can ride at once.",
      workedExample: {
        1: { question: "Solve 3x + 4 < 19.", walkthrough: "Subtract 4: 3x < 15. Divide by 3: x < 5." },
        2: { question: "Solve −2x ≥ 10.", walkthrough: "Divide both sides by −2 and reverse the sign: x ≤ −5." },
        3: { question: "How many whole numbers satisfy −1 < 3x − 2 ≤ 10?", walkthrough: "Add 2 to every part: 1 < 3x ≤ 12. Divide by 3: 1/3 < x ≤ 4. The whole numbers are 1, 2, 3 and 4, so there are 4." },
      },
    }, [
      mc(1, "Which inequality means 'x is at least 4'?", ["x ≥ 4", "x > 4", "x ≤ 4", "x < 4"], "'At least 4' means 4 or more, so x ≥ 4."),
      num(1, "Solve x + 3 > 10. What is the smallest whole number that satisfies it?", 8, "x > 7, so the smallest whole number is 8."),
      num(1, "Solve 2x ≤ 12. What is the largest whole number solution?", 6, "x ≤ 6, so the largest whole number is 6."),
      num(2, "Solve 3x − 5 < 16. What is the largest whole number x?", 6, "3x < 21, so x < 7. The largest whole number is 6."),
      mc(2, "Solve −2x > 8.", ["x < −4", "x > −4", "x > 4", "x < 4"], "Divide by −2 and reverse the sign: x < −4."),
      num(2, "Solve 5x + 2 ≥ 27. What is the smallest whole number solution?", 5, "5x ≥ 25, so x ≥ 5. The smallest whole number is 5."),
      num(2, "Solve 4 − x ≤ 1. What is the smallest whole number solution?", 3, "−x ≤ −3. Multiply by −1 and reverse the sign: x ≥ 3."),
      num(2, "Solve x ÷ 3 − 2 > 1. What is the smallest whole number solution?", 10, "x ÷ 3 > 3, so x > 9. The smallest whole number is 10."),
      num(3, "Solve 3(x − 2) < 2x + 5. What is the largest whole number solution?", 10, "3x − 6 < 2x + 5, so x < 11. The largest whole number is 10."),
      num(3, "How many whole numbers satisfy −3 < 2x + 1 ≤ 9?", 6, "Subtract 1: −4 < 2x ≤ 8. Divide by 2: −2 < x ≤ 4. The whole numbers are −1, 0, 1, 2, 3, 4, which is 6 numbers."),
      mc(3, "When you multiply or divide both sides of an inequality by a negative number, you must:", ["reverse the inequality sign", "keep the sign the same", "change the sign to =", "swap the two sides only"], "Multiplying or dividing by a negative flips the order of numbers, so the sign must be reversed."),
      mc(3, "How is the solution x ≤ −1 shown on a number line?", ["A closed circle at −1 with an arrow pointing left", "An open circle at −1 with an arrow pointing left", "A closed circle at −1 with an arrow pointing right", "An open circle at −1 with an arrow pointing right"], "≤ includes −1, so the circle is closed, and the values are smaller than −1, so the arrow points left."),
    ]),

    make("y10a-lines", "Straight Lines and Their Equations", "📈", {
      blurb: "Gradient, intercepts, and finding the equation of a line in the form y = mx + c.",
      recap: "A straight line has a gradient m (rise ÷ run) and a y-intercept c, giving y = mx + c. The x-intercept is where y = 0. To find an equation, work out the gradient, then use a point to find c.",
      example: "A taxi charges a $4 flag fall plus $2 per kilometre: cost = 2d + 4. The gradient 2 is the rate per kilometre and 4 is the starting amount.",
      workedExample: {
        1: { question: "Find the gradient of the line through (1, 2) and (5, 10).", walkthrough: "Gradient = rise ÷ run = (10 − 2) ÷ (5 − 1) = 8 ÷ 4 = 2." },
        2: { question: "Find the x-intercept of y = 3x − 12.", walkthrough: "The x-intercept is where y = 0. 0 = 3x − 12, so 3x = 12 and x = 4." },
        3: { question: "Find the equation of the line through (2, 7) with gradient 3.", walkthrough: "Use y = mx + c with m = 3: y = 3x + c. Substitute (2, 7): 7 = 6 + c, so c = 1. The equation is y = 3x + 1." },
      },
    }, [
      num(1, "What is the gradient of y = 3x − 2?", 3, "In y = mx + c, the gradient is the number in front of x, which is 3."),
      num(1, "What is the y-intercept of y = 2x + 7?", 7, "In y = mx + c, the y-intercept is c = 7."),
      num(1, "Find the gradient of the line through (0, 1) and (2, 7).", 3, "(7 − 1) ÷ (2 − 0) = 6 ÷ 2 = 3."),
      num(2, "Find the x-intercept of y = 2x − 8.", 4, "Let y = 0: 2x = 8, so x = 4."),
      num(2, "Find the gradient of the line through (−1, 4) and (3, −4).", -2, "(−4 − 4) ÷ (3 − (−1)) = −8 ÷ 4 = −2."),
      num(2, "A line has gradient 3 and y-intercept −5. What is y when x = 4?", 7, "y = 3x − 5 = 3 × 4 − 5 = 7."),
      num(2, "Rearrange 2x + y = 9 into y = mx + c. What is the gradient?", -2, "y = −2x + 9, so the gradient is −2."),
      mc(2, "Which equation has gradient −3 and y-intercept 4?", ["y = −3x + 4", "y = 3x + 4", "y = −3x − 4", "y = 4x − 3"], "y = mx + c with m = −3 and c = 4 gives y = −3x + 4."),
      num(3, "The line y = 2x + c passes through (3, 11). Find c.", 5, "11 = 2 × 3 + c = 6 + c, so c = 5."),
      num(3, "A line passes through (1, 5) and (4, 11). What is its y-intercept?", 3, "Gradient = 6 ÷ 3 = 2. Then 5 = 2 × 1 + c, so c = 3."),
      num(3, "Find the x-intercept of 3x + 4y = 24.", 8, "Let y = 0: 3x = 24, so x = 8."),
      num(3, "A line has gradient −2 and passes through (2, 1). Where does it cross the y-axis (what is y when x = 0)?", 5, "y = −2x + c. Substitute (2, 1): 1 = −4 + c, so c = 5."),
    ]),

    make("y10a-segments", "Length and Midpoint of a Line Segment", "📏", {
      blurb: "The distance between two points and the midpoint of a segment on the Cartesian plane.",
      recap: "The midpoint of a segment joins the averages of the x- and y-coordinates. The length comes from Pythagoras' theorem using the horizontal and vertical differences.",
      example: "A map uses coordinates in kilometres. The straight-line distance between two towns is a line-segment length, and a meeting place halfway between them is the midpoint.",
      workedExample: {
        1: { question: "Find the midpoint of A(2, 3) and B(8, 7).", walkthrough: "Average the coordinates: x = (2 + 8) ÷ 2 = 5 and y = (3 + 7) ÷ 2 = 5. The midpoint is (5, 5)." },
        2: { question: "Find the distance between (1, 2) and (7, 10).", walkthrough: "Horizontal difference = 6 and vertical difference = 8. Distance = √(6² + 8²) = √100 = 10." },
        3: { question: "M(1, −2) is the midpoint of AB, where A = (−3, 4). Find B.", walkthrough: "For x: (−3 + x) ÷ 2 = 1, so x = 5. For y: (4 + y) ÷ 2 = −2, so y = −8. B = (5, −8)." },
      },
    }, [
      num(1, "Find the x-coordinate of the midpoint of (2, 3) and (8, 7).", 5, "(2 + 8) ÷ 2 = 5."),
      num(1, "Find the distance between (0, 0) and (3, 4).", 5, "√(3² + 4²) = √25 = 5."),
      num(1, "Find the y-coordinate of the midpoint of (1, 2) and (5, 10).", 6, "(2 + 10) ÷ 2 = 6."),
      num(2, "Find the distance between (1, 2) and (7, 10).", 10, "√(6² + 8²) = √100 = 10."),
      num(2, "Find the x-coordinate of the midpoint of (−4, 3) and (6, −1).", 1, "(−4 + 6) ÷ 2 = 1."),
      num(2, "Find the distance between (−2, −1) and (3, 11).", 13, "The differences are 5 and 12. √(25 + 144) = √169 = 13."),
      num(2, "M is the midpoint of AB. A = (2, 5) and M = (6, 9). Find the x-coordinate of B.", 10, "(2 + x) ÷ 2 = 6, so 2 + x = 12 and x = 10."),
      mc(2, "Which formula gives the midpoint of (x₁, y₁) and (x₂, y₂)?", ["((x₁ + x₂)/2, (y₁ + y₂)/2)", "(x₂ − x₁, y₂ − y₁)", "√((x₂ − x₁)² + (y₂ − y₁)²)", "((x₁ − x₂)/2, (y₁ − y₂)/2)"], "The midpoint is the average of the x-values and the average of the y-values."),
      num(3, "Find the distance between (−3, 2) and (5, −4).", 10, "The differences are 8 and 6. √(64 + 36) = √100 = 10."),
      num(3, "Find the distance between (0, 0) and (2, 3), correct to 2 decimal places.", 3.61, "√(2² + 3²) = √13 ≈ 3.61.", 0.01),
      num(3, "M(1, −2) is the midpoint of AB where A = (−3, 4). Find the y-coordinate of B.", -8, "(4 + y) ÷ 2 = −2, so 4 + y = −4 and y = −8."),
      num(3, "A triangle has vertices (0, 0), (6, 0) and (0, 8). How long is its longest side?", 10, "The longest side joins (6, 0) and (0, 8): √(6² + 8²) = √100 = 10."),
    ]),

    make("y10a-parallel", "Parallel and Perpendicular Lines", "⟂", {
      blurb: "Using gradients to decide whether lines are parallel or perpendicular, and to find equations.",
      recap: "Parallel lines have equal gradients. Perpendicular lines have gradients that multiply to −1 (the negative reciprocal).",
      example: "The two rails of a train track are parallel, so they have the same gradient. The cross-sleepers are perpendicular to the rails.",
      workedExample: {
        1: { question: "Line A has gradient 4. What is the gradient of a line parallel to A? And one perpendicular to A?", walkthrough: "Parallel lines have the same gradient, 4. Perpendicular lines have the negative reciprocal: −1/4." },
        2: { question: "Find the equation of the line through (0, 5) parallel to y = 2x − 1.", walkthrough: "Parallel means the same gradient, 2. The line crosses the y-axis at 5, so y = 2x + 5." },
        3: { question: "Find the y-intercept of the line perpendicular to y = 2x + 1 that passes through (4, 3).", walkthrough: "The perpendicular gradient is −1/2. Then y = −x/2 + c. Substitute (4, 3): 3 = −2 + c, so c = 5." },
      },
    }, [
      mc(1, "Parallel lines have:", ["the same gradient", "gradients that multiply to −1", "the same y-intercept", "opposite gradients"], "Parallel lines never meet because they have exactly the same gradient."),
      num(1, "A line has gradient 2. What is the gradient of any line parallel to it?", 2, "Parallel lines have equal gradients."),
      num(1, "A line has gradient 5. What is the gradient of a line perpendicular to it? Give your answer as a decimal.", -0.2, "The negative reciprocal of 5 is −1/5 = −0.2."),
      num(2, "A line is parallel to y = 4x + 1 and passes through (1, 6). What is its y-intercept?", 2, "The gradient is 4, so y = 4x + c. Then 6 = 4 + c and c = 2."),
      num(2, "What is the gradient of a line perpendicular to y = −(1/2)x + 3?", 2, "The negative reciprocal of −1/2 is 2."),
      mc(2, "Are y = 3x + 2 and 6x − 2y = 5 parallel?", ["Yes, both have gradient 3", "No, one has gradient 3 and the other −3", "No, one has gradient 3 and the other 6", "Yes, both have gradient 6"], "Rearranging 6x − 2y = 5 gives y = 3x − 5/2, so its gradient is 3, the same as y = 3x + 2."),
      num(2, "The line through (0, 0) and (2, k) is parallel to y = 5x. Find k.", 10, "The gradient must be 5, so k ÷ 2 = 5 and k = 10."),
      mc(2, "Two lines have gradients 4 and −1/4. The lines are:", ["perpendicular", "parallel", "neither", "the same line"], "4 × (−1/4) = −1, so the lines are perpendicular."),
      num(3, "Find the gradient of a line perpendicular to the line through (1, 2) and (5, 10). Give a decimal.", -0.5, "The gradient of the first line is 8 ÷ 4 = 2, so the perpendicular gradient is −1/2 = −0.5."),
      num(3, "A line has gradient −2/3. What is the gradient of a line perpendicular to it? Give a decimal.", 1.5, "The negative reciprocal of −2/3 is 3/2 = 1.5."),
      num(3, "Find the y-intercept of the line perpendicular to y = 2x + 1 that passes through (4, 3).", 5, "The perpendicular gradient is −1/2. Then 3 = −(1/2) × 4 + c = −2 + c, so c = 5."),
      num(3, "For what value of k is y = kx + 1 perpendicular to y = 4x − 3? Give a decimal.", -0.25, "k × 4 = −1, so k = −1/4 = −0.25."),
    ]),

    make("y10a-simultaneous", "Simultaneous Equations", "🔀", {
      blurb: "Solving two equations at once by substitution and elimination, and using them to solve word problems.",
      recap: "Two linear equations can be solved together to find the point where their lines meet. Use substitution when one pronumeral is already isolated, and elimination when you can add or subtract the equations to remove one pronumeral.",
      example: "A café sells two sizes of coffee. Two simultaneous equations from two different orders let you work out the price of each size.",
      workedExample: {
        1: { question: "Solve y = 2x and 3x + y = 15 by substitution.", walkthrough: "Substitute y = 2x into the second equation: 3x + 2x = 15, so 5x = 15 and x = 3. Then y = 2 × 3 = 6." },
        2: { question: "Solve 3x + y = 11 and x + y = 5 by elimination.", walkthrough: "Subtract the second equation from the first: 2x = 6, so x = 3. Then 3 + y = 5, so y = 2." },
        3: { question: "Two numbers add to 25 and differ by 7. Find them.", walkthrough: "Let the numbers be x and y: x + y = 25 and x − y = 7. Add: 2x = 32, so x = 16. Then y = 9." },
      },
    }, [
      num(1, "If x + y = 10 and x = 4, what is y?", 6, "4 + y = 10, so y = 6."),
      num(1, "Substitute y = 2x into 3x + y = 15. What is x?", 3, "3x + 2x = 15, so 5x = 15 and x = 3."),
      num(1, "Add the equations x + y = 9 and x − y = 3. What is x?", 6, "Adding gives 2x = 12, so x = 6."),
      num(2, "Solve y = x + 1 and 2x + y = 10. What is x?", 3, "2x + x + 1 = 10, so 3x = 9 and x = 3."),
      num(2, "Solve 3x + y = 11 and x + y = 5. What is x?", 3, "Subtract the equations: 2x = 6, so x = 3."),
      num(2, "Solve 2x + 3y = 12 and 2x − y = 4. What is y?", 2, "Subtract the second from the first: 4y = 8, so y = 2."),
      num(2, "Solve x + y = 7 and 2x + y = 11. What is y?", 3, "Subtract: x = 4. Then y = 7 − 4 = 3."),
      mc(2, "The lines y = 2x + 1 and y = 2x + 5 have:", ["no solution (they are parallel)", "exactly one solution", "exactly two solutions", "infinitely many solutions"], "They have the same gradient but different intercepts, so they never meet."),
      num(3, "Solve 2x + 3y = 13 and 3x − 2y = 0. What is x + y?", 5, "Multiply the first by 2 and the second by 3: 4x + 6y = 26 and 9x − 6y = 0. Add: 13x = 26, so x = 2. Then 3 × 2 = 2y, so y = 3. x + y = 5."),
      num(3, "Adult tickets cost $12 and child tickets cost $8. Five tickets cost $52 in total. How many adult tickets were bought?", 3, "Let a + c = 5 and 12a + 8c = 52. Then 12a + 8(5 − a) = 52, so 4a = 12 and a = 3."),
      num(3, "Two numbers add to 25 and differ by 7. What is the larger number?", 16, "x + y = 25 and x − y = 7. Adding gives 2x = 32, so x = 16."),
      num(3, "A rectangle has a perimeter of 30 cm and its length is 3 cm more than its width. What is its width, in cm?", 6, "2(l + w) = 30 and l = w + 3. So 2(2w + 3) = 30, which gives 2w + 3 = 15 and w = 6."),
    ]),

    make("y10a-regions", "Regions on the Cartesian Plane", "🟩", {
      blurb: "Showing linear inequalities as shaded regions, and finding which points are inside.",
      recap: "An inequality like y > 2x + 1 describes a whole region. Draw the boundary line (dashed for < or >, solid for ≤ or ≥), then test a point to decide which side to shade.",
      example: "A school fundraiser needs to sell at least 10 items in total and spend no more than $200. Regions show every combination that works.",
      workedExample: {
        1: { question: "Is (2, 5) in the region y > x + 1?", walkthrough: "Substitute: is 5 > 2 + 1 = 3? Yes, so (2, 5) is in the region." },
        2: { question: "Which side of the line y = 2x − 1 is shaded for y ≤ 2x − 1?", walkthrough: "Test (0, 0): is 0 ≤ −1? No. So (0, 0) is not in the region and the shading is on the other side, below the line. The line is solid because of ≤." },
        3: { question: "Find the area of the region x ≥ 0, y ≥ 0 and x + y ≤ 6.", walkthrough: "The region is a right-angled triangle with vertices (0, 0), (6, 0) and (0, 6). Area = ½ × 6 × 6 = 18." },
      },
    }, [
      mc(1, "For the inequality y > 2, which part of the plane is shaded?", ["Above the line y = 2", "Below the line y = 2", "To the left of x = 2", "To the right of x = 2"], "y > 2 means y-values bigger than 2, which is above the line."),
      mc(1, "A dashed boundary line is used when the inequality has:", ["< or >", "≤ or ≥", "=", "no sign"], "A dashed line means points on the line are not included, so the sign is < or >."),
      mc(1, "Is the point (1, 1) in the region y > x?", ["No", "Yes", "Only when x is positive", "It cannot be tested"], "Substitute: is 1 > 1? No, so the point is not in the region (it is on the boundary)."),
      num(2, "How many of the points (0, 0), (1, 3), (2, 1) and (3, 4) satisfy y > x?", 2, "(1, 3): 3 > 1 yes. (3, 4): 4 > 3 yes. (0, 0) and (2, 1) do not."),
      mc(2, "Which inequality describes the region on or below the line y = 3x − 1?", ["y ≤ 3x − 1", "y ≥ 3x − 1", "y < 3x − 1", "y > 3x − 1"], "'On or below' means y is less than or equal to the line, so y ≤ 3x − 1."),
      num(2, "Does (2, 5) satisfy y ≥ 2x + 1? Enter 1 for yes or 0 for no.", 1, "2 × 2 + 1 = 5, and 5 ≥ 5 is true, so enter 1."),
      num(2, "Find the x-intercept of the boundary line 2x + y = 6.", 3, "Let y = 0: 2x = 6, so x = 3."),
      mc(3, "To decide which side of a boundary line to shade, you should:", ["test a point that is not on the line", "always shade above", "always shade below", "shade both sides"], "Substitute a test point such as (0, 0) into the inequality. If it's true, shade that side."),
      mc(3, "What shape is the region x ≥ 1, y ≥ 1 and x + y ≤ 5?", ["A triangle", "A rectangle", "A strip", "A circle"], "Three boundary lines enclose a triangle with vertices (1, 1), (4, 1) and (1, 4)."),
      num(3, "Find the area of the region x ≥ 0, y ≥ 0 and x + y ≤ 4.", 8, "It's a right-angled triangle with both legs 4: ½ × 4 × 4 = 8."),
      num(3, "How many points with whole-number coordinates satisfy x ≥ 1, y ≥ 1 and x + y ≤ 5?", 10, "x = 1 gives y = 1 to 4 (4 points), x = 2 gives 3, x = 3 gives 2 and x = 4 gives 1. Total = 10."),
      num(3, "Does (0, 0) satisfy y < 2x + 3? Enter 1 for yes or 0 for no.", 1, "0 < 2 × 0 + 3 = 3 is true, so enter 1."),
    ]),
  ];

  // Year 10A sits just before VCE in the list of year levels.
  const vceAt = YEAR_LEVELS.findIndex((y) => y.id === "vce");
  const group = { id: "10a", shortLabel: "Y10A", label: "Year 10A", icon: "10A", blurb: "Year 10A extension maths: algebra, equations and linear relationships.", topics };
  YEAR_LEVELS.splice(vceAt >= 0 ? vceAt : YEAR_LEVELS.length, 0, group);

  Object.assign(TOPIC_LESSONS, {
    "y10a-algebra": [
      { title: "Key words", text: "A term is a number or pronumeral product like 5x or 7x²y. The coefficient is the number in front. An expression has terms joined by + or −. An equation has an equals sign.",
        points: ["In 7 − 3x², the coefficient of x² is −3.", "Like terms have the same pronumerals with the same powers: 4ab² and −ab² are like terms."] },
      { title: "Expanding and factorising", text: "The distributive law expands brackets: a(b + c) = ab + ac. Factorising does the reverse by taking out the highest common factor (HCF).",
        points: ["Expand: −2(x − 4) = −2x + 8.", "Factorise: 6x² + 9x = 3x(2x + 3)."] },
      { title: "Substituting", text: "Replace each pronumeral with its value, using brackets for negatives, then follow the order of operations: brackets, indices, × and ÷, then + and −.",
        tip: "(−3)² = 9 but −3² = −9. Brackets matter!" },
    ],
    "y10a-equations": [
      { title: "Balance method", text: "Whatever you do to one side of an equation, do to the other. Undo operations in reverse order to get the pronumeral on its own.",
        points: ["3x + 5 = 20 → subtract 5 → 3x = 15 → divide by 3 → x = 5."] },
      { title: "Brackets and unknowns on both sides", text: "Expand brackets first. Then collect the pronumerals on one side and the numbers on the other.",
        points: ["5x + 3 = 2x + 18 → 3x = 15 → x = 5."] },
      { title: "Algebraic fractions", text: "Multiply every term by the lowest common denominator to clear the fractions, or cross-multiply when one fraction equals another.",
        points: ["(x + 1)/2 = (2x − 3)/5 → 5(x + 1) = 2(2x − 3)."], tip: "Check your answer by substituting it back into the original equation." },
    ],
    "y10a-inequalities": [
      { title: "Inequality signs", text: "< is less than, > is greater than, ≤ is less than or equal to, ≥ is greater than or equal to.",
        points: ["'At least 4' is x ≥ 4. 'No more than 10' is x ≤ 10."] },
      { title: "Solving", text: "Solve like an equation, with one big difference: if you multiply or divide both sides by a negative number, reverse the inequality sign.",
        points: ["−2x > 8 → x < −4 (the sign flips)."] },
      { title: "Number lines", text: "Use a closed circle for ≤ or ≥ (the number is included) and an open circle for < or > (it is not).", tip: "Compound inequalities like −3 < 2x + 1 ≤ 9 can be solved by doing the same step to all three parts." },
    ],
    "y10a-lines": [
      { title: "y = mx + c", text: "m is the gradient (how steep the line is) and c is the y-intercept (where it crosses the y-axis).",
        points: ["Gradient = rise ÷ run = (y₂ − y₁) ÷ (x₂ − x₁).", "The x-intercept is found by setting y = 0."] },
      { title: "Finding an equation", text: "Find the gradient, write y = mx + c, then substitute a known point to find c.",
        points: ["Gradient 3 through (2, 7): 7 = 3 × 2 + c, so c = 1 and y = 3x + 1."] },
      { title: "Other forms", text: "Equations like 2x + y = 9 can be rearranged to y = −2x + 9 to read off the gradient and intercept.", tip: "A negative gradient means the line slopes down from left to right." },
    ],
    "y10a-segments": [
      { title: "Midpoint", text: "The midpoint of a segment is the average of the x-coordinates and the average of the y-coordinates.",
        points: ["Midpoint of (2, 3) and (8, 7) is (5, 5)."] },
      { title: "Length", text: "Make a right-angled triangle from the horizontal and vertical differences, then use Pythagoras' theorem.",
        points: ["Distance = √((x₂ − x₁)² + (y₂ − y₁)²).", "(1, 2) to (7, 10): √(6² + 8²) = 10."] },
      { title: "Working backwards", text: "If you know the midpoint and one end, set up (x₁ + x₂) ÷ 2 = midpoint and solve for the missing coordinate.", tip: "Sketching the points first helps you check your answer is sensible." },
    ],
    "y10a-parallel": [
      { title: "Parallel lines", text: "Parallel lines never meet and have exactly the same gradient.", points: ["y = 3x + 2 and y = 3x − 7 are parallel."] },
      { title: "Perpendicular lines", text: "Perpendicular lines meet at a right angle. Their gradients multiply to −1, so one is the negative reciprocal of the other.",
        points: ["Gradient 2 ↔ gradient −1/2.", "Gradient −2/3 ↔ gradient 3/2."] },
      { title: "Finding equations", text: "Use the gradient rule to get m, then substitute a point to find c.", tip: "Rearrange equations into y = mx + c first so the gradient is easy to see." },
    ],
    "y10a-simultaneous": [
      { title: "What is a solution?", text: "The solution of two simultaneous equations is the point (x, y) that makes both true. It is where the two lines cross.",
        points: ["Parallel lines have no solution, and the same line has infinitely many."] },
      { title: "Substitution", text: "When one equation already has a pronumeral by itself, substitute it into the other equation.", points: ["y = 2x and 3x + y = 15 → 3x + 2x = 15 → x = 3, y = 6."] },
      { title: "Elimination", text: "Add or subtract the equations to remove one pronumeral. Multiply an equation first if the numbers don't match.", points: ["3x + y = 11 and x + y = 5 → subtract → 2x = 6 → x = 3."], tip: "Always substitute back into the other equation to check your answer." },
    ],
    "y10a-regions": [
      { title: "Shading regions", text: "An inequality in x and y describes a region. Draw the boundary line, then shade the side where the inequality is true.",
        points: ["y > 2 is the region above the line y = 2.", "x ≤ 3 is the region on or to the left of the line x = 3."] },
      { title: "Solid or dashed?", text: "Use a solid line when the points on the line are included (≤ or ≥) and a dashed line when they are not (< or >)." },
      { title: "Test a point", text: "Substitute a point not on the line (like (0, 0)) into the inequality. If it's true, shade the side that contains it.", tip: "Where several inequalities overlap, the region that satisfies all of them is the one you want." },
    ],
  });
})();
