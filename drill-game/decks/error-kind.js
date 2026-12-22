// Compile error or runtime error? card.crash names the exception a runtime card throws.
DECKS.push({
  id: "error-kind",
  name: "Compile or crash?",
  question: "When does this code go wrong?",
  left: "Won't compile",
  right: "Crashes when run",
  lookAt: "Whether the compiler can see the problem. Wrong types, missing pieces and unknown names never compile. A bad value only shows up when the program runs.",
  look: boxClue,
  checks: function (card) {
    var items = [{ expect: "pass", main: stripMarks(card.fix) }];
    if (card.answer === "left") items.push({ expect: "fail", main: card.code });
    else items.push({ expect: "pass", main: card.code }, { run: card.code, prints: "!" + card.crash });
    return items;
  },
  cards: [
    { code: "int result = 10 / 0;", answer: "right", crash: "ArithmeticException", clue: "10 /",
      fix: "int result = 10 / {{2}};", why: "The types are fine, so it compiles. Dividing an int by 0 crashes when it runs." },
    { code: "int count = \"five\";", answer: "left", clue: "int count",
      fix: "int count = {{5}};", why: "\"five\" is a String, not an int. The compiler catches the wrong type." },
    { code: "int total = 5\nSystem.out.println(total);", answer: "left", clue: "5",
      fix: "int total = 5{{;}}\nSystem.out.println(total);", why: "The first line is missing its semicolon, so it won't compile." },
    { code: "String name = null;\nSystem.out.println(name.length());", answer: "right", crash: "NullPointerException", clue: "name.length()",
      fix: "String name = {{\"Ana\"}};\nSystem.out.println(name.length());", why: "name has type String, so it compiles. It holds null, so calling length() crashes." },
    { code: "System.out.println(score);", answer: "left", clue: "score",
      fix: "{{int score = 90;}}\nSystem.out.println(score);", why: "score was never declared. The compiler won't accept an unknown name." },
    { code: "int age = Integer.parseInt(\"ten\");", answer: "right", crash: "NumberFormatException", clue: "parseInt",
      fix: "int age = Integer.parseInt({{\"10\"}});", why: "parseInt takes any String, so it compiles. \"ten\" isn't digits, so it crashes when run." },
    { code: "int[] nums = {1, 2};\nSystem.out.println(nums[2]);", answer: "right", crash: "ArrayIndexOutOfBoundsException", clue: "nums[",
      fix: "int[] nums = {1, 2};\nSystem.out.println(nums[{{1}}]);", why: "The compiler doesn't check indexes. Index 2 doesn't exist, so it crashes when run." },
    { code: "String word = 'hi';", answer: "left", clue: "String word",
      fix: "String word = {{\"hi\"}};", why: "Single quotes are for one char. A String needs double quotes, so it won't compile." }
  ],
  generate: function () {
    var name = noun() + "Count";
    var n = randomInt(2, 50);
    var kind = pick(["zero", "string", "undeclared", "parse", "index"]);
    if (kind === "zero") {
      return { code: "int " + name + " = " + n + " / 0;", answer: "right", crash: "ArithmeticException", clue: n + " /",
        fix: "int " + name + " = " + n + " / {{2}};", generated: true,
        why: "It compiles, but dividing an int by 0 crashes when it runs." };
    }
    if (kind === "string") {
      return { code: "int " + name + " = \"" + n + "\";", answer: "left", clue: "int " + name,
        fix: "int " + name + " = {{" + n + "}};", generated: true,
        why: "\"" + n + "\" in quotes is a String, not an int, so it won't compile." };
    }
    if (kind === "undeclared") {
      return { code: "System.out.println(" + name + ");", answer: "left", clue: name,
        fix: "{{int " + name + " = " + n + ";}}\nSystem.out.println(" + name + ");", generated: true,
        why: name + " was never declared, so the compiler won't accept it." };
    }
    if (kind === "parse") {
      var word = pick(["ten", "five", "lots", "none"]);
      return { code: "int " + name + " = Integer.parseInt(\"" + word + "\");", answer: "right", crash: "NumberFormatException",
        clue: "parseInt", fix: "int " + name + " = Integer.parseInt({{\"" + n + "\"}});", generated: true,
        why: "It compiles, but \"" + word + "\" isn't digits, so parseInt crashes when it runs." };
    }
    var size = randomInt(2, 4);
    var values = [];
    for (var i = 0; i < size; i++) values.push(randomInt(1, 9));
    var arr = noun() + "s";
    return { code: "int[] " + arr + " = {" + values.join(", ") + "};\nSystem.out.println(" + arr + "[" + size + "]);",
      answer: "right", crash: "ArrayIndexOutOfBoundsException", clue: arr + "[",
      fix: "int[] " + arr + " = {" + values.join(", ") + "};\nSystem.out.println(" + arr + "[{{" + (size - 1) + "}}]);", generated: true,
      why: arr + " has indexes 0 to " + (size - 1) + ". The compiler doesn't check, so it crashes when run." };
  }
});
