// char or String? Single quotes or double quotes.
DECKS.push({
  id: "quotes",
  name: "char or String?",
  question: "Which type goes in the blank?",
  left: "char",
  right: "String",
  lookAt: "The quotes. Single quotes hold exactly one char. Double quotes make a String, even for one letter or none.",
  look: boxClue,
  fix: function (card) {
    return card.code.replace("____", "{{" + (card.answer === "left" ? "char" : "String") + "}}");
  },
  checks: function (card) {
    var other = card.answer === "left" ? "String" : "char";
    return [
      { expect: "pass", main: stripMarks(this.fix(card)) },
      { expect: "fail", main: card.code.replace("____", other) }
    ];
  },
  cards: [
    { code: "____ letter = \"a\";", answer: "right", clue: "\"a\"",
      why: "Double quotes make a String, even with just one letter inside." },
    { code: "____ letter = 'a';", answer: "left", clue: "'a'",
      why: "Single quotes hold exactly one char." },
    { code: "____ empty = \"\";", answer: "right", clue: "\"\"",
      why: "\"\" is an empty String. A char can't be empty." },
    { code: "____ gap = \" \";", answer: "right", clue: "\" \"",
      why: "A space in double quotes is still a String." },
    { code: "____ digit = '7';", answer: "left", clue: "'7'",
      why: "'7' in single quotes is the character 7, a char, not the number 7." },
    { code: "____ digit = \"7\";", answer: "right", clue: "\"7\"",
      why: "\"7\" in double quotes is text: a String." },
    { code: "____ newLine = '\\n';", answer: "left", clue: "'\\n'",
      why: "\\n looks like two characters, but it's one: the new-line char." },
    { code: "____ grade = \"A\";", answer: "right", clue: "\"A\"",
      why: "Double quotes make a String, even for one capital letter." }
  ],
  generate: function () {
    var asChar = chance();
    var name = pick(["letter", "grade", "symbol", "initial", "mark", "label"]);
    var text = asChar ? "'" + pick("ABCDEFGHJKLMNPRSTWXYZ".split("")) + "'"
      : chance() ? '"' + pick("ABCDEFGHJKLMNPRSTWXYZ".split("")) + '"' : '"' + noun() + '"';
    return {
      code: "____ " + name + " = " + text + ";",
      answer: asChar ? "left" : "right",
      clue: text,
      why: asChar ? "Single quotes hold exactly one char."
        : text.length === 3 ? "Double quotes make a String, even with just one letter inside."
        : "Double quotes make a String.",
      generated: true
    };
  }
});
