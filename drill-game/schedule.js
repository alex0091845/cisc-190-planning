// ============================================================================
// SEMESTER CONFIG: edit these to match the real course.
//
// Dates are from SDCCD's Spring 2027 calendar (primary 16-week session,
// Feb 1 to May 29, spring break Mar 29 to Apr 2). DECK_WEEKS is a guess:
// nothing in this repo says yet which week each topic is taught.
// ============================================================================

var SEMESTER = {
  firstDay: "2027-02-01",                       // Monday of week 1
  weeks: 16,                                    // teaching weeks, not counting breaks
  breaks: [{ from: "2027-03-29", to: "2027-04-04" }]   // whole weeks off (Mon to Sun)
};

// The teaching week when each deck's topic comes up. GUESSED: change freely.
// The order follows drill-game/TOPICS.md: values and types, then decisions and
// loops, methods, Strings and arrays, and classes. Ids with no deck are skipped.
var DECK_WEEKS = {
  names: 2, fits: 2, quotes: 2,                          // values and types
  predict: 3, divide: 3, cast: 3,
  "equals-sign": 4, logic: 4, branch: 4,                 // decisions and loops
  "loop-count": 5, stops: 5, "string-equals": 5,
  tool: 6, "print-return": 6, "param-arg": 6,            // methods
  return: 7, "pass-value": 7, "static-call": 7,
  immutable: 8, length: 8, index: 8, primitive: 8,       // Strings and arrays
  access: 9, constructor: 9, "field-local": 9,           // classes and objects
  "this": 10, "get-set": 10,
  "error-kind": 11                                       // everything together
};

// How a "this week" round of ROUND_SIZE cards is made up.
var WEEK_MIX = {
  backFrom: 2,          // review topics from 2 ...
  backTo: 3,            // ... to 3 weeks back (about two modules)
  backCards: 2,         // up to this many cards from those topics
  missedCards: 2        // up to this many cards the student missed before
  // The rest of the round comes from this week's topics.
};

// ============================================================================
// Week math and the saved list of missed cards (kept in this browser only).
// ============================================================================

var MISSED_KEY = "drill-game-missed-v1";
var MISSED_LIMIT = 40;   // oldest misses drop off after this many
var DAY_MS = 24 * 60 * 60 * 1000;

function localDate(text) {
  var parts = text.split("-");
  return new Date(+parts[0], +parts[1] - 1, +parts[2]);
}

function breakDaysBefore(day) {
  var days = 0;
  SEMESTER.breaks.forEach(function (b) {
    var from = localDate(b.from), to = localDate(b.to);
    if (day > to) days += Math.round((to - from) / DAY_MS) + 1;
  });
  return days;
}

function breakContaining(day) {
  return SEMESTER.breaks.filter(function (b) {
    return day >= localDate(b.from) && day <= localDate(b.to);
  })[0];
}

// The teaching week for a date: 0 before the semester, past SEMESTER.weeks after it.
// During a break it stays on the last week before the break.
function weekOn(date) {
  var day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  var start = localDate(SEMESTER.firstDay);
  if (day < start) return 0;
  var inBreak = breakContaining(day);
  if (inBreak) day = new Date(localDate(inBreak.from).getTime() - DAY_MS);
  var teachingDays = Math.round((day - start) / DAY_MS) - breakDaysBefore(day);
  return Math.floor(teachingDays / 7) + 1;
}

// A ?week=5 in the address picks the week by hand, to try the game before or
// outside the semester.
function currentWeek() {
  var match = /[?&]week=(\d+)/.exec(window.location.search);
  return match ? +match[1] : weekOn(new Date());
}

// The decks in DECK_WEEKS that exist.
function weekDeckIds() {
  return Object.keys(DECK_WEEKS).filter(function (id) {
    return DECKS.some(function (deck) { return deck.id === id; });
  });
}

// This week's decks: the ones with the latest week that has already started.
function thisWeeksDeckIds(week) {
  var latest = 0;
  weekDeckIds().forEach(function (id) {
    if (DECK_WEEKS[id] <= week && DECK_WEEKS[id] > latest) latest = DECK_WEEKS[id];
  });
  return weekDeckIds().filter(function (id) {
    return latest > 0 && DECK_WEEKS[id] === latest;
  });
}

function reviewDeckIds(week, skip) {
  return weekDeckIds().filter(function (id) {
    var back = week - DECK_WEEKS[id];
    return back >= WEEK_MIX.backFrom && back <= WEEK_MIX.backTo && skip.indexOf(id) === -1;
  });
}

function loadMissed() {
  try {
    return JSON.parse(window.localStorage.getItem(MISSED_KEY)) || [];
  } catch (e) {
    return [];   // storage off or unreadable: start empty
  }
}

function saveMissed(list) {
  try {
    window.localStorage.setItem(MISSED_KEY, JSON.stringify(list.slice(-MISSED_LIMIT)));
  } catch (e) {
    // Storage off (some private windows): the round still works, it just won't remember.
  }
}

function missKey(deckId, card) {
  return deckId + "\n" + card.code;
}

// After each answer: a miss goes on the list, a right answer takes the card off.
function rememberResult(deckId, card, right) {
  var key = missKey(deckId, card);
  var list = loadMissed().filter(function (m) { return missKey(m.deck, m.card) !== key; });
  if (!right) {
    var saved = {};
    ["code", "answer", "why", "fix", "left", "right"].forEach(function (field) {
      if (card[field] !== undefined) saved[field] = card[field];
    });
    list.push({ deck: deckId, card: saved });
  }
  saveMissed(list);
}
