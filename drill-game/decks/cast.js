// Needs a cast? Going narrower needs (type); going wider doesn't.
DECKS.push({
  id: "cast",
  name: "Needs a cast?",
  question: "Does the last line need a cast?",
  left: "Needs a cast",
  right: "Fine as it is",
  lookAt: "The types on both sides of =. Going to a smaller or less precise type (double to int, int to char) needs (type). Going wider doesn't.",
  look: boxClue,
  checks: function (card) {
    return [
      { expect: card.answer === "left" ? "fail" : "pass", main: card.code },
      { expect: "pass", main: stripMarks(card.fix) }
    ];
  },
  cards: [
    { code: "int whole = 4.9;", answer: "left", clue: "4.9",
      fix: "int whole = {{(int)}} 4.9;",
      why: "A double can't go into an int without a cast. (int) 4.9 is 4, not 5: it cuts off." },
    { code: "double total = 7;", answer: "right", clue: "7",
      fix: "double total = 7;   {{// int to double is wider}}",
      why: "An int goes into a double safely, so no cast is needed." },
    { code: "int code = 'A';", answer: "right", clue: "'A'",
      fix: "int code = 'A';   {{// char to int is wider}}",
      why: "A char goes into an int safely: 'A' becomes 65." },
    { code: "char letter = 66;", answer: "right", clue: "66",
      fix: "char letter = 66;   {{// a literal that fits}}",
      why: "66 is a fixed number that fits in a char, so Java allows it: it's 'B'." },
    { code: "int number = 66;\nchar letter = number;", answer: "left", clue: "number;",
      fix: "int number = 66;\nchar letter = {{(char)}} number;",
      why: "An int variable could hold any number, so Java wants a cast to put it in a char." },
    { code: "int rounded = 9.99;", answer: "left", clue: "9.99",
      fix: "int rounded = {{(int)}} 9.99;",
      why: "9.99 is a double, so it needs a cast. The cast gives 9, not 10." },
    { code: "int sum = 17;\ndouble average = sum / 2;", answer: "right", clue: "sum / 2",
      fix: "int sum = 17;\ndouble average = sum / 2;   {{// compiles, but it's 8.0}}",
      why: "int to double needs no cast. But sum / 2 is int division, so the average is 8.0." },
    { code: "double price = 3.0;\nlong cents = price;", answer: "left", clue: "price;",
      fix: "double price = 3.0;\nlong cents = {{(long)}} price;",
      why: "A double into a long needs a cast, even when the value has no decimal part." }
  ],
  generate: function () {
    var PAIRS = [
      { from: "double", value: randomInt(1, 9) + "." + randomInt(1, 9), to: "int", needs: true },
      { from: "double", value: randomInt(1, 9) + "." + randomInt(1, 9), to: "long", needs: true },
      { from: "double", value: randomInt(1, 9) + "." + randomInt(1, 9), to: "float", needs: true },
      { from: "int", value: String(randomInt(65, 90)), to: "char", needs: true },
      { from: "int", value: String(randomInt(2, 99)), to: "double", needs: false },
      { from: "int", value: String(randomInt(2, 99)), to: "long", needs: false },
      { from: "char", value: "'" + pick("ABCDEFG".split("")) + "'", to: "int", needs: false },
      { from: "float", value: randomInt(1, 9) + "." + randomInt(1, 9) + "f", to: "double", needs: false }
    ];
    var p = pick(PAIRS);
    var first = noun();
    var second = noun();
    if (second === first) second = "new" + cap(first);
    var top = p.from + " " + first + " = " + p.value + ";";
    var code = top + "\n" + p.to + " " + second + " = " + first + ";";
    return {
      code: code,
      answer: p.needs ? "left" : "right",
      clue: first + ";",
      fix: p.needs ? top + "\n" + p.to + " " + second + " = {{(" + p.to + ")}} " + first + ";"
        : code + "   {{// " + p.from + " to " + p.to + " is wider}}",
      why: p.needs ? "A " + p.from + " doesn't fit in a " + p.to + " safely, so Java needs (" + p.to + ") in front."
        : "A " + p.from + " goes into a " + p.to + " safely, so no cast is needed.",
      generated: true
    };
  }
});
