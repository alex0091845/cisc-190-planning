# Java quick drills (prototype)

**Draft.** A quick two-sided drill game for CISC 190. Students see a short Java snippet and pick one of two sides with the arrow keys (or A and D) or a click. Each topic is a deck, so students can focus on one idea at a time or mix topics.

## How to open it

- **On your computer:** open `index.html` in any browser. It's plain HTML, CSS and JavaScript, with no build step and nothing to install.
- **On the web:** https://alex0091845.github.io/cisc-190-planning/drill-game/ (GitHub Pages; it updates a minute or two after each push).

## This week's round (spaced review)

The picker opens with **Start this week's round**. The game works out the teaching week from the semester dates in `schedule.js`, then builds an 8-card round from:

- **Cards missed before:** up to 2, from a list the game keeps in the student's browser. A miss in any round goes on the list; getting that card right later takes it off. The list keeps the last 40.
- **Review:** up to 2 from topics taught 2 to 3 weeks back (about two modules).
- **This week:** the rest, from the topic taught most recently.

Picking topics by hand still works below it, for free practice.

To try a week before the semester starts, add `?week=5` to the address (for example `index.html?week=5`). Before Feb 1 without it, the page says when the semester starts and offers only free practice.

The missed list lives in the browser's local storage, so it stays on that computer and browser only, and clearing browsing data empties it. If a browser blocks storage for a page opened from a file, the game still runs; it just won't remember misses.

### Semester config (top of `schedule.js`)

- **Dates:** SDCCD's Spring 2027 primary session, Monday Feb 1 to May 29, 16 teaching weeks, with spring break (Mar 29 to Apr 2) skipped. During the break, the game stays on week 8.
- **Which week each deck belongs to: a guess.** Nothing in this repo says yet when each topic is taught, so `DECK_WEEKS` follows the order of `TOPICS.md`: values and types in weeks 2 and 3, decisions and loops in 4 and 5, methods in 6 and 7, Strings and arrays in 8, classes and objects in 9 and 10, and compile or crash in 11. Each deck is one line there, so moving a unit (for example classes first) means changing those numbers and nothing else. Decks that lean on another topic are listed under the deck table.
- **The mix:** `WEEK_MIX` sets how many review and missed cards a round gets, and how many weeks back counts as review.

## How a round works

1. Pick one or more topics, or start this week's round.
2. A preview page comes first: for each topic in the round, its question, which block is which answer (in the same colors), and what to look at. Space or Start begins.
3. A round is 8 cards, drawn from the hand-written cards plus 10 fresh random cards per topic.
4. The two choices are big color blocks side by side, blue on the left and amber on the right, each about a third of the screen tall, so they're easy to tap on a phone. After every answer, the picked block turns green (with a small pop) or red (with a shake); after a miss, the right block turns green with a dashed outline, and the code on the card turns into the **correct code**, with the part that changed in green. For example, `mountain.growDoor();` becomes `String grownDoor = mountain.growDoor();`, and a blank fills in with `public` or `private`. The one-line reason shows too. A yellow box marks where to look next time: the return type in the method header, every place the member is used (for public or private), or the highlighted name. A line under the reason says the same in words, and the end-of-round review keeps the boxes.
5. A right answer moves on by itself after 1.6 seconds (a bar empties; Space skips the wait). A miss also outlines the right side and waits for Next (Space or Enter), which unlocks after 0.7 seconds. So a miss costs more time than a slow answer, without any points.
6. At the end, the round lists every card with a ✓ or ✗, what the student picked, the correct code and the reason. Misses start open, a filter shows only them, and a button practices just those.

There are no points and no timer. The code is syntax highlighted (`highlight.js`), in colors close to a dark editor theme.

## Decks so far

28 decks. Every deck also makes random cards. "Per card" sides means each card has its own two answers.

| Deck | Question | Sides | Hand-written cards | Week |
|---|---|---|---|---|
| Class name or not | What is the highlighted name? | Class name / Variable or method name | all random | 2 |
| Will it fit? | Does this line compile? | Compiles / Doesn't compile | 10 | 2 |
| char or String? | Which type goes in the blank? | char / String | 8 | 2 |
| Predict the output | What does this code print? | per card | 12 | 3 |
| Integer division | What does this print? | per card | 8 | 3 |
| Needs a cast? | Does the last line need a cast? | Needs a cast / Fine as it is | 8 | 3 |
| = or ==? | Which goes in the blank? | = / == | 8 | 4 |
| True or false? | Does this print true or false? | true / false | 8 | 4 |
| Which branch runs? | What does this print? | per card | 8 | 4 |
| == or .equals()? | How should you compare these? (Follow the convention.) | == / .equals() | 8 | 5 |
| How many times? | How many times does the loop body run? | per card | 8 | 5 |
| Does it stop? | Does this loop ever stop? | Stops / Runs forever | 8 | 5 |
| Problem to tool | Which tool fits this problem? | per card | 10 | 6 |
| Printing or returning | Does this method print its result or return it? | Prints it / Returns it | 10 | 6 |
| Parameter or argument? | What is the highlighted name? | Parameter / Argument | 8 | 6 |
| Return values | You call the highlighted method. Should you store the result in a variable? | Store it / Don't store it | 12 | 7 |
| Does it change? | After the call, what does main print? | per card | 6 | 7 |
| Static or not? | How do you call this method from Main? | ClassName.method() / object.method() | 7 | 7 |
| Does the String change? | After the second line, has word changed? | Changed / Not changed | 8 | 8 |
| length or length()? | Which goes in the blank? | .length / .length() | 7 | 8 |
| Works or crashes? | Does the last line work or crash? | Works / Crashes | 7 | 8 |
| Primitive or object? | Is the type on this line a primitive or an object type? | Primitive / Object (reference) | 9 | 8 |
| Public or private | Which keyword goes in the blank? (Follow the convention.) | public / private | 8 | 9 |
| Constructor or method? | Is the highlighted name a constructor or a method? | Constructor / Method | 8 | 9 |
| Field or local? | Is the highlighted variable a field or a local variable? | Field / Local variable | 8 | 9 |
| Needs this.? | Does the highlighted line need this.? | Needs this. / Fine as it is | 7 | 10 |
| Getter or setter? | Is the highlighted method a getter or a setter? | Getter / Setter | 7 | 10 |
| Compile or crash? | When does this code go wrong? | Won't compile / Crashes when run | 8 | 11 |

