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
  }
];
