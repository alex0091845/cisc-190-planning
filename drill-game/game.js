// Java quick drills: one two-sided engine, many decks (see decks.js).
// No points and no timer. After every answer the card turns into the correct
// code. A right answer moves on by itself after a short pause; a miss waits
// for Next, so it costs more time than a slow answer.

var ROUND_SIZE = 8;
var GENERATED_PER_DECK = 10;   // random cards added to each deck's pool every round
var RIGHT_PAUSE_MS = 1600;     // how long a right answer stays on screen
var MISS_LOCK_MS = 700;        // Next can't be pressed right away after a miss

var $ = function (id) { return document.getElementById(id); };

var state = "picker";   // "picker" | "question" | "feedback" | "done"
var round = [];         // cards in this round, each with its deck attached
var index = 0;
var results = [];       // one per answered card: { item, pick, right }
var lastPick = [];      // deck ids chosen on the picker
var lastMode = "topics"; // "topics" or "week": what New round repeats
var timers = [];        // pending pause timers, cleared when the card changes

// ---------- Topic picker ----------

// Topics in course order: by their week in schedule.js, then as listed.
function byWeek(a, b) {
  return (DECK_WEEKS[a.id] || 99) - (DECK_WEEKS[b.id] || 99);
}

DECKS.slice().sort(byWeek).forEach(function (deck) {
  var label = document.createElement("label");
  var box = document.createElement("input");
  box.type = "checkbox";
  box.value = deck.id;
  box.checked = deck.id === "return";   // return values on by default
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
  lastMode = "topics";
  startRound(buildPool(ids));
};

// ---------- This week's round: spaced review (see schedule.js) ----------

function deckById(id) {
  return DECKS.filter(function (deck) { return deck.id === id; })[0];
}

function deckNames(ids) {
  return ids.map(function (id) { return deckById(id).name; }).join(", ");
}

function showWeekInfo() {
  var week = currentWeek();
  var nowIds = thisWeeksDeckIds(week);
  var saved = loadMissed().length;
  var text;
  if (week === 0) {
    text = "The semester starts " + localDate(SEMESTER.firstDay).toLocaleDateString(undefined,
      { weekday: "long", month: "long", day: "numeric" }) +
      ". Until then, practice any topics below.";
  } else if (nowIds.length === 0) {
    text = "Week " + week + ": no topics yet. Practice any topics below.";
  } else {
    var backIds = reviewDeckIds(week, nowIds);
    text = "Week " + week + ": " + deckNames(nowIds) +
      (backIds.length ? ", plus a few from " + deckNames(backIds) : "") +
      (saved ? ", plus cards you missed before (" + saved + " saved)." : ".");
  }
  $("week-info").textContent = text;
  $("start-week").hidden = nowIds.length === 0;
}

function tagged(items, tag) {
  return items.map(function (item) { return { deck: item.deck, card: item.card, tag: tag }; });
}

function savedMissedItems() {
  return loadMissed()
    .map(function (m) { return { deck: deckById(m.deck), card: m.card }; })
    .filter(function (item) { return item.deck; });   // skip decks that no longer exist
}

// Mostly this week's topics, a few from 2 to 3 weeks back, and past misses.
function startWeekRound() {
  var week = currentWeek();
  var nowIds = thisWeeksDeckIds(week);
  if (nowIds.length === 0) return;
  var missed = tagged(shuffle(savedMissedItems()).slice(0, WEEK_MIX.missedCards), "missed before");
  var back = tagged(shuffle(buildPool(reviewDeckIds(week, nowIds))).slice(0, WEEK_MIX.backCards), "review");
  var taken = missed.map(function (item) { return missKey(item.deck.id, item.card); });
  var now = shuffle(buildPool(nowIds)).filter(function (item) {
    return taken.indexOf(missKey(item.deck.id, item.card)) === -1;
  });
  lastMode = "week";
  beginRound(shuffle(missed.concat(back, now.slice(0, ROUND_SIZE - missed.length - back.length))));
}

$("start-week").onclick = startWeekRound;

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
  beginRound(shuffle(pool).slice(0, ROUND_SIZE));
}

