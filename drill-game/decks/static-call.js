// Static or not? A static method is called on the class; a non-static one needs an object.
DECKS.push({
  id: "static-call",
  name: "Static or not?",
  question: "How do you call this method from Main?",
  left: "ClassName.method()",
  right: "object.method()",
  lookAt: "The word static in the method's header. static means call it on the class name. No static means you need an object first.",
  look: function (card, code) {
    var lines = code.split("\n");
    var at = lines.findIndex(function (l) { return /\bpublic\b.*\(/.test(l) && !/\bclass\b/.test(l); });
    var m = /\bstatic\b/.exec(lines[at]);
    lines[at] = m ? lines[at].replace(/\bstatic\b/, "<<static>>") : lines[at].replace(/\bpublic\b/, "<<public>>");
    return lines.join("\n");
  },
  // card.own: the class is written out (its name in card.cls). Otherwise it's one of Java's own.
  checks: function (card) {
    var call = stripMarks(card.fix.split("// In Main:\n")[1]);
    if (!card.own) return [{ expect: "pass", main: call }];
    var classCode = card.code.replace(/^\/\/ .*\n/, "");
    var items = [{ expect: "pass", files: [{ name: card.cls + ".java", source: classCode }, mainSource(call)] }];
    if (card.answer === "right") {
      var method = card.code.match(/(\w+)\(/g).filter(function (m) { return m !== card.cls + "("; })[0];
      items.push({ expect: "fail", files: [{ name: card.cls + ".java", source: classCode },
        mainSource(card.cls + "." + method + card.args + ");")] });
    }
    return items;
  },
  cards: [
    { own: true, cls: "Circle", args: "2.0", answer: "left",
      code: "// Circle.java\npublic class Circle {\n    public static double area(double radius) {\n        return 3.14 * radius * radius;\n    }\n}",
      fix: "// Circle.java\npublic class Circle {\n    public static double area(double radius) {\n        return 3.14 * radius * radius;\n    }\n}\n\n// In Main:\n{{Circle.}}area(2.0);",
      why: "area is static, so you call it on the class name: Circle.area(2.0)." },
    { own: true, cls: "Dog", args: "", answer: "right",
      code: "// Dog.java\npublic class Dog {\n    public void bark() {\n        System.out.println(\"Woof\");\n    }\n}",
      fix: "// Dog.java\npublic class Dog {\n    public void bark() {\n        System.out.println(\"Woof\");\n    }\n}\n\n// In Main:\n{{Dog dog = new Dog();}}\n{{dog.}}bark();",
      why: "bark isn't static, so you need a Dog object first, then dog.bark()." },
    { own: false, answer: "left",
      code: "// In Java's Math class:\npublic static double sqrt(double a)",
      fix: "// In Java's Math class:\npublic static double sqrt(double a)\n\n// In Main:\n{{Math.}}sqrt(16.0);",
      why: "sqrt is static, so you call it on the class: Math.sqrt(16.0)." },
    { own: false, answer: "left",
      code: "// In Java's Integer class:\npublic static int parseInt(String s)",
      fix: "// In Java's Integer class:\npublic static int parseInt(String s)\n\n// In Main:\n{{Integer.}}parseInt(\"42\");",
      why: "parseInt is static, so it's Integer.parseInt(\"42\")." },
    { own: false, answer: "right",
      code: "// In Java's String class:\npublic int length()",
      fix: "// In Java's String class:\npublic int length()\n\n// In Main:\n{{String word = \"hi\";}}\n{{word.}}length();",
      why: "length isn't static: you call it on a String you have, like word.length()." },
    { own: true, cls: "Counter", args: "", answer: "right",
      code: "// Counter.java\npublic class Counter {\n    private int count = 0;\n\n    public void increment() {\n        count++;\n    }\n}",
      fix: "// Counter.java\npublic class Counter {\n    private int count = 0;\n\n    public void increment() {\n        count++;\n    }\n}\n\n// In Main:\n{{Counter counter = new Counter();}}\n{{counter.}}increment();",
      why: "increment isn't static. Each Counter has its own count, so you need an object." },
    { own: true, cls: "Temperature", args: "77.0", answer: "left",
      code: "// Temperature.java\npublic class Temperature {\n    public static double toCelsius(double degrees) {\n        return (degrees - 32) * 5 / 9;\n    }\n}",
      fix: "// Temperature.java\npublic class Temperature {\n    public static double toCelsius(double degrees) {\n        return (degrees - 32) * 5 / 9;\n    }\n}\n\n// In Main:\n{{Temperature.}}toCelsius(77.0);",
      why: "toCelsius is static, so you call it on the class name." }
  ],
  generate: function () {
    var cls = cap(noun());
    var obj = cls.charAt(0).toLowerCase() + cls.slice(1);
    var method = pick(["feed", "wash", "paint", "clean", "check"]) + cap(noun());
    var isStatic = chance();
    var code = "// " + cls + ".java\npublic class " + cls + " {\n    public " + (isStatic ? "static " : "") + "void " + method +
      "() {\n        System.out.println(\"" + cap(method) + "\");\n    }\n}";
    var call = isStatic ? "{{" + cls + ".}}" + method + "();"
      : "{{" + cls + " " + obj + " = new " + cls + "();}}\n{{" + obj + ".}}" + method + "();";
    return {
      own: true, cls: cls, args: "", answer: isStatic ? "left" : "right",
      code: code, fix: code + "\n\n// In Main:\n" + call,
      why: isStatic ? method + " is static, so you call it on the class name: " + cls + "." + method + "()."
        : method + " isn't static, so you need a " + cls + " object first.",
      generated: true
    };
  }
});

function mainSource(body) {
  return { name: "Main.java", source: "public class Main {\n    public static void main(String[] args) {\n" +
    body.split("\n").map(function (l) { return "        " + l; }).join("\n") + "\n    }\n}\n" };
}
