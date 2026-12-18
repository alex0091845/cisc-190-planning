# Notes for Shaders topic 01

On Shadertoy, we use the language GLSL (OpenGL Shading Language). It's a C-like language, but with some differences. For example, it has built-in vector types like `vec2`, `vec3`, and `vec4`, which are useful for representing positions, colors, and other data.

Pixels are a foundational concept.

Each pixel is associated with its position and color. The important idea is position in, color out.

Most of the time, GLSL runs your shader for every pixel on the screen. Each run gets every pixel's position and must set the color for that pixel. `fragCoord` is the position it gets; `fragColor` is the output color it should set; it's not an input.

## Terms
- Pixel: A single point on the screen, which has a position and a color.
- Fragment: A piece of drawn image that may become a pixel on the screen. In GLSL, we often refer to the pixel being processed as a "fragment."
- Origin: The point (0, 0) in the coordinate system, usually at the bottom-left corner of the screen.

## Examples
For example, if we wanted to make every pixel red, we could write a shader like this:

```glsl
void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    fragColor = vec4(1.0, 0.0, 0.0, 1.0); // Red color
}
```

`mainImage` is the main function that runs for each pixel. The GPU runs this function for every pixel on the screen, and `fragColor` is set to a red color, which means every pixel will be red.

We can also use the pixel's position to make certain pixels different colors. For example, we can make the bottom left square of the screen red and the rest blue:

```glsl
void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    if (fragCoord.x < 10.0 && fragCoord.y < 10.0)
    {
        fragColor = vec4(1.0, 0.0, 0.0, 1.0); // Red color
    }
    else
    {
        fragColor = vec4(0.0, 0.0, 1.0, 1.0); // Blue color
    }
}
```

The code above checks the position of each pixel. If the pixel is in the bottom left corner (within a 10x10 square), it sets the color to red; otherwise, it sets the color to blue.

**Pixels in Shadertoy:** Shadertoy runs mainImage for each fragment (for our examples, think “one screen pixel”). The GPU handles many at once, so I don’t write a loop. fragCoord is the current pixel’s position: x goes right, y goes up, and the origin is at the bottom-left. The first pixel’s center is about (0.5, 0.5). I set fragColor to choose that pixel’s color: vec4(red, green, blue, alpha), with alpha = 1.0 meaning opaque. A condition on fragCoord can select which pixels get which colors.