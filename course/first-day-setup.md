# First-day setup

**Status:** draft plan. "Do once, worry 0" (from Alex's diagram).

## The idea

On the first day, students set up one folder that holds all of their work for the semester. Inside it is a **memory file**.

The memory file tells any AI tool:
- that the student is a beginner
- what they've learned so far
- how they like things explained

Because the file lives in the folder, any agent that can read the folder knows this without the student repeating it.

## Where the memory file should live

| Tool | File it reads |
|---|---|
| GitHub Copilot in VS Code (agent or Ask mode) | `.github/copilot-instructions.md` or `AGENTS.md` |
| Copilot inline completions | Neither. Copy the memory text to the top of the document they're working in |
| Microsoft Copilot (chat) | Neither. Students would paste it in |

## Still to decide

- What goes in the memory file, and who updates it (the student, the AI, or both).
- Whether there's a separate learning log next to it.
- How much of the setup happens in class versus as a first assignment.

See [open-questions.md](../open-questions.md).
