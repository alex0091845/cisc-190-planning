// Random card generator, Mad Libs style.
//
// Each generated method mixes:
// - public or private, static or not, a return type, and a name from the word lists.
// Its body is just a placeholder comment and, unless it's void, a return of a
// random value of the right type. Every combination is valid Java.
//
// This file adds a generate() function to the matching decks in decks.js.
// Each card also gets a fix: the correct code, with {{ }} around the part that
// changed (game.js shows it in green after every answer).

var WORDS = {
  // Nouns: used for class names (capitalized) and variable names.
  nouns: [
    "apple", "planet", "robot", "ticket", "song", "pizza", "rocket", "garden",
    "coin", "cat", "dog", "bird", "castle", "dragon", "wizard", "player",
    "score", "level", "bike", "train", "cookie", "donut", "lamp", "window",
    "door", "key", "map", "treasure", "monster", "hero", "card", "deck",
    "cloud", "river", "mountain", "island", "shark", "turtle", "lemon", "taco",
    "guitar", "drum", "piano", "phone", "laptop", "camera", "book", "pencil",
    "student", "teacher", "course", "lesson", "puzzle", "maze", "ghost", "snail",
    "boat", "bridge", "tower", "farm"
  ],
  // Verbs: used to start method names.
  verbs: [
    "get", "count", "find", "make", "show", "check", "build", "feed", "open",
    "close", "move", "paint", "fix", "load", "save", "print", "add", "remove",
    "update", "clean", "draw", "play", "sort", "scan", "launch", "pick", "toss",
    "wash", "measure", "grow"
  ],
  // One-word public methods that call a private helper.
  starters: ["start", "run", "go", "begin", "setup", "refresh"]
};

// What a stored result is called: growDoor() gives grownDoor, countCoin() gives coinCount.
var RESULT_NAMES = {
  get: "", count: "Count", find: "found", make: "made", show: "shown", check: "checked",
  build: "built", feed: "fed", open: "opened", close: "closed", move: "moved",
  paint: "painted", fix: "fixed", load: "loaded", save: "saved", print: "printed",
  add: "added", remove: "removed", update: "updated", clean: "cleaned", draw: "drawn",
  play: "played", sort: "sorted", scan: "scanned", launch: "launched", pick: "picked",
  toss: "tossed", wash: "washed", measure: "measured", grow: "grown"
};

function resultName(verb, noun, taken) {
  var r = RESULT_NAMES[verb];
  var name = r === "" ? noun : r === "Count" ? noun + "Count" : r + cap(noun);
  return name === taken ? "the" + cap(noun) : name;
}

var TYPES = ["void", "int", "double", "float", "boolean", "String", "char"];

function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
function cap(word) { return word.charAt(0).toUpperCase() + word.slice(1); }
function chance() { return Math.random() < 0.5; }

// A random value of the given type, written as Java.
function randomValue(type) {
  switch (type) {
    case "int": return String(Math.floor(Math.random() * 100));
    case "double": return ((Math.floor(Math.random() * 90) + 10) / 10).toFixed(1);
    case "float": return ((Math.floor(Math.random() * 90) + 10) / 10).toFixed(1) + "f";
    case "boolean": return chance() ? "true" : "false";
    case "String": return '"' + pick(WORDS.nouns) + '"';
    case "char": return "'" + pick("abcdefghijklmnopqrstuvwxyz".split("")) + "'";
  }
  return "";
}

// One random method. Returns its parts and its code (indented 4 spaces).
function randomMethod(opts) {
  opts = opts || {};
  var m = {
    access: opts.access || (chance() ? "public" : "private"),
    isStatic: chance(),
    type: pick(TYPES),
    verb: pick(WORDS.verbs),
    noun: pick(WORDS.nouns)
  };
  m.name = m.verb + cap(m.noun);
  m.value = randomValue(m.type);
  var header = (opts.blank ? "____" : m.access) + (m.isStatic ? " static " : " ") +
    m.type + " " + m.name + "() {";
  var lines = ["    " + header, "        // code goes here"];
  if (m.type !== "void") lines.push("        return " + m.value + ";");
  lines.push("    }");
  m.code = lines.join("\n");
  return m;
}

function noun() { return pick(WORDS.nouns); }

// Two answers for a card whose sides change: the right one and the usual
// wrong one, in random order.
function twoSides(right, wrong) {
  var rightOnLeft = chance();
  return { left: rightOnLeft ? right : wrong, right: rightOnLeft ? wrong : right,
    answer: rightOnLeft ? "left" : "right" };
}

