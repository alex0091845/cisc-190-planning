// Constructor or method? A constructor has the class's name and no return type.
function classFileOf(code) {
  var name = stripMarks(code).match(/class (\w+)/)[1];
  return { name: name + ".java", source: stripMarks(code).replace(/^\/\/ .*\n/, "") };
}

DECKS.push({
  id: "constructor",
  name: "Constructor or method?",
  question: "Is the highlighted name a constructor or a method?",
  left: "Constructor",
  right: "Method",
  lookAt: "What comes before the name. A constructor has the class's name and no return type, not even void. Anything with a return type is a method.",
  look: boxClue,
  fix: function (card) {
    var note = card.answer === "left" ? "{{// constructor: no return type}}" : "{{// method: it has a return type}}";
    return noteLine(card.code, highlightedLine(card.code), note);
  },
  checks: function (card) {
    return [{ expect: "pass", files: [classFileOf(this.fix(card))] }];
  },
  cards: [
    { code: "public class Dog {\n    private String name;\n\n    public [[Dog]](String newName) {\n        name = newName;\n    }\n}",
      answer: "left", clue: "public Dog",
      why: "Dog matches the class's name and has no return type, so it's a constructor." },
    { code: "public class Dog {\n    private String name;\n\n    public void [[Dog]]() {\n        name = \"Rex\";\n    }\n}",
      answer: "right", clue: "void",
      why: "void is a return type, so this is a method, even with the class's name. It compiles, but it's a bad name." },
    { code: "public class Dog {\n    public static Dog [[makeDog]]() {\n        return new Dog();\n    }\n}",
      answer: "right", clue: "Dog makeDog",
      why: "Dog is this method's return type. It makes a Dog, but it's a method." },
    { code: "public class Dog {\n    private String name;\n\n    public [[Dog]]() {\n        name = \"Rex\";\n    }\n}",
      answer: "left", clue: "public Dog",
      why: "A constructor can take no parameters. The class's name and no return type make it one." },
    { code: "public class Dog {\n    private String name = \"Rex\";\n\n    public String [[getName]]() {\n        return name;\n    }\n}",
      answer: "right", clue: "String",
      why: "String is the return type, so getName is a method." },
    { code: "public class Counter {\n    private int count;\n\n    public [[Counter]](int start) {\n        count = start;\n    }\n}",
      answer: "left", clue: "public Counter",
      why: "Counter matches the class's name and has no return type: a constructor." },
    { code: "public class Counter {\n    private int count;\n\n    public int [[current]]() {\n        return count;\n    }\n}",
      answer: "right", clue: "int",
      why: "int is the return type, so current is a method." },
    { code: "public class Song {\n    private String title;\n\n    public [[Song]](String newTitle) {\n        title = newTitle;\n    }\n}",
      answer: "left", clue: "public Song",
      why: "Song is the class's name and there's no return type, so it's a constructor." }
  ],
  generate: function () {
    var cls = cap(noun());
    var field = noun() + "Count";
    var head = "public class " + cls + " {\n    private int " + field + ";\n\n";
    var kind = pick(["constructor", "empty", "void", "getter"]);
    if (kind === "constructor") {
      return { code: head + "    public [[" + cls + "]](int start) {\n        " + field + " = start;\n    }\n}",
        answer: "left", clue: "public " + cls, generated: true,
        why: cls + " matches the class's name and has no return type: a constructor." };
    }
    if (kind === "empty") {
      return { code: head + "    public [[" + cls + "]]() {\n        " + field + " = " + randomInt(1, 9) + ";\n    }\n}",
        answer: "left", clue: "public " + cls, generated: true,
        why: "No parameters, but it has the class's name and no return type: a constructor." };
    }
    if (kind === "void") {
      var verb = pick(["reset", "clear", "restart"]) + cap(field);
      return { code: head + "    public void [[" + verb + "]]() {\n        " + field + " = 0;\n    }\n}",
        answer: "right", clue: "void", generated: true,
        why: "void is a return type, so " + verb + " is a method." };
    }
    var getter = "get" + cap(field);
    return { code: head + "    public int [[" + getter + "]]() {\n        return " + field + ";\n    }\n}",
      answer: "right", clue: "int", generated: true,
      why: "int is the return type, so " + getter + " is a method." };
  }
});
