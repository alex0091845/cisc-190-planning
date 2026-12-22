// Does the String change? String methods give back a new String.
DECKS.push({
  id: "immutable",
  name: "Does the String change?",
  question: "After the second line, has word changed?",
  left: "Changed",
  right: "Not changed",
  lookAt: "Whether the result is stored. String methods give back a new String and never change the old one. Only word = ... changes word.",
  look: boxClue,
  fix: function (card) {
    var lines = card.code.split("\n");
    lines[1] = card.answer === "left" ? lines[1] + "   {{// stored back in word}}"
      : lines[1].replace(/^word\./, "{{word = }}word.");
    return lines.join("\n");
  },
  checks: function (card) {
    return [
      { run: card.code + "\nSystem.out.println(word);", prints: card.prints },
      { expect: "pass", main: stripMarks(this.fix(card)) }
    ];
  },
  cards: [
    { code: "String word = \"hello\";\nword.toUpperCase();", answer: "right", prints: "hello", clue: "word.toUpperCase();",
      why: "toUpperCase gives back a new String, but nothing stores it. word is still hello." },
    { code: "String word = \"  hi  \";\nword = word.trim();", answer: "left", prints: "hi", clue: "word = ",
      why: "trim gives back a new String, and word = stores it, so word changes." },
    { code: "String word = \"hello\";\nword.replace(\"l\", \"L\");", answer: "right", prints: "hello", clue: "word.replace",
      why: "replace gives back a new String. Without word = in front, word stays the same." },
    { code: "String word = \"hi\";\nword += \"!\";", answer: "left", prints: "hi!", clue: "+=",
      why: "word += \"!\" means word = word + \"!\", so word changes." },
    { code: "String word = \"hello\";\nword = word.substring(1);", answer: "left", prints: "ello", clue: "word = ",
      why: "substring gives back a new String, and word = stores it." },
    { code: "String word = \"hello\";\nword.substring(1);", answer: "right", prints: "hello", clue: "word.substring(1);",
      why: "substring gives back \"ello\", but nothing stores it. word is unchanged." },
    { code: "String word = \"cat\";\nword.concat(\"s\");", answer: "right", prints: "cat", clue: "word.concat",
      why: "concat gives back \"cats\" without changing word, and nothing stores the result." },
    { code: "String word = \"cat\";\nword = word + \"s\";", answer: "left", prints: "cats", clue: "word = ",
      why: "word + \"s\" makes a new String, and word = stores it." }
  ],
  generate: function () {
    var w = noun();
    var calls = [
      { text: "word.toUpperCase()", result: w.toUpperCase() },
      { text: "word.substring(1)", result: w.slice(1) },
      { text: "word.concat(\"s\")", result: w + "s" },
      { text: "word.replace(\"" + w[0] + "\", \"" + w[0].toUpperCase() + "\")", result: w.split(w[0]).join(w[0].toUpperCase()) }
    ];
    var c = pick(calls);
    var stored = chance();
    var line = (stored ? "word = " : "") + c.text + ";";
    return {
      code: "String word = \"" + w + "\";\n" + line,
      answer: stored ? "left" : "right",
      prints: stored ? c.result : w,
      clue: stored ? "word = " : c.text + ";",
      why: stored ? "The method gives back a new String, and word = stores it, so word changes."
        : "The method gives back a new String, but nothing stores it. word is still " + w + ".",
      generated: true
    };
  }
});
