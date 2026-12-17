# Demo: watch me learn something new (Prolog)

**Status:** plan for Alex. Not a finished lesson. The point is Alex's real first try, mistakes included.

## Why this demo

Alex shows students his own learning process on a topic that's new to him. If he demoed learning Java, his existing knowledge would leak in and make it look easier than it is. Prolog is close to coding but works so differently from Java that his usual habits won't help.

## How it runs

1. **Show the roadmap first** ([roadmap.md](roadmap.md)). Students see a list of topics like a course outline, so they know what "learning a new subject" looks like from the start.
2. **Work through the first couple of topics live**, following the learning loop from [course/learning-loop.md](../../course/learning-loop.md):
   - get the definition
   - watch a video or ask AI to explain if it doesn't click
   - explain it back to the AI in his own words and have it check
   - write the cheat-sheet line
   - test it with a tiny piece of code, get stuck, ask for a hint, try again
3. **Use a memory file for his own learning**, the same way students will on day one. Students see the AI's answers change because it knows he's new to Prolog.

## Tools for the demo

- **SWISH** (SWI-Prolog in the browser, swish.swi-prolog.org): nothing to install, which matches what students with no setup can do. **Open:** confirm it works on the classroom computers and network.
- **SWI-Prolog** installed locally, as a backup.
- The example files in [examples/](examples/) were tested with SWI-Prolog 9.0.4.

## A starting memory file for the demo (draft for Alex to edit)

```markdown
# About me
- I'm learning Prolog for the first time. I know Java and Python well.
- Don't compare Prolog to Java unless I ask. I want to learn it on its own terms.
- Explain new words in plain language before using them.
- When I ask for help with code, give me a hint first, not the answer.

# What I've learned so far
- (empty: fill in after each topic)
```

**Open:** whether Alex mentions his Java background in the memory file at all, since the demo is meant to model a beginner.

## Topic plans

- [Topic 1: facts and questions](topic-01-facts-and-questions.md)
- [Topic 2: rules](topic-02-rules.md)
