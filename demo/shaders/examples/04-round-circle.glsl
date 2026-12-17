// Topic 2, example 2: the same circle, kept round on a wide screen
// Center the coordinates on the middle of the screen and divide both
// directions by the height, so a step across is the same size as a step up.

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
