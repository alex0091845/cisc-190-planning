// Topic 2, example 1: a circle, drawn by measuring distance
// Every pixel asks: "how far am I from the middle?"

void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    vec2 uv = fragCoord / iResolution.xy;          // 0.0 .. 1.0 across and up

    float d = length(uv - vec2(0.5, 0.5));         // distance to the middle

    float inside = step(d, 0.25);                  // 1.0 if d is 0.25 or less, else 0.0

    fragColor = vec4(vec3(inside), 1.0);           // white inside, black outside
}
