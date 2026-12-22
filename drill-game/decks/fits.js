// Will it fit? Does a value fit the variable's type?
DECKS.push({
  id: "fits",
  name: "Will it fit?",
  question: "Does this line compile?",
  left: "Compiles",
  right: "Doesn't compile",
  lookAt: "The value next to the type. It fits when the types match, or when Java can widen it safely (int into double, char into int).",
  look: boxClue,
  checks: function (card) {
    return [
      { expect: card.answer === "left" ? "pass" : "fail", main: card.code },
      { expect: "pass", main: stripMarks(card.fix) }
    ];
  },
  cards: [
    { code: "int slices = 8.5;", answer: "right", clue: "8.5",
      fix: "{{double}} slices = 8.5;",
      why: "8.5 has a decimal part, and an int can't hold one. A double can." },
    { code: "double price = 5;", answer: "left", clue: "5",
      fix: "double price = 5;   {{// an int fits in a double}}",
      why: "An int fits in a double: Java widens 5 to 5.0 for you." },
    { code: "char letter = \"a\";", answer: "right", clue: "\"a\"",
      fix: "char letter = {{'a'}};",
      why: "Double quotes make a String. A char needs single quotes: 'a'." },
    { code: "String word = 'a';", answer: "right", clue: "'a'",
      fix: "String word = {{\"a\"}};",
      why: "Single quotes make a char. A String needs double quotes: \"a\"." },
    { code: "int count = \"3\";", answer: "right", clue: "\"3\"",
      fix: "int count = {{3}};",
      why: "\"3\" in quotes is text, not a number. An int needs a plain 3." },
    { code: "boolean done = 0;", answer: "right", clue: "0",
      fix: "boolean done = {{false}};",
      why: "In Java a boolean is only true or false, never 0 or 1." },
    { code: "float weight = 2.5;", answer: "right", clue: "2.5",
      fix: "float weight = 2.5{{f}};",
      why: "2.5 is a double. A float needs an f at the end: 2.5f." },
    { code: "long big = 5;", answer: "left", clue: "5",
      fix: "long big = 5;   {{// an int fits in a long}}",
      why: "A long holds bigger whole numbers than an int, so 5 fits easily." },
    { code: "int code = 'A';", answer: "left", clue: "'A'",
      fix: "int code = 'A';   {{// a char fits in an int}}",
      why: "A char is stored as a number, so it fits in an int: 'A' is 65." },
    { code: "double ratio = 3 / 4;", answer: "left", clue: "3 / 4",
      fix: "double ratio = 3 / 4;   {{// compiles, but it's 0.0}}",
      why: "It compiles: 3 / 4 is an int, which fits in a double. The value is 0.0, though." }
  ],
  generate: function () {
    // Each kind of value, and the types it fits in.
    var VALUES = [
      { kind: "int", text: String(randomInt(2, 99)), fits: ["int", "double", "long", "float"] },
      { kind: "double", text: randomInt(1, 9) + "." + randomInt(1, 9), fits: ["double"] },
      { kind: "char", text: "'" + pick("bcdfghkmpqrstwxyz".split("")) + "'", fits: ["char", "int", "double", "long"] },
      { kind: "String", text: '"' + noun() + '"', fits: ["String"] },
      { kind: "boolean", text: pick(["true", "false"]), fits: ["boolean"] }
    ];
    var value = pick(VALUES);
    // A small int literal fits in a char too, which is more confusing than useful here.
    var types = ["int", "double", "char", "String", "boolean", "long"].filter(function (t) {
      return !(value.kind === "int" && t === "char");
    });
    var type = pick(types);
    var name = noun();
    var code = type + " " + name + " = " + value.text + ";";
    var fits = value.fits.indexOf(type) !== -1;
    return {
      code: code,
      answer: fits ? "left" : "right",
      clue: value.text,
      fix: fits ? code + "   {{// a " + value.kind + " fits in a " + type + "}}"
        : "{{" + value.kind + "}} " + name + " = " + value.text + ";",
      why: fits ? "A " + value.kind + " fits in a " + type + ", so Java accepts it."
        : value.text + " is a " + value.kind + ", and it doesn't fit in a " + type + ". A " + value.kind + " variable would hold it.",
      generated: true
    };
  }
});