// Before a round: a preview of each topic in it, then Start.
function beginRound(cards) {
  round = cards;
  index = 0;
  showPreview();
}

function roundDecks() {
  var decks = [];
  round.forEach(function (item) {
    if (decks.indexOf(item.deck) === -1) decks.push(item.deck);
  });
  return decks;
}

function previewHtml(deck) {
  var sides = deck.left && deck.right
    ? '<div class="mini-sides">' +
        '<div class="mini left"><span class="key">&larr;</span> ' + escapeHtml(deck.left) + "</div>" +
        '<div class="mini right">' + escapeHtml(deck.right) + ' <span class="key">&rarr;</span></div>' +
      "</div>"
    : "<p>The two answers change from card to card.</p>";
  return '<div class="topic">' +
    "<h3>" + escapeHtml(deck.name) + "</h3>" +
    '<p class="q">' + escapeHtml(deck.question) + "</p>" +
    sides +
    (deck.lookAt ? '<p class="look-at"><strong>Look at:</strong> ' + escapeHtml(deck.lookAt) + "</p>" : "") +
    "</div>";
}

function showPreview() {
  clearTimers();
  var decks = roundDecks();
  $("preview-title").textContent = round.length + " cards" +
    (decks.length > 1 ? ", " + decks.length + " topics mixed" : "");
  $("preview-topics").innerHTML = decks.map(previewHtml).join("");
  state = "preview";
  show("preview");
}

function playRound() {
  if (state !== "preview") return;
  results = [];
  show("play");
  showCard();
}

function show(section) {
  ["picker", "preview", "play", "done"].forEach(function (id) { $(id).hidden = id !== section; });
}

// The correct code for a card: its own fix, or the one its deck builds.
function fixedCode(item) {
  if (item.card.fix) return item.card.fix;
  if (item.deck.fix) return item.deck.fix(item.card);
  return item.card.code;
}

// The correct code with a box around where to look next time.
function lookedCode(item) {
  var code = fixedCode(item);
  return item.deck.look ? item.deck.look(item.card, code) : code;
}

// The card's own question if its deck words one, else the deck's.
function questionFor(item) {
  return item.deck.questionFor ? item.deck.questionFor(item.card) : item.deck.question;
}

// The line to highlight in the card's code, if its deck marks one.
function markedLine(item) {
  return item.deck.callLine ? item.deck.callLine(item.card) : -1;
}

// A side's label: the card's own (card.left / card.right) or the deck's.
function sideLabel(item, side) {
  return item.card[side] || item.deck[side];
}

// ---------- One card ----------

function clearTimers() {
  timers.forEach(clearTimeout);
  timers = [];
}

function showCard() {
  clearTimers();
  var item = round[index];
  $("progress").textContent = "Card " + (index + 1) + " of " + round.length;
  $("deck-name").textContent = item.deck.name + (item.tag ? " \u00b7 " + item.tag : "");
  $("question").textContent = questionFor(item);
  $("code").innerHTML = highlightJava(item.card.code, markedLine(item));
  $("code-tag").hidden = true;
  $("left").querySelector(".label").textContent = sideLabel(item, "left");
  $("right").querySelector(".label").textContent = sideLabel(item, "right");
  ["left", "right"].forEach(function (side) {
    $(side).className = "side";
    $(side).disabled = false;
  });
  $("feedback").hidden = true;
  state = "question";
}