// Copy the fields of b onto a, and give a back.
function withFields(a, b) {
  Object.keys(b).forEach(function (k) { a[k] = b[k]; });
  return a;
}

// ---------- Return values ----------
// The method and its call sit in one class, so public or private and static or not
// all compile. Only the return type decides the answer.
function generateReturnCard() {
  var cls = cap(noun());
  var m = randomMethod();
  var obj = cls.charAt(0).toLowerCase() + cls.slice(1);
  var callLines = m.isStatic
    ? ["        " + m.name + "();   // the call"]
    : ["        " + cls + " " + obj + " = new " + cls + "();",
       "        " + obj + "." + m.name + "();   // the call"];
  var top = ["public class " + cls + " {", m.code, "", "    public static void main(String[] args) {"];
  var code = top.concat(callLines, ["    }", "}"]).join("\n");
  // The fix stores the result, or says there's nothing to store.
  var callLine = callLines[callLines.length - 1];
  var stored = resultName(m.verb, m.noun, obj);
  var fixedCall = m.type === "void"
    ? callLine.replace("// the call", "{{// void: nothing to store}}")
    : callLine.replace("   // the call", "").replace(/^(\s*)/, "$1{{" + m.type + " " + stored + " = }}");
  var fix = top.concat(callLines.slice(0, -1), [fixedCall, "    }", "}"]).join("\n");
  var why = m.type === "void"
    ? "It's void, so nothing comes back. " + m.access + (m.isStatic ? " and static don't" : " doesn't") + " change that; only the return type does."
    : "It returns a " + m.type + " (" + m.value + "), so store it or it's lost. " + m.access + (m.isStatic ? " and static don't" : " doesn't") + " change that; only the return type does.";
  return {
    code: code,
    answer: m.type === "void" ? "right" : "left",
    why: why,
    fix: fix,
    generated: true,
    check: { files: [{ name: cls + ".java", source: code }], main: cls }
  };
}

// ---------- Public or private ----------
// Same rule as the hand-written cards (Alex's call: teach the convention):
// public if Main uses the method, private if only its own class calls it.
// public would also compile in the private case, but it counts as wrong.
function generateAccessCard() {
  var cls = cap(noun());
  var obj = cls.charAt(0).toLowerCase() + cls.slice(1);
  var m = randomMethod({ blank: true });
  var mainUsesIt = chance();
  var classLines, mainLines, why, answer;
  if (mainUsesIt) {
    classLines = ["public class " + cls + " {", m.code, "}"];
    mainLines = m.isStatic
      ? [cls + "." + m.name + "();"]
      : [cls + " " + obj + " = new " + cls + "();", obj + "." + m.name + "();"];
    answer = "left";
    why = "Main calls " + m.name + "(), so it has to be public. " +
      (m.isStatic ? "static and the return type don't matter here." : "The return type doesn't matter here.");
  } else {
    var starter = pick(WORDS.starters);
    classLines = ["public class " + cls + " {",
      "    public void " + starter + "() {",
      "        " + m.name + "();",
      "    }", "", m.code, "}"];
    mainLines = [cls + " " + obj + " = new " + cls + "();", obj + "." + starter + "();"];
    answer = "right";
    why = "Only " + starter + "(), inside " + cls + ", calls " + m.name + "(). public would compile, but the convention is private.";
  }
  var classCode = classLines.join("\n");
  var code = "// " + cls + ".java\n" + classCode + "\n\n// In Main's main method:\n" + mainLines.join("\n");
  return {
    code: code,
    answer: answer,
    why: why,
    fix: code.replace("____", "{{" + (answer === "left" ? "public" : "private") + "}}"),
    generated: true,
    check: {
      className: cls,
      classCode: classCode,          // still has ____ in it
      mainBody: mainLines.join("\n")
    }
  };
}

