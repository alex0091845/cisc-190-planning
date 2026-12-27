// Practice workflow prototype. One topic at a time, five steps (see README.md).
// Plain script, quick and rough on purpose: requirements get settled after testing.

var STEPS = [
  { id: "worked", name: "1. Worked example" },
  { id: "walkthrough", name: "2. Walkthrough" },
  { id: "drills", name: "3. Drills" },
  { id: "parsons", name: "4. Put it in order" },
  { id: "write", name: "5. Write, then prompt" }
];

var $ = function (id) { return document.getElementById(id); };
var topic = null;
var stepIndex = 0;
var seen = {};

function el(tag, attrs, children) {
  var node = document.createElement(tag);
  Object.keys(attrs || {}).forEach(function (k) {
    if (k === "html") node.innerHTML = attrs[k];
    else if (k === "text") node.textContent = attrs[k];
    else if (k === "onclick") node.onclick = attrs[k];
    else node.setAttribute(k, attrs[k]);
  });
  (children || []).forEach(function (c) { if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
  return node;
}
function codeBlock(code, extraClass) {
  return el("pre", { "class": extraClass || "", html: highlightJava(code) });
}
function problemBox(text) {
  return el("div", { "class": "problem" }, [el("b", { text: "Problem" }), text]);
}
function sampleRun(input, output) {
  var label = input ? "Sample run (the user types " + input + ")" : "What it prints";
  return el("div", {}, [el("p", { "class": "output-label", text: label }), el("pre", { "class": "output", text: output })]);
}
function shuffle(list) {
  var a = list.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function save(key, value) { try { localStorage.setItem("practice:" + key, JSON.stringify(value)); } catch (e) {} }
function load(key, fallback) {
  try { var v = localStorage.getItem("practice:" + key); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
}

// ---------- Home ----------

TOPICS.forEach(function (t) {
  var list = el("ol", {}, STEPS.map(function (s) { return el("li", { text: s.name.replace(/^\d\. /, "") }); }));
  $("topic-list").appendChild(el("div", { "class": "card topic-card" }, [
    el("h2", { text: t.name }), el("p", { text: t.blurb }), list,
    el("button", { "class": "primary", text: "Start " + t.name.toLowerCase(), onclick: function () { openTopic(t); } })
  ]));
});

function openTopic(t) {
  topic = t; seen = {};
  $("home").hidden = true; $("topic").hidden = false;
  $("topic-name").textContent = t.name;
  showStep(0);
}
$("home-btn").onclick = function () { $("topic").hidden = true; $("home").hidden = false; };
$("prev-step").onclick = function () { if (stepIndex > 0) showStep(stepIndex - 1); };
$("next-step").onclick = function () {
  if (stepIndex < STEPS.length - 1) showStep(stepIndex + 1);
  else { $("topic").hidden = true; $("home").hidden = false; }
};

function showStep(i) {
  stepIndex = i; seen[i] = true;
  var stepper = $("stepper"); stepper.innerHTML = "";
  STEPS.forEach(function (s, k) {
    stepper.appendChild(el("li", { "class": (k === i ? "on " : "") + (seen[k] ? "seen" : "") }, [
      el("button", { text: s.name, onclick: function () { showStep(k); } })
    ]));
  });
  var box = $("step"); box.innerHTML = "";
  RENDER[STEPS[i].id](box, topic);
  $("prev-step").disabled = i === 0;
  $("next-step").textContent = i === STEPS.length - 1 ? "Finish topic" : "Next: " + STEPS[i + 1].name.replace(/^\d\. /, "");
  window.scrollTo(0, 0);
}

var RENDER = {};

// ---------- 1. Worked example ----------

RENDER.worked = function (box, t) {
  var w = t.worked;
  box.appendChild(el("h2", { text: "Worked example" }));
  box.appendChild(el("p", { "class": "hint", text: "Read each step on the left, then the Java that does it on the right. The pseudocode is the plan; each line of it is a goal the code serves." }));
  box.appendChild(problemBox(w.problem));

  var cover = el("input", { type: "checkbox", id: "cover" });
  box.appendChild(el("label", { "class": "row" }, [cover, " Cover the Java and test yourself (tap a box to check)"]));

  var map = el("div", { "class": "map" }, [el("div", { "class": "head", text: "Plan (pseudocode)" }), el("div", { "class": "head", text: "Java" })]);
  w.rows.forEach(function (row, n) {
    var java = el("div", { "class": "java" }, [codeBlock(row.java)]);
    var pseudo = el("div", { "class": "pseudo" }, [el("span", { "class": "n", text: (n + 1) + "." }), row.pseudo]);
    var note = el("p", { "class": "note", text: (row.top ? "Above the class. " : "") + row.note });
    var pair = el("div", { "class": "pair" }, [pseudo, java, note]);
    var toggle = function () {
      if (cover.checked) java.classList.toggle("covered");
      Array.prototype.forEach.call(map.querySelectorAll(".pair-on"), function (p) { if (p !== pair) p.classList.remove("pair-on"); });
      pair.classList.toggle("pair-on");
    };
    pseudo.onclick = toggle; java.onclick = toggle;
    map.appendChild(pair);
  });
  cover.onchange = function () {
    Array.prototype.forEach.call(map.querySelectorAll(".java"), function (j) { j.classList.toggle("covered", cover.checked); });
  };
  box.appendChild(map);

  var parts = splitSteps(w.rows);
  box.appendChild(el("h3", { text: "The whole program" }));
  box.appendChild(codeBlock(buildProgram(w.className, parts.top, parts.body)));
  box.appendChild(sampleRun(w.input, w.output));
};

// ---------- 2. Guided walkthrough ----------

RENDER.walkthrough = function (box, t) {
  var g = t.walkthrough;
  box.appendChild(el("h2", { text: "Walkthrough" }));
  box.appendChild(el("p", { "class": "hint", text: "A new problem. We build it one step at a time. Think about each step before you look, and the program on the right grows as you go." }));
  box.appendChild(problemBox(g.problem));
  var layout = el("div", { "class": "walk" });
  var left = el("div"), right = el("div", { "class": "so-far" });
  layout.appendChild(left); layout.appendChild(right);
  box.appendChild(layout);
  var done = el("div"); box.appendChild(done);
  var current = 0;

  function drawSoFar(revealedCount) {
    right.innerHTML = "";
    var shown = g.steps.slice(0, revealedCount);
    var parts = splitSteps(shown);
    var body = parts.body;
    if (revealedCount < g.steps.length) body += (body ? "\n" : "") + "// next: " + g.steps[revealedCount].pseudo.toLowerCase();
    right.appendChild(el("h3", { text: revealedCount < g.steps.length ? "Program so far" : "Finished program" }));
    var pre = codeBlock(buildProgram(g.className, parts.top, body));
    right.appendChild(pre);
  }

  function revealInto(card, step) {
    card.appendChild(el("p", { "class": "why", text: step.why }));
    card.appendChild(codeBlock(step.java));
    current++;
    drawSoFar(current);
    if (current < g.steps.length) {
      card.appendChild(el("div", { "class": "row" }, [el("button", { "class": "primary", text: "Next step", onclick: function () { this.remove(); drawStep(); } })]));
    } else finish();
  }

  function drawStep() {
    Array.prototype.forEach.call(left.querySelectorAll(".current"), function (c) { c.classList.remove("current"); });
    var step = g.steps[current];
    var card = el("div", { "class": "walk-step current" }, [
      el("div", { "class": "label" }, [el("span", { "class": "n", text: "Step " + (current + 1) + " of " + g.steps.length + ":" }), step.pseudo]),
      el("p", { "class": "think", text: step.think })
    ]);
    if (step.choices) {
      var choices = el("div", { "class": "choices" });
      step.choices.forEach(function (c, k) {
        choices.appendChild(el("button", { text: c, onclick: function () {
          Array.prototype.forEach.call(choices.children, function (b) { b.disabled = true; });
          this.classList.add(k === step.answer ? "right" : "wrong");
          if (k !== step.answer) choices.children[step.answer].classList.add("right");
          card.appendChild(el("p", { "class": k === step.answer ? "verdict-right" : "verdict-wrong", text: k === step.answer ? "Yes." : "Not quite." }));
          revealInto(card, step);
        } }));
      });
      card.appendChild(choices);
    } else {
      card.appendChild(el("div", { "class": "row" }, [el("button", { text: "Show this step", onclick: function () { this.parentNode.remove(); revealInto(card, step); } })]));
    }
    left.appendChild(card);
    card.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function finish() {
    done.appendChild(el("h3", { text: "All together" }));
    done.appendChild(el("p", { "class": "hint", text: "Read the finished program on the right (or above on a phone) from top to bottom. Each line matches one step of the plan." }));
    done.appendChild(sampleRun(g.input, g.output));
  }

  drawSoFar(0);
  drawStep();
};

// ---------- 3. Drills ----------

RENDER.drills = function (box, t) {
  box.appendChild(el("h2", { text: "Drills" }));
  box.appendChild(el("p", { "class": "hint", text: "Read the code, pick a side. Arrow keys work too. A miss shows why and waits for you." }));
  var area = el("div"); box.appendChild(area);
  var cards = t.drills.slice();
  var at = 0, missed = [];

  function drawCard() {
    area.innerHTML = "";
    if (at >= cards.length) return drawEnd();
    var d = cards[at];
    var answered = false;
    area.appendChild(el("div", { "class": "row" }, [
      el("span", { "class": "kind-tag" + (d.kind === "fix" ? " fix" : ""), text: d.kind === "fix" ? "Fix the bug" : "Predict" }),
      el("span", { "class": "hint", text: "Card " + (at + 1) + " of " + cards.length })
    ]));
    area.appendChild(el("p", { "class": "drill-q", text: d.question }));
    var code = codeBlock(d.code); area.appendChild(code);
    var isCode = d.sides.some(function (s) { return /[;(.]/.test(s) && s.length > 6; });
    // Sides come in a random order each time, so the right answer isn't always on the same side.
    var order = Math.random() < 0.5 ? [0, 1] : [1, 0];
    var sides = el("div", { "class": "sides" });
    var buttons = order.map(function (sideIndex, k) {
      var b = el("button", { "class": "side " + (k === 0 ? "left" : "right") + (isCode ? " code-side" : "") }, [
        el("span", { text: d.sides[sideIndex] }), el("span", { "class": "key", html: k === 0 ? "&larr;" : "&rarr;" })
      ]);
      b.onclick = function () { pick(k); };
      sides.appendChild(b);
      return b;
    });
    area.appendChild(sides);

    function pick(k) {
      if (answered) return;
      answered = true;
      var right = order[k] === d.answer;
      buttons.forEach(function (b) { b.disabled = true; });
      buttons[k].classList.add(right ? "correct" : "wrong");
      if (!right) { buttons[order.indexOf(d.answer)].classList.add("answer"); missed.push(d); }
      var fb = el("div", { "class": "feedback " + (right ? "right" : "wrong") }, [
        el("p", { "class": right ? "verdict-right" : "verdict-wrong", text: right ? "Right." : "Not this time. The answer is " + d.sides[d.answer] + "." }),
        el("p", { text: d.why })
      ]);
      if (d.fix) { fb.appendChild(el("p", { "class": "output-label", text: "Fixed code" })); fb.appendChild(codeBlock(d.fix)); }
      var next = el("button", { "class": "primary", text: "Next", onclick: function () { at++; drawCard(); } });
      fb.appendChild(el("div", { "class": "row" }, [next]));
      area.appendChild(fb);
      next.focus({ preventScroll: true });
      fb.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    document.onkeydown = function (e) {
      if (STEPS[stepIndex].id !== "drills") return;
      if (!answered && e.key === "ArrowLeft") pick(0);
      if (!answered && e.key === "ArrowRight") pick(1);
    };
  }

  function drawEnd() {
    var right = cards.length - missed.length;
    area.appendChild(el("p", { "class": "drill-q", text: right + " of " + cards.length + " right." }));
    var row = el("div", { "class": "row" });
    if (missed.length) row.appendChild(el("button", { "class": "primary", text: "Try the missed ones again", onclick: function () { cards = missed; missed = []; at = 0; drawCard(); } }));
    row.appendChild(el("button", { text: "Do all of them again", onclick: function () { cards = t.drills.slice(); missed = []; at = 0; drawCard(); } }));
    area.appendChild(row);
  }

  drawCard();
};

// ---------- 4. Parsons (put the lines in order), with a fill-in-the-blank version ----------

RENDER.parsons = function (box, t) {
  var p = t.parsons;
  box.appendChild(el("h2", { text: "Put it in order" }));
  box.appendChild(problemBox(p.problem));
  var tabs = el("div", { "class": "tabs" });
  var orderTab = el("button", { "class": "on", text: "Order the lines" });
  var blankTab = el("button", { text: "Harder: type the missing line" });
  tabs.appendChild(orderTab); tabs.appendChild(blankTab);
  box.appendChild(tabs);
  var area = el("div"); box.appendChild(area);
  orderTab.onclick = function () { orderTab.className = "on"; blankTab.className = ""; drawOrder(); };
  blankTab.onclick = function () { blankTab.className = "on"; orderTab.className = ""; drawBlank(); };

  var frameTop = (p.top && p.top.length ? p.top.join("\n") + "\n\n" : "") + "public class " + p.className + " {\n    public static void main(String[] args) {";
  var frameEnd = "    }\n}";
  function pseudoColumn() {
    return el("div", {}, [el("h3", { text: "The plan" }),
      el("ol", { "class": "pseudo-list" }, p.pseudo.map(function (s) { return el("li", { text: s }); }))]);
  }

  function drawOrder() {
    area.innerHTML = "";
    area.appendChild(el("p", { "class": "hint", text: "Tap a line to add it to your program, in the order of the plan. Tap a placed line to take it back out. Not every line is needed." }));
    var grid = el("div", { "class": "parsons" });
    var placed = [];
    var pool = shuffle(p.lines.concat(p.distractors || []));
    var slots = el("ol", { "class": "slots" }), poolList = el("ul", { "class": "pool" });
    var result = el("div");
    var right = el("div", {}, [
      el("h3", { text: "Your program" }), el("div", { "class": "frame-line", text: frameTop }), slots,
      el("div", { "class": "frame-line", text: frameEnd }),
      el("h3", { text: "Lines to use" }), poolList,
      el("div", { "class": "row" }, [el("button", { "class": "primary", text: "Check", onclick: check }), el("button", { text: "Start over", onclick: drawOrder })]),
      result
    ]);
    grid.appendChild(pseudoColumn()); grid.appendChild(right);
    area.appendChild(grid);

    function draw() {
      slots.innerHTML = ""; poolList.innerHTML = ""; result.innerHTML = "";
      if (!placed.length) slots.appendChild(el("li", { "class": "empty", text: "Tap lines below to build the program here" }));
      placed.forEach(function (line, k) {
        slots.appendChild(el("li", { html: highlightJava(line), onclick: function () { placed.splice(k, 1); pool.push(line); draw(); } }));
      });
      pool.forEach(function (line, k) {
        poolList.appendChild(el("li", { text: line, onclick: function () { pool.splice(k, 1); placed.push(line); draw(); } }));
      });
    }
    function check() {
      result.innerHTML = "";
      var ok = 0;
      Array.prototype.forEach.call(slots.querySelectorAll("li:not(.empty)"), function (li, k) {
        var good = placed[k] === p.lines[k];
        li.className = good ? "ok" : "bad";
        if (good) ok++;
      });
      var allRight = ok === p.lines.length && placed.length === p.lines.length;
      var msg = allRight ? "All in order. Each line does one step of the plan." :
        ok + " of " + p.lines.length + " lines are in the right place" +
        (placed.length > p.lines.length ? ", and you used a line that isn't needed." : ".") +
        " Red lines are in the wrong place or don't belong. Match each one to a step of the plan.";
      result.appendChild(el("div", { "class": "feedback " + (allRight ? "right" : "wrong") }, [el("p", { text: msg })]));
      if (allRight) result.appendChild(sampleRun(p.input, p.output));
    }
    draw();
  }

  function normalize(s) { return s.replace(/\s+/g, ""); }

  function drawBlank() {
    area.innerHTML = "";
    area.appendChild(el("p", { "class": "hint", text: "Same program, one line missing. Use the plan to type it from memory." }));
    var grid = el("div", { "class": "parsons" });
    var codeBox = el("div", { "class": "code-block" });
    var input = el("input", { "class": "blank-input", type: "text", placeholder: "Step " + (p.blank + 1) + ": " + p.pseudo[p.blank], autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
    var frameTopLines = frameTop.split("\n");
    frameTopLines.forEach(function (line) { codeBox.appendChild(el("div", { "class": "line", html: highlightJava(line) })); });
    p.lines.forEach(function (line, k) {
      if (k === p.blank) codeBox.appendChild(el("div", { "class": "line" }, ["        ", input]));
      else codeBox.appendChild(el("div", { "class": "line", html: highlightJava("        " + line) }));
    });
    frameEnd.split("\n").forEach(function (line) { codeBox.appendChild(el("div", { "class": "line", html: highlightJava(line) })); });
    var result = el("div");
    var right = el("div", {}, [el("h3", { text: "Your program" }), codeBox,
      el("div", { "class": "row" }, [
        el("button", { "class": "primary", text: "Check", onclick: check }),
        el("button", { text: "Show the answer", onclick: function () { result.innerHTML = ""; result.appendChild(el("p", { "class": "output-label", text: "One answer" })); result.appendChild(codeBlock(p.lines[p.blank])); } })
      ]), result]);
    grid.appendChild(pseudoColumn()); grid.appendChild(right);
    area.appendChild(grid);
    input.onkeydown = function (e) { if (e.key === "Enter") check(); };
    function check() {
      result.innerHTML = "";
      var good = p.accept.some(function (a) { return normalize(a) === normalize(input.value); });
      input.className = "blank-input " + (good ? "ok" : "bad");
      result.appendChild(el("div", { "class": "feedback " + (good ? "right" : "wrong") }, [el("p", { text: good ?
        "That works." : "Not a match yet. Check the spelling, the capitals, the semicolon, and which step of the plan this line does. If you think yours works, compare it with the answer." })]));
      if (good) result.appendChild(sampleRun(p.input, p.output));
    }
  }

  drawOrder();
};

// ---------- 5. Write, then prompt ----------

RENDER.write = function (box, t) {
  var s = t.write;
  var key = t.id + ":write";
  var data = load(key, { pseudo: "", java: "", copilot: "", notes: "" });
  function keep() { save(key, data); }
  function area(field, cls, placeholder) {
    var ta = el("textarea", { "class": cls || "", placeholder: placeholder, spellcheck: "false" });
    ta.value = data[field];
    ta.oninput = function () { data[field] = ta.value; keep(); };
    if (!cls) ta.onkeydown = function (e) {
      if (e.key !== "Tab") return;
      e.preventDefault();
      var a = ta.selectionStart;
      ta.value = ta.value.slice(0, a) + "    " + ta.value.slice(ta.selectionEnd);
      ta.selectionStart = ta.selectionEnd = a + 4;
      ta.oninput();
    };
    return ta;
  }

  box.appendChild(el("h2", { text: "Write, then prompt" }));
  box.appendChild(el("p", { "class": "hint", text: "First on your own, no AI: plan it, then type the Java from memory. Then give Copilot your plan and compare. Everything you type is saved in this browser." }));
  box.appendChild(problemBox(s.problem));

  box.appendChild(el("div", { "class": "part" }, [el("h3", { text: "A. Your plan (pseudocode)" }),
    el("p", { "class": "hint", text: "One step per line, in plain words, like the plans in steps 1 to 4." }),
    area("pseudo", "plain", "Step one, in plain words\nStep two\n...")]));

  box.appendChild(el("div", { "class": "part" }, [el("h3", { text: "B. Your Java, from memory" }),
    el("p", { "class": "hint", text: "Type it here, or in your editor with AI turned off and paste it back. Just the lines inside main is fine." + (s.sampleTop ? " Remember the import at the top." : "") }),
    area("java", "", "// your Java here")]));

  var sample = el("div");
  var sampleBtn = el("button", { text: "Compare with a sample answer", onclick: function () {
    sample.innerHTML = "";
    sample.appendChild(el("p", { "class": "output-label", text: "Sample plan" }));
    sample.appendChild(el("ol", { "class": "pseudo-list" }, s.samplePseudo.map(function (x) { return el("li", { text: x }); })));
    sample.appendChild(el("p", { "class": "output-label", text: "Sample Java" }));
    sample.appendChild(codeBlock(buildProgram(s.className, s.sampleTop, s.sampleJava)));
    sample.appendChild(sampleRun(s.input, s.output));
    sample.appendChild(el("p", { "class": "tip", text: "Yours doesn't have to match. Does it do every step of the problem? Would it compile? Names and order can differ." }));
  } });
  box.appendChild(el("div", { "class": "row" }, [sampleBtn]));
  box.appendChild(sample);

  var promptBox = el("div", { "class": "prompt-box" });
  function promptText() {
    var steps = data.pseudo.split("\n").filter(function (l) { return l.trim(); });
    return "I'm a beginner learning Java. Write the code inside main for this plan. Use one or two lines per step, in the same order, and only basic Java.\n\n" +
      (steps.length ? steps.map(function (l, i) { return (i + 1) + ". " + l.trim(); }).join("\n") : "(Write your plan in part A first.)");
  }
  var copied = el("span", { "class": "hint" });
  var part3 = el("div", { "class": "part" }, [el("h3", { text: "C. Give Copilot your plan" }),
    el("p", { "class": "hint", text: "Copy this prompt into Copilot Chat in your editor. It is built from your plan in part A, so a clearer plan gets better code." }),
    promptBox,
    el("div", { "class": "row" }, [el("button", { "class": "primary", text: "Copy prompt", onclick: function () {
      var text = promptText();
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { copied.textContent = "Copied."; }, function () { copied.textContent = "Couldn't copy. Select the text and copy it."; });
      else copied.textContent = "Select the text and copy it.";
    } }), copied]),
    el("p", { "class": "hint", text: "Paste what Copilot gave you:" }),
    area("copilot", "", "Paste Copilot's code here")]);
  box.appendChild(part3);
  function refreshPrompt() { promptBox.textContent = promptText(); }
  refreshPrompt();
  box.querySelector("textarea.plain").addEventListener("input", refreshPrompt);

  var compare = el("div");
  box.appendChild(el("div", { "class": "part" }, [el("h3", { text: "D. Compare" }),
    el("div", { "class": "row" }, [el("button", { "class": "primary", text: "Show side by side", onclick: function () {
      compare.innerHTML = "";
      compare.appendChild(el("div", { "class": "compare" }, [
        el("div", {}, [el("p", { "class": "output-label", text: "Yours" }), codeBlock(data.java || "// nothing yet")]),
        el("div", {}, [el("p", { "class": "output-label", text: "Copilot's" }), codeBlock(data.copilot || "// nothing yet")])
      ]));
    } })]),
    compare,
    el("ul", { "class": "checklist" }, [
      "Did Copilot follow every step of your plan, in order?",
      "Did it add anything you didn't ask for, or that we haven't learned yet?",
      "Where is yours different? Which one would you trust, and why?",
      "If its code was off, was the plan unclear? What would you change in the plan?"
    ].map(function (q) { return el("li", { text: q }); })),
    el("p", { "class": "hint", text: "What did you notice?" }),
    area("notes", "plain", "Write a sentence or two")]));
};
