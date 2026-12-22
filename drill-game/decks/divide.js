// Integer division: what does this print?
DECKS.push({
  id: "divide",
  name: "Integer division",
  question: "What does this print?",
  sidesPerCard: true,
  lookAt: "The two numbers being divided. int / int drops the decimal part. If either one is a double, the answer is a double.",
  look: boxClue,
  fix: notePrints,
  checks: function (card) {
    return [
      { expect: "pass", main: stripMarks(notePrints(card)) },
      { run: card.code, prints: card[card.answer] }
    ];
  },
  cards: [
    { code: "System.out.println(7 / 2);", left: "3", right: "3.5", answer: "left", clue: "7 / 2",
      why: "7 and 2 are both ints, so the .5 is dropped: 3." },
    { code: "System.out.println(7 / 2.0);", left: "3", right: "3.5", answer: "right", clue: "7 / 2.0",
      why: "2.0 is a double, so the answer is a double: 3.5." },
    { code: "System.out.println(7.0 / 2);", left: "3.5", right: "3", answer: "left", clue: "7.0 / 2",
      why: "7.0 is a double, so the answer keeps its decimal: 3.5." },
    { code: "System.out.println((double) 7 / 2);", left: "3.0", right: "3.5", answer: "right", clue: "(double) 7",
      why: "The cast turns 7 into 7.0 first, then 7.0 / 2 is 3.5." },
    { code: "System.out.println((double) (7 / 2));", left: "3.0", right: "3.5", answer: "left", clue: "(7 / 2)",
      why: "7 / 2 runs first as int division (3), then the cast makes it 3.0." },
    { code: "System.out.println(1 / 3);", left: "0", right: "0.3333333333333333", answer: "left", clue: "1 / 3",
      why: "1 / 3 is int division, and 3 goes into 1 zero times: 0." },
    { code: "double half = 7 / 2;\nSystem.out.println(half);", left: "3.5", right: "3.0", answer: "right", clue: "7 / 2",
      why: "7 / 2 is 3 before it's stored. The double then holds 3.0." },
    { code: "System.out.println(10 / 4 * 2);", left: "4", right: "5", answer: "left", clue: "10 / 4",
      why: "Left to right: 10 / 4 is 2 (int division), then 2 * 2 is 4." }
  ],
  generate: function () {
    var b = pick([2, 4, 5]);
    var a = randomInt(5, 29);
    while (a % b === 0) a++;
    var whole = Math.floor(a / b), exact = a / b;
    var templates = [
      function () { return { code: "System.out.println(" + a + " / " + b + ");", clue: a + " / " + b,
        right: String(whole), wrong: String(exact), why: a + " and " + b + " are both ints, so the decimal part is dropped." }; },
      function () { return { code: "System.out.println(" + a + " / " + b + ".0);", clue: a + " / " + b + ".0",
        right: String(exact), wrong: String(whole), why: b + ".0 is a double, so the answer keeps its decimal part." }; },
      function () { return { code: "System.out.println((double) " + a + " / " + b + ");", clue: "(double) " + a,
        right: String(exact), wrong: whole + ".0", why: "The cast makes " + a + " a double first, so the division keeps its decimal." }; },
      function () { return { code: "System.out.println((double) (" + a + " / " + b + "));", clue: "(" + a + " / " + b + ")",
        right: whole + ".0", wrong: String(exact), why: "The int division inside ( ) runs first, then the cast adds .0." }; },
      function () { var v = noun() + "Share";
        return { code: "double " + v + " = " + a + " / " + b + ";\nSystem.out.println(" + v + ");", clue: a + " / " + b,
        right: whole + ".0", wrong: String(exact), why: a + " / " + b + " is int division before it's stored, so the double holds " + whole + ".0." }; }
    ];
    var t = pick(templates)();
    return withFields({ code: t.code, clue: t.clue, why: t.why, generated: true }, twoSides(t.right, t.wrong));
  }
});
