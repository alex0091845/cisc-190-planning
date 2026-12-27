// Compiles and runs every program in the practice topics and compares the output.
// Run: node practice/check.js   (needs javac and java on the PATH)
var fs = require("fs");
var path = require("path");
var os = require("os");
var cp = require("child_process");
var lib = require("./program.js");
global.TOPICS = lib.TOPICS;
fs.readdirSync(path.join(__dirname, "topics")).forEach(function (f) {
  require(path.join(__dirname, "topics", f));
});

var errors = 0;
function run(label, className, source, input, expected) {
  var dir = fs.mkdtempSync(path.join(os.tmpdir(), "practice-"));
  fs.writeFileSync(path.join(dir, className + ".java"), source);
  try {
    cp.execFileSync("javac", [className + ".java"], { cwd: dir, stdio: "pipe" });
  } catch (e) {
    errors++;
    console.log("FAIL compile: " + label + "\n" + e.stderr.toString());
    return;
  }
  if (expected === undefined) { console.log("ok   " + label); return; }
  var out = cp.execFileSync("java", [className], { cwd: dir, input: input ? input + "\n" : "", stdio: ["pipe", "pipe", "ignore"] }).toString();
  // The echoed input shows in the page's sample run but not in real output, so add it back.
  if (input) out = out.replace(/(\? )/, "$1" + input + "\n");
  if (out.trim() !== expected.trim()) {
    errors++;
    console.log("FAIL output: " + label + "\n  got:  " + JSON.stringify(out.trim()) + "\n  want: " + JSON.stringify(expected));
  } else console.log("ok   " + label);
}

function strip(code) { return code.replace(/\{\{|\}\}/g, ""); }
var SCANNER_TOP = ["import java.util.Scanner;"];

lib.TOPICS.forEach(function (t) {
  var w = lib.splitSteps(t.worked.rows);
  run(t.id + " worked", t.worked.className, lib.buildProgram(t.worked.className, w.top, w.body), t.worked.input, t.worked.output);

  var g = lib.splitSteps(t.walkthrough.steps);
  run(t.id + " walkthrough", t.walkthrough.className, lib.buildProgram(t.walkthrough.className, g.top, g.body), t.walkthrough.input, t.walkthrough.output);

  var p = t.parsons;
  run(t.id + " parsons", p.className, lib.buildProgram(p.className, p.top, p.lines.join("\n")), p.input, p.output);
  p.accept.forEach(function (alt, i) {
    var lines = p.lines.slice(); lines[p.blank] = alt;
    run(t.id + " parsons accepted answer " + i, p.className, lib.buildProgram(p.className, p.top, lines.join("\n")), p.input, p.output);
  });

  var s = t.write;
  run(t.id + " write sample", s.className, lib.buildProgram(s.className, s.sampleTop, s.sampleJava), s.input, s.output);

  t.drills.forEach(function (d, i) {
    var label = t.id + " drill " + (i + 1);
    if (d.kind === "predict") run(label, "Drill", lib.buildProgram("Drill", SCANNER_TOP, d.code), "", d.sides[d.answer]);
    else {
      run(label + " fix", "Drill", lib.buildProgram("Drill", SCANNER_TOP, strip(d.fix)));
      // The buggy code must not compile, or the card is lying.
      var dir = fs.mkdtempSync(path.join(os.tmpdir(), "practice-"));
      fs.writeFileSync(path.join(dir, "Drill.java"), lib.buildProgram("Drill", SCANNER_TOP, d.code));
      try {
        cp.execFileSync("javac", ["Drill.java"], { cwd: dir, stdio: "pipe" });
        errors++; console.log("FAIL: " + label + " buggy code compiles");
      } catch (e) { console.log("ok   " + label + " buggy code fails"); }
    }
  });
});
console.log(errors ? errors + " error(s)" : "All good");
process.exit(errors ? 1 : 0);
