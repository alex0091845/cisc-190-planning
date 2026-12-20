// Java quick drills: one two-sided engine, many decks (see decks.js).
// No points and no timer. A miss shows a one-line reason and waits for Next.

var ROUND_SIZE = 8;
var GENERATED_PER_DECK = 10;   // random cards added to each deck's pool every round

var $ = function (id) { return document.getElementById(id); };

var state = "picker";   // "picker" | "question" | "feedback" | "done"
var round = [];         // cards in this round, each with its deck attached
var index = 0;
var missed = [];
var lastPick = [];      // deck ids chosen on the picker

// ---------- Topic picker ----------

DECKS.forEach(function (deck, i) {
  var label = document.createElement("label");
  var box = document.createElement("input");
  box.type = "checkbox";
  box.value = deck.id;
  box.checked = i === 0;            // return values on by default
  label.appendChild(box);
  var count = deck.cards.length === 0 ? "random cards"
    : deck.cards.length + " cards" + (deck.generate ? " + random ones" : "");
  label.appendChild(document.createTextNode(" " + deck.name + " (" + count + ")"));
  $("topics").appendChild(label);
});

function chosenDeckIds() {
  return Array.prototype.slice.call($("topics").querySelectorAll("input:checked"))
    .map(function (box) { return box.value; });
}

$("start").onclick = function () {
  var ids = chosenDeckIds();
  if (ids.length === 0) { $("picker-msg").hidden = false; return; }
  $("picker-msg").hidden = true;
  lastPick = ids;
  startRound(buildPool(ids));
};

// ---------- Rounds ----------

function buildPool(ids) {
  var pool = [];
  DECKS.forEach(function (deck) {
    if (ids.indexOf(deck.id) === -1) return;
    deck.cards.forEach(function (card) { pool.push({ deck: deck, card: card }); });
    if (deck.generate) {
      for (var i = 0; i < GENERATED_PER_DECK; i++) pool.push({ deck: deck, card: deck.generate() });
    }
  });
  return pool;
}

function shuffle(list) {
  var a = list.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function startRound(pool) {
  round = shuffle(pool).slice(0, ROUND_SIZE);
  index = 0;
  missed = [];
  show("play");
  showCard();
}

function show(section) {
  ["picker", "play", "done"].forEach(function (id) { $(id).hidden = id !== section; });
}

// ---------- One card ----------

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Dim comment lines, highlight the ____ blank and a [[highlighted]] name.
function renderCode(code) {
  return code.split("\n").map(function (line) {
    var html = escapeHtml(line)
      .replace(/____/g, '<span class="blank">____</span>')
      .replace(/\[\[(\w+)\]\]/g, '<span class="hl">$1</span>')
      .replace(/(\s*\/\/.*)$/, '<span class="comment">$1</span>');
    return html;
  }).join("\n");
}

function showCard() {
  var item = round[index];
  $("progress").textContent = "Card " + (index + 1) + " of " + round.length;
  $("deck-name").textContent = item.deck.name;
  $("question").textContent = item.deck.question;
  $("code").innerHTML = renderCode(item.card.code);
  $("left").querySelector(".label").textContent = item.deck.left;
  $("right").querySelector(".label").textContent = item.deck.right;
  ["left", "right"].forEach(function (side) {
    $(side).classList.remove("correct", "wrong");
    $(side).disabled = false;
  });
  $("feedback").hidden = true;
  state = "question";
}

function choose(side) {
  if (state !== "question") return;
  var item = round[index];
  if (side === item.card.answer) {
    goNext();
    return;
  }
  // A miss: mark both sides, show the reason, and wait for Next.
  missed.push(item);
  $(side).classList.add("wrong");
  $(item.card.answer).classList.add("correct");
  $("left").disabled = true;
  $("right").disabled = true;
  var answerLabel = item.deck[item.card.answer];
  $("why").textContent = "Answer: " + answerLabel + ". " + item.card.why;
  $("feedback").hidden = false;
  state = "feedback";
}

function goNext() {
  index++;
  if (index < round.length) showCard();
  else finishRound();
}

// ---------- End of round ----------

function finishRound() {
  state = "done";
  var box = $("missed");
  box.innerHTML = "";
  if (missed.length === 0) {
    box.innerHTML = "<p>No misses this round.</p>";
  } else {
    var p = document.createElement("p");
    p.textContent = "These are worth another look:";
    box.appendChild(p);
    missed.forEach(function (item) {
      var div = document.createElement("div");
      div.className = "item";
      div.innerHTML =
        "<strong>" + escapeHtml(item.deck.name) + "</strong>" +
        "<pre>" + renderCode(item.card.code) + "</pre>" +
        "<div>Answer: <strong>" + escapeHtml(item.deck[item.card.answer]) + "</strong>. " +
        escapeHtml(item.card.why) + "</div>";
      box.appendChild(div);
    });
  }
  $("retry").hidden = missed.length === 0;
  show("done");
}

$("retry").onclick = function () { startRound(missed); };
$("again").onclick = function () { startRound(buildPool(lastPick)); };
$("change").onclick = function () { state = "picker"; show("picker"); };

// ---------- Input: click or keyboard ----------

$("left").onclick = function () { this.blur(); choose("left"); };
$("right").onclick = function () { this.blur(); choose("right"); };
$("next").onclick = function () { this.blur(); if (state === "feedback") goNext(); };

document.addEventListener("keydown", function (e) {
  if (state === "question") {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { e.preventDefault(); choose("left"); }
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { e.preventDefault(); choose("right"); }
  } else if (state === "feedback") {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); goNext(); }
  }
});
