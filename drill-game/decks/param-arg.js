// Parameter or argument? The header's variable, or the value you pass in.
// Each card is a method, then "// You call:" and the call.
function splitCall(code) {
  var parts = code.split("\n\n// You call:\n");
  return { method: parts[0], call: parts[1] };
}

DECKS.push({
  id: "param-arg",
  name: "Parameter or argument?",
  question: "What is the highlighted name?",
  left: "Parameter",
  right: "Argument",
  lookAt: "Where the name sits. A parameter is a variable in the method's header. An argument is the value in ( ) when you call the method.",
  look: boxHighlighted,
  fix: function (card) {
    var name = card.code.match(/\[\[(\w+)\]\]/)[1];
    var lines = card.code.split("\n");
    var at = lines.findIndex(function (l) { return l.indexOf("[[") !== -1; });
    var note = "{{// " + name + " is " + (card.answer === "left" ? "a parameter" : "an argument") + "}}";
    if (stripMarks(lines[at] + "   " + note).length <= 72) {
      lines[at] = lines[at] + "   " + note;
    } else {
      lines.splice(at, 0, lines[at].match(/^\s*/)[0] + note);
    }
    return lines.join("\n");
  },
  checks: function (card) {
    var parts = splitCall(stripMarks(card.code));
    return [{ expect: "pass", files: [{ name: "Main.java", source: "public class Main {\n" + indent4(parts.method) +
      "\n\n    public static void main(String[] args) {\n" + indent4(indent4(parts.call)) + "\n    }\n}\n" }] }];
  },
  cards: [
    { code: "public static int square(int [[side]]) {\n    return side * side;\n}\n\n// You call:\nsquare(4);",
      answer: "left", why: "side is in the method's header, so it's a parameter." },
    { code: "public static int square(int side) {\n    return side * side;\n}\n\n// You call:\nint length = 4;\nsquare([[length]]);",
      answer: "right", why: "length is what you pass in the call, so it's an argument." },
    { code: "public static void greet(String [[name]]) {\n    System.out.println(\"Hi, \" + name);\n}\n\n// You call:\ngreet(\"Ana\");",
      answer: "left", why: "name is declared in the header, so it's a parameter." },
    { code: "public static int square(int side) {\n    return side * side;\n}\n\n// You call:\nsquare([[4]]);",
      answer: "right", why: "4 is the value you pass in the call: an argument." },
    { code: "public static void show(int count) {\n    System.out.println(count);\n}\n\n// You call:\nint count = 3;\nshow([[count]]);",
      answer: "right", why: "This count is in the call, so it's an argument, even though the parameter has the same name." },
    { code: "public static void show(int [[count]]) {\n    System.out.println(count);\n}\n\n// You call:\nint count = 3;\nshow(count);",
      answer: "left", why: "This count is in the header, so it's the parameter. Same name, different variable." },
    { code: "public static int square(int side) {\n    return side * side;\n}\n\n// You call:\nint width = 3;\nsquare([[width]] * 2);",
      answer: "right", why: "width * 2 is the value passed in the call, so width is part of the argument." },
    { code: "public static double area(double [[width]], double height) {\n    return width * height;\n}\n\n// You call:\narea(2.0, 5.0);",
      answer: "left", why: "width is one of the header's variables: a parameter." }
  ],
  generate: function () {
    var verb = pick(["feed", "wash", "paint", "count", "check", "measure"]);
    var thing = noun();
    var param = thing + "Size";
    var arg = pick(["amount", "total", "number", "value"]);
    var n = randomInt(2, 9);
    var method = "public static void " + verb + cap(thing) + "(int " + param + ") {\n    System.out.println(" + param + ");\n}";
    var kind = pick(["header", "variable", "literal"]);
    if (kind === "header") {
      return { code: method.replace("(int " + param, "(int [[" + param + "]]") + "\n\n// You call:\n" + verb + cap(thing) + "(" + n + ");",
        answer: "left", why: param + " is declared in the method's header, so it's a parameter.", generated: true };
    }
    if (kind === "variable") {
      return { code: method + "\n\n// You call:\nint " + arg + " = " + n + ";\n" + verb + cap(thing) + "([[" + arg + "]]);",
        answer: "right", why: arg + " is passed in the call, so it's an argument.", generated: true };
    }
    return { code: method + "\n\n// You call:\n" + verb + cap(thing) + "([[" + n + "]]);",
      answer: "right", why: n + " is the value passed in the call: an argument.", generated: true };
  }
});

function indent4(text) {
  return text.split("\n").map(function (l) { return "    " + l; }).join("\n");
}
