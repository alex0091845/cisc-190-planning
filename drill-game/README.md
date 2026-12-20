# Java quick drills (prototype)

**Draft.** A quick two-sided drill game for CISC 190. Students see a short Java snippet and pick one of two sides with the arrow keys (or A and D) or a click. Each topic is a deck, so students can focus on one idea at a time or mix topics.

## How to open it

- **On your computer:** open `index.html` in any browser. It's plain HTML, CSS and JavaScript, with no build step and nothing to install.
- **On the web:** the folder works as-is on any static host. With GitHub Pages turned on for this repo, it would be at `/drill-game/` on the Pages site. Pages is not turned on. Pages on a private repo needs GitHub Pro or another paid plan, so a small public repo just for the game may be simpler.

## How a round works

1. Pick one or more topics.
2. A round is 8 cards (fewer if the topics have fewer cards).
3. A right answer goes straight to the next card.
4. A miss shows the right side and a one-line reason, then waits for Next (Space or Enter). So a miss costs more time than a slow answer, without any points.
5. At the end, the round lists the missed cards, with an option to practice just those.

There are no points and no timer.

## Decks so far

| Deck | Question | Sides |
|---|---|---|
| Return values | You call this method. Should you store the result in a variable? | Store it / Don't store it |
| Public or private | Which keyword goes in the blank? | public / private |

Rules the decks use:
- **Return values:** a non-void method gives a value back, so store it (or it's lost). A void method gives nothing back, so there's nothing to store. Several cards mix printing and returning on purpose.
- **Public or private:** public if another class (Main) uses it, private if only its own class does. That second half is the usual convention, not a compiler rule: public would also compile there.

Every snippet was compiled with Java 21 to check its answer: "store" compiles for every non-void card and fails for every void card, and for public/private, the correct keyword compiles and private fails wherever Main uses the member.

## Files

- `index.html`: the page
- `style.css`: the look
- `decks.js`: all cards. To add a topic, add a deck with a question, two side labels and cards.
- `game.js`: the engine (topic picker, rounds, keyboard and clicks)

## Open

- Are 8 cards the right round length?
- Should the public/private deck teach the convention (private when only the class uses it), or only what compiles?
- Which topics come next? Each deck needs a question with exactly two sides.
- Where to host it for students (GitHub Pages on a public repo, Canvas, or the college's site).
