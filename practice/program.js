// Shared by the page and check.js: turns a topic's lines into a whole Java file.
var TOPICS = [];

function indent(text, spaces) {
  var pad = new Array(spaces + 1).join(" ");
  return text.split("\n").map(function (line) { return line ? pad + line : line; }).join("\n");
}

// top: lines above the class (imports). body: Java text inside main.
function buildProgram(className, top, body) {
  var head = top && top.length ? top.join("\n") + "\n\n" : "";
  return head + "public class " + className + " {\n" +
    "    public static void main(String[] args) {\n" +
    indent(body, 8) + "\n" +
    "    }\n}";
}

// Splits a worked example's rows or a walkthrough's steps into top lines and body text.
function splitSteps(steps) {
  var top = [], body = [];
  steps.forEach(function (step) { (step.top ? top : body).push(step.java); });
  return { top: top, body: body.join("\n") };
}

if (typeof module !== "undefined") {
  module.exports = { TOPICS: TOPICS, buildProgram: buildProgram, splitSteps: splitSteps };
}
