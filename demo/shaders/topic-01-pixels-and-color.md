# Topic 1: pixels and color

**Status:** subject matter for the dry run. The sections are in no particular order; use them in whatever order happens, or skip them.

**Goal:** make the whole screen one color, then make the color change across the screen.

**Example files:** [examples/01-solid-color.glsl](examples/01-solid-color.glsl), [examples/02-gradient.glsl](examples/02-gradient.glsl)

## Words you'll meet

- **Pixel:** one tiny dot on the screen.
- **Shader:** a small program that runs once for every pixel and picks that pixel's color.
- **`mainImage`:** the part Shadertoy runs for each pixel. You fill it in.
- **`fragColor`:** where you put the answer, the pixel's color.
- **`fragCoord`:** where this pixel is, counted in pixels from the **bottom-left** corner.
- **`iResolution`:** how big the picture is, in pixels.
- **`vec4`, `vec2`:** a group of 4 (or 2) numbers kept together. A color is a `vec4`; a position is a `vec2`.
- **`.x`, `.y`:** pick one number out of a group, like the across part or the up part of a position.
- **`float`:** a number that can have a decimal point, like `0.5`.

## Questions you could ask the AI

- What is a shader? Explain it like I've never programmed, with one tiny example.
- Why does a color have four numbers?
- What does `fragCoord / iResolution.xy` do, in plain words?
- Why does Shadertoy count from the bottom-left?
- Here's my shader and the error it shows. Give me a hint, not the fix.

## Examples

**One color everywhere** ([01-solid-color.glsl](examples/01-solid-color.glsl)):

```glsl
void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    // red, green, blue, alpha. Each one goes from 0.0 to 1.0.
    fragColor = vec4(1.0, 0.5, 0.0, 1.0);   // orange
}
```

**Color depends on position** ([02-gradient.glsl](examples/02-gradient.glsl)):

```glsl
void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    // Divide to turn pixels into 0.0 (left or bottom) .. 1.0 (right or top)
    vec2 uv = fragCoord / iResolution.xy;

    // Red grows to the right, green grows toward the top
    fragColor = vec4(uv.x, uv.y, 0.0, 1.0);
}
```

Paste one over everything in a new Shadertoy and press Alt+Enter.

## Things to change

Each row is one small edit. What happens is hidden below the table, so it's there if you want it and out of the way if you don't.

| In | Change | 
|---|---|
| Solid color | The `0.5` to `0.0`, then to `1.0` |
| Solid color | All three color numbers to `1.0`, then all to `0.0` |
| Solid color | The red `1.0` to `2.0`, then to `-1.0` |
| Gradient | `vec4(uv.x, uv.y, 0.0, 1.0)` to `vec4(uv.y, uv.x, 0.0, 1.0)` |
| Gradient | `uv.x` to `1.0 - uv.x` |
| Gradient | `vec4(uv.x, uv.y, 0.0, 1.0)` to `vec4(0.0, 0.0, uv.x, 1.0)` |
| Gradient | Delete the division: `vec2 uv = fragCoord;` |

<details>
<summary>What each change does (worked out, not run on Shadertoy)</summary>

- `0.5` to `0.0` gives pure red; to `1.0` gives yellow (red and green light together make yellow on a screen).
- All `1.0` is white; all `0.0` is black.
- `2.0` looks the same as `1.0`, and `-1.0` the same as `0.0`. Screen colors stop at 0 and 1.
- Swapping gives red growing upward and green growing to the right.
- `1.0 - uv.x` puts the red on the left side instead of the right.
- Blue only: black on the left fading to blue on the right.
- Without the division, almost the whole screen turns yellow. The numbers are now in pixels, like 300 or 500, and anything above 1.0 counts as full color.

</details>

## Quick reference

- A color is `vec4(red, green, blue, alpha)`, each from `0.0` to `1.0`. Keep alpha at `1.0` for now.
- `fragCoord / iResolution.xy` turns a pixel position into `0.0` to `1.0` across and up. People usually name it `uv`.
- Position `(0, 0)` is the **bottom-left**.

## Likely stuck points

- **`1` vs `1.0`.** In Shadertoy's GLSL, `float x = 1;` is an error ("cannot convert from const int to float"). Write `1.0`. Checked with a GLSL compiler. `vec4(1, 0, 0, 1)` happens to work, which makes this more confusing.
- **Missing semicolon.** The error usually points at the line **after** the one missing it (checked with a GLSL compiler; the browser's wording may differ).
- **The starter code already does a lot.** Shadertoy's New shader is an animated rainbow using things from later topics (`iTime`, `cos`). It's fine to not understand it yet.
- **"y goes up."** Many screen coordinate systems, including Java's, start at the top-left with y going down. Here y goes up.
- **`uv` is just a name.** It's not built in; it's a habit everyone copies.

## My explain-back

(Blank for Alex.)

## My cheat-sheet line

(Blank for Alex.)

## Notes from the dry run

(Blank for Alex.)
