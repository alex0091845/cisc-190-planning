// Primitive or object? The 8 primitives are lowercase; everything else is an object type.
DECKS.push({
  id: "primitive",
  name: "Primitive or object?",
  question: "Is the type on this line a primitive or an object type?",
  left: "Primitive",
  right: "Object (reference)",
  lookAt: "The type before the name. The 8 primitives are lowercase, like int, double, boolean and char. String, and every array, is an object type.",
  look: function (card, code) {
    return code.replace(/^(\w+(\[\])?)/, "<<$1>>");
  },
  fix: function (card) {
    return card.code + "   {{// " + card.code.match(/^\S+/)[0] + " is " + (card.answer === "left" ? "a primitive" : "an object type") + "}}";
  },
  checks: function (card) {
    var main = stripMarks(this.fix(card));
    if (main.indexOf("Dog") === -1) return [{ expect: "pass", main: main }];
    return [{ expect: "pass", files: [{ name: "Dog.java", source: "public class Dog {\n}\n" }, mainSource(main)] }];
  },
  cards: [
    { code: "int count = 5;", answer: "left", why: "int is one of Java's 8 primitives: lowercase, holding a plain value." },
    { code: "String name = \"Ana\";", answer: "right", why: "String is a class, so it's an object type. The capital S is a clue." },
    { code: "int[] scores = {90, 85};", answer: "right", why: "Every array is an object, even an array of ints." },
    { code: "char letter = 'a';", answer: "left", why: "char is a primitive." },
    { code: "double price = 2.5;", answer: "left", why: "double is a primitive." },
    { code: "boolean[] answers = {true, false};", answer: "right", why: "An array is an object, even an array of booleans." },
    { code: "boolean done = false;", answer: "left", why: "boolean is a primitive." },
    { code: "String[] names = {\"Ana\", \"Ben\"};", answer: "right", why: "An array of Strings is an object." },
    { code: "Dog pet = new Dog();", answer: "right", why: "Dog is a class, like String, so it's an object type. The capital D is a clue." }
  ],
  generate: function () {
    var name = noun();
    var TYPES = [
      { type: "int", value: String(randomInt(1, 99)), prim: true },
      { type: "double", value: randomInt(1, 9) + ".5", prim: true },
      { type: "boolean", value: "true", prim: true },
      { type: "char", value: "'" + name[0] + "'", prim: true },
      { type: "long", value: String(randomInt(100, 999)), prim: true },
      { type: "String", value: '"' + noun() + '"', prim: false },
      { type: "int[]", value: "{" + randomInt(1, 9) + ", " + randomInt(1, 9) + "}", prim: false },
      { type: "double[]", value: "{1.5, 2.5}", prim: false },
      { type: "String[]", value: '{"' + noun() + '"}', prim: false }
    ];
    var t = pick(TYPES);
    return {
      code: t.type + " " + name + " = " + t.value + ";",
      answer: t.prim ? "left" : "right",
      why: t.prim ? t.type + " is one of Java's 8 primitives." : t.type + (t.type === "String" ? " is a class" : " is an array") + ", so it's an object type.",
      generated: true
    };
  }
});
