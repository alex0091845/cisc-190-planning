# Topic 1: facts and questions

**Status:** plan for the demo. Alex fills in what really happens.

**Goal:** tell Prolog a few true things, then ask it questions about them.

**Example file:** [examples/01-facts.pl](examples/01-facts.pl)

## 1. Get the definition

What Alex could look up:
- "What is a fact in Prolog?"
- "What is a query in Prolog?"

Where: SWI-Prolog's documentation, *Learn Prolog Now!* chapter 1, or a short video.

## 2. If it doesn't click: ask the AI

A prompt Alex could use (with the memory file loaded):

> What is a fact in Prolog? Explain it like I've never seen Prolog, with one tiny example.

## 3. Explain it back and have the AI check

Alex writes his own explanation first, then asks the AI to check it. For example:

> Here's how I understand it: a fact is a sentence I tell Prolog is true, like "Maya likes tacos". A query is me asking Prolog a question about those facts. Is that right? What am I missing?

**Open:** what Alex writes here should be his real words in the moment, not prepared.

## 4. Cheat-sheet line

> **Fact:** `likes(maya, tacos).` means "Maya likes tacos". Lowercase names, period at the end.
> **Question:** `likes(maya, What).` means "What does Maya like?" A capital letter means "fill this in".

## 5. Test it with tiny code

In SWISH, paste the facts from the example file, then ask:

| Type this | What it's asking | Prolog answers |
|---|---|---|
| `likes(maya, tacos).` | Does Maya like tacos? | `true` |
| `likes(sam, pizza).` | Does Sam like pizza? | `false` |
| `likes(maya, Food).` | What does Maya like? | `Food = tacos`, then `Food = boba` |
| `likes(Who, tacos).` | Who likes tacos? | `Who = maya`, then `Who = jordan` |

## Likely stuck points (good ones to show)

- **A capital letter changes the meaning.** `likes(Maya, tacos).` doesn't ask about Maya; Prolog treats `Maya` as a blank to fill in and answers `Maya = maya`. Tested; it does this.
- **Forgetting the period** at the end. Prolog waits for more.
- **`false` doesn't mean "Sam hates pizza"**, only "I wasn't told that". A good explain-back moment.
- **Getting more than one answer.** In SWISH, students need to click "Next" (or press `;` in the terminal) to see the rest.

## What students should notice

- Alex didn't know this, and he followed the same loop they'll use.
- He wrote his explanation before asking the AI to check it.
