// Does the caller's variable change? Java passes a copy of the value.
// Each card is a method, then "// In main:" and the lines that run.
function splitMain(code) {
  var parts = code.split("\n\n// In main:\n");
  return { members: parts[0], body: parts[1] };
}

DECKS.push({
  id: "pass-value",
  name: "Does it change?",
  question: "After the call, what does main print?",
  sidesPerCard: true,
  lookAt: "What the method changes. Changing an int, double or String parameter only changes the method's copy. Changing what's inside an array does reach the caller.",
  look: boxClue,
  fix: notePrints,
  checks: function (card) {
    var parts = splitMain(card.code);
    return [{ run: parts.body, members: parts.members, prints: card[card.answer] }];
  },
  cards: [
    { code: "public static void addOne(int n) {\n    n = n + 1;\n}\n\n// In main:\nint count = 5;\naddOne(count);\nSystem.out.println(count);",
      left: "5", right: "6", answer: "left", clue: "n = n + 1;",
      why: "n is a copy of count. Adding 1 to the copy leaves count at 5." },
    { code: "public static void addBang(String word) {\n    word = word + \"!\";\n}\n\n// In main:\nString word = \"hi\";\naddBang(word);\nSystem.out.println(word);",
      left: "hi!", right: "hi", answer: "right", clue: "word = word + \"!\";",
      why: "The method's word is its own variable. Changing it doesn't change main's word." },
    { code: "public static int addOne(int n) {\n    return n + 1;\n}\n\n// In main:\nint count = 5;\ncount = addOne(count);\nSystem.out.println(count);",
      left: "6", right: "5", answer: "left", clue: "count = addOne(count);",
      why: "This time the method returns the new value, and main stores it back in count." },
    { code: "public static void half(double x) {\n    x = x / 2;\n}\n\n// In main:\ndouble price = 8.0;\nhalf(price);\nSystem.out.println(price);",
      left: "4.0", right: "8.0", answer: "right", clue: "x = x / 2;",
      why: "x is a copy of price. Halving the copy leaves price at 8.0." },
    { code: "public static void fill(int[] nums) {\n    nums[0] = 9;\n}\n\n// In main:\nint[] nums = {1, 2};\nfill(nums);\nSystem.out.println(nums[0]);",
      left: "9", right: "1", answer: "left", clue: "nums[0] = 9;",
      why: "The copy points at the same array, so changing nums[0] changes main's array too." },
    { code: "public static void replace(int[] nums) {\n    nums = new int[] {7, 7};\n}\n\n// In main:\nint[] nums = {1, 2};\nreplace(nums);\nSystem.out.println(nums[0]);",
      left: "7", right: "1", answer: "right", clue: "nums = new int[] {7, 7};",
      why: "The method points its copy at a new array. Main's nums still points at the old one." }
  ],
  generate: function () {
    var thing = noun();
    var name = thing + "Count";
    var n = randomInt(2, 20);
    var k = randomInt(1, 9);
    var method = "add" + cap(thing) + "s";
    if (chance()) {
      return withFields({
        code: "public static void " + method + "(int amount) {\n    amount = amount + " + k + ";\n}\n\n// In main:\nint " + name + " = " + n + ";\n" +
          method + "(" + name + ");\nSystem.out.println(" + name + ");",
        clue: "amount = amount + " + k + ";",
        why: "amount is a copy of " + name + ". Changing the copy leaves " + name + " at " + n + ".", generated: true
      }, twoSides(String(n), String(n + k)));
    }
    return withFields({
      code: "public static int " + method + "(int amount) {\n    return amount + " + k + ";\n}\n\n// In main:\nint " + name + " = " + n + ";\n" +
        name + " = " + method + "(" + name + ");\nSystem.out.println(" + name + ");",
      clue: name + " = " + method + "(" + name + ");",
      why: "The method returns the new value, and main stores it back in " + name + ".", generated: true
    }, twoSides(String(n + k), String(n)));
  }
});
