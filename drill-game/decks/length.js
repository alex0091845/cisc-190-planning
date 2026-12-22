// length or length()? An array's length is a field; a String's length() is a method.
DECKS.push({
  id: "length",
  name: "length or length()?",
  question: "Which goes in the blank?",
  left: ".length",
  right: ".length()",
  lookAt: "What comes before the dot. An array has .length with no ( ). A String has .length(), a method.",
  look: boxClue,
  fix: function (card) {
    return card.code.replace("____", "{{" + (card.answer === "left" ? ".length" : ".length()") + "}}");
  },
  checks: function (card) {
    var other = card.answer === "left" ? ".length()" : ".length";
    return [
      { expect: "pass", main: stripMarks(this.fix(card)) },
      { expect: "fail", main: card.code.replace("____", other) }
    ];
  },
  cards: [
    { code: "int[] scores = {90, 85, 77};\nint count = scores____;", answer: "left", clue: "int[] scores",
      why: "scores is an array, and an array's length has no ( )." },
    { code: "String name = \"Ana\";\nint size = name____;", answer: "right", clue: "String name",
      why: "name is a String, and a String's length() is a method, with ( )." },
    { code: "int count = args____;", answer: "left", clue: "args",
      why: "args is main's String[] array, so it's args.length." },
    { code: "String[] names = {\"Ana\", \"Ben\"};\nint count = names____;", answer: "left", clue: "String[] names",
      why: "names is an array of Strings. The array itself uses .length." },
    { code: "String[] names = {\"Ana\", \"Ben\"};\nint size = names[0]____;", answer: "right", clue: "names[0]",
      why: "names[0] is one String, \"Ana\", so it's .length()." },
    { code: "double[] prices = {1.5, 2.0};\nint count = prices____;", answer: "left", clue: "double[] prices",
      why: "prices is an array, so .length, no ( )." },
    { code: "String word = \"hello\";\nint last = word____ - 1;", answer: "right", clue: "String word",
      why: "word is a String, so word.length()." }
  ],
  generate: function () {
    var thing = noun();
    if (chance()) {
      var name = thing + "s";
      var values = [randomInt(1, 99), randomInt(1, 99), randomInt(1, 99)].join(", ");
      return { code: "int[] " + name + " = {" + values + "};\nint count = " + name + "____;",
        answer: "left", clue: "int[] " + name,
        why: name + " is an array, so it's " + name + ".length, with no ( ).", generated: true };
    }
    var word = thing + "Name";
    return { code: "String " + word + " = \"" + noun() + "\";\nint size = " + word + "____;",
      answer: "right", clue: "String " + word,
      why: word + " is a String, so it's " + word + ".length(), a method.", generated: true };
  }
});
