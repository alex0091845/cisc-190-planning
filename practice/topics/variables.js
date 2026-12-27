// Topic: variables. One object per topic, read by practice.js.
// Java in "java" fields is the body of main unless a step says otherwise.
// {{ }} marks the part a fix changed (shown in green), same as the drill game.

TOPICS.push({
  id: "variables",
  name: "Variables",
  blurb: "Making a variable, giving it a value, changing it, and printing it.",

  worked: {
    problem: "Three pizzas, 8 slices each, shared by 4 friends. Print how many slices each friend gets.",
    className: "PizzaParty",
    rows: [
      { pseudo: "Remember how many pizzas there are", java: "int pizzas = 3;",
        note: "int holds whole numbers. The name says what the variable holds." },
      { pseudo: "Remember how many slices are in one pizza", java: "int slicesPerPizza = 8;",
        note: "One fact per variable. Longer names are fine when they are clearer." },
      { pseudo: "Remember how many friends there are", java: "int friends = 4;",
        note: "Same pattern again: type, name, =, value, semicolon." },
      { pseudo: "Work out the total number of slices", java: "int totalSlices = pizzas * slicesPerPizza;",
        note: "Java works out the right side first (3 * 8 = 24), then stores it in the new variable." },
      { pseudo: "Work out how many slices each friend gets", java: "int slicesEach = totalSlices / friends;",
        note: "24 / 4 = 6. Both are ints, so the answer is an int too." },
      { pseudo: "Show the answer", java: "System.out.println(\"Each friend gets \" + slicesEach + \" slices\");",
        note: "+ glues text and a value together into one line of text." }
    ],
    output: "Each friend gets 6 slices"
  },

  walkthrough: {
    problem: "In a game, a player starts with 3 lives and a score of 0. They pick up 2 coins worth 50 points each, then lose a life. Print the score and the lives left.",
    className: "CoinGame",
    steps: [
      { pseudo: "Remember the lives (starts at 3)",
        think: "What type holds a number of lives?",
        choices: ["int", "double"], answer: 0,
        why: "You can't have half a life, so a whole number type fits: int.",
        java: "int lives = 3;" },
      { pseudo: "Remember the score (starts at 0)",
        think: "Same question: what type? And what does it start at?",
        java: "int score = 0;",
        why: "The score is a whole number too, and it starts at 0." },
      { pseudo: "Remember what one coin is worth",
        think: "Why give 50 a name instead of typing 50 later?",
        java: "int coinValue = 50;",
        why: "A name says what the number means, and if coins change to 75 you change one line." },
      { pseudo: "Add two coins to the score",
        think: "Which line changes the score that already exists?",
        choices: ["int score = score + coinValue * 2;", "score = score + coinValue * 2;"], answer: 1,
        why: "score already exists, so you don't write int again. Java works out the right side (0 + 50 * 2 = 100) and stores it back in score.",
        java: "score = score + coinValue * 2;" },
      { pseudo: "Take away one life",
        think: "Try writing this line yourself before you reveal it. It follows the same pattern as the last step.",
        java: "lives = lives - 1;",
        why: "Same pattern: the old value, minus 1, stored back in lives." },
      { pseudo: "Show the score and the lives left",
        think: "Will this print the word lives, or the number in lives?",
        choices: ["The word", "The number"], answer: 1,
        why: "lives outside the quotes is the variable, so Java prints its value. Only text inside quotes prints as written.",
        java: "System.out.println(\"Score: \" + score);\nSystem.out.println(\"Lives: \" + lives);" }
    ],
    output: "Score: 100\nLives: 2"
  },

  drills: [
    { kind: "predict", question: "What does this print?",
      code: "int apples = 5;\napples = apples + 2;\nSystem.out.println(apples);",
      sides: ["5", "7"], answer: 1,
      why: "The second line stores 5 + 2 back in apples, so apples is now 7." },
    { kind: "predict", question: "What does this print?",
      code: "int a = 7;\nint b = a;\na = 10;\nSystem.out.println(b);",
      sides: ["7", "10"], answer: 0,
      why: "b got a copy of 7. Changing a later doesn't change b." },
    { kind: "predict", question: "What does this print?",
      code: "System.out.println(\"Total: \" + 2 + 3);",
      sides: ["Total: 5", "Total: 23"], answer: 1,
      why: "Java goes left to right: text + 2 is text, then + 3 glues on another 3. Use (2 + 3) to add first." },
    { kind: "predict", question: "What does this print?",
      code: "int slices = 7 / 2;\nSystem.out.println(slices);",
      sides: ["3", "3.5"], answer: 0,
      why: "7 and 2 are both ints, so Java keeps only the whole part: 3." },
    { kind: "fix", question: "This should print 15. Which fix works?",
      code: "int score = 10;\nscore + 5;\nSystem.out.println(score);",
      sides: ["score = score + 5;", "int score = score + 5;"], answer: 0,
      why: "score + 5 on its own isn't stored anywhere. Store it back in score, without int, because score already exists.",
      fix: "int score = 10;\n{{score = score + 5;}}\nSystem.out.println(score);" },
    { kind: "fix", question: "This doesn't compile. Which line has the bug?",
      code: "String name = \"Ana\";\nSystem.out.println(\"Hi, \" + Name);",
      sides: ["Line 1", "Line 2"], answer: 1,
      why: "Java cares about capitals. The variable is name, so Name on line 2 is a different, unknown name.",
      fix: "String name = \"Ana\";\nSystem.out.println(\"Hi, \" + {{name}});" }
  ],

  parsons: {
    problem: "A rocket has 100 units of fuel. Each burn uses 15. After 3 burns, print the fuel left.",
    className: "Rocket",
    pseudo: [
      "Remember the fuel (starts at 100)",
      "Remember how much fuel one burn uses",
      "Remember how many burns there are",
      "Take away the fuel for all the burns",
      "Show the fuel left"
    ],
    lines: [
      "int fuel = 100;",
      "int fuelPerBurn = 15;",
      "int burns = 3;",
      "fuel = fuel - fuelPerBurn * burns;",
      "System.out.println(\"Fuel left: \" + fuel);"
    ],
    distractors: [
      "int fuel = fuel - fuelPerBurn * burns;",
      "System.out.println(\"Fuel left: \" + \"fuel\");"
    ],
    blank: 3,
    accept: [
      "fuel = fuel - fuelPerBurn * burns;", "fuel = fuel - burns * fuelPerBurn;",
      "fuel = fuel - (fuelPerBurn * burns);", "fuel -= fuelPerBurn * burns;", "fuel -= burns * fuelPerBurn;"
    ],
    output: "Fuel left: 55"
  },

  write: {
    problem: "A café sells drinks for $4.50 each. A customer buys 3 drinks and pays with $20. Print the total cost and the change.",
    className: "CafeOrder",
    samplePseudo: [
      "Remember the price of one drink",
      "Remember how many drinks",
      "Remember how much the customer paid",
      "Work out the total",
      "Work out the change",
      "Show the total",
      "Show the change"
    ],
    sampleJava: "double price = 4.50;\nint drinks = 3;\ndouble paid = 20.0;\ndouble total = price * drinks;\ndouble change = paid - total;\nSystem.out.println(\"Total: \" + total);\nSystem.out.println(\"Change: \" + change);",
    output: "Total: 13.5\nChange: 6.5"
  }
});
