// Card decks for Java quick drills.
//
// Every deck asks one kind of question with two sides, so a student can focus
// on one idea at a time. To add a topic, add another deck to this list.
//
// Each card:
//   code    the Java to show (a ____ marks a blank to fill in)
//   answer  "left" or "right" (which side is correct)
//   why     one line shown after every answer
//   left, right  optional: side labels for this card only (else the deck's)
//   fix     optional: the correct code, with {{ }} around the part that changed.
//           Without one, the deck's fix() builds it.
// A deck's question, left and right labels apply to all of its cards.
// A deck can also have callLine(card), the line to highlight, and
// questionFor(card), a question that names something in the card.
// A deck's lookAt says where to look to answer cards like these. It shows on the
// preview page before a round and under every answer, and the deck's look()
// draws a box (<< >>) around that spot in the correct code.
// generator.js adds random cards to the decks too.

// Where text first appears in code outside {{ }}, or -1.
function findOutsideFix(code, text) {
  var masked = code.replace(/\{\{.*?\}\}/g, function (m) { return new Array(m.length + 1).join("\u0000"); });
  return masked.indexOf(text);
}

// Find text that has [[ ]] marks inside it in the code, like
// "public Dog" in "public [[Dog]]". Returns { at, text } or null.
function findAroundMarks(code, text) {
  var masked = code.replace(/\{\{.*?\}\}/g, function (m) { return new Array(m.length + 1).join("\u0000"); });
  var pattern = text.split("").map(function (ch) {
    return ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }).join("(?:\\[\\[|\\]\\])?");
  var m = new RegExp(pattern + "(?:\\]\\])?").exec(masked);
  return m ? { at: m.index, text: m[0] } : null;
}

function boxAt(code, at, text) {
  return code.slice(0, at) + "<<" + text + ">>" + code.slice(at + text.length);
}

// Box the card's clue (card.clue) where it first appears in the code.
// If the correct code changed the clue, box the line's first word (its type) instead.
function boxClue(card, code) {
  var at = findOutsideFix(code, card.clue);
  if (at !== -1) return boxAt(code, at, card.clue);
  var marked = findAroundMarks(code, card.clue);
  if (marked) return boxAt(code, marked.at, marked.text);
  var first = /^(\s*)(\w+)/m.exec(code);
  if (first && findOutsideFix(code, first[2]) === first.index + first[1].length) {
    return boxAt(code, first.index + first[1].length, first[2]);
  }
  return code;
}

// The Java a student reads: card markers taken out.
function stripMarks(code) {
  return code.replace(/\{\{(.*?)\}\}/g, "$1").replace(/\[\[(\w+)\]\]/g, "$1");
}

// For decks whose sides change: a fix that notes the output on the last line.
function notePrints(card) {
  var lines = card.code.split("\n");
  var last = lines.length - 1;
  lines[last] = lines[last] + "   {{// prints " + card[card.answer] + "}}";
  return lines.join("\n");
}

// Add a note to line `at`: at its end when it fits in 72 characters,
// otherwise on its own line just above.
function noteLine(code, at, note) {
  var lines = code.split("\n");
  var line = lines[at];
  if (stripMarks(line + "   " + note).length <= 72) lines[at] = line + "   " + note;
  else lines.splice(at, 0, line.match(/^\s*/)[0] + note);
  return lines.join("\n");
}

// The index of the first line that holds the [[highlighted]] name.
function highlightedLine(code) {
  return code.split("\n").findIndex(function (l) { return l.indexOf("[[") !== -1; });
}

// Box the [[highlighted]] name.
function boxHighlighted(card, code) {
  return code.replace(/\[\[\w+\]\]/, "<<$&>>");
}

