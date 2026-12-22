// Needs this.? When a parameter has the field's name, this.name is the field.
// card.test: lines run in main. card.prints / card.fixPrints: what they print before and after the fix.
function asNested(code) {
  return stripMarks(code).replace(/^public class /, "static class ");
}

DECKS.push({
  id: "this",
  name: "Needs this.?",
  question: "Does the highlighted line need this.?",
  left: "Needs this.",
  right: "Fine as it is",
  lookAt: "Whether a parameter has the same name as a field. If it does, plain name means the parameter, and this.name means the field.",
  look: boxClue,
  callLine: function (card) {
    return card.code.split("\n").findIndex(function (l) { return l.indexOf(card.target) !== -1; });
  },
  fix: function (card) {
    var at = this.callLine(card);
    if (card.answer === "left") {
      var lines = card.code.split("\n");
      lines[at] = lines[at].replace(/^(\s*)/, "$1{{this.}}");
      return lines.join("\n");
    }
    return noteLine(card.code, at, "{{// " + card.note + "}}");
  },
  checks: function (card) {
    return [
      { run: card.test, members: asNested(card.code), prints: card.prints },
      { run: card.test, members: asNested(this.fix(card)), prints: card.answer === "left" ? card.fixPrints : card.prints }
    ];
  },
  cards: [
    { code: "public class Dog {\n    private String name;\n\n    public Dog(String name) {\n        name = name;\n    }\n}",
      target: "name = name;", answer: "left", clue: "String name)",
      test: "System.out.println(new Dog(\"Rex\").name);", prints: "null", fixPrints: "Rex",
      why: "Both names mean the parameter, so the field is never set and stays null." },
    { code: "public class Dog {\n    private String name;\n\n    public Dog(String newName) {\n        name = newName;\n    }\n}",
      target: "name = newName;", answer: "right", clue: "String newName)", note: "different names",
      test: "System.out.println(new Dog(\"Rex\").name);", prints: "Rex",
      why: "The parameter is newName, so name can only mean the field. No this. needed." },
    { code: "public class Dog {\n    private String name;\n\n    public Dog(String name) {\n        this.name = name;\n    }\n}",
      target: "this.name = name;", answer: "right", clue: "this.", note: "this.name is the field",
      test: "System.out.println(new Dog(\"Rex\").name);", prints: "Rex",
      why: "It already says this.name, so the field gets the parameter's value." },
    { code: "public class Dog {\n    private int age;\n\n    public void setAge(int age) {\n        age = age;\n    }\n}",
      target: "age = age;", answer: "left", clue: "int age)",
      test: "Dog dog = new Dog();\ndog.setAge(3);\nSystem.out.println(dog.age);", prints: "0", fixPrints: "3",
      why: "Both ages mean the parameter, so the field age stays 0." },
    { code: "public class Dog {\n    private String name = \"Rex\";\n\n    public String getName() {\n        return name;\n    }\n}",
      target: "return name;", answer: "right", clue: "getName()", note: "no parameter named name",
      test: "System.out.println(new Dog().getName());", prints: "Rex",
      why: "getName has no parameter called name, so name can only be the field." },
    { code: "public class Counter {\n    private int count;\n\n    public Counter(int start) {\n        count = start;\n    }\n}",
      target: "count = start;", answer: "right", clue: "int start)", note: "different names",
      test: "System.out.println(new Counter(4).count);", prints: "4",
      why: "The parameter is start, not count, so count is the field." },
    { code: "public class Item {\n    private double price;\n\n    public void setPrice(double price) {\n        price = price;\n    }\n}",
      target: "price = price;", answer: "left", clue: "double price)",
      test: "Item item = new Item();\nitem.setPrice(2.5);\nSystem.out.println(item.price);", prints: "0.0", fixPrints: "2.5",
      why: "Both prices mean the parameter, so the field price stays 0.0." }
  ],
  generate: function () {
    var cls = cap(noun());
    var obj = cls.charAt(0).toLowerCase() + cls.slice(1);
    var field = noun() + "Count";
    var n = randomInt(2, 20);
    var same = chance();
    var param = same ? field : "new" + cap(field);
    var target = field + " = " + param + ";";
    return {
      code: "public class " + cls + " {\n    private int " + field + ";\n\n    public void set" + cap(field) + "(int " + param + ") {\n        " +
        target + "\n    }\n}",
      target: target, answer: same ? "left" : "right", clue: "int " + param + ")", note: "different names",
      test: cls + " " + obj + " = new " + cls + "();\n" + obj + ".set" + cap(field) + "(" + n + ");\nSystem.out.println(" + obj + "." + field + ");",
      prints: same ? "0" : String(n), fixPrints: String(n), generated: true,
      why: same ? "Both names mean the parameter, so the field " + field + " stays 0."
        : "The parameter is " + param + ", so " + field + " can only mean the field."
    };
  }
});
