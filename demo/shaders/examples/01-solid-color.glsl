// Topic 1, example 1: one color for every pixel
// Paste this over everything in a new Shadertoy, then press Alt+Enter
// (or the play arrow under the code) to run it.

void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    // red, green, blue, alpha. Each one goes from 0.0 to 1.0.
    fragColor = vec4(1.0, 0.5, 0.0, 1.0);   // orange
}
