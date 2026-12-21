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
    : callLine.replace(/^(\s*)/, "$1{{" + m.type + " " + stored + " = }}");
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
  var fix = t.line + "   {{// " + hlName + " is " + kind + "}}";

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

// Hook the generators onto their decks.
DECKS.forEach(function (deck) {
  if (deck.id === "return") deck.generate = generateReturnCard;
  if (deck.id === "access") deck.generate = generateAccessCard;
  if (deck.id === "names") deck.generate = generateNameCard;
});
