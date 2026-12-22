// Does it stop? The loop's variable has to move toward making the test false.
DECKS.push({
  id: "stops",
  name: "Does it stop?",
  question: "Does this loop ever stop?",
  left: "Stops",
  right: "Runs forever",
  lookAt: "The loop's test and the line that changes its variable. Something inside the loop has to move it toward making the test false.",
  look: boxClue,
  checks: function (card) {
    return [
      { run: card.code, forever: card.answer === "right" },
      { run: stripMarks(card.fix), forever: false }
    ];
  },
  cards: [
    { code: "int lives = 3;\nwhile (lives > 0) {\n    System.out.println(lives);\n}", answer: "right", clue: "lives > 0",
      fix: "int lives = 3;\nwhile (lives > 0) {\n    System.out.println(lives);\n    {{lives--;}}\n}",
      why: "Nothing in the loop changes lives, so lives > 0 stays true forever." },
    { code: "int count = 0;\nwhile (count < 5) {\n    count++;\n}", answer: "left", clue: "count++",
      fix: "int count = 0;\nwhile (count < 5) {\n    count++;   {{// moves count toward 5}}\n}",
      why: "count goes up by 1 each time, so it reaches 5 and the test fails." },
    { code: "int i = 1;\nwhile (i != 10) {\n    i += 2;\n}", answer: "right", clue: "i != 10",
      fix: "int i = 1;\nwhile (i {{<}} 10) {\n    i += 2;\n}",
      why: "i is 1, 3, 5, 7, 9, 11... always odd, so it's never 10. Use < instead of !=." },
    { code: "int n = 10;\nwhile (n > 0) {\n    n = n - 2;\n}", answer: "left", clue: "n = n - 2",
      fix: "int n = 10;\nwhile (n > 0) {\n    n = n - 2;   {{// moves n toward 0}}\n}",
      why: "n goes down by 2 each time, so it reaches 0 and the test fails." },
    { code: "int tries = 0;\nwhile (tries < 3) {\n    if (tries > 5) {\n        tries++;\n    }\n}", answer: "right", clue: "if (tries > 5)",
      fix: "int tries = 0;\nwhile (tries < 3) {\n    {{tries++;}}\n}",
      why: "tries++ is inside an if that's never true, so tries stays 0." },
    { code: "for (int i = 10; i > 0; i--) {\n    System.out.println(i);\n}", answer: "left", clue: "i--",
      fix: "for (int i = 10; i > 0; i--) {   {{// i moves toward 0}}\n    System.out.println(i);\n}",
      why: "i counts down to 0, and then the test i > 0 fails." },
    { code: "boolean done = false;\nwhile (!done) {\n    System.out.println(\"Working\");\n}", answer: "right", clue: "!done",
      fix: "boolean done = false;\nwhile (!done) {\n    System.out.println(\"Working\");\n    {{done = true;}}\n}",
      why: "Nothing sets done to true, so !done stays true forever." },
    { code: "for (int i = 0; i < 5; i = i * 2) {\n    System.out.println(i);\n}", answer: "right", clue: "i = i * 2",
      fix: "for (int i = 0; i < 5; {{i++}}) {\n    System.out.println(i);\n}",
      why: "i starts at 0, and 0 * 2 is still 0, so i never reaches 5." }
  ],
  generate: function () {
    var name = noun() + "Count";
    var end = randomInt(3, 12);
    var step = pick([1, 2, 3]);
    var templates = [
      function () { return { answer: "left", clue: name + " += " + step,
        code: "int " + name + " = 0;\nwhile (" + name + " < " + end + ") {\n    " + name + " += " + step + ";\n}",
        fix: "int " + name + " = 0;\nwhile (" + name + " < " + end + ") {\n    " + name + " += " + step + ";   {{// moves toward " + end + "}}\n}",
        why: name + " goes up each time, so it reaches " + end + " and the test fails." }; },
      function () { return { answer: "right", clue: name + " < " + end,
        code: "int " + name + " = 0;\nwhile (" + name + " < " + end + ") {\n    System.out.println(" + name + ");\n}",
        fix: "int " + name + " = 0;\nwhile (" + name + " < " + end + ") {\n    System.out.println(" + name + ");\n    {{" + name + "++;}}\n}",
        why: "Nothing in the loop changes " + name + ", so the test stays true forever." }; },
      function () { return { answer: "right", clue: name + " != " + (end * 2),
        code: "int " + name + " = 1;\nwhile (" + name + " != " + (end * 2) + ") {\n    " + name + " += 2;\n}",
        fix: "int " + name + " = 1;\nwhile (" + name + " {{<}} " + (end * 2) + ") {\n    " + name + " += 2;\n}",
        why: name + " stays odd (1, 3, 5...), so it never equals " + (end * 2) + ". Use < instead of !=." }; },
      function () { return { answer: "left", clue: name + " -= " + step,
        code: "int " + name + " = " + end + ";\nwhile (" + name + " > 0) {\n    " + name + " -= " + step + ";\n}",
        fix: "int " + name + " = " + end + ";\nwhile (" + name + " > 0) {\n    " + name + " -= " + step + ";   {{// moves toward 0}}\n}",
        why: name + " goes down each time, so it reaches 0 or less and the test fails." }; }
    ];
    return withFields(pick(templates)(), { generated: true });
  }
});