// ---------- Class name or not ----------
// [[name]] marks the highlighted name. Every name follows Java's naming habits:
// classes start with a capital letter, variables and methods with a small one.
function generateNameCard() {
  var C = cap(noun());
  var v = noun();
  if (v.toLowerCase() === C.toLowerCase()) v = "my" + C;
  var m = pick(WORDS.verbs) + cap(noun());
  var CLASS = "left", OTHER = "right";

  // Each template: lines (with one [[highlight]]), answer, why.
  var templates = [
    function () {
      return chance()
        ? { line: "[[" + C + "]] " + v + " = new " + C + "();", answer: CLASS,
            why: C + " comes before the variable name and after new, and it starts with a capital letter. It's a class." }
        : { line: C + " [[" + v + "]] = new " + C + "();", answer: OTHER,
            why: v + " is the new variable's name. It comes after the class name and starts with a small letter." };
    },
    function () {
      return chance()
        ? { line: "[[" + v + "]]." + m + "();", answer: OTHER,
            why: v + " is a variable holding an object. You call methods on it with a dot." }
        : { line: v + ".[[" + m + "]]();", answer: OTHER,
            why: m + " is a method. The ( ) after it are the giveaway." };
    },
    function () {
      return chance()
        ? { line: "[[" + C + "]]." + m + "();", answer: CLASS,
            why: C + " starts with a capital letter, so this calls a static method on the class itself, not on a variable." }
        : { line: C + ".[[" + m + "]]();", answer: OTHER,
            why: m + " is a method (see the ( )). It belongs to the class " + C + "." };
    },
    function () {
      var w = noun() + "Count";
      return chance()
        ? { line: "int [[" + w + "]] = " + v + "." + m + "();", answer: OTHER,
            why: w + " is a new int variable. It starts with a small letter." }
        : { line: "int " + w + " = [[" + v + "]]." + m + "();", answer: OTHER,
            why: v + " is a variable holding an object. Its method gives back the int." };
    },
    function () {
      var arr = v + "List";
      return chance()
        ? { line: "[[" + C + "]][] " + arr + " = new " + C + "[3];", answer: CLASS,
            why: C + "[] means an array of " + C + " objects. " + C + " is the class." }
        : { line: C + "[] [[" + arr + "]] = new " + C + "[3];", answer: OTHER,
            why: arr + " is the array variable's name. It starts with a small letter." };
    },
    function () {
      return chance()
        ? { line: "[[String]] " + v + " = \"" + noun() + "\";", answer: CLASS,
            why: "String is a class that comes with Java. That's why it has a capital S." }
        : { line: "String [[" + v + "]] = \"" + noun() + "\";", answer: OTHER,
            why: v + " is a variable that holds a String." };
    },
    function () {
      return chance()
        ? { line: "int " + v + " = [[Math]].max(3, 7);", answer: CLASS,
            why: "Math is a class that comes with Java. max is a static method on it." }
        : { line: "int [[" + v + "]] = Math.max(3, 7);", answer: OTHER,
            why: v + " is a variable that holds the int that Math.max gives back." };
    },
    function () {
      var r = Math.random();
      if (r < 1 / 3) return { line: "[[System]].out.println(" + v + ");", answer: CLASS,
        why: "System is a class that comes with Java. It has a capital S." };
      if (r < 2 / 3) return { line: "System.[[out]].println(" + v + ");", answer: OTHER,
        why: "out is a variable inside the System class. It holds the object that prints." };
      return { line: "System.out.[[println]](" + v + ");", answer: OTHER,
        why: "println is a method (see the ( )). It's called on out." };
    }
  ];
  var t = pick(templates)();
  var plain = t.line.replace("[[", "").replace("]]", "");
  var hlName = t.line.match(/\[\[(\w+)\]\]/)[1];
  var kind = t.answer === CLASS ? "a class"
    : t.line.indexOf("[[" + hlName + "]](") !== -1 ? "a method" : "a variable";
  var note = "{{// " + hlName + " is " + kind + "}}";
  // A long line gets its note on the line above, to stay within 72 characters.
  var fix = (t.line + "   " + note).length - 4 > 72 ? note + "\n" + t.line : t.line + "   " + note;

  // Support class so the line compiles, for checking only.
  var support = "public class " + C + " {\n" +
    "    public void " + m + "() { }\n" +
    "    public static void " + m + "Static() { }\n" +
    "}";
  // Make calls compile: instance calls go to m(), static calls on the class go to mStatic().
  var mainBody = "";
  if (plain.indexOf(C + "." + m + "(") === 0) {
    support = "public class " + C + " {\n    public static void " + m + "() { }\n}";
  }
  if (plain.indexOf("int ") === 0 && plain.indexOf("." + m + "()") !== -1) {
    support = "public class " + C + " {\n    public int " + m + "() { return 1; }\n}";
  }
  var needsObj = (/^int \w+ = \w+\./.test(plain) && plain.indexOf("Math.") === -1) ||
    plain.indexOf(v + "." + m) === 0;
  if (needsObj) mainBody += C + " " + v + " = new " + C + "();\n";
  if (plain.indexOf("System.out") === 0) mainBody += "String " + v + " = \"hi\";\n";
  mainBody += plain;

  return {
    code: t.line,
    answer: t.answer,
    why: t.why,
    fix: fix,
    generated: true,
    check: { files: [{ name: C + ".java", source: support }], mainBody: mainBody }
  };
}

