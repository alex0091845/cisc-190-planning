# Java quick drills (prototype)

**Draft.** A quick two-sided drill game for CISC 190. Students see a short Java snippet and pick one of two sides with the arrow keys (or A and D) or a click. Each topic is a deck, so students can focus on one idea at a time or mix topics.

## How to open it

- **On your computer:** open `index.html` in any browser. It's plain HTML, CSS and JavaScript, with no build step and nothing to install.
- **On the web:** the folder works as-is on any static host. With GitHub Pages turned on for this repo, it would be at `/drill-game/` on the Pages site. Pages is not turned on. Pages on a private repo needs GitHub Pro or another paid plan, so a small public repo just for the game may be simpler.

## How a round works

1. Pick one or more topics.
2. A round is 8 cards, drawn from the hand-written cards plus 10 fresh random cards per topic.
3. After every answer, the picked side turns green (with a small pop) or red (with a shake), and the code on the card turns into the **correct code**, with the part that changed in green. For example, `mountain.growDoor();` becomes `String grownDoor = mountain.growDoor();`, and a blank fills in with `public` or `private`. The one-line reason shows too.
4. A right answer moves on by itself after 1.6 seconds (a bar empties; Space skips the wait). A miss also outlines the right side and waits for Next (Space or Enter), which unlocks after 0.7 seconds. So a miss costs more time than a slow answer, without any points.
5. At the end, the round lists every card with a ✓ or ✗, what the student picked, the correct code and the reason. Misses start open, a filter shows only them, and a button practices just those.

There are no points and no timer. The code is syntax highlighted (`highlight.js`), in colors close to a dark editor theme.

## Decks so far

| Deck | Question | Sides | Cards |
|---|---|---|---|
| Return values | You call this method. Should you store the result in a variable? | Store it / Don't store it | 12 hand-written + random |
| Public or private | Which keyword goes in the blank? (Follow the convention.) | public / private | 8 hand-written + random |
| Class name or not | What is the highlighted name? | Class name / Variable or method name | all random |

Rules the decks use:
- **Return values:** a non-void method gives a value back, so store it (or it's lost). A void method gives nothing back, so there's nothing to store. Several hand-written cards mix printing and returning on purpose.
- **Public or private:** the deck teaches the convention (Alex's decision, Dec 20). public if another class (Main) uses it, private if only its own class does. public would also compile in that second case, but it counts as wrong, and the reason after a miss says so. Fields are always private (Alex's decision, Dec 20): no card has Main use a field directly, so `public` is only ever the answer for methods and constructors.
- **Class name or not:** classes start with a capital letter (including Java's own, like String, Math and System); variables and methods start with a small one. The reasons also point to where the name sits, like before a variable name, after `new`, or before `( )`.

## Random cards (Mad Libs style)

`generator.js` builds random methods from parts:
- public or private
- static or not
- a return type: void, int, double, float, boolean, String or char
- a name like `feedDragon` or `countCoin`, from a word list of 60 nouns and 30 verbs

Each body is a `// code goes here` comment, then a return of a random value of the right type (`return 42;`, `return "taco";`, `return true;`). A void method has no return.

- **Return values:** the method and its call sit in the same class, so every mix of public, private, static and non-static compiles. Only the return type decides the answer, and the reason after a miss says so.
- **Public or private:** half the time Main calls the method (answer: public), and half the time only another method in the same class calls it (answer: private). That keeps the same convention as the hand-written cards.
- **Class name or not:** a line like `Robot robot = new Robot();` or `System.out.println(cat);` with one name highlighted.

## Checking the decks

Run `node check.js` in this folder (needs Node and a JDK). It lints every card against `STYLE.md` and compiles 300 random cards per deck: every correct code must compile, storing a void method's result must fail, and making a method private must fail wherever Main calls it. Last run (Dec 20): about 1,100 compiles, 0 errors, 0 warnings, with JDK 23.

## Files

- `index.html`: the page
- `style.css`: the look
- `decks.js`: the hand-written cards. To add a topic, add a deck with a question, two side labels and cards.
- `highlight.js`: the Java syntax highlighter, and the card markers (`____`, `[[name]]`, `{{changed part}}`)
- `generator.js`: the word lists and the random card builders. Add words to `WORDS` to get more names.
- `game.js`: the engine (topic picker, rounds, feedback, end-of-round review, keyboard and clicks)
- `check.js`: the deck checker (lint and compile)
- `STYLE.md`: the house style for cards and code
- `TOPICS.md`: 22 more topics, written as a brief for agents that build decks. Each build ends with `node check.js` and a review by the `deck-reviewer` agent (`.claude/agents/deck-reviewer.md`).

## Open

- Are 8 cards the right round length?
- Which topics come next? See `TOPICS.md`.
- Mastery levels per topic: which names, and what earns each level.
- Is 1.6 seconds the right pause after a right answer?
- Should random cards also mix in fields (variables) and parameters, or stay with methods only?
- Where to host it for students (GitHub Pages on a public repo, Canvas, or the college's site).