var DECKS = [
  {
    id: "return",
    name: "Return values",
    question: "You call the highlighted method. Should you store the result in a variable?",
    left: "Store it",
    right: "Don't store it",
    // The calling line: the one marked "// the call", or else the last line.
    callLine: function (card) {
      var lines = card.code.split("\n");
      var marked = lines.findIndex(function (l) { return l.indexOf("// the call") !== -1; });
      return marked !== -1 ? marked : lines.length - 1;
    },
    // Each card's question names the call, like "You call square(5)."
    questionFor: function (card) {
      var call = card.code.split("\n")[this.callLine(card)].replace(/;.*$/, "").trim();
      return "You call " + call + ". Should you store the result in a variable?";
    },
    lookAt: "The return type in the method header. void means nothing comes back to store.",
    // Box the return type in the first method header that isn't main.
    look: function (card, code) {
      var header = /^(\s*(?:(?:public|private)\s+)?(?:static\s+)?)(\w+)(\s+(\w+)\s*\()/;
      return code.split("\n").map(function (line, i, lines) {
        var m = header.exec(line);
        var first = m && m[4] !== "main" && lines.slice(0, i).every(function (l) {
          var e = header.exec(l);
          return !e || e[4] === "main";
        });
        return first ? line.replace(header, "$1<<$2>>$3") : line;
      }).join("\n");
    },
    // Store-it cards name the variable (store: "int squared"); the fix adds it
    // to the call on the last line. A void call stays as it is.
    fix: function (card) {
      var lines = card.code.split("\n");
      var last = lines.length - 1;
      lines[last] = card.store
        ? "{{" + card.store + " = }}" + lines[last]
        : lines[last] + "   {{// void: nothing to store}}";
      return lines.join("\n");
    },
    cards: [
      {
        code: `public static int square(int n) {
    return n * n;
}

// You call:
square(5);`,
        answer: "left",
        store: "int squared",
        why: "It returns an int (25). If you don't store or use it, the 25 is thrown away."
      },
      {
        code: `public static void greet(String name) {
    System.out.println("Hi, " + name);
}

// You call:
greet("Ana");`,
        answer: "right",
        why: "void means nothing comes back. It prints, but printing is not returning."
      },
      {
        code: `public static double half(double x) {
    return x / 2;
}

// You call:
half(9.0);`,
        answer: "left",
        store: "double halved",
        why: "It returns a double (4.5). Store it, or that value is lost."
      },
      {
        code: `public static void printSum(int a, int b) {
    System.out.println(a + b);
}

// You call:
printSum(2, 3);`,
        answer: "right",
        why: "It shows 5 on the screen, but it's void, so there is nothing to store."
      },
      {
        code: `public static boolean isEven(int n) {
    return n % 2 == 0;
}

// You call:
isEven(7);`,
        answer: "left",
        store: "boolean even",
        why: "It returns a boolean (false here). Keep it so you can use it, like in an if."
      },
      {
        code: `public static String shout(String word) {
    return word.toUpperCase() + "!";
}

// You call:
shout("hey");`,
        answer: "left",
        store: "String loud",
        why: "It returns a new String (\"HEY!\"). The original word doesn't change, so store the result."
      },
      {
        code: `public static void countdown(int from) {
    for (int i = from; i > 0; i--) {
        System.out.println(i);
    }
}

// You call:
countdown(3);`,
        answer: "right",
        why: "It prints 3, 2, 1, but it's void. Nothing comes back to store."
      },
      {
        code: `public static int addAndShow(int a, int b) {
    System.out.println(a + b);
    return a + b;
}

// You call:
addAndShow(4, 6);`,
        answer: "left",
        store: "int sum",
        why: "It prints 10 and also returns 10. The printed 10 is only on screen; store the returned one."
      },
      {
        code: `public static char firstLetter(String s) {
    return s.charAt(0);
}

// You call:
firstLetter("Java");`,
        answer: "left",
        store: "char first",
        why: "It returns a char ('J'). Store it if you want to use it."
      },
      {
        code: `public static void sayBye() {
    System.out.println("Bye!");
    return;
}

// You call:
sayBye();`,
        answer: "right",
        why: "A bare return; just ends a void method early. It sends nothing back."
      },
      {
        code: `// In Java's Math class:
public static int max(int a, int b)

// You call:
Math.max(3, 7);`,
        answer: "left",
        store: "int bigger",
        why: "Math.max returns an int (7). Calling it without storing it does nothing useful."
      },
      {
        code: `// In Java's PrintStream class (System.out is one):
public void println(String x)

// You call:
System.out.println("Hi");`,
        answer: "right",
        why: "println is void. It shows text on screen and returns nothing."
      }
    ]
  },

  {
    id: "access",
    name: "Public or private",
    question: "Which keyword goes in the blank? (Follow the convention.)",
    left: "public",
    right: "private",
    lookAt: "Who uses it. If another class (like Main) uses it, public. If only its own class does, private.",
    // Box every place the blank's member is used, outside its own declaration.
    look: function (card, code) {
      var lines = code.split("\n");
      var at = card.code.split("\n").findIndex(function (l) { return l.indexOf("____") !== -1; });
      var decl = card.code.split("\n")[at];
      var name = /(\w+)\s*(\(|=|;)/.exec(decl.replace("____", ""))[1];
      var isCall = /\(/.test(decl);
      var use = new RegExp("\\b" + name + "\\b" + (isCall ? "(?=\\s*\\()" : ""), "g");
      return lines.map(function (line, i) {
        if (i === at || /^\s*(public\s+)?class\s/.test(line)) return line;
        var cut = line.indexOf("//");
        var head = cut === -1 ? line : line.slice(0, cut);
        var tail = cut === -1 ? "" : line.slice(cut);
        return head.replace(use, "<<$&>>") + tail;
      }).join("\n");
    },
    fix: function (card) {
      return card.code.replace("____", "{{" + (card.answer === "left" ? "public" : "private") + "}}");
    },
    cards: [
      {
        code: `// Dog.java
public class Dog {
    private String name;

    public Dog(String n) {
        name = n;
    }

    ____ String getName() {
        return name;
    }
}

// In Main's main method:
Dog dog = new Dog("Rex");
System.out.println(dog.getName());`,
        answer: "left",
        why: "Main calls dog.getName(), so getName has to be public. The name field itself stays private."
      },
      {
        code: `// Dog.java
public class Dog {
    ____ int age;

    public Dog(int a) {
        age = a;
    }

    public int getAge() {
        return age;
    }
}

// In Main's main method:
Dog dog = new Dog(3);
System.out.println(dog.getAge());`,
        answer: "right",
        why: "Only Dog uses age (Main goes through getAge()). public would compile, but the convention is private."
      },
      {
        code: `// Dog.java
public class Dog {
    ____ void bark() {
        System.out.println("Woof!");
    }
}

// In Main's main method:
Dog dog = new Dog();
dog.bark();`,
        answer: "left",
        why: "Main calls dog.bark(), so bark has to be public."
      },
      {
        code: `// Dog.java
public class Dog {
    private String name;

    public Dog(String n) {
        name = n;
    }

    public void introduce() {
        System.out.println(makeTag());
    }

    ____ String makeTag() {
        return "Dog: " + name;
    }
}

// In Main's main method:
Dog dog = new Dog("Rex");
dog.introduce();`,
        answer: "right",
        why: "Only introduce(), inside Dog, calls makeTag(). public would compile, but the convention is private."
      },
      {
        code: `// Dog.java
public class Dog {
    private String name;

    ____ Dog(String n) {
        name = n;
    }
}

// In Main's main method:
Dog dog = new Dog("Rex");`,
        answer: "left",
        why: "Main calls new Dog(\"Rex\"), so the constructor has to be public."
      },
      {
        code: `// Dog.java
public class Dog {
    private String name;

    ____ void setName(String n) {
        name = n;
    }
}

// In Main's main method:
Dog dog = new Dog();
dog.setName("Max");`,
        answer: "left",
        why: "Main calls dog.setName(...), so setName has to be public."
      },
      {
        code: `// Counter.java
public class Counter {
    ____ int count = 0;

    public void increment() {
        count++;
    }

    public int getCount() {
        return count;
    }
}

// In Main's main method:
Counter counter = new Counter();
counter.increment();
System.out.println(counter.getCount());`,
        answer: "right",
        why: "Only Counter touches count (Main uses its methods). public would compile, but the convention is private."
      },
      {
        code: `// Counter.java
public class Counter {
    private int count = 0;

    ____ void reset() {
        count = 0;
    }
}

// In Main's main method:
Counter counter = new Counter();
counter.reset();`,
        answer: "left",
        why: "Main calls counter.reset(), so reset has to be public. count stays private."
      }
    ]
  },

  {
    id: "names",
    name: "Class name or not",
    question: "What is the highlighted name?",
    left: "Class name",
    right: "Variable or method name",
    lookAt: "The first letter and where the name sits. Classes start with a capital letter.",
    // Box the highlighted name.
    look: function (card, code) {
      return code.replace(/\[\[\w+\]\]/, "<<$&>>");
    },
    cards: []   // all random, from generator.js
  },
  {
    id: "tool",
    name: "Problem to tool",
    question: "Which tool fits this problem?",
    sidesPerCard: true,   // if or loop, or variable or method
    lookAt: "The hint words. Repeating (times, every, until) means a loop; only when means an if. A value to remember is a variable; steps to reuse are a method.",
    look: boxClue,
    // Each card: the problem as a comment (code), the clue words to box,
    // the fix (a short solution, {{ }} around the tool), and for checking only,
    // setup (variables the solution needs) and checkAs ("class" for a method).
    cards: [
      {
        code: `// Print "Hi" 5 times.`,
        left: "if", right: "loop", answer: "right", clue: "5 times",
        fix: `// Print "Hi" 5 times.
{{for}} (int i = 0; i < 5; i++) {
    System.out.println("Hi");
}`,
        why: "Doing the same thing 5 times is repeating, and a loop repeats."
      },
      {
        code: `// Print "Too hot" only when temp is over 90.`,
        left: "if", right: "loop", answer: "left", clue: "only when", setup: "int temp = 95;",
        fix: `// Print "Too hot" only when temp is over 90.
{{if}} (temp > 90) {
    System.out.println("Too hot");
}`,
        why: "It happens once, and only when something is true. That's an if."
      },
      {
        code: `// Add up every number from 1 to 100.`,
        left: "if", right: "loop", answer: "right", clue: "every number",
        fix: `// Add up every number from 1 to 100.
int total = 0;
{{for}} (int i = 1; i <= 100; i++) {
    total = total + i;
}`,
        why: "Every number from 1 to 100 means doing the same step 100 times. A loop does that."
      },
      {
        code: `// Print "Even" when n is even.`,
        left: "if", right: "loop", answer: "left", clue: "when n is even", setup: "int n = 4;",
        fix: `// Print "Even" when n is even.
{{if}} (n % 2 == 0) {
    System.out.println("Even");
}`,
        why: "It checks once and prints only when the number is even. That's an if."
      },
      {
        code: `// Roll a die until you get a 6.`,
        left: "if", right: "loop", answer: "right", clue: "until you get a 6",
        fix: `// Roll a die until you get a 6.
int roll = 0;
{{while}} (roll != 6) {
    roll = (int) (Math.random() * 6) + 1;
}`,
        why: "Until means keep going again and again. A loop repeats until the test is false."
      },
      {
        code: `// Give a 10% discount, but only if the total is over 50.`,
        left: "if", right: "loop", answer: "left", clue: "only if", setup: "double total = 60.0;",
        fix: `// Give a 10% discount, but only if the total is over 50.
{{if}} (total > 50) {
    total = total * 0.9;
}`,
        why: "The discount happens once, and only when the total is big enough. That's an if."
      },
      {
        code: `// Remember the player's score so it can change later.`,
        left: "variable", right: "method", answer: "left", clue: "Remember",
        fix: `// Remember the player's score so it can change later.
{{int score = 0;}}`,
        why: "Remembering a value is what a variable is for."
      },
      {
        code: `// Greet a person by name from many places in your program.`,
        left: "variable", right: "method", answer: "right", clue: "from many places",
        checkAs: "class",
        fix: `// Greet a person by name from many places in your program.
{{public static void greet(String name)}} {
    System.out.println("Hi, " + name);
}`,
        why: "Steps you want to run from many places belong in a method you can call."
      },
      {
        code: `// Store the user's name to show it later.`,
        left: "variable", right: "method", answer: "left", clue: "Store",
        fix: `// Store the user's name to show it later.
{{String userName = "Ana";}}`,
        why: "Storing a value to use later is a variable's job."
      },
      {
        code: `// Work out a rectangle's area anywhere you need it.`,
        left: "variable", right: "method", answer: "right", clue: "anywhere you need it",
        checkAs: "class",
        fix: `// Work out a rectangle's area anywhere you need it.
{{public static double area(double width, double height)}} {
    return width * height;
}`,
        why: "Working something out again wherever you need it means reusable steps: a method."
      }
    ]
  },

  {
    id: "print-return",
    name: "Printing or returning",
    question: "Does this method print its result or return it?",
    left: "Prints it",
    right: "Returns it",
    lookAt: "The line that ends the job. System.out.println shows the result on screen. return gives it back to the caller, who can store it.",
    // Note the first println or return line.
    fix: function (card) {
      var key = card.answer === "left" ? "System.out.println" : "return ";
      var note = card.answer === "left" ? "{{// only shows it}}" : "{{// gives it back}}";
      var lines = card.code.split("\n");
      var at = lines.findIndex(function (l) { return l.indexOf(key) !== -1; });
      lines[at] = lines[at] + "   " + note;
      return lines.join("\n");
    },
    // Box every println, or every return.
    look: function (card, code) {
      var key = card.answer === "left" ? /System\.out\.println/g : /\breturn\b/g;
      return code.split("\n").map(function (line) {
        var parts = line.split(/(\{\{.*?\}\})/);
        return parts.map(function (p) { return /^\{\{/.test(p) ? p : p.replace(key, "<<$&>>"); }).join("");
      }).join("\n");
    },
    cards: [
      {
        code: `public static void showSum(int a, int b) {
    System.out.println(a + b);
}`,
        answer: "left",
        why: "It shows the sum with println. It's void, so the caller gets nothing back."
      },
      {
        code: `public static int sum(int a, int b) {
    return a + b;
}`,
        answer: "right",
        why: "It returns the sum to the caller. Nothing shows on screen unless the caller prints it."
      },
      {
        code: `public static String greeting(String name) {
    return "Hi, " + name;
}`,
        answer: "right",
        why: "It builds the text and returns it. Nothing shows on screen until the caller prints it."
      },
      {
        code: `public static void greet(String name) {
    System.out.println("Hi, " + name);
}`,
        answer: "left",
        why: "It prints the greeting. It's void, so there's nothing for the caller to keep."
      },
      {
        code: `public static boolean isAdult(int age) {
    return age >= 18;
}`,
        answer: "right",
        why: "It returns true or false, so the caller can use it, like in an if."
      },
      {
        code: `public static void showArea(double width, double height) {
    double area = width * height;
    System.out.println(area);
}`,
        answer: "left",
        why: "It works out the area in a variable, but then only prints it. The caller gets nothing back."
      },
      {
        code: `public static double area(double width, double height) {
    double result = width * height;
    return result;
}`,
        answer: "right",
        why: "It works out the area and returns it, so the caller can store it."
      },
      {
        code: `public static void report(int score) {
    if (score >= 90) {
        System.out.println("Great job");
    } else {
        System.out.println("Keep going");
    }
}`,
        answer: "left",
        why: "Both branches print. It's void, so nothing comes back to the caller."
      },
      {
        code: `public static String grade(int score) {
    if (score >= 90) {
        return "A";
    }
    return "B";
}`,
        answer: "right",
        why: "Every path ends in return, so the caller gets the grade back."
      },
      {
        code: `public static void countTo(int n) {
    for (int i = 1; i <= n; i++) {
        System.out.println(i);
    }
}`,
        answer: "left",
        why: "It prints each number. It's void, so the caller gets nothing back."
      }
    ]
  },

  {
    id: "predict",
    name: "Predict the output",
    question: "What does this code print?",
    sidesPerCard: true,   // two possible outputs
    lookAt: "The expression being printed. int / int drops the decimal, and + with text joins instead of adding.",
    look: boxClue,
    // The fix notes the output on the last line.
    fix: function (card) {
      var lines = card.code.split("\n");
      var last = lines.length - 1;
      lines[last] = lines[last] + "   {{// prints " + card[card.answer] + "}}";
      return lines.join("\n");
    },
    cards: [
      {
        code: `System.out.println(7 / 2);`,
        left: "3", right: "3.5", answer: "left", clue: "7 / 2",
        why: "7 and 2 are both ints, so Java drops the decimal part: 3."
      },
      {
        code: `System.out.println(7 / 2.0);`,
        left: "3", right: "3.5", answer: "right", clue: "7 / 2.0",
        why: "2.0 is a double, so the answer keeps its decimal: 3.5."
      },
      {
        code: `System.out.println("1" + 2 + 3);`,
        left: "123", right: "6", answer: "left", clue: "\"1\" + 2 + 3",
        why: "It starts with text, so each + joins: \"1\" then 2 then 3."
      },
      {
        code: `System.out.println(1 + 2 + "3");`,
        left: "123", right: "33", answer: "right", clue: "1 + 2 + \"3\"",
        why: "Java goes left to right: 1 + 2 is 3, then joining \"3\" gives 33."
      },
      {
        code: `int count = 5;
count++;
System.out.println(count);`,
        left: "5", right: "6", answer: "right", clue: "count++",
        why: "count++ adds 1 to count before the print line runs."
      },
      {
        code: `String word = "hi";
word.toUpperCase();
System.out.println(word);`,
        left: "hi", right: "HI", answer: "left", clue: "word.toUpperCase();",
        why: "toUpperCase gives back a new String, but nothing stores it. word is still hi."
      },
      {
        code: `System.out.println(10 % 3);`,
        left: "1", right: "3", answer: "left", clue: "10 % 3",
        why: "% gives the remainder. 10 divided by 3 is 3, with 1 left over."
      },
      {
        code: `double half = 5 / 2;
System.out.println(half);`,
        left: "2.0", right: "2.5", answer: "left", clue: "5 / 2",
        why: "5 / 2 is int division, so it's 2 before it goes into the double. Then it prints 2.0."
      },
      {
        code: `int total = 0;
for (int i = 1; i <= 3; i++) {
    total = total + i;
}
System.out.println(total);`,
        left: "3", right: "6", answer: "right", clue: "i <= 3",
        why: "The loop adds 1, 2 and 3, so total is 6."
      },
      {
        code: `int score = 85;
if (score >= 70) {
    System.out.println("C");
} else if (score >= 80) {
    System.out.println("B");
}`,
        left: "C", right: "B", answer: "left", clue: "score >= 70",
        why: "Only the first true test runs. 85 >= 70 is true, so it prints C and skips the rest."
      },
      {
        code: `String name = "Ana";
System.out.println("name");`,
        left: "name", right: "Ana", answer: "left", clue: "\"name\"",
        why: "The quotes make it text, so it prints the word name, not the variable."
      },
      {
        code: `int first = 3;
int second = first;
first = 10;
System.out.println(second);`,
        left: "3", right: "10", answer: "left", clue: "int second = first;",
        why: "second got a copy of 3. Changing first later doesn't change second."
      }
    ]
  }

];
