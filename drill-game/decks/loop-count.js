// How many times? Count the passes through a loop.
DECKS.push({
  id: "loop-count",
  name: "How many times?",
  question: "How many times does the loop body run?",
  sidesPerCard: true,
  lookAt: "The loop's start, its test and its step. < stops before the end value; <= includes it.",
  look: boxClue,
  fix: function (card) {
    var lines = card.code.split("\n");
    var at = lines.findIndex(function (l) { return /^(for|while)/.test(l); });
    lines[at] = lines[at] + "   {{// runs " + card[card.answer] + " times}}";
    return lines.join("\n");
  },
  checks: function (card) {
    return [{ run: card.code + "\nSystem.out.println(count);", prints: card[card.answer] }];
  },
  cards: [
    { code: "int count = 0;\nfor (int i = 0; i < 5; i++) {\n    count++;\n}", left: "5", right: "6", answer: "left", clue: "i < 5",
      why: "i is 0, 1, 2, 3, 4. At 5 the test i < 5 is false, so 5 times." },
    { code: "int count = 0;\nfor (int i = 1; i <= 5; i++) {\n    count++;\n}", left: "4", right: "5", answer: "right", clue: "i <= 5",
      why: "i is 1, 2, 3, 4, 5. <= includes 5, so 5 times." },
    { code: "int count = 0;\nfor (int i = 1; i < 5; i++) {\n    count++;\n}", left: "4", right: "5", answer: "left", clue: "i = 1",
      why: "Starting at 1 and stopping before 5 gives 1, 2, 3, 4: 4 times." },
    { code: "int count = 0;\nfor (int i = 0; i <= 5; i++) {\n    count++;\n}", left: "5", right: "6", answer: "right", clue: "i <= 5",
      why: "0 through 5 with <= is 0, 1, 2, 3, 4, 5: 6 times." },
    { code: "int count = 0;\nfor (int i = 5; i > 0; i--) {\n    count++;\n}", left: "5", right: "6", answer: "left", clue: "i > 0",
      why: "i is 5, 4, 3, 2, 1. At 0 the test fails, so 5 times." },
    { code: "int count = 0;\nfor (int i = 0; i < 10; i += 2) {\n    count++;\n}", left: "5", right: "10", answer: "left", clue: "i += 2",
      why: "i goes up by 2: 0, 2, 4, 6, 8. That's 5 times." },
    { code: "int count = 0;\nint n = 0;\nwhile (n < 3) {\n    count++;\n    n++;\n}", left: "3", right: "4", answer: "left", clue: "n < 3",
      why: "n is 0, 1, 2 while the test passes: 3 times." },
    { code: "int count = 0;\nfor (int i = 10; i >= 0; i -= 5) {\n    count++;\n}", left: "2", right: "3", answer: "right", clue: "i >= 0",
      why: "i is 10, 5, 0. >= 0 includes 0, so 3 times." }
  ],
  generate: function () {
    var start = randomInt(0, 3), end = start + randomInt(3, 9);
    var step = pick([1, 1, 2]);
    var inclusive = chance();
    var test = inclusive ? "i <= " + end : "i < " + end;
    var update = step === 1 ? "i++" : "i += " + step;
    var times = 0;
    for (var i = start; inclusive ? i <= end : i < end; i += step) times++;
    var offByOne = inclusive ? times - 1 : times + 1;
    var code = "int count = 0;\nfor (int i = " + start + "; " + test + "; " + update + ") {\n    count++;\n}";
    return withFields({
      code: code, clue: test,
      why: "i starts at " + start + (step > 1 ? ", goes up by " + step : "") + " and " +
        (inclusive ? "<= includes " + end : "< stops before " + end) + ": " + times + " times.",
      generated: true
    }, twoSides(String(times), String(offByOne)));
  }
});
