# Java quick drills (prototype)

**Draft.** A quick two-sided drill game for CISC 190. Students see a short Java snippet and pick one of two sides with the arrow keys (or A and D) or a click. Each topic is a deck, so students can focus on one idea at a time or mix topics.

## How to open it

- **On your computer:** open `index.html` in any browser. It's plain HTML, CSS and JavaScript, with no build step and nothing to install.
- **On the web:** the folder works as-is on any static host. With GitHub Pages turned on for this repo, it would be at `/drill-game/` on the Pages site. Pages is not turned on. Pages on a private repo needs GitHub Pro or another paid plan, so a small public repo just for the game may be simpler.

## How a round works

1. Pick one or more topics.
2. A round is 8 cards, drawn from the hand-written cards plus 10 fresh random cards per topic.
3. A right answer goes straight to the next card.
4. A miss shows the right side and a one-line reason, then waits for Next (Space or Enter). So a miss costs more time than a slow answer, without any points.
5. At the end, the round lists the missed cards, with an option to practice just those.

There are no points and no timer.

## Decks so far

| Deck | Question | Sides | Cards |
|---|---|---|---|
| Return values | You call this method. Should you store the result in a variable? | Store it / Don't store it | 12 hand-written + random |
| Public or private | Which keyword goes in the blank? | public / private | 8 hand-written + random |
| Class name or not | What is the highlighted name? | Class name / Variable or method name | all random |

Rules the decks use:
- **Return values:** a non-void method gives a value back, so store it (or it's lost). A void method gives nothing back, so there's nothing to store. Several hand-written cards mix printing and returning on purpose.
- **Public or private:** public if another class (Main) uses it, private if only its own class does. That second half is the usual convention, not a compiler rule: public would also compile there.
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

The generated cards were checked by compiling 900 of them with Java 21: every correct answer compiles; storing a void method's result fails; and making a method private fails wherever Main calls it.

## Files

- `index.html`: the page
- `style.css`: the look
- `decks.js`: the hand-written cards. To add a topic, add a deck with a question, two side labels and cards.
- `generator.js`: the word lists and the random card builders. Add words to `WORDS` to get more names.
- `game.js`: the engine (topic picker, rounds, keyboard and clicks)

## Open

- Are 8 cards the right round length?
- Should the public/private deck teach the convention (private when only the class uses it), or only what compiles?
- Which topics come next? Each deck needs a question with exactly two sides.
- Should random cards also mix in fields (variables) and parameters, or stay with methods only?
- Where to host it for students (GitHub Pages on a public repo, Canvas, or the college's site).
