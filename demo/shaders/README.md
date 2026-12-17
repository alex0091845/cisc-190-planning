# Dry run: learning shaders on Shadertoy

**Status:** material for Alex's own dry run, before the Prolog demo. Not a lesson plan.

## Why this exists

Alex wants to try learning a new subject himself first, to see what his real order of steps is, where he gets stuck, and whether he uses methods the [learning loop](../../course/learning-loop.md) doesn't have yet. Doing it on shaders keeps Prolog new for the real demo.

This folder gives the **subject matter only**: a roadmap of topics and the first two topics' content. It doesn't say what order to learn things in. Each topic page has the same parts (words, questions you could ask, examples, things to change, stuck points), and they can be used in any order, or skipped. Finding that order is the point of the dry run.

## What a shader is, in one paragraph

A shader is a tiny program that runs **once for every pixel** on the screen, all at the same time. Each run gets one question, "where am I?", and must answer with one color. Everything you see on Shadertoy, from a gradient to a whole 3D scene, comes from that one rule.

## Tools

- **Shadertoy** (shadertoy.com): click **New** at the top to get an editor with a working shader. Nothing to install. You can write and run shaders without an account; saving one needs an account.
- Run your code with **Alt+Enter**, or the play arrow under the code.
- The **Shader Inputs** bar above the code lists the built-in values, like `iTime` and `iResolution`.
- The examples in [examples/](examples/) were checked with a GLSL compiler (glslangValidator, as WebGL2 code with Shadertoy's inputs added), so they have no typing mistakes. They were **not** run on Shadertoy itself, so the pictures described here are worked out, not seen.

## Pages

- [Roadmap](roadmap.md): the course-style outline of topics
- [Topic 1: pixels and color](topic-01-pixels-and-color.md)
- [Topic 2: drawing a circle](topic-02-drawing-a-circle.md)

## A starting memory file (draft for Alex to edit)

Same idea as the Prolog demo's. Leave out any line that doesn't fit the dry run.

```markdown
# About me
- I'm learning shaders (GLSL on Shadertoy) for the first time.
- Explain new words in plain language before using them.
- When I ask for help with code, give me a hint first, not the answer.

# What I've learned so far
- (empty: fill in as I go)
```

## My dry-run notes

(Blank for Alex. Whatever order, steps and stuck points actually happen.)