function choose(side) {
  if (state !== "question") return;
  state = "feedback";
  var item = round[index];
  var right = side === item.card.answer;
  results.push({ item: item, pick: side, right: right });
  rememberResult(item.deck.id, item.card, right);

  // Mark the pick green or red; after a miss, outline the right side too.
  $("left").disabled = true;
  $("right").disabled = true;
  $(side).classList.add("picked", right ? "correct" : "wrong");
  if (!right) $(item.card.answer).classList.add("answer");

  // The card turns into the correct code, right or wrong.
  $("code").innerHTML = highlightJava(lookedCode(item), markedLine(item));
  $("code-tag").hidden = false;

  $("verdict").textContent = right ? "Right!" : "Not quite. The answer is " + sideLabel(item, item.card.answer) + ".";
  $("why").textContent = item.card.why;
  $("look-tip").hidden = !item.deck.lookAt;
  $("look-tip").textContent = "Next time, look at the boxed part: " + (item.deck.lookAt || "");
  $("feedback").className = right ? "right" : "wrong";
  $("feedback").hidden = false;
  // On a phone the reason can sit below the blocks: bring it into view.
  $("feedback").scrollIntoView({ block: "nearest", behavior: "smooth" });

  var bar = $("timer");
  if (right) {
    // A bar empties over the pause, then the next card comes up.
    $("next").disabled = false;
    bar.hidden = false;
    bar.style.transition = "none";
    bar.style.width = "100%";
    void bar.offsetWidth;   // restart the transition
    bar.style.transition = "width " + RIGHT_PAUSE_MS + "ms linear";
    bar.style.width = "0%";
    timers.push(setTimeout(goNext, RIGHT_PAUSE_MS));
  } else {
    bar.hidden = true;
    $("next").disabled = true;
    timers.push(setTimeout(function () { $("next").disabled = false; }, MISS_LOCK_MS));
  }
}

function goNext() {
  if (state !== "feedback" || $("next").disabled) return;
  index++;
  if (index < round.length) showCard();
  else finishRound();
}

// ---------- End of round: review every card ----------

function missedItems() {
  return results.filter(function (r) { return !r.right; }).map(function (r) { return r.item; });
}

function finishRound() {
  clearTimers();
  state = "done";
  var misses = missedItems().length;
  var rightCount = results.length - misses;
  $("score").textContent = rightCount + " of " + results.length + " right." +
    (misses === 0 ? " No misses this round." : " Open a card to see it again.");

  var list = $("review");
  list.innerHTML = "";
  results.forEach(function (r, i) {
    var li = document.createElement("li");
    li.className = r.right ? "right" : "wrong";
    var details = document.createElement("details");
    details.open = !r.right;   // misses start open
    details.innerHTML =
      "<summary>" +
        '<span class="mark">' + (r.right ? "&#10003;" : "&#10007;") + "</span>" +
        '<span class="title">Card ' + (i + 1) + " &middot; " + escapeHtml(r.item.deck.name) + "</span>" +
        '<span class="pick">You picked ' + escapeHtml(sideLabel(r.item, r.pick)) + "</span>" +
      "</summary>" +
      '<p class="q">' + escapeHtml(questionFor(r.item)) + "</p>" +
      "<pre>" + highlightJava(lookedCode(r.item), markedLine(r.item)) + "</pre>" +
      "<p>Answer: <strong>" + escapeHtml(sideLabel(r.item, r.item.card.answer)) + "</strong>. " +
        escapeHtml(r.item.card.why) + "</p>";
    li.appendChild(details);
    list.appendChild(li);
  });

  setFilter("all");
  $("filter-missed").disabled = misses === 0;
  $("retry").hidden = misses === 0;
  show("done");
}

function setFilter(which) {
  $("review").classList.toggle("only-missed", which === "missed");
  $("filter-all").classList.toggle("on", which === "all");
  $("filter-missed").classList.toggle("on", which === "missed");
}

$("filter-all").onclick = function () { setFilter("all"); };
$("filter-missed").onclick = function () { setFilter("missed"); };
$("retry").onclick = function () { startRound(missedItems()); };
$("again").onclick = function () {
  if (lastMode === "week") startWeekRound();
  else startRound(buildPool(lastPick));
};
$("change").onclick = function () { state = "picker"; showWeekInfo(); show("picker"); };

showWeekInfo();

// ---------- Input: click or keyboard ----------

$("play-round").onclick = function () { this.blur(); playRound(); };
$("left").onclick = function () { this.blur(); choose("left"); };
$("right").onclick = function () { this.blur(); choose("right"); };
$("next").onclick = function () { this.blur(); goNext(); };

document.addEventListener("keydown", function (e) {
  if (state === "preview") {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); playRound(); }
  } else if (state === "question") {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { e.preventDefault(); choose("left"); }
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { e.preventDefault(); choose("right"); }
  } else if (state === "feedback") {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); goNext(); }
  }
});
