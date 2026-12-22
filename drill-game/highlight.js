// A small Java syntax highlighter for the drill cards. It knows three card markers too:
//   ____        a blank to fill in
//   [[name]]    the highlighted name a question asks about
//   {{text}}    the part the correct code changed (shown in green)
//   <<text>>    where to look next time (boxed after an answer; see each deck's look())

var JAVA_KEYWORDS = [
  "public", "private", "protected", "static", "final", "void", "return", "new",
  "class", "if", "else", "for", "while", "do", "break", "continue", "this", "null",
  "true", "false", "import", "package", "extends", "implements", "interface",
  "switch", "case", "default", "try", "catch", "throw", "throws", "super"
];
var JAVA_PRIMITIVES = ["int", "double", "float", "boolean", "char", "long", "short", "byte"];

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function span(cls, text) {
  return '<span class="' + cls + '">' + escapeHtml(text) + "</span>";
}

// A comment, with any <<box>> inside it kept.
function commentHtml(text) {
  return '<span class="comment">' +
    escapeHtml(text).replace(/&lt;&lt;(.*?)&gt;&gt;/g, '<span class="look">$1</span>') + "</span>";
}

// One line of Java without {{ }} in it.
function highlightPlain(line) {
  var token = /(<<(?:(?!>>)[\s\S])*>>)|(\[\[\w+\]\])|(____)|(\/\/.*$)|("(?:\\.|[^"\\])*")|('(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?[fFdDlL]?\b)|([A-Za-z_$][\w$]*)|([\s\S])/g;
  var html = "";
  var m;
  while ((m = token.exec(line)) !== null) {
    if (m[1]) html += '<span class="look">' + highlightPlain(m[1].slice(2, -2)) + "</span>";
    else if (m[2]) html += span("hl", m[2].slice(2, -2));
    else if (m[3]) html += span("blank", m[3]);
    else if (m[4]) html += commentHtml(m[4]);
    else if (m[5] || m[6]) html += span("str", m[0]);
    else if (m[7]) html += span("num", m[7]);
    else if (m[8]) {
      var word = m[8];
      var callsIt = /^\s*\(/.test(line.slice(token.lastIndex));
      if (JAVA_KEYWORDS.indexOf(word) !== -1) html += span("kw", word);
      else if (JAVA_PRIMITIVES.indexOf(word) !== -1) html += span("prim", word);
      else if (/^[A-Z]/.test(word)) html += span("cls", word);
      else if (callsIt) html += span("fn", word);
      else html += escapeHtml(word);
    } else html += escapeHtml(m[0]);
  }
  return html;
}

// A whole snippet: {{ }} parts get the "fix" style, the rest is highlighted as Java.
// markLine, if given, is the number of a line to highlight as a whole (from 0).
function highlightJava(code, markLine) {
  return code.split("\n").map(function (line, i) {
    var html = line.split(/(\{\{.*?\}\})/).map(function (part) {
      if (/^\{\{.*\}\}$/.test(part)) {
        return '<span class="fix">' + highlightPlain(part.slice(2, -2)) + "</span>";
      }
      return highlightPlain(part);
    }).join("");
    return i === markLine ? '<span class="call-line">' + html + "</span>" : html;
  }).join("\n");
}
