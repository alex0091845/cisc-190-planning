// True or false? && needs both, || needs one, ! flips.
DECKS.push({
  id: "logic",
  name: "True or false?",
  question: "Does this print true or false?",
  left: "true",
  right: "false",
  lookAt: "The && and || and !. && is true only when both sides are true. || is true when at least one is. ! flips true and false.",
  look: boxClue,
  fix: notePrints,
  checks: function (card) {
    return [{ run: card.code, prints: card.answer === "left" ? "true" : "false" }];
  },
  cards: [
    { code: "int age = 15;\nSystem.out.println(age >= 13 && age < 18);", answer: "left", clue: "&&",
      why: "15 >= 13 is true and 15 < 18 is true. Both true, so && gives true." },
    { code: "int age = 20;\nSystem.out.println(age >= 13 && age < 18);", answer: "right", clue: "&&",
      why: "20 < 18 is false. && needs both sides true, so it's false." },
    { code: "int x = 3;\nSystem.out.println(x > 5 || x < 2);", answer: "right", clue: "||",
      why: "3 > 5 is false and 3 < 2 is false. || needs at least one true." },
    { code: "int x = 1;\nSystem.out.println(x > 5 || x < 2);", answer: "left", clue: "||",
      why: "1 < 2 is true, and || needs only one true side." },
    { code: "boolean raining = true;\nSystem.out.println(!raining);", answer: "right", clue: "!",
      why: "! flips true to false." },
    { code: "int a = 4;\nint b = 4;\nSystem.out.println(!(a == b));", answer: "right", clue: "!(",
      why: "a == b is true, and ! flips it to false." },
    { code: "int score = 7;\nSystem.out.println(score != 7);", answer: "right", clue: "!=",
      why: "!= asks \"is it different?\" score is 7, so it's not different: false." },
    { code: "int temp = 70;\nSystem.out.println(temp > 60 && temp < 80);", answer: "left", clue: "&&",
      why: "70 is more than 60 and less than 80, so both sides are true." }
  ],
  generate: function () {
    var low = randomInt(10, 40), high = low + randomInt(10, 30);
    var name = "x";
    var x = pick([low - 5, low + 3, high + 4]);
    var templates = [
      function () { return { op: "&&", text: name + " > " + low + " && " + name + " < " + high, value: x > low && x < high }; },
      function () { return { op: "||", text: name + " < " + low + " || " + name + " > " + high, value: x < low || x > high }; },
      function () { return { op: "!", text: "!(" + name + " > " + low + ")", value: !(x > low) }; },
      function () { return { op: "!=", text: name + " != " + x, value: false }; }
    ];
    var t = pick(templates)();
    var inWords = t.value ? "true" : "false";
    return {
      code: "int " + name + " = " + x + ";\nSystem.out.println(" + t.text + ");",
      answer: t.value ? "left" : "right",
      clue: t.op,
      why: "With " + name + " at " + x + ", the condition works out to " + inWords + ".",
      generated: true
    };
  }
});
