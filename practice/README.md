# Practice workflow (prototype)

**Draft.** A quick prototype of the per-topic practice flow, built to test the idea before the requirements are written. The code is rough on purpose.

Open `practice/index.html` in a browser. It reuses the drill game's highlighter (`../drill-game/highlight.js`), so keep the two folders side by side.

## The plan (noted Dec 27)

Each topic goes through the same five steps. Pseudocode ties them together: the pseudocode lines are the subgoal labels in the worked example, the plan in the walkthrough and the Parsons problem, and the prompt students give Copilot at the end.

1. **Worked example.** A fully solved problem, pseudocode on one side and Java on the other, each pseudocode line matched to its code (subgoal labels written as pseudocode). Students read it through. The prototype adds a "cover the Java" box so they can test themselves.
2. **Guided walkthrough** (Alex's addition). A second problem walked through step by step, without showing the whole solution first. Each step shows the goal, a question to think about (sometimes two choices), then the code and why. The program grows on the side and the full solution comes at the end. Text here; could be a video later.
3. **Drills.** Two-choice cards in the drill game's style: read and predict the output, and fix the bug as one kind of card. A miss shows why and waits.
4. **Parsons.** Given the pseudocode, put mixed-up Java lines in order. Some lines aren't needed (distractors). Fill in the blank is the harder version: one line to type instead of tapping.
5. **Write, then prompt.** Students write their own pseudocode and type the Java from memory, with no AI. Then they give Copilot that same pseudocode as the prompt and compare its code with theirs. The page builds the prompt from their plan and saves what they type in the browser.

## Topics in the prototype

- `topics/variables.js`: making, changing and printing variables (int, double, String).
- `topics/objects.js`: using someone else's class. Scanner and String: `new`, the dot, keeping what a method gives back.

A topic is one data file. Adding a topic means adding a file like these and a `<script>` line in `index.html`.

## Checking

`node practice/check.js` compiles and runs every program in both topics (worked example, walkthrough, Parsons answer and each accepted blank answer, write sample, every drill) and compares the output with what the page shows. For fix-the-bug cards it also checks that the buggy code really fails to compile.

## Open questions

- Is five steps per topic the right amount for one week, or should some topics skip a step?
- Walkthrough: text like this, a short video, or both?
- Parsons: keep the distractor lines? Tap to place (works on phones) or drag?
- Write, then prompt: should students paste their work somewhere you can see it (Canvas), or is it practice only?
- Does the Copilot prompt wording fit how you want students to prompt?
