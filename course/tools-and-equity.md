# Tools and equity

**Status:** notes from Dec 17, 2026. Prices and limits change often, so recheck before the semester.

## Main tool: GitHub Copilot, free education plan

- Students apply for GitHub's education benefits to get it.
- About **1,500 credits a month** (Alex's figure). **Agent mode uses them up fast**, so a student who keeps asking questions could run out.
- **Ask mode** (chat) in VS Code also reads `.github/copilot-instructions.md` or `AGENTS.md`, and uses fewer credits than agent mode. Copilot's billing has been token-based since June 2026.
- **Inline completions are free**, but they **don't read instruction files**.

### Why agent or Ask mode matters here

Alex wants the AI to read the student's memory file automatically during the explain loop (see [learning-loop.md](learning-loop.md)), so students don't have to keep saying "I'm a beginner".

### Alex's idea for inline completions

Copy the memory section to the **top of the student's learning document**. Inline completions read the text above the cursor, so Copilot's suggestions would take the memory into account, and students learn by seeing what Copilot suggests. This costs no credits.

Things to check:
- Completions may be **off by default** for plain text and Markdown files in VS Code.
- Completions may **write the student's own explanation for them**, which works against the explain-back step.

## Backups if credits run out

| Tool | Free limit | Notes |
|---|---|---|
| Google Antigravity (free plan) | One model, weekly quota; exact numbers aren't published | Check its terms on using student data for training |
| Amazon Q Developer (free) | 50 agent requests a month | |
| Windsurf (free) | Small quota | |
| Cline or Continue | Free extensions, but need an API key | Not free in practice |

No longer an option: Gemini Code Assist and Gemini CLI's free tier ended on June 18, 2026.

## Other tools students already have

- **Microsoft Copilot** comes with student accounts. It is **chat only**, not an agent, so it can't read their folder. School accounts usually have data protection; confirm with district IT.

## Concerns

- **Arena AI:** Alex is worried that chats there may be used for research. Not recommended for student work until that's clear.