// ---------- Problem to tool ----------
// A short problem as a comment, with words that hint at the tool.
// The fix is a small solution with {{ }} around the tool.
function randomInt(low, high) { return low + Math.floor(Math.random() * (high - low + 1)); }

function generateToolCard() {
  var thing = noun();
  var n = randomInt(3, 12);
  var IF_LOOP = { left: "if", right: "loop" };
  var VAR_METHOD = { left: "variable", right: "method" };
  var templates = [
    function () {
      return { sides: IF_LOOP, answer: "right", clue: n + " times",
        problem: '// Print "' + cap(thing) + '" ' + n + " times.",
        solution: ["{{for}} (int i = 0; i < " + n + "; i++) {",
          '    System.out.println("' + cap(thing) + '");', "}"],
        why: "Doing the same thing " + n + " times is repeating, and a loop repeats." };
    },
    function () {
      return { sides: IF_LOOP, answer: "right", clue: "every number",
        problem: "// Print every number from 1 to " + n + ".",
        solution: ["{{for}} (int i = 1; i <= " + n + "; i++) {",
          "    System.out.println(i);", "}"],
        why: "Every number from 1 to " + n + " means the same step again and again. A loop does that." };
    },
    function () {
      return { sides: IF_LOOP, answer: "right", clue: "Count down",
        problem: "// Count down from " + n + " to 1.",
        solution: ["{{for}} (int i = " + n + "; i >= 1; i--) {",
          "    System.out.println(i);", "}"],
        why: "Counting down repeats a print for each number. A loop repeats." };
    },
    function () {
      var count = thing + "Count";
      return { sides: IF_LOOP, answer: "left", clue: "only when",
        problem: '// Print "Too many" only when ' + count + " is over " + n + ".",
        setup: "int " + count + " = " + (n + 2) + ";",
        solution: ["{{if}} (" + count + " > " + n + ") {",
          '    System.out.println("Too many");', "}"],
        why: "It happens once, and only when something is true. That's an if." };
    },
    function () {
      var count = thing + "Count";
      return { sides: IF_LOOP, answer: "left", clue: "when " + count + " is 0",
        problem: '// Print "Out of ' + thing + 's" when ' + count + " is 0.",
        setup: "int " + count + " = 0;",
        solution: ["{{if}} (" + count + " == 0) {",
          '    System.out.println("Out of ' + thing + 's");', "}"],
        why: "It checks once and prints only when the count is 0. That's an if." };
    },
    function () {
      return { sides: VAR_METHOD, answer: "left", clue: "Remember",
        problem: "// Remember how many " + thing + "s the player has.",
        solution: ["{{int " + thing + "Count = 0;}}"],
        why: "Remembering a number is what a variable is for." };
    },
    function () {
      return { sides: VAR_METHOD, answer: "left", clue: "Keep",
        problem: "// Keep the " + thing + "'s name to use later.",
        solution: ["{{String " + thing + 'Name = "' + cap(noun()) + '";}}'],
        why: "Keeping a value to use later is a variable's job." };
    },
    function () {
      var verb = pick(["feed", "wash", "paint", "clean", "draw", "check"]);
      return { sides: VAR_METHOD, answer: "right", clue: "from many places",
        problem: "// " + cap(verb) + " a " + thing + " from many places in your program.",
        checkAs: "class",
        solution: ["{{public static void " + verb + cap(thing) + "()}} {",
          '    System.out.println("' + cap(verb) + " the " + thing + '");', "}"],
        why: "Steps you want to run from many places belong in a method you can call." };
    },
    function () {
      return { sides: VAR_METHOD, answer: "right", clue: "anywhere you need it",
        problem: "// Work out the price of some " + thing + "s anywhere you need it.",
        checkAs: "class",
        solution: ["{{public static double " + thing + "Price(int count, double each)}} {",
          "    return count * each;", "}"],
        why: "Working something out again wherever you need it means reusable steps: a method." };
    }
  ];
  var t = pick(templates)();
  return {
    code: t.problem,
    left: t.sides.left,
    right: t.sides.right,
    answer: t.answer,
    clue: t.clue,
    fix: [t.problem].concat(t.solution).join("\n"),
    why: t.why,
    setup: t.setup,
    checkAs: t.checkAs,
    generated: true
  };
}

// ---------- Printing or returning ----------
// A method that either prints its result (void) or returns it. Its name doesn't
// give the answer away: print and show are left out.
var RESULT_SHAPES = {
  int: { params: "int a, int b", value: function () { return pick(["a + b", "a * b", "a - b"]); } },
  double: { params: "double price", value: function () { return "price * " + pick(["2", "0.9", "1.5"]); } },
  String: { params: "String name", value: function () { return '"' + pick(["Hi, ", "Bye, ", "Go, "]) + '" + name'; } },
  boolean: { params: "int n", value: function () { return "n > " + randomInt(5, 50); } }
};

