// == or .equals()? Compare text with .equals(), numbers and chars with ==.
DECKS.push({
  id: "string-equals",
  name: "== or .equals()?",
  question: "How should you compare these? (Follow the convention.)",
  left: "==",
  right: ".equals()",
  lookAt: "The types being compared. Strings (and other objects) use .equals(). Numbers, chars and booleans use ==.",
  look: function (card, code) {
    var types = /\b(String|int|char|double|boolean)\b/g;
    return code.replace(types, "<<$1>>");
  },
  // The blank sits between the two things being compared: a ____ b.
  fix: function (card) {
    return card.code.replace(/(\w+) ____ ([^)]+)\)/, function (all, a, b) {
      return card.answer === "left" ? a + " {{==}} " + b + ")" : a + "{{.equals(" + b + ")}})";
    });
  },
  checks: function (card) {
    var items = [{ expect: "pass", main: stripMarks(this.fix(card)) }];
    if (card.answer === "left") {
      // .equals() on a number or a char doesn't compile.
      items.push({ expect: "fail", main: card.code.replace(/(\w+) ____ ([^)]+)\)/, "$1.equals($2))") });
    }
    return items;
  },
  cards: [
    { code: "String name = \"Ana\";\nif (name ____ \"Ana\") {\n    System.out.println(\"Hi, Ana\");\n}",
      answer: "right", why: "name is a String, so compare the text with .equals(). == compiles, but checks something else." },
    { code: "char letter = 'y';\nif (letter ____ 'y') {\n    System.out.println(\"Yes\");\n}",
      answer: "left", why: "A char is a primitive, so == compares it. A char has no .equals()." },
    { code: "int count = 3;\nif (count ____ 3) {\n    System.out.println(\"Three\");\n}",
      answer: "left", why: "count is an int, a primitive, so == is right." },
    { code: "String answer = \"yes\";\nif (answer ____ \"yes\") {\n    System.out.println(\"Great\");\n}",
      answer: "right", why: "== can seem to work here, but it asks whether they're the same object, not the same text. Use .equals()." },
    { code: "double price = 2.5;\nif (price ____ 2.5) {\n    System.out.println(\"Sale\");\n}",
      answer: "left", why: "A double is a primitive, so compare it with ==." },
    { code: "String first = \"cat\";\nString second = \"cat\";\nif (first ____ second) {\n    System.out.println(\"Same\");\n}",
      answer: "right", why: "Both are Strings, so .equals() compares their text." },
    { code: "boolean done = true;\nif (done ____ true) {\n    System.out.println(\"Done\");\n}",
      answer: "left", why: "A boolean is a primitive, so == works. (if (done) is shorter still.)" },
    { code: "String color = \"red\";\nif (color ____ \"blue\") {\n    System.out.println(\"Blue\");\n}",
      answer: "right", why: "color is a String, so compare the text with .equals()." }
  ],
  generate: function () {
    var thing = noun();
    var asText = chance();
    if (asText) {
      var word = noun();
      return { code: "String " + thing + "Name = \"" + word + "\";\nif (" + thing + "Name ____ \"" + word + "\") {\n    System.out.println(\"Match\");\n}",
        answer: "right", why: thing + "Name is a String, so compare the text with .equals().", generated: true };
    }
    var useChar = chance();
    var value = useChar ? "'" + pick("abcdxyz".split("")) + "'" : String(randomInt(1, 20));
    var type = useChar ? "char" : "int";
    var name = useChar ? thing + "Letter" : thing + "Count";
    return { code: type + " " + name + " = " + value + ";\nif (" + name + " ____ " + value + ") {\n    System.out.println(\"Match\");\n}",
      answer: "left", why: "A " + type + " is a primitive, so == compares it.", generated: true };
  }
});
