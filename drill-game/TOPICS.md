# Drill topics: the build list

**Draft: Alex picks which topics get built and in what order.**

Each topic below is one deck for the Java drill game: one question, two sides, many short cards. This file is the brief for an agent building a deck. Build one topic per agent.

## Building a deck

1. Read `STYLE.md` (the house style), then `decks.js`, `generator.js` and `check.js` to see how the three existing decks are built. Your deck follows the same pattern.
2. Add the deck to `DECKS` in `decks.js`: `id`, `name`, `question`, `left`, `right`, and 8 to 12 hand-written `cards`. Hand-written cards cover the topic's **traps**; random cards give volume. Give every card a `fix`, or give the deck a `fix(card)` function, as the return-values and public-or-private decks do. When the sides differ from card to card, give each card its own `left` and `right`.
3. Add `generate<Topic>Card` to `generator.js` and hook it up at the bottom of the file. Use the shared helpers and `WORDS`; add words there if you need them.
4. Add your deck to the compile section of `check.js`. Its **Check** line below says what must compile and what must fail. If a topic needs the program *run* (its output or a crash), add a run step that compiles once and runs each card with `java`, and compare the output.
5. Run `node check.js` until it reports 0 errors and 0 warnings.
6. Get a review from the `deck-reviewer` agent. Fix every finding, rerun `node check.js`, and ask for another review, until the reviewer says PASS.
7. Add a row to the deck table in `README.md`, then report back: the deck, how many hand-written cards there are, what the generator varies, and anything you were unsure about (an unclear answer or a convention call). Alex decides those; leave them in your report, not in the code.

Done means: `node check.js` is clean, the reviewer says PASS, and the README lists the deck.

## The topics

Course order, roughly. Each entry gives the question, the two sides, the rule the deck teaches, one example card with its fix, the traps the hand-written cards must cover, and how `check.js` checks it. **Java allowed** limits the snippets to what students have seen by then.

### Done

All 22 topics below are built (Dec 22), plus these six that came first:

| id | Deck |
|---|---|
| `return` | Return values: store the result or not |
| `access` | Public or private (the convention) |
| `names` | Class name, or variable or method name |
| `tool` | Problem to tool: if or loop, variable or method |
| `print-return` | Printing or returning |
| `predict` | Predict the output (covers parts of topics 3, 7 and 10 below) |

The 22 live in `decks/`, one file each, named by id. Their weeks are in `DECK_WEEKS` in `schedule.js` (guessed).

### Unit 1: values and types

**1. Will it fit?** (`fits`)
- Question: Does this line compile? · Sides: `Compiles` / `Doesn't compile`
- Rule: a value fits a variable when the types match, or when Java can widen it safely (int into double, char into int). Narrowing (double into int) needs a cast.
- Example: `int slices = 8.5;` → `Doesn't compile`; fix `{{double}} slices = 8.5;`
- Traps: `double price = 5;` (compiles), `char letter = "a";`, `String word = 'a';`, `int count = "3";`, `boolean done = 0;`, `float weight = 2.5;` (needs `f`), `long big = 5;`.
- Java allowed: primitives, String, literals.
- Check: the fix compiles; the original fails when the answer is `Doesn't compile` and compiles when it's `Compiles`.

**2. char or String?** (`quotes`)
- Question: What type is this value? · Sides: `char` / `String`
- Rule: single quotes hold exactly one char; double quotes make a String, even for one letter or none.
- Example: `"a"` → `String`; fix `{{String}} letter = "a";`
- Traps: `""`, `" "`, `'7'`, `"7"`, `'\n'`, `"A"`.
- Check: the fix compiles; putting the value in the other type fails.

**3. Integer division** (`divide`)
- Question: What does this print? · Sides: per card, the right value and the classic wrong one (`3` / `3.5`)
- Rule: int / int drops the decimal part. If either side is a double, the result is a double.
- Example: `System.out.println(7 / 2);` → `3`; fix adds `{{// int / int: the .5 is dropped}}`
- Traps: `7 / 2.0`, `7.0 / 2`, `(double) 7 / 2` vs `(double) (7 / 2)`, `1 / 3`, `10 % 3` mixed in, storing `7 / 2` in a double (`3.0`).
- Check: run it; the printed output matches the right side and not the wrong side.

**4. Needs a cast?** (`cast`)
- Question: Does this line need a cast? · Sides: `Needs a cast` / `Fine as it is`
- Rule: going to a smaller or less precise type (double to int, int to char) needs `(type)`; going wider doesn't.
- Example: `int whole = 4.9;` → `Needs a cast`; fix `int whole = {{(int)}} 4.9;`
- Traps: `double d = 7;`, `int code = 'A';` (fine), `char c = 66;` (a literal that fits: fine), `char c = number;` (needs a cast), mention in a why that `(int) 4.9` is 4, not 5.
- Check: the fix compiles; the original fails when the answer is `Needs a cast`.

