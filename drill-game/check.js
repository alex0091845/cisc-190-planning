// Checks the decks: run with  node check.js  (needs Node and a JDK on the PATH).
//
// 1. Lint: every card, hand-written and random, against the style rules in STYLE.md
//    that a script can test (card fields, line length, indentation, naming).
// 2. Compile: random cards, 300 per deck. The correct code must compile, and the
//    wrong answers that should fail (storing a void result, a private member that
//    Main uses) must fail. For the problem-to-tool, printing-or-returning and
//    predict decks, hand-written cards compile too, and predict cards also run:
//    the printed output must match the right side and not the other.
//    Decks with a checks(card) function (the ones in decks/) say for each card
//    what must compile, what must not, and what a run must print; every
//    hand-written card and 100 random cards per deck are checked that way.
//    Other hand-written cards are snippets, so a reviewer checks those.
//
// Prints each problem and exits with 1 if there are any errors.

var fs = require("fs");
var os = require("os");
var path = require("path");
var vm = require("vm");
var childProcess = require("child_process");

var GENERATED_TO_CHECK = 300;
var GENERATED_TO_CHECK_BY_SPEC = 100;   // random cards per deck with checks(card)
var MAX_LINE = 72;
var MAX_WHY = 160;

// ---------- Load the decks the same way the page does ----------

var sandbox = {};
vm.createContext(sandbox);
// The scripts index.html loads, in its order, up to the game itself.
var pageScripts = (fs.readFileSync(path.join(__dirname, "index.html"), "utf8")
  .match(/<script src="[^"?]+/g) || [])
  .map(function (tag) { return tag.slice('<script src="'.length); })
  .filter(function (file) { return file !== "schedule.js" && file !== "game.js"; });
pageScripts.forEach(function (file) {
  var source = fs.readFileSync(path.join(__dirname, file), "utf8");
  vm.runInContext(source, sandbox, { filename: file });   // top-level vars land on sandbox
});
var DECKS = sandbox.DECKS;

var errors = [];
var warnings = [];

function fixedCode(deck, card) {
  if (card.fix) return card.fix;
  if (deck.fix) return deck.fix(card);
  return null;
}

// The Java a student actually reads: markers taken out, text kept.
function plainJava(code) {
  return code.replace(/\{\{(.*?)\}\}/g, "$1").replace(/\[\[(\w+)\]\]/g, "$1");
}

// ---------- 1. Lint ----------

var ALLOWED_SHORT_NAMES = ["i", "j", "n", "x", "a", "b", "s"];

