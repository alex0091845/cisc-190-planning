# Shader roadmap (course-style outline)

**Status:** draft. Written for someone who has never programmed.

The list of topics a beginner course on shaders would cover, the way a syllabus lists its units. The dry run only needs the first two or three.

## The big idea

Most programs are a list of steps for the computer to do one after another. A shader is different: the **same small program runs for every pixel at once**. Each copy only knows where its own pixel is, and its only job is to pick that pixel's color.

So the question you keep asking is: "if I'm the pixel at this spot, what color should I be?"

## Units

| # | Topic | In plain words | Page |
|---|---|---|---|
| 0 | Getting set up | Open Shadertoy, click New, run it, break it, fix it | [README](README.md) |
| 1 | One color for every pixel | A color is four numbers: red, green, blue, and see-through | [Topic 1](topic-01-pixels-and-color.md) |
| 2 | Where am I? | Each pixel knows its position, so color can depend on position (a gradient) | [Topic 1](topic-01-pixels-and-color.md) |
| 3 | Shapes from distance | "How far am I from the middle?" turns into a circle | [Topic 2](topic-02-drawing-a-circle.md) |
| 4 | Soft edges and mixing | Blend between two colors instead of jumping | Partly in [Topic 2](topic-02-drawing-a-circle.md) |
| 5 | Time | `iTime` counts seconds, so things can move, pulse and change color | No page yet |
| 6 | Waves | `sin` and `cos` turn time or position into smooth back-and-forth | No page yet |
| 7 | Repeating patterns | Tile the screen so one shape becomes a grid of shapes | No page yet |
| 8 | Mouse | `iMouse` lets the picture react to clicks | No page yet |
| 9 | Randomness and noise | Fake randomness for textures like clouds or static | No page yet |
| 10 | Small project | Put it together, like an animated logo, a loading spinner or a sunset | No page yet |

## Where these topics come from

The usual free starting points, which order things roughly like this:
- *The Book of Shaders* (thebookofshaders.com), by Patricio Gonzalez Vivo and Jen Lowe
- Inigo Quilez's articles (iquilezles.org), especially on distance functions. He co-created Shadertoy.
- kishimisu's video "An introduction to Shader Art Coding" on YouTube

**Open:** whether Alex builds a roadmap like this one himself with the AI during the dry run, to see how that step goes, before looking at this one.
