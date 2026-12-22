// Field or local variable? Fields are declared in the class, outside every method.
DECKS.push({
  id: "field-local",
  name: "Field or local?",
  question: "Is the highlighted variable a field or a local variable?",
  left: "Field",
  right: "Local variable",
  lookAt: "Where the variable is declared. Inside the class but outside every method is a field. Inside a method, or in its ( ), is local.",
  look: boxClue,
  fix: function (card) {
    var name = card.code.match(/\[\[(\w+)\]\]/)[1];
    var note = "{{// " + name + (card.answer === "left" ? " is a field" : " is local") + "}}";
    return noteLine(card.code, highlightedLine(card.code), note);
  },
  checks: function (card) {
    return [{ expect: "pass", files: [classFileOf(this.fix(card))] }];
  },
  cards: [
    { code: "public class Dog {\n    private String [[name]];\n\n    public Dog(String newName) {\n        name = newName;\n    }\n}",
      answer: "left", clue: "private String name;",
      why: "name is declared in the class, outside every method, so it's a field." },
    { code: "public class Dog {\n    private String name = \"Rex\";\n\n    public String getName() {\n        return [[name]];\n    }\n}",
      answer: "left", clue: "private String name",
      why: "This name is declared at the top of the class, outside every method: the field." },
    { code: "public class Cart {\n    private double[] prices = {1.5, 2.0};\n\n    public double total() {\n        double [[sum]] = 0;\n        for (double price : prices) {\n            sum += price;\n        }\n        return sum;\n    }\n}",
      answer: "right", clue: "double sum",
      why: "sum is declared inside the total method, so it's local and goes away when total ends." },
    { code: "public class Dog {\n    private int age;\n\n    public void setAge(int [[newAge]]) {\n        age = newAge;\n    }\n}",
      answer: "right", clue: "int newAge",
      why: "newAge is a parameter. It only exists inside setAge, so it counts as a local variable." },
    { code: "public class Counter {\n    private int count;\n\n    public void countTo(int top) {\n        for (int [[i]] = 0; i < top; i++) {\n            count++;\n        }\n    }\n}",
      answer: "right", clue: "int i",
      why: "i is declared in the loop inside countTo, so it's local." },
    { code: "public class Counter {\n    private int count;\n\n    public void add() {\n        [[count]]++;\n    }\n}",
      answer: "left", clue: "private int count;",
      why: "count is declared in the class, not in add, so it's the field." },
    { code: "public class Counter {\n    private int count;\n\n    public int demo() {\n        int [[count]] = 5;\n        return count;\n    }\n}",
      answer: "right", clue: "int count = 5;",
      why: "This count is declared inside demo, so it's a local that hides the field with the same name." },
    { code: "public class Dog {\n    private static int [[dogCount]];\n\n    public Dog() {\n        dogCount++;\n    }\n}",
      answer: "left", clue: "private static int dogCount;",
      why: "dogCount is declared in the class, outside every method, so it's a field (a static one)." }
  ],
  generate: function () {
    var cls = cap(noun());
    var field = noun() + "Count";
    var local = pick(["extra", "amount", "step", "bonus"]);
    var head = "public class " + cls + " {\n    private int ";
    var kind = pick(["fieldDecl", "fieldUse", "local", "param"]);
    if (kind === "fieldDecl" || kind === "fieldUse") {
      var decl = kind === "fieldDecl" ? "[[" + field + "]]" : field;
      var use = kind === "fieldUse" ? "[[" + field + "]]" : field;
      return { code: head + decl + ";\n\n    public void add() {\n        " + use + "++;\n    }\n}",
        answer: "left", clue: "private int " + field + ";", generated: true,
        why: field + " is declared in the class, outside every method, so it's a field." };
    }
    if (kind === "local") {
      return { code: head + field + ";\n\n    public void add() {\n        int [[" + local + "]] = " + randomInt(2, 9) + ";\n        " +
        field + " += " + local + ";\n    }\n}",
        answer: "right", clue: "int " + local + " =", generated: true,
        why: local + " is declared inside add, so it's local." };
    }
    return { code: head + field + ";\n\n    public void add(int [[" + local + "]]) {\n        " + field + " += " + local + ";\n    }\n}",
      answer: "right", clue: "int " + local, generated: true,
      why: local + " is a parameter of add. It only exists inside add, so it counts as local." };
  }
});
