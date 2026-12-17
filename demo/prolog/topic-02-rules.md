# Topic 2: rules

**Status:** plan for the demo. Alex fills in what really happens.

**Goal:** teach Prolog something new from things it already knows, using "if".

**Example file:** [examples/02-rules.pl](examples/02-rules.pl) (same facts as topic 1, plus rules)

## 1. Get the definition

What Alex could look up: "What is a rule in Prolog?" and "What does `:-` mean?"

## 2. If it doesn't click: ask the AI

> What's the difference between a fact and a rule in Prolog? Use the likes(maya, tacos) example I already have.

This shows the memory file and the earlier topic working together: the AI builds on what Alex already learned.

## 3. Explain it back and have the AI check

> My understanding: a rule is like a fact that's only true if other things are true. `:-` means "if" and a comma means "and". Is that right?

## 4. Cheat-sheet line

> **Rule:** `pet_owner(P) :- has_pet(P, _).` means "P is a pet owner if P has some pet". `:-` is "if", a comma is "and", `_` is "something, I don't care what".

## 5. Test it with tiny code

| Type this | What it's asking | Prolog answers |
|---|---|---|
| `pet_owner(maya).` | Is Maya a pet owner? | `true` |
| `pet_owner(jordan).` | Is Jordan a pet owner? | `false` |
| `food_buddies(maya, Who).` | Who likes a food Maya likes? | `jordan`, then `sam` |

## The "I want to do X" moment

This is where Alex can show Path 2 of the learning loop for real:

> I want to find food buddies, but my first try says Maya is her own food buddy.

Write the rule first **without** `A \= B`, see `maya` match herself, then ask the AI for a **hint** (not the answer). The fix is `A \= B`, which means "A and B are different".

## Likely stuck points

- **Duplicate answers.** `food_buddies(A, B).` lists every pair twice (maya-jordan and jordan-maya). `easy_to_feed(Who).` lists jordan twice, because he likes both tacos and pizza. Both tested. Good for "why does it do that?" questions.
- **"Or" isn't a word.** You write two rules with the same name.
- **Reading `:-` backwards.** The result is on the left, the conditions are on the right.

**Open:** whether topic 2 fits in the same class session as topic 1.