function lintCard(deck, card, label) {
  function error(msg) { errors.push(label + ": " + msg); }
  function warn(msg) { warnings.push(label + ": " + msg); }

  if (typeof card.code !== "string" || card.code.trim() === "") error("no code");
  if (card.answer !== "left" && card.answer !== "right") error('answer must be "left" or "right"');
  if (typeof card.why !== "string" || card.why.trim() === "") error("no why");
  else {
    if (card.why.length > MAX_WHY) error("why is " + card.why.length + " characters (max " + MAX_WHY + ")");
    if (!/[.!?]["')]?$/.test(card.why.trim())) error("why should end with a full stop");
  }

  var fix = fixedCode(deck, card);
  if (!fix) error("no fix, and the deck has no fix()");
  else {
    if (fix.indexOf("{{") === -1) error("fix marks nothing with {{ }}");
    if (fix.indexOf("____") !== -1) error("fix still has a ____ blank");
  }

  [["code", card.code], ["fix", fix]].forEach(function (pair) {
    if (!pair[1]) return;
    plainJava(pair[1]).split("\n").forEach(function (line, n) {
      var where = pair[0] + " line " + (n + 1);
      if (/\t/.test(line)) error(where + ": tab (use 4 spaces)");
      if (/\s+$/.test(line)) error(where + ": trailing spaces");
      if (line.length > MAX_LINE) error(where + ": " + line.length + " characters (max " + MAX_LINE + ")");
      var indent = line.match(/^ */)[0].length;
      if (indent % 4 !== 0) error(where + ": indent of " + indent + " (use steps of 4)");
      if (/^\s*\{\s*$/.test(line)) error(where + ": put { at the end of the line before");
      if (/^\s*\/\//.test(line)) return;

      var cls = line.match(/\bclass\s+(\w+)/);
      if (cls && !/^[A-Z][A-Za-z0-9]*$/.test(cls[1])) error(where + ": class " + cls[1] + " should be PascalCase");
      // Declarations like "int count =", "Dog d;", "String name)" and method headers.
      var decl = /\b(?:int|double|float|boolean|char|long|String|[A-Z]\w*(?:\[\])?)\s+([A-Za-z_]\w*)\s*[=;,)(]/g;
      var m;
      while ((m = decl.exec(line)) !== null) {
        var name = m[1];
        if (/^[A-Z]/.test(name) || /_/.test(name)) error(where + ": " + name + " should be camelCase");
        else if (name.length === 1 && ALLOWED_SHORT_NAMES.indexOf(name) === -1) {
          warn(where + ": one-letter name " + name + "; a word reads better");
        }
      }
    });
  });
}

// Decks with sidesPerCard give every card its own left and right.
function lintSides(deck, card, label) {
  if (!deck.sidesPerCard) return;
  if (!card.left || !card.right) errors.push(label + ": no left or right (this deck's sides change per card)");
  else if (card.left === card.right) errors.push(label + ": both sides say " + card.left);
}

// A deck with look() must box something on every card.
function lintLook(deck, card, label) {
  if (!deck.look) return;
  var fix = fixedCode(deck, card);
  if (fix && deck.look(card, fix).indexOf("<<") === -1) errors.push(label + ": look() boxes nothing");
}

DECKS.forEach(function (deck) {
  var needed = deck.sidesPerCard ? ["id", "name", "question"] : ["id", "name", "question", "left", "right"];
  needed.forEach(function (field) {
    if (!deck[field]) errors.push("deck " + (deck.id || "?") + ": no " + field);
  });
  deck.cards.forEach(function (card, i) {
    var label = deck.id + " card " + (i + 1);
    lintCard(deck, card, label);
    lintSides(deck, card, label);
    lintLook(deck, card, label);
  });
});

// ---------- 2. Compile random cards ----------

// Each check gets its own package folder, so one javac run handles them all.
var root = fs.mkdtempSync(path.join(os.tmpdir(), "drill-check-"));
var checks = [];   // { pkg, label, expect: "pass" | "fail", deck, card }

function addCheck(label, expect, files, deck, card) {
  var pkg = "c" + checks.length;
  var dir = path.join(root, expect, pkg);
  fs.mkdirSync(dir, { recursive: true });
  files.forEach(function (f) {
    fs.writeFileSync(path.join(dir, f.name), "package " + pkg + ";\n" + f.source);
  });
  checks.push({ pkg: pkg, label: label, expect: expect, deck: deck, card: card });
}

function indent(text, spaces) {
  var pad = new Array(spaces + 1).join(" ");
  return text.split("\n").map(function (l) { return pad + l; }).join("\n");
}

function classFile(members) {
  return { name: "Main.java",
    source: "public class Main {\n" + indent(members, 4) +
      "\n\n    public static void main(String[] args) {\n    }\n}\n" };
}

var runs = [];   // predict cards to run: { label, code, expect, other }

// Problem-to-tool, printing-or-returning and predict cards, hand-written or random.
function checkSnippetCard(deck, card, label) {
  var fix = plainJava(fixedCode(deck, card) || "");
  if (deck.id === "tool") {
    if (card.checkAs === "class") addCheck(label, "pass", [classFile(fix)], deck, card);
    else addCheck(label, "pass", [mainFile((card.setup ? card.setup + "\n" : "") + fix)], deck, card);
  } else if (deck.id === "print-return") {
    addCheck(label, "pass", [classFile(fix)], deck, card);
  } else if (deck.id === "predict") {
    addCheck(label, "pass", [mainFile(fix)], deck, card);
    var other = card.answer === "left" ? "right" : "left";
    runs.push({ label: label, code: card.code, expect: card[card.answer], other: card[other] });
  }
}

var SNIPPET_DECKS = ["tool", "print-return", "predict"];
DECKS.forEach(function (deck) {
  if (SNIPPET_DECKS.indexOf(deck.id) === -1) return;
  deck.cards.forEach(function (card, i) { checkSnippetCard(deck, card, deck.id + " card " + (i + 1)); });
});

// ---------- Decks that say how each card is checked: deck.checks(card) ----------
// Each item is one of:
//   { expect: "pass" or "fail", main: "statements" }      compiled inside main
//   { expect: "pass" or "fail", members: "fields and methods" }   inside class Main
//   { expect: "pass" or "fail", files: [{ name, source }] }
//   { run: "statements", members: "optional", prints: "text" } run, and what it prints
//      (a crash prints "!" and the exception's name, like "!ArithmeticException")
//   { run: ..., forever: true } or { run: ..., forever: false }  for loops that may not stop
var specRuns = [];     // run in one program, each card in its own class
var foreverRuns = [];  // run one by one with a time limit

function checkBySpec(deck, card, label) {
  deck.checks(card).forEach(function (item, n) {
    var name = label + " (check " + (n + 1) + ")";
    if (item.run !== undefined) {
      if (item.forever !== undefined) foreverRuns.push({ label: name, item: item, code: card.code });
      else specRuns.push({ label: name, item: item, code: card.code });
    } else if (item.main !== undefined) addCheck(name, item.expect, [mainFile(item.main)], deck, card);
    else if (item.members !== undefined) addCheck(name, item.expect, [classFile(item.members)], deck, card);
    else if (item.files) addCheck(name, item.expect, item.files, deck, card);
  });
}

DECKS.forEach(function (deck) {
  if (!deck.checks) return;
  deck.cards.forEach(function (card, i) { checkBySpec(deck, card, deck.id + " card " + (i + 1)); });
});

function mainFile(body) {
  var indented = body.split("\n").map(function (l) { return "        " + l; }).join("\n");
  return { name: "Main.java",
    source: "public class Main {\n    public static void main(String[] args) {\n" + indented + "\n    }\n}\n" };
}

DECKS.forEach(function (deck) {
  if (!deck.generate) return;
  for (var i = 0; i < GENERATED_TO_CHECK; i++) {
    var card = deck.generate();
    var label = deck.id + " random card " + (i + 1);
    lintCard(deck, card, label);
    var fix = plainJava(fixedCode(deck, card) || "");

    if (deck.id === "return") {
      var main = card.check.main;
      addCheck(label, "pass", [{ name: main + ".java", source: fix }], deck, card);
      if (card.answer === "right") {
        // Storing a void method's result must fail.
        var stored = card.code.replace(/^(\s*)(\w+\.)?(\w+\(\);)/m, "$1int stored = $2$3");
        addCheck(label + " (storing void)", "fail", [{ name: main + ".java", source: stored }], deck, card);
      }
    } else if (deck.id === "access") {
      var c = card.check;
      var word = card.answer === "left" ? "public" : "private";
      var other = word === "public" ? "private" : "public";
      addCheck(label, "pass", [{ name: c.className + ".java", source: c.classCode.replace("____", word) },
        mainFile(c.mainBody)], deck, card);
      if (word === "public") {
        addCheck(label + " (private where Main calls it)", "fail",
          [{ name: c.className + ".java", source: c.classCode.replace("____", other) }, mainFile(c.mainBody)], deck, card);
      }
    } else if (deck.id === "names") {
      addCheck(label, "pass", card.check.files.concat([mainFile(card.check.mainBody)]), deck, card);
    } else if (SNIPPET_DECKS.indexOf(deck.id) !== -1) {
      lintSides(deck, card, label);
      lintLook(deck, card, label);
      checkSnippetCard(deck, card, label);
    } else if (deck.checks) {
      lintSides(deck, card, label);
      lintLook(deck, card, label);
      checkBySpec(deck, card, label);
      if (i + 1 >= GENERATED_TO_CHECK_BY_SPEC) break;
    } else {
      warnings.push(deck.id + ": random cards are not compiled yet; add a case to check.js");
      break;
    }
  }
});

// Which packages had compile errors?
// javac stops after syntax errors without checking types in the other files,
// so packages that failed are set aside and the rest compiled again, until
// a run finds no new errors.
function compileErrors(folder) {
  var dir = path.join(root, folder);
  if (!fs.existsSync(dir)) return {};
  var failed = {};
  var pkgs = fs.readdirSync(dir);
  for (var round = 0; round < 10 && pkgs.length > 0; round++) {
    var files = [];
    pkgs.forEach(function (pkg) {
      fs.readdirSync(path.join(dir, pkg)).forEach(function (f) { files.push(path.join(dir, pkg, f)); });
    });
    var argFile = path.join(root, folder + "-files-" + round + ".txt");
    fs.writeFileSync(argFile, files.map(function (f) { return '"' + f.replace(/\\/g, "/") + '"'; }).join("\n"));
    var out = childProcess.spawnSync("javac", ["-Xmaxerrs", "100000", "-d", path.join(root, "out-" + folder), "@" + argFile],
      { encoding: "utf8" });
    if (out.error) { console.error("Could not run javac: " + out.error.message); process.exit(2); }
    var found = 0;
    (out.stderr + out.stdout).split("\n").forEach(function (line) {
      var m = line.match(/[\\/](c\d+)[\\/]\w+\.java:\d+: error: (.*)/);
      if (m && !failed[m[1]]) { failed[m[1]] = m[2]; found++; }
    });
    if (found === 0) break;
    pkgs = pkgs.filter(function (pkg) { return !failed[pkg]; });
  }
  return failed;
}

var passFailed = compileErrors("pass");
var failFailed = compileErrors("fail");
checks.forEach(function (ch) {
  if (ch.expect === "pass" && passFailed[ch.pkg]) {
    errors.push(ch.label + ": correct code does not compile (" + passFailed[ch.pkg] + ")\n" + ch.card.fix);
  }
  if (ch.expect === "fail" && !failFailed[ch.pkg]) {
    errors.push(ch.label + ": should not compile, but does\n" + ch.card.code);
  }
});

// Run every predict card in one program: each snippet is its own method.
function runPredictCards() {
  if (runs.length === 0) return;
  var dir = path.join(root, "run");
  fs.mkdirSync(dir, { recursive: true });
  var methods = runs.map(function (r, i) {
    return "    static void card" + i + "() {\n" + indent(r.code, 8) + "\n    }";
  });
  var calls = runs.map(function (r, i) {
    return '        System.out.println("@@@' + i + '");\n        card' + i + "();";
  });
  var source = "public class Runner {\n" + methods.join("\n") +
    "\n    public static void main(String[] args) {\n" + calls.join("\n") + "\n    }\n}\n";
  fs.writeFileSync(path.join(dir, "Runner.java"), source);
  var built = childProcess.spawnSync("javac", ["-d", dir, path.join(dir, "Runner.java")], { encoding: "utf8" });
  if (built.status !== 0) { errors.push("predict cards: the run program does not compile\n" + built.stderr); return; }
  var ran = childProcess.spawnSync("java", ["-cp", dir, "Runner"], { encoding: "utf8" });
  var outputs = ran.stdout.split(/^@@@\d+\r?\n/m).slice(1);
  runs.forEach(function (r, i) {
    var got = (outputs[i] || "").trim();
    if (got !== String(r.expect)) errors.push(r.label + ": prints " + JSON.stringify(got) + ", but the answer says " + JSON.stringify(r.expect) + "\n" + r.code);
    if (got === String(r.other)) errors.push(r.label + ": the wrong side is also right\n" + r.code);
  });
  checks.push.apply(checks, runs.map(function () { return {}; }));
}
runPredictCards();

function javaRunnerSource() {
  var classes = specRuns.map(function (r, i) {
    return "    static class Card" + i + " {\n" + indent(r.item.members || "", 8) +
      "\n        static void run() throws Exception {\n" + indent(r.item.run, 12) + "\n        }\n    }";
  });
  var calls = specRuns.map(function (r, i) {
    return '        System.out.println("@@@' + i + '");\n        System.out.println(go(Card' + i + "::run));";
  });
  return "import java.io.*;\n\npublic class SpecRunner {\n" +
    "    interface Body { void run() throws Exception; }\n" +
    "    static String go(Body body) {\n" +
    "        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n" +
    "        PrintStream old = System.out;\n" +
    "        System.setOut(new PrintStream(bytes, true));\n" +
    "        String crash = null;\n" +
    "        try { body.run(); } catch (Throwable e) { crash = \"!\" + e.getClass().getSimpleName(); }\n" +
    "        System.setOut(old);\n" +
    "        return crash != null ? crash : bytes.toString().trim();\n" +
    "    }\n" + classes.join("\n") +
    "\n    public static void main(String[] args) {\n" + calls.join("\n") + "\n    }\n}\n";
}

function compareRun(r, got) {
  var want = String(r.item.prints);
  if (got !== want) errors.push(r.label + ": prints " + JSON.stringify(got) + ", expected " + JSON.stringify(want) + "\n" + r.code);
}

// Cards whose run is checked: all in one program, outputs split by @@@ lines.
function runSpecCards() {
  if (specRuns.length === 0) return;
  var dir = path.join(root, "spec-run");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "SpecRunner.java"), javaRunnerSource());
  var built = childProcess.spawnSync("javac", ["-d", dir, path.join(dir, "SpecRunner.java")], { encoding: "utf8" });
  if (built.status !== 0) { errors.push("run checks: the run program does not compile\n" + built.stderr.slice(0, 3000)); return; }
  var ran = childProcess.spawnSync("java", ["-cp", dir, "SpecRunner"], { encoding: "utf8", timeout: 120000 });
  var outputs = (ran.stdout || "").split(/^@@@\d+\r?\n/m).slice(1);
  specRuns.forEach(function (r, i) { compareRun(r, (outputs[i] || "").trim()); });
}
runSpecCards();

// Loops that may never stop: each runs alone, with a 2-second limit.
function runForeverCards() {
  foreverRuns.forEach(function (r, i) {
    var dir = path.join(root, "forever" + i);
    fs.mkdirSync(dir, { recursive: true });
    var source = "public class Main {\n" + indent(r.item.members || "", 4) +
      "\n    public static void main(String[] args) {\n" + indent(r.item.run, 8) + "\n    }\n}\n";
    fs.writeFileSync(path.join(dir, "Main.java"), source);
    var built = childProcess.spawnSync("javac", ["-d", dir, path.join(dir, "Main.java")], { encoding: "utf8" });
    if (built.status !== 0) { errors.push(r.label + ": does not compile\n" + built.stderr.slice(0, 2000)); return; }
    var ran = childProcess.spawnSync("java", ["-cp", dir, "Main"], { encoding: "utf8", timeout: 2000, maxBuffer: 100000 });
    var stopped = !ran.error && ran.status === 0;
    if (stopped === r.item.forever) {
      errors.push(r.label + ": " + (r.item.forever ? "stops, but the answer says it runs forever" : "doesn't stop in 2 seconds") + "\n" + r.code);
    }
  });
}
runForeverCards();

fs.rmSync(root, { recursive: true, force: true });

// ---------- Report ----------

warnings.forEach(function (w) { console.log("warning  " + w); });
errors.forEach(function (e) { console.log("ERROR    " + e); });
var runCount = runs.length + specRuns.length + foreverRuns.length;
console.log("\n" + (checks.length - runs.length) + " compiles and " + runCount + " runs checked, " +
  errors.length + " errors, " + warnings.length + " warnings.");
process.exit(errors.length ? 1 : 0);
