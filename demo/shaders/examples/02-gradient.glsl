// Topic 1, example 2: color depends on where the pixel is
// fragCoord is this pixel's position, counted in pixels from the bottom-left.
// iResolution.xy is the size of the picture in pixels.

void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    // Divide to turn pixels into 0.0 (left or bottom) .. 1.0 (right or top)
    vec2 uv = fragCoord / iResolution.xy;

    // Red grows to the right, green grows toward the top
    fragColor = vec4(uv.x, uv.y, 0.0, 1.0);
}
