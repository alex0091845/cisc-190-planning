// Works or crashes? Indexes go from 0 to length - 1.
DECKS.push({
  id: "index",
  name: "Works or crashes?",
  question: "Does the last line work or crash?",
  left: "Works",
  right: "Crashes",
  lookAt: "The index and the length. Indexes start at 0, so the last one is length - 1, for arrays and for charAt.",
  look: boxClue,
  checks: function (card) {
    return [
      { run: card.code, prints: card.prints },
      { expect: "pass", main: stripMarks(card.fix) }
    ];
  },
  cards: [
    { code: "int[] scores = {90, 85, 77};\nSystem.out.println(scores[scores.length]);", answer: "right",
      prints: "!ArrayIndexOutOfBoundsException", clue: "scores.length",
      fix: "int[] scores = {90, 85, 77};\nSystem.out.println(scores[scores.length {{- 1}}]);",
      why: "There are 3 items at indexes 0, 1, 2. Index 3 doesn't exist." },
    { code: "int[] scores = {90, 85, 77};\nSystem.out.println(scores[0]);", answer: "left", prints: "90", clue: "[0]",
      fix: "int[] scores = {90, 85, 77};\nSystem.out.println(scores[0]);   {{// the first item}}",
      why: "Index 0 is the first item, so this works and prints 90." },
    { code: "int[] scores = {90, 85, 77};\nSystem.out.println(scores[scores.length - 1]);", answer: "left", prints: "77",
      clue: "scores.length - 1", fix: "int[] scores = {90, 85, 77};\nSystem.out.println(scores[scores.length - 1]);   {{// the last item}}",
      why: "length - 1 is 2, the last index, so this works." },
    { code: "String word = \"cat\";\nSystem.out.println(word.charAt(word.length()));", answer: "right",
      prints: "!StringIndexOutOfBoundsException", clue: "word.length()",
      fix: "String word = \"cat\";\nSystem.out.println(word.charAt(word.length() {{- 1}}));",
      why: "\"cat\" has letters at 0, 1, 2. charAt(3) is past the end." },
    { code: "String word = \"cat\";\nSystem.out.println(word.charAt(0));", answer: "left", prints: "c", clue: "charAt(0)",
      fix: "String word = \"cat\";\nSystem.out.println(word.charAt(0));   {{// the first letter}}",
      why: "charAt(0) is the first letter, c." },
    { code: "int[] empty = {};\nSystem.out.println(empty[0]);", answer: "right", prints: "!ArrayIndexOutOfBoundsException",
      clue: "{}", fix: "int[] empty = {};\nSystem.out.println(empty{{.length}});",
      why: "An empty array has no index 0 at all. Its length is 0." },
    { code: "int[] nums = {4, 5};\nSystem.out.println(nums[-1]);", answer: "right", prints: "!ArrayIndexOutOfBoundsException",
      clue: "nums[", fix: "int[] nums = {4, 5};\nSystem.out.println(nums[{{0}}]);",
      why: "Indexes start at 0. There's no index -1 in Java." }
  ],
  generate: function () {
    var size = randomInt(2, 6);
    var values = [];
    for (var i = 0; i < size; i++) values.push(randomInt(10, 99));
    var name = noun() + "s";
    var top = "int[] " + name + " = {" + values.join(", ") + "};\n";
    var choice = pick(["first", "last", "length", "past"]);
    var index = { first: "0", last: name + ".length - 1", length: name + ".length", past: String(size) }[choice];
    var works = choice === "first" || choice === "last";
    var line = "System.out.println(" + name + "[" + index + "]);";
    return {
      code: top + line,
      answer: works ? "left" : "right",
      prints: works ? String(choice === "first" ? values[0] : values[size - 1]) : "!ArrayIndexOutOfBoundsException",
      clue: name + "[",
      fix: works ? top + line + "   {{// the " + choice + " item}}"
        : top + "System.out.println(" + name + "[{{" + name + ".length - 1}}]);",
      why: works ? "Indexes run from 0 to " + (size - 1) + ", and this one is inside that range."
        : name + " has " + size + " items at indexes 0 to " + (size - 1) + ". Index " + size + " doesn't exist.",
      generated: true
    };
  }
});
