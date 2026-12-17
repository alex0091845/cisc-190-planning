# Topic 2: drawing a circle

**Status:** subject matter for the dry run. The sections are in no particular order; use them in whatever order happens, or skip them.

**Goal:** draw a circle with no "draw circle" command, only by having each pixel ask how far it is from the middle.

**Example files:** [examples/03-circle.glsl](examples/03-circle.glsl), [examples/04-round-circle.glsl](examples/04-round-circle.glsl)

## The idea

A shader can't say "draw a circle here". Each pixel can only pick its own color. So every pixel asks: **"how far am I from the middle?"** If the answer is small, it colors itself in. All the pixels that color themselves in make a circle.

## Words you'll meet

- **Distance:** how far apart two points are.
- **`length(v)`:** the distance from `(0, 0)` to `v`. `length(uv - center)` is the distance from this pixel to the center.
- **`step(edge, x)`:** gives `0.0` if `x` is smaller than `edge`, otherwise `1.0`. A yes-or-no switch written as a number.
- **`mix(a, b, t)`:** blends from `a` (when `t` is `0.0`) to `b` (when `t` is `1.0`).
- **`vec3`:** three numbers, here red, green and blue without the alpha.
- **Aspect ratio:** how wide the screen is compared to how tall.

## Questions you could ask the AI

- How can a program that only colors one pixel at a time draw a circle?
- What does `length(uv - vec2(0.5, 0.5))` give me for a pixel in the corner?
- Why is `step`'s argument order (edge first) the way it is?
- My circle looks like an oval. Give me a hint why, not the fix.
- What's the difference between `step` and `smoothstep`?

## Examples

**A circle** ([03-circle.glsl](examples/03-circle.glsl)):

```glsl
void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    vec2 uv = fragCoord / iResolution.xy;          // 0.0 .. 1.0 across and up

    float d = length(uv - vec2(0.5, 0.5));         // distance to the middle

    float inside = step(d, 0.25);                  // 1.0 if d is 0.25 or less, else 0.0

    fragColor = vec4(vec3(inside), 1.0);           // white inside, black outside
}
```

**The same circle, kept round on a wide screen, with colors** ([04-round-circle.glsl](examples/04-round-circle.glsl)):

```glsl
void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    vec2 uv = (fragCoord - 0.5 * iResolution.xy) / iResolution.y;   // (0, 0) is the middle

    float d = length(uv);                          // distance to the middle

    float inside = step(d, 0.25);

    vec3 background = vec3(0.1, 0.1, 0.3);         // dark blue
    vec3 circle     = vec3(1.0, 0.8, 0.2);         // yellow

    vec3 col = mix(background, circle, inside);    // pick one or the other

    fragColor = vec4(col, 1.0);
}
```

## Things to change

| In | Change |
|---|---|
| Circle | `0.25` to `0.1`, then to `0.5` |
| Circle | `vec2(0.5, 0.5)` to `vec2(0.2, 0.5)` |
| Circle | `step(d, 0.25)` to `step(0.25, d)` |
| Circle | `vec3(inside)` to `vec3(d)` |
| Round circle | `inside` in the `mix` line to `0.5` |

<details>
<summary>What each change does (worked out, not run on Shadertoy)</summary>

- `0.1` makes a small circle. `0.5` makes it reach all four edges of the screen, as a wide oval.
- `vec2(0.2, 0.5)` moves the circle to the left.
- Swapping `step`'s arguments flips the colors: a black circle on white.
- `vec3(d)` shows the distance itself as brightness: black in the middle, getting lighter toward the corners.
- `mix(..., 0.5)` gives one in-between color everywhere, half blue and half yellow. No circle.

</details>

## Things you might want to make

Ideas only, each with a hint hidden in case you want one.

- **A soft edge instead of a sharp one.**
  <details><summary>Hint</summary>Look up <code>smoothstep</code>.</details>
- **A ring (a donut shape).**
  <details><summary>Hint</summary>A ring is "inside the big circle" but "not inside the small circle". Each of those is a number you already know how to make.</details>
- **Two circles.**
  <details><summary>Hint</summary>Make two <code>inside</code> values with two centers, then combine them so a pixel is colored if either one says yes.</details>
- **A circle that moves or pulses.** This leads into the Time unit on the [roadmap](roadmap.md).
  <details><summary>Hint</summary><code>iTime</code> is the number of seconds since the shader started. Try putting it in the center or the radius.</details>

## Quick reference

- Circle: `step(length(uv - center), radius)` is `1.0` inside and `0.0` outside.
- To keep shapes round: `uv = (fragCoord - 0.5 * iResolution.xy) / iResolution.y;` puts `(0, 0)` in the middle and divides both directions by the height.
- `mix(colorA, colorB, t)` picks between two colors.

## Likely stuck points

- **The circle is an oval.** In the first example, "1.0 across" is the full width but "1.0 up" is the full height. On a wide screen those are different sizes, so the circle stretches. The second example fixes it. A good "I thought I understood it" moment.
- **Distances aren't in pixels.** `0.25` means a quarter of the screen (or of its height), not 25 pixels.
- **`step` reads backwards.** `step(d, 0.25)` means "is 0.25 at least d?", which is easy to read the wrong way round.
- **`uv - vec2(0.5, 0.5)` vs `uv - 0.5`.** Both work. GLSL lets you subtract one number from every part of a group, which can look like a typo.

## My explain-back

(Blank for Alex.)

## My cheat-sheet line

(Blank for Alex.)

## Notes from the dry run

(Blank for Alex.)
