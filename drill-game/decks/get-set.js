// Getter or setter? A getter returns a field; a setter takes a value and stores it.
DECKS.push({
  id: "get-set",
  name: "Getter or setter?",
  question: "Is the highlighted method a getter or a setter?",
  left: "Getter",
  right: "Setter",
  lookAt: "The header. A getter takes nothing and returns the field's value. A setter takes a value in ( ) and returns void.",
  look: boxClue,
  fix: function (card) {
    var note = card.answer === "left" ? "{{// getter: gives the value back}}" : "{{// setter: stores the value}}";
    return noteLine(card.code, highlightedLine(card.code), note);
  },
  checks: function (card) {
    return [{ expect: "pass", files: [classFileOf(this.fix(card))] }];
  },
  cards: [
    { code: "public class Dog {\n    private String name = \"Rex\";\n\n    public String [[getName]]() {\n        return name;\n    }\n}",
      answer: "left", clue: "String getName()", why: "It takes nothing and returns the field name: a getter." },
    { code: "public class Dog {\n    private String name;\n\n    public void [[setName]](String newName) {\n        name = newName;\n    }\n}",
      answer: "right", clue: "void setName(String newName)", why: "It takes a value and stores it in the field, returning void: a setter." },
    { code: "public class Dog {\n    private boolean hungry;\n\n    public boolean [[isHungry]]() {\n        return hungry;\n    }\n}",
      answer: "left", clue: "boolean isHungry()", why: "A boolean getter is often named isSomething. It returns the field and takes nothing." },
    { code: "public class Dog {\n    private int age;\n\n    public void [[setAge]](int newAge) {\n        if (newAge >= 0) {\n            age = newAge;\n        }\n    }\n}",
      answer: "right", clue: "void setAge(int newAge)", why: "It checks the value first, but it still takes a value and stores it: a setter." },
    { code: "public class Item {\n    private double price;\n\n    public double [[getPrice]]() {\n        return price;\n    }\n}",
      answer: "left", clue: "double getPrice()", why: "It returns the field price and takes nothing: a getter." },
    { code: "public class Item {\n    private double price;\n\n    public void [[setPrice]](double newPrice) {\n        price = newPrice;\n    }\n}",
      answer: "right", clue: "void setPrice(double newPrice)", why: "It takes a new price and stores it: a setter." },
    { code: "public class Song {\n    private String title;\n\n    public void [[changeTitle]](String newTitle) {\n        title = newTitle;\n    }\n}",
      answer: "right", clue: "void changeTitle(String newTitle)", why: "It isn't named set, but it takes a value and stores it in a field: a setter." }
  ],
  generate: function () {
    var cls = cap(noun());
    var field = noun() + "Count";
    var head = "public class " + cls + " {\n    private int " + field + ";\n\n";
    if (chance()) {
      return { code: head + "    public int [[get" + cap(field) + "]]() {\n        return " + field + ";\n    }\n}",
        answer: "left", clue: "int get" + cap(field) + "()", generated: true,
        why: "It takes nothing and returns the field " + field + ": a getter." };
    }
    return { code: head + "    public void [[set" + cap(field) + "]](int amount) {\n        " + field + " = amount;\n    }\n}",
      answer: "right", clue: "void set" + cap(field) + "(int amount)", generated: true,
      why: "It takes a value and stores it in " + field + ", returning void: a setter." };
  }
});
