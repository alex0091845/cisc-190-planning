# Drill game style guide

The house style for everything in `drill-game/`. Deck builders follow it, and the reviewer (`.claude/agents/deck-reviewer.md`) checks against it. `node check.js` tests the rules marked **[checked]**. A person or the reviewer judges the rest.

The bar: a CISC 190 instructor could have written it by hand on a good day. Plain, consistent, nothing clever.

## Java on the cards

Students read this Java in their first semester, often in the first weeks. Every snippet is a model of how Java should look.

- **Textbook layout.** 4-space indents **[checked]**, `{` at the end of the line **[checked]**, one statement per line, a space after `if`, `for` and `while` and around operators (`i < 10`, `x = 5`).
- **Fits the card.** At most 72 characters a line **[checked]**. At most about 20 lines: cut what the question doesn't need.
- **Java naming.** Classes in PascalCase **[checked]**, variables and methods in camelCase **[checked]**, constants in UPPER_CASE.
- **Names that say what they hold.** `dog`, `total`, `firstLetter`, not `d`, `t`, `fl`. One-letter names only where Java programmers really use them: `i` and `j` as loop counters, `n`, `x`, `a`, `b`, `s` as parameters of tiny math or text methods **[checked]**.
- **Plain, friendly nouns.** Dogs, pizzas, rockets, scores. Nothing violent, political, romantic or brand-named, and no real people.
- **Only what the course has taught by then.** No lambdas, streams, `var`, ternaries, generics beyond `ArrayList<String>`, or `final` unless the topic is about it. If the topic's entry in TOPICS.md lists what's allowed, that list wins.
- **One idea per card.** Everything in the snippet serves the question. A trap is fine when it is the lesson (a method that prints *and* returns), not as noise.
- **Comments as signposts only:** `// Dog.java`, `// In Main's main method:`, `// You call:`. They say where code lives, never the answer.
- **Fields are private.** Every field on every card is `private`, and other classes reach it through public methods (getters, setters, others). No card has Main read or write a field directly, even as a trap. If a deck ever asks why fields should be private, that deck is the one exception.
- **It compiles,** unless compiling is the question. The correct code (the fix) always compiles **[checked for random cards]**.

## Card text

- **question:** one short line a student can answer at a glance. Same wording for every card in a deck, except where the deck's `questionFor` names something in the card (the return-values deck names the call, like "You call square(5).").
- **Side labels:** 1 to 3 words each (`Store it`, `public`, `Class name`). Both sides have the same shape.
- **why:** one or two short sentences, at most 160 characters, ending in a full stop **[checked]**. It names the clue in the code ("Main calls bark()") and then the rule ("so it has to be public"). Written to a student, in plain words: "gives back" before "returns" the first time, no "simply" or "obviously". It reads well whether the student got it right or wrong.
- **fix:** the card's code made correct, with `{{ }}` around exactly what changed **[checked]**. When the answer is "leave it as it is", add a short `{{// comment}}` saying why (`{{// void: nothing to store}}`).

## JavaScript (decks.js, generator.js, game.js, check.js)

The code itself has to be readable by the next person, maybe Alex, maybe a student who opens it out of curiosity. Match the files that are already here:

- **Plain scripts.** `var` and `function`, no modules, no build step, no libraries. The page must work when opened straight from a file.
- **One generator per deck,** named `generate<Topic>Card`, hooked up at the bottom of `generator.js` next to the others. Shared helpers (`pick`, `cap`, `chance`, `noun`, `randomMethod`, `randomValue`, `WORDS`) are reused, not copied.
- **Short functions with names in words.** If a function needs a comment to say *what* it does, rename it. Comments say *why* or give the rule, like `// public would also compile, but the convention is private.`
- **Templates as data.** When a generator has several card shapes, write them as a list of small functions, like `templates` in `generateNameCard`, not as one long if-else chain.
- **Every generated card carries the same fields as a hand-written card** (`code`, `answer`, `why`, `fix`), plus `generated: true` and whatever `check.js` needs to compile it.
- **No dead code,** no commented-out code, no `console.log` left in.
