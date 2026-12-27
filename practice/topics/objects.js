// Topic: using objects (someone else's class): new, the dot, and keeping what a method gives back.
// A step with top: true goes above the class (an import), not inside main.

TOPICS.push({
  id: "objects",
  name: "Using objects",
  blurb: "Making an object with new, asking it to do a job with the dot, and keeping what it gives back. Scanner and String are the examples.",

  worked: {
    problem: "Ask for the user's name. Print a greeting with the name in capitals, and say how many letters the name has.",
    className: "Greeter",
    rows: [
      { pseudo: "Get the Scanner tool", java: "import java.util.Scanner;", top: true,
        note: "Scanner is a class someone else wrote. import goes at the very top of the file, above your class." },
      { pseudo: "Make a Scanner that reads the keyboard", java: "Scanner input = new Scanner(System.in);",
        note: "new makes an object from the class. input is the variable that holds it. System.in means the keyboard." },
      { pseudo: "Ask for the name", java: "System.out.print(\"What's your name? \");",
        note: "print, not println, so the user types on the same line." },
      { pseudo: "Read the name and remember it", java: "String name = input.nextLine();",
        note: "The dot asks the input object to do a job. nextLine() gives back what the user typed, so store it." },
      { pseudo: "Make a capital-letters copy of the name", java: "String loud = name.toUpperCase();",
        note: "A String is an object too. toUpperCase() gives back a new String; name itself doesn't change." },
      { pseudo: "Count the letters", java: "int letters = name.length();",
        note: "length() gives back an int, so the variable is an int." },
      { pseudo: "Show the greeting and the count",
        java: "System.out.println(\"HELLO, \" + loud + \"!\");\nSystem.out.println(\"Your name has \" + letters + \" letters.\");",
        note: "Both lines use the values you stored earlier." }
    ],
    input: "Ana",
    output: "What's your name? Ana\nHELLO, ANA!\nYour name has 3 letters."
  },

  walkthrough: {
    problem: "Ask for the user's favorite food. Print it in lowercase, and print its first letter.",
    className: "FavoriteFood",
    steps: [
      { pseudo: "Get the Scanner tool",
        think: "Where does the import line go?",
        choices: ["Top of the file", "Inside main"], answer: 0,
        why: "An import goes above the class, before any of your code.",
        java: "import java.util.Scanner;", top: true },
      { pseudo: "Make a Scanner that reads the keyboard",
        think: "Which line makes a new Scanner object?",
        choices: ["Scanner input = Scanner(System.in);", "Scanner input = new Scanner(System.in);"], answer: 1,
        why: "new is what makes an object. Without it, Java looks for a method called Scanner and can't find one.",
        java: "Scanner input = new Scanner(System.in);" },
      { pseudo: "Ask for the food",
        think: "Write this one yourself first, the same way as the name example.",
        java: "System.out.print(\"Favorite food? \");",
        why: "print keeps the cursor on the same line for the user's answer." },
      { pseudo: "Read the food and remember it",
        think: "Which line keeps what the user typed?",
        choices: ["input.nextLine();", "String food = input.nextLine();"], answer: 1,
        why: "nextLine() gives back the text. If you don't store it in a variable, it's gone.",
        java: "String food = input.nextLine();" },
      { pseudo: "Make a lowercase copy",
        think: "Which object do you ask to make the lowercase copy?",
        choices: ["The Scanner, input", "The String, food"], answer: 1,
        why: "The food String knows its own letters, so you ask it: food.toLowerCase().",
        java: "String quiet = food.toLowerCase();" },
      { pseudo: "Get the first letter",
        think: "Positions in a String start counting at...",
        choices: ["0", "1"], answer: 0,
        why: "The first character is at position 0, so charAt(0). It gives back a char.",
        java: "char first = food.charAt(0);" },
      { pseudo: "Show the lowercase food and the first letter",
        think: "Try writing both lines before you reveal them.",
        java: "System.out.println(quiet);\nSystem.out.println(\"Starts with \" + first);",
        why: "Each println uses a value stored in an earlier step." }
    ],
    input: "Pizza",
    output: "Favorite food? Pizza\npizza\nStarts with P"
  },

  drills: [
    { kind: "predict", question: "What does this print?",
      code: "String pet = \"Rex\";\nSystem.out.println(pet.length());",
      sides: ["3", "2"], answer: 0,
      why: "length() counts every character: R, e, x. That's 3." },
    { kind: "predict", question: "What does this print?",
      code: "String word = \"cat\";\nword.toUpperCase();\nSystem.out.println(word);",
      sides: ["cat", "CAT"], answer: 0,
      why: "toUpperCase() gives back a new String, but line 2 doesn't store it. word is still cat." },
    { kind: "predict", question: "What does this print?",
      code: "String city = \"Lima\";\nSystem.out.println(city.charAt(1));",
      sides: ["L", "i"], answer: 1,
      why: "Positions start at 0, so position 1 is the second letter: i." },
    { kind: "predict", question: "What does this print?",
      code: "String a = \"snail\";\nString b = a.toUpperCase();\nSystem.out.println(a + \" \" + b);",
      sides: ["snail SNAIL", "SNAIL SNAIL"], answer: 0,
      why: "b holds the new capital copy. a never changes." },
    { kind: "fix", question: "This doesn't compile. Which fix works?",
      code: "Scanner input = Scanner(System.in);",
      sides: ["new Scanner(System.in)", "Scanner.new(System.in)"], answer: 0,
      why: "You make an object with new before the class name: new Scanner(System.in).",
      fix: "Scanner input = {{new Scanner(System.in)}};" },
    { kind: "fix", question: "age is unknown on the last line. Which fix works?",
      code: "Scanner input = new Scanner(System.in);\nSystem.out.print(\"Age? \");\ninput.nextInt();\nSystem.out.println(\"Next year: \" + (age + 1));",
      sides: ["int age = input.nextInt();", "age = input.nextInt();"], answer: 0,
      why: "age was never made, so this line has to make it with int and store what nextInt() gives back.",
      fix: "Scanner input = new Scanner(System.in);\nSystem.out.print(\"Age? \");\n{{int age = }}input.nextInt();\nSystem.out.println(\"Next year: \" + (age + 1));" },
    { kind: "fix", question: "This doesn't compile. Which fix works?",
      code: "String name = \"Ana\";\nSystem.out.println(name.length);",
      sides: ["name.length()", "name.size()"], answer: 0,
      why: "length is a method, so it needs ( ) after it. Strings have no size() method.",
      fix: "String name = \"Ana\";\nSystem.out.println({{name.length()}});" }
  ],

  parsons: {
    problem: "Ask for a city. Print its first letter, then the city in lowercase.",
    className: "CityInfo",
    top: ["import java.util.Scanner;"],
    pseudo: [
      "Make a Scanner that reads the keyboard",
      "Ask for the city",
      "Read the city and remember it",
      "Get the first letter",
      "Make a lowercase copy",
      "Show the first letter",
      "Show the lowercase city"
    ],
    lines: [
      "Scanner input = new Scanner(System.in);",
      "System.out.print(\"City? \");",
      "String city = input.nextLine();",
      "char first = city.charAt(0);",
      "String small = city.toLowerCase();",
      "System.out.println(\"Starts with \" + first);",
      "System.out.println(small);"
    ],
    distractors: [
      "Scanner input = Scanner(System.in);",
      "city.toLowerCase();"
    ],
    blank: 2,
    accept: ["String city = input.nextLine();", "String city = input.next();"],
    input: "Denver",
    output: "City? Denver\nStarts with D\ndenver"
  },

  write: {
    problem: "Ask for a word. Print the word in capitals, how many letters it has, and its last letter.",
    className: "WordFacts",
    samplePseudo: [
      "Get the Scanner tool",
      "Make a Scanner that reads the keyboard",
      "Ask for a word",
      "Read the word and remember it",
      "Make a capital-letters copy",
      "Count the letters",
      "Get the last letter (position is length minus 1)",
      "Show all three"
    ],
    sampleTop: ["import java.util.Scanner;"],
    sampleJava: "Scanner input = new Scanner(System.in);\nSystem.out.print(\"Word? \");\nString word = input.nextLine();\nString loud = word.toUpperCase();\nint letters = word.length();\nchar last = word.charAt(letters - 1);\nSystem.out.println(loud);\nSystem.out.println(\"Letters: \" + letters);\nSystem.out.println(\"Last letter: \" + last);",
    input: "rocket",
    output: "Word? rocket\nROCKET\nLetters: 6\nLast letter: t"
  }
});