### Unit 2: decisions and loops

**5. = or ==?** (`equals-sign`)
- Question: Which goes in the blank? · Sides: `=` / `==`
- Rule: `=` stores a value; `==` asks whether two values are the same.
- Example: `if (score ____ 10) {` → `==`; fix `if (score {{==}} 10) {`
- Traps: `boolean won = (score ____ 10);` (`==`), `count ____ count + 1;` (`=`), a for-loop header.
- Check: the fix compiles; the other symbol fails (or, for `if (done = true)`, compiles but is still wrong; keep those cards out of the generator).

**6. == or .equals() for text?** (`string-equals`)
- Question: How should you compare these? · Sides: `==` / `.equals()`
- Rule: compare Strings (and other objects) with `.equals()`; compare primitives with `==`.
- Example: `if (name ____ "Ana")` → `.equals()`; fix `if (name{{.equals("Ana")}})`
- Traps: `char` compared with `==` (right), `int` with `==`, two Strings that happen to work with `==` (still `.equals()`), `answer.equals("yes")`.
- Check: the fix compiles. A convention deck: explain in the why that `==` compiles but checks something else.

**7. True or false?** (`logic`)
- Question: Is this condition true or false? · Sides: `true` / `false`
- Rule: `&&` needs both sides true; `||` needs at least one; `!` flips.
- Example: `int age = 15;` then `age >= 13 && age < 18` → `true`; fix adds `{{// 15 >= 13 is true, 15 < 18 is true}}`
- Traps: `!(a && b)`, `x > 5 || x < 2` with x in the gap, `==` against `!=`, a range check written backwards.
- Check: run it; print the condition and compare.

**8. How many times?** (`loop-count`)
- Question: How many times does the body run? · Sides: per card, the right count and the off-by-one count (`5` / `6`)
- Rule: count from the start value to the last value that still passes the test; `<` stops before the end, `<=` includes it.
- Example: `for (int i = 0; i < 5; i++)` → `5`; fix adds `{{// i = 0, 1, 2, 3, 4}}`
- Traps: starting at 1, `<=`, counting down, `i += 2`, a while loop that changes its variable at the end of the body.
- Check: run it with a counter; compare.

**9. Does it stop?** (`stops`)
- Question: Does this loop ever stop? · Sides: `Stops` / `Runs forever`
- Rule: the loop's variable has to move toward making the test false.
- Example: `while (lives > 0) { System.out.println(lives); }` → `Runs forever`; fix adds `{{lives--;}}`
- Traps: `i--` in a loop that counts up, a forgotten update in a while loop, `i != 10` with `i += 3`, the update inside an if.
- Check: run it with a time limit (about 2 s) and an iteration guard; `Stops` cards must finish.

