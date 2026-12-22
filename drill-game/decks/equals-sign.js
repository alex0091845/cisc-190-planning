// = or ==? Storing a value, or asking whether two values are the same.
DECKS.push({
  id: "equals-sign",
  name: "= or ==?",
  question: "Which goes in the blank?",
  left: "=",
  right: "==",
  lookAt: "What the line is doing. Storing a value in a variable uses =. Asking a yes-or-no question (in an if, a while or a boolean) uses ==.",
  look: boxClue,
  fix: function (card) {
    return card.code.replace("____", "{{" + (card.answer === "left" ? "=" : "==") + "}}");
  },
  checks: function (card) {
    var other = card.answer === "left" ? "==" : "=";
    return [
      { expect: "pass", main: stripMarks(this.fix(card)) },
      { expect: "fail", main: card.code.replace("____", other) }
    ];
  },
  cards: [
    { code: "int score = 10;\nif (score ____ 10) {\n    System.out.println(\"Ten!\");\n}",
      answer: "right", clue: "if",
      why: "An if asks a yes-or-no question: is score the same as 10? That's ==." },
    { code: "int count = 0;\ncount ____ count + 1;", answer: "left", clue: "count + 1",
      why: "This works out count + 1 and stores it back in count. Storing is =." },
    { code: "int score = 10;\nboolean won = (score ____ 10);", answer: "right", clue: "boolean won",
      why: "won holds the answer to a question: is score 10? The question part is ==." },
    { code: "int lives = 3;\nlives ____ lives - 1;", answer: "left", clue: "lives - 1",
      why: "This stores a new value in lives, so it's =." },
    { code: "for (int i ____ 0; i < 3; i++) {\n    System.out.println(i);\n}", answer: "left", clue: "int i",
      why: "int i = 0 makes a new variable and stores 0 in it. Storing is =." },
    { code: "char grade = 'A';\nif (grade ____ 'A') {\n    System.out.println(\"Top\");\n}",
      answer: "right", clue: "if",
      why: "An if needs a true-or-false question, so it compares with ==." },
    { code: "String name;\nname ____ \"Ana\";", answer: "left", clue: "\"Ana\";",
      why: "This puts \"Ana\" into name. Putting a value in a variable is =." },
    { code: "int total = 5;\nwhile (total ____ 5) {\n    total = total + 1;\n}", answer: "right", clue: "while",
      why: "A while needs a true-or-false test. Is total 5? That's ==." }
  ],
  generate: function () {
    var thing = noun();
    var name = thing + "Count";
    var n = randomInt(2, 9);
    var templates = [
      function () { return { answer: "right", clue: "if",
        code: "int " + name + " = " + n + ";\nif (" + name + " ____ " + n + ") {\n    System.out.println(\"" + cap(thing) + "s: " + n + "\");\n}",
        why: "An if asks a yes-or-no question, so it compares with ==." }; },
      function () { return { answer: "left", clue: name + " + " + n,
        code: "int " + name + " = 0;\n" + name + " ____ " + name + " + " + n + ";",
        why: "This works out a new value and stores it in " + name + ". Storing is =." }; },
      function () { return { answer: "right", clue: "boolean",
        code: "int " + name + " = " + n + ";\nboolean isFull = (" + name + " ____ " + (n + 1) + ");",
        why: "isFull holds the answer to a question, and the question part is ==." }; },
      function () { return { answer: "left", clue: "int i",
        code: "for (int i ____ 0; i < " + n + "; i++) {\n    System.out.println(i);\n}",
        why: "int i = 0 makes i and stores 0 in it. Storing is =." }; }
    ];
    return withFields(pick(templates)(), { generated: true });
  }
});