The weeks are guesses (see above). The rule each deck teaches is in `TOPICS.md`.

Decks that lean on another topic, so moving them earlier needs care:
- **Which branch runs?** and **== or .equals()?** use if statements.
- **How many times?** and **Does it stop?** use while and for loops.
- **Problem to tool** uses ifs, loops and methods in its answers.
- **Return values**, **Printing or returning**, **Parameter or argument?**, **Does it change?** and **Static or not?** use methods; **Does it change?** also has two array cards.
- **Public or private**, **Class name or not**, **Static or not?** and the four class decks (constructor, field or local, needs this, getter or setter) use classes and `new`.
- **Integer division** and **Needs a cast?** use casts; **Works or crashes?** uses arrays and charAt.
- **Compile or crash?** draws on types, arrays, Strings, null and parseInt, so it stays last.

Rules the decks use:
- **Return values:** a non-void method gives a value back, so store it (or it's lost). A void method gives nothing back, so there's nothing to store. Several hand-written cards mix printing and returning on purpose.
- **Public or private:** the deck teaches the convention (Alex's decision, Dec 20). public if another class (Main) uses it, private if only its own class does. public would also compile in that second case, but it counts as wrong, and the reason after a miss says so. Fields are always private (Alex's decision, Dec 20): no card has Main use a field directly, so `public` is only ever the answer for methods and constructors.
- **Class name or not:** classes start with a capital letter (including Java's own, like String, Math and System); variables and methods start with a small one. The reasons also point to where the name sits, like before a variable name, after `new`, or before `( )`.

Rules the newer decks use:
- **Problem to tool:** the problem is a comment, and its hint words decide: repeating (times, every, until) means a loop, only when means an if, a value to remember is a variable, steps to reuse are a method. The box goes on the hint words, and the correct code is a short solution.
- **Printing or returning:** each method either prints its result (void) or returns it, never both. The box goes on every println or return. Random method names leave out print and show, so the name doesn't give the answer away.
- **Predict the output:** int division, %, joining text with +, ++, an unstored String method, copying a variable, and an if/else chain. The box goes on the expression to look at.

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

Run `node check.js` in this folder (needs Node and a JDK). It lints every card against `STYLE.md` and compiles 300 random cards per deck: every correct code must compile, storing a void method's result must fail, and making a method private must fail wherever Main calls it. For problem to tool, printing or returning, and predict the output, the hand-written cards compile too, and every predict card also runs: it must print the right side and not the other. Decks in `decks/` say what to check in their own `checks(card)`: code that must compile, code that must not, or code to run and the output (or the crash) it must give. Last run (Dec 22): about 4,500 compiles and 1,560 runs, 0 errors, 0 warnings, with JDK 23.

## Files

- `index.html`: the page. Its `?v=` tags on the scripts and stylesheet make browsers load fresh copies after an update: change the value whenever any file changes, or GitHub Pages visitors can get old files for up to 10 minutes.
- `style.css`: the look
- `decks.js`: the first six decks and the shared helpers (boxes, notes, markers)
- `decks/`: one file per newer deck, each with its cards, random cards and checks. Add a new file to `index.html` before `schedule.js`.
- `highlight.js`: the Java syntax highlighter, and the card markers (`____`, `[[name]]`, `{{changed part}}`)
- `generator.js`: the word lists and the random card builders. Add words to `WORDS` to get more names.
- `game.js`: the engine (topic picker, this week's round, rounds, feedback, end-of-round review, keyboard and clicks)
- `schedule.js`: the semester config (dates, which week each deck belongs to, the round mix), the week math and the saved missed cards
- `check.js`: the deck checker (lint and compile)
- `STYLE.md`: the house style for cards and code
- `TOPICS.md`: the 22 topics behind the newer decks, written as a brief for agents that build decks. Each build ends with `node check.js` and a review by the `deck-reviewer` agent (`.claude/agents/deck-reviewer.md`).

## Open

- Which week is each deck taught? `DECK_WEEKS` in `schedule.js` is a guess.
- Should a student be able to see or clear their saved missed cards?
- Are 8 cards the right round length?
- Mastery levels per topic: which names, and what earns each level.
- Is 1.6 seconds the right pause after a right answer?
- Should random cards also mix in fields (variables) and parameters, or stay with methods only?
- Where to host it for students (GitHub Pages on a public repo, Canvas, or the college's site).