**10. Which branch runs?** (`branch`)
- Question: Which line prints? · Sides: per card, two of the printed lines
- Rule: an if/else-if chain runs only the first branch whose test is true.
- Example: `score = 85` with `>= 70` before `>= 80` → `"C"`, not `"B"`; fix reorders the tests with `{{ }}`.
- Traps: tests in the wrong order, `if` / `if` instead of `if` / `else if` (both print: make that card's sides "Only B" / "C and B"), `else` attached to the nearest `if`.
- Check: run it; compare the output.

### Unit 3: methods

**11. Parameter or argument?** (`param-arg`)
- Question: What is the highlighted name? · Sides: `Parameter` / `Argument`
- Rule: a parameter is the variable in the method's header; an argument is the value you pass in the call.
- Example: `public static int square(int [[side]])` → `Parameter`
- Traps: the same name used for both, a literal as the argument, an expression like `width * 2` as the argument.
- Check: compile with the [[ ]] taken out. The fix appends `{{// side is a parameter}}`, like the names deck.

**12. Does the caller's variable change?** (`pass-value`)
- Question: After the call, what does main print? · Sides: per card, the old and the new value
- Rule: Java passes a copy of the value. Changing an int or a String parameter doesn't touch the caller's variable; changing what's inside an array or object does.
- Example: `addOne(count)` where `addOne` does `n = n + 1;` → the old value; fix: `count = addOne(count);` with addOne returning
- Traps: int, String (`word = word + "!"`), an array element, a whole new array assigned to the parameter.
- Check: run it; compare.
- Java allowed: needs arrays for the last traps; split those into a later card set if arrays come later.

**13. Static or not?** (`static-call`)
- Question: How do you call this method? · Sides: `ClassName.method()` / `object.method()`
- Rule: a static method belongs to the class; call it on the class name. A non-static one needs an object.
- Example: `public static double area(double r)` in `Circle` → `ClassName.method()`; fix `{{Circle.}}area(2.0);`
- Traps: `Math.sqrt`, `Integer.parseInt`, `scanner.nextInt()`, `word.length()`, a static method called from inside its own class.
- Check: the fix compiles; calling a non-static method on the class name fails.

### Unit 4: Strings and arrays

**14. Does the String change?** (`immutable`)
- Question: After this line, has word changed? · Sides: `Changed` / `Not changed`
- Rule: String methods give back a new String; the old one never changes. Assign the result to change the variable.
- Example: `word.toUpperCase();` → `Not changed`; fix `{{word = }}word.toUpperCase();`
- Traps: `word = word.trim();` (changed), `word.replace("a", "o");`, `word + "!";` on its own line (doesn't compile: drop it or make that the lesson), `word += "!";` (changed).
- Check: run it; print word.

**15. length or length()?** (`length`)
- Question: Which goes in the blank? · Sides: `.length` / `.length()`
- Rule: an array's `length` is a field (no parentheses); a String's `length()` is a method.
- Example: `int n = scores____;` (scores is an `int[]`) → `.length`
- Traps: `args.length`, `name.length()`, an array of Strings (`names.length` vs `names[0].length()`).
- Check: the fix compiles; the other one fails. (Add `.size()` when ArrayList is taught, as its own deck.)

**16. Works or crashes?** (`index`)
- Question: Does this line work or crash? · Sides: `Works` / `Crashes`
- Rule: indexes go from 0 to length - 1, for arrays and for `charAt`.
- Example: `int last = scores[scores.length];` → `Crashes`; fix `scores[scores.length {{- 1}}]`
- Traps: `[0]`, `[length - 1]`, `charAt(word.length())`, `i <= arr.length` in a loop, an empty array.
- Check: run it; a `Crashes` card must throw `ArrayIndexOutOfBoundsException` or `StringIndexOutOfBoundsException`, and a `Works` card must not.

**17. Primitive or object?** (`primitive`)
- Question: What kind of type is this? · Sides: `Primitive` / `Object (reference)`
- Rule: the 8 primitives are lowercase (`int`, `double`, `boolean`, `char`, ...). Everything else, including `String` and every array, is an object type.
- Example: `int[]` → `Object (reference)`
- Traps: `String`, `int[]`, `char`, `Dog`, `double`, `boolean[]`.
- Check: no compile step; lint only.

### Unit 5: classes and objects

**18. Constructor or method?** (`constructor`)
- Question: What is the highlighted line? · Sides: `Constructor` / `Method`
- Rule: a constructor has the class's name and no return type, not even void.
- Example: `public [[Dog]](String name) {` → `Constructor`
- Traps: `public void Dog()` (a method with a bad name: compiles, and the why says so), a method named `makeDog`, a constructor with no parameters.
- Check: compile with [[ ]] taken out.

**19. Field or local variable?** (`field-local`)
- Question: What is the highlighted variable? · Sides: `Field` / `Local variable`
- Rule: fields are declared in the class, outside every method, and last as long as the object. Locals live inside one method.
- Traps: a parameter (count it as local, and say so in the why), a loop counter, a local that shadows a field.
- Check: compile.

**20. Needs this.?** (`this`)
- Question: Does this line need `this.`? · Sides: `Needs this.` / `Fine as it is`
- Rule: when a parameter has the same name as a field, `this.name` is the field and plain `name` is the parameter.
- Example: `name = name;` in `Dog(String name)` → `Needs this.`; fix `{{this.}}name = name;`
- Traps: different names (`name = n;`), using `this.` where it's optional (fine), a method that only reads the field.
- Check: run it; the `Needs this.` version prints `null` or `0` for the field, and the fix prints the value.

**21. Getter or setter?** (`get-set`)
- Question: What kind of method is this? · Sides: `Getter` / `Setter`
- Rule: a getter returns a field's value and takes nothing; a setter takes a value and stores it, returning void.
- Traps: `isHungry()` (a boolean getter), a setter that checks its value first, a method that does both (avoid, or make it the lesson).
- Check: compile.

**22. Compile error or runtime error?** (`error-kind`)
- Question: When does this go wrong? · Sides: `Won't compile` / `Crashes when run`
- Rule: the compiler catches wrong types, missing pieces and unknown names; a crash happens only when the program runs (dividing an int by 0, a bad index, using null).
- Example: `int result = 10 / 0;` → `Crashes when run`
- Traps: a missing semicolon, a String in an int, `null.length()` through a variable, an undeclared variable, `Integer.parseInt("ten")`.
- Check: compile; `Won't compile` cards must fail, the others must compile and then throw when run.
- Java allowed: needs everything above; put it last.

## Open (for Alex)

- Which topics first, and does the order match the weeks of the course?
- Decks 3, 7, 8, 10 and 12 have different side labels on each card. The engine supports that now; are two numbers as the sides too easy to guess?
- Convention decks (`string-equals`, like `access`) count a compiling answer as wrong. Is that OK in every case?
