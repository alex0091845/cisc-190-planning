// Which branch runs? An if/else-if chain runs only the first true branch.
DECKS.push({
  id: "branch",
  name: "Which branch runs?",
  question: "What does this print?",
  sidesPerCard: true,
  lookAt: "The tests from the top down. An if/else-if chain runs only the first branch whose test is true. Two separate ifs can both run.",
  look: boxClue,
  fix: notePrints,
  checks: function (card) {
    return [{ run: card.code, prints: card.prints || card[card.answer] }];
  },
  cards: [
    { code: "int score = 85;\nif (score >= 70) {\n    System.out.println(\"C\");\n} else if (score >= 80) {\n    System.out.println(\"B\");\n}",
      left: "C", right: "B", answer: "left", clue: "score >= 70",
      why: "85 >= 70 is true, so the first branch runs and the rest are skipped. The tests are in the wrong order." },
    { code: "int score = 85;\nif (score >= 90) {\n    System.out.println(\"A\");\n} else if (score >= 80) {\n    System.out.println(\"B\");\n} else {\n    System.out.println(\"C\");\n}",
      left: "C", right: "B", answer: "right", clue: "score >= 80",
      why: "85 >= 90 is false, 85 >= 80 is true, so it prints B and stops." },
    { code: "int temp = 75;\nif (temp > 80) {\n    System.out.println(\"Hot\");\n} else if (temp > 60) {\n    System.out.println(\"Warm\");\n} else {\n    System.out.println(\"Cold\");\n}",
      left: "Warm", right: "Cold", answer: "left", clue: "temp > 60",
      why: "75 > 80 is false, but 75 > 60 is true: Warm." },
    { code: "int score = 95;\nif (score >= 90) {\n    System.out.println(\"A\");\n}\nif (score >= 80) {\n    System.out.println(\"B\");\n}",
      left: "Only A", right: "A and B", answer: "right", prints: "A\nB", clue: "if (score >= 80)",
      why: "These are two separate ifs, not else if. Both tests are true, so both print." },
    { code: "int size = 5;\nif (size > 10) {\n    System.out.println(\"Big\");\n} else {\n    System.out.println(\"Small\");\n}",
      left: "Big", right: "Small", answer: "right", clue: "size > 10",
      why: "5 > 10 is false, so the else runs: Small." },
    { code: "int age = 16;\nif (age >= 18) {\n    System.out.println(\"Adult\");\n} else if (age >= 13) {\n    System.out.println(\"Teen\");\n} else {\n    System.out.println(\"Kid\");\n}",
      left: "Teen", right: "Kid", answer: "left", clue: "age >= 13",
      why: "16 >= 18 is false, 16 >= 13 is true: Teen." },
    { code: "boolean raining = false;\nif (raining) {\n    System.out.println(\"Umbrella\");\n} else {\n    System.out.println(\"Sunglasses\");\n}",
      left: "Umbrella", right: "Sunglasses", answer: "right", clue: "if (raining)",
      why: "raining is false, so the else runs." },
    { code: "int lives = 0;\nif (lives > 0) {\n    System.out.println(\"Play\");\n} else if (lives == 0) {\n    System.out.println(\"Game over\");\n}",
      left: "Game over", right: "Play", answer: "left", clue: "lives == 0",
      why: "0 > 0 is false, then lives == 0 is true: Game over." }
  ],
  generate: function () {
    var name = noun() + "Score";
    var score = randomInt(55, 99);
    var wrongOrder = chance();
    var tests = wrongOrder ? [[70, "C"], [80, "B"], [90, "A"]] : [[90, "A"], [80, "B"], [70, "C"]];
    var lines = ["int " + name + " = " + score + ";"];
    tests.forEach(function (t, i) {
      lines.push((i === 0 ? "if (" : "} else if (") + name + " >= " + t[0] + ") {");
      lines.push("    System.out.println(\"" + t[1] + "\");");
    });
    lines.push("} else {", "    System.out.println(\"D\");", "}");
    var hit = tests.filter(function (t) { return score >= t[0]; })[0];
    var printed = hit ? hit[1] : "D";
    // The usual wrong answer: the grade the score deserves, or the next one down.
    var deserved = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "D";
    var wrong = printed !== deserved ? deserved : ({ A: "B", B: "C", C: "D", D: "C" })[printed];
    return withFields({
      code: lines.join("\n"),
      clue: hit ? name + " >= " + hit[0] : "else",
      why: hit ? "The first true test is " + name + " >= " + hit[0] + ", so it prints " + printed + " and skips the rest."
        : "No test is true, so the else runs: D.",
      generated: true
    }, twoSides(printed, wrong));
  }
});