function generatePrintReturnCard() {
  var type = pick(Object.keys(RESULT_SHAPES));
  var shape = RESULT_SHAPES[type];
  var verb = pick(WORDS.verbs.filter(function (v) { return v !== "print" && v !== "show"; }));
  var name = verb + cap(noun());
  var prints = chance();
  var value = shape.value();
  var body = [];
  if (chance()) {
    body.push("    " + type + " result = " + value + ";");
    value = "result";
  }
  body.push(prints ? "    System.out.println(" + value + ");" : "    return " + value + ";");
  var code = ["public static " + (prints ? "void" : type) + " " + name + "(" + shape.params + ") {"]
    .concat(body, ["}"]).join("\n");
  return {
    code: code,
    answer: prints ? "left" : "right",
    why: prints
      ? "It ends with println, so the " + type + " only shows on screen. It's void: the caller gets nothing back."
      : "It returns the " + type + ", so the caller gets it back and can store it.",
    generated: true
  };
}

// ---------- Predict the output ----------
// Short snippets whose output trips people up: int division, %, joining text,
// ++ and copying a variable. The two sides are the right output and the classic
// wrong one, in random order.
function generatePredictCard() {
  var a = randomInt(7, 23);
  var b = pick([2, 4, 5]);
  // The remainder must differ from the quotient, or % cards would have two right sides.
  while (a % b === 0 || a % b === Math.floor(a / b)) a++;
  var thing = noun();
  var templates = [
    function () {
      return { code: "System.out.println(" + a + " / " + b + ");", clue: a + " / " + b,
        right: String(Math.floor(a / b)), wrong: String(a / b),
        why: a + " and " + b + " are both ints, so Java drops the decimal part." };
    },
    function () {
      return { code: "System.out.println(" + a + " / " + b + ".0);", clue: a + " / " + b + ".0",
        right: String(a / b), wrong: String(Math.floor(a / b)),
        why: b + ".0 is a double, so the answer keeps its decimal part." };
    },
    function () {
      return { code: "System.out.println(" + a + " % " + b + ");", clue: a + " % " + b,
        right: String(a % b), wrong: String(Math.floor(a / b)),
        why: "% gives the remainder: what's left after dividing " + a + " by " + b + "." };
    },
    function () {
      return { code: 'System.out.println("Total: " + ' + a + " + " + b + ");",
        clue: '"Total: " + ' + a + " + " + b,
        right: "Total: " + a + b, wrong: "Total: " + (a + b),
        why: "It starts with text, so each + joins instead of adding." };
    },
    function () {
      return { code: "System.out.println(" + a + " + " + b + ' + " ' + thing + 's");',
        clue: a + " + " + b + ' + " ' + thing + 's"',
        right: (a + b) + " " + thing + "s", wrong: "" + a + b + " " + thing + "s",
        why: "Java goes left to right: the two ints add first, then the text joins on." };
    },
    function () {
      var v = thing + "Count";
      return { code: "int " + v + " = " + a + ";\n" + v + "++;\nSystem.out.println(" + v + ");",
        clue: v + "++", right: String(a + 1), wrong: String(a),
        why: v + "++ adds 1 before the print line runs." };
    },
    function () {
      return { code: "int first = " + a + ";\nint second = first;\nfirst = " + (a + b) + ";\nSystem.out.println(second);",
        clue: "int second = first;", right: String(a), wrong: String(a + b),
        why: "second got a copy of " + a + ". Changing first later doesn't change second." };
    }
  ];
  var t = pick(templates)();
  var rightOnLeft = chance();
  return {
    code: t.code,
    left: rightOnLeft ? t.right : t.wrong,
    right: rightOnLeft ? t.wrong : t.right,
    answer: rightOnLeft ? "left" : "right",
    clue: t.clue,
    why: t.why,
    generated: true
  };
}

// Hook the generators onto their decks.
DECKS.forEach(function (deck) {
  if (deck.id === "return") deck.generate = generateReturnCard;
  if (deck.id === "access") deck.generate = generateAccessCard;
  if (deck.id === "names") deck.generate = generateNameCard;
  if (deck.id === "tool") deck.generate = generateToolCard;
  if (deck.id === "print-return") deck.generate = generatePrintReturnCard;
  if (deck.id === "predict") deck.generate = generatePredictCard;
});
