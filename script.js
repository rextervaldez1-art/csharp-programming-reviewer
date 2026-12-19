"use strict";

const page = document.body.dataset.page;

/* ---------- Helpers ---------- */

function esc(value) {
    return String(value).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[c]);
}

// Escapes text, then turns `backtick` segments into <code>.
function fmt(value) {
    return esc(value).replace(/`([^`]+)`/g, "<code>$1</code>");
}

function getSaved(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch {
        return fallback;
    }
}

function save(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch { /* storage unavailable: the site still works, progress just isn't kept */ }
}

function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

/* ---------- Navigation and footer ---------- */

const navigation = [
    ["Home", "index.html", "home"],
    ["Lessons", "lessons.html", "lessons"],
    ["Practice", "practice.html", "practice"],
    ["Quiz", "quiz.html", "quiz"],
    ["Progress", "progress.html", "progress"]
];

document.getElementById("siteFooter").innerHTML = `
    <h3>SharpStart: C# Programming Reviewer</h3>
    <p>A learning resource for Grade 12 TVL-ICT students. Works offline.</p>
    <p>© 2026 SharpStart</p>
`;

/* ---------- Lessons ---------- */

// Block types: h = heading, p = paragraph (HTML allowed), code, ul = list (HTML allowed), tip
const lessons = [
    {
        title: "Introduction to C#",
        blocks: [
            ["p", "C# (pronounced <b>C-Sharp</b>) is a modern, object-oriented programming language created by Microsoft. It is used to build desktop apps, websites, games, and mobile apps."],
            ["h", "Your first program"],
            ["code", `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello, World!");
    }
}`],
            ["h", "What each line does"],
            ["ul", [
                "<b>using System;</b> gives access to basic system features such as <code>Console</code>.",
                "<b>class Program</b> defines a class that holds your code.",
                "<b>static void Main()</b> is the entry point. The program starts here.",
                "<b>Console.WriteLine()</b> displays text in the console."
            ]],
            ["tip", "C# is case-sensitive: <code>Console</code> works, but <code>console</code> causes an error. Most statements end with a semicolon."]
        ],
        check: { q: "Which method is the entry point of a C# program?", options: ["Start()", "Main()", "Run()", "Begin()"], answer: 1, why: "Execution always begins at Main()." }
    },
    {
        title: "Variables and Data Types",
        blocks: [
            ["p", "A <b>variable</b> is a named storage location. A <b>data type</b> decides what kind of value the variable can hold."],
            ["h", "Common data types"],
            ["ul", [
                "<code>int</code> stores whole numbers.",
                "<code>double</code> stores decimal numbers.",
                "<code>char</code> stores a single character, written in single quotes.",
                "<code>string</code> stores text, written in double quotes.",
                "<code>bool</code> stores <code>true</code> or <code>false</code>."
            ]],
            ["code", `int age = 17;
double grade = 95.5;
char letter = 'A';
string name = "Alex";
bool isStudent = true;`],
            ["h", "Naming rules"],
            ["ul", [
                "Start with a letter or underscore, never a number.",
                "No spaces, and no C# keywords such as <code>class</code> or <code>int</code>.",
                "Names are case-sensitive: <code>score</code> and <code>Score</code> are different.",
                "Convention: use camelCase, like <code>totalScore</code>."
            ]],
            ["h", "Constants and var"],
            ["code", `const double Pi = 3.14159;   // cannot be changed
var count = 10;               // the compiler infers int`],
        ],
        check: { q: "Which data type should store the value true?", options: ["int", "string", "bool", "char"], answer: 2, why: "bool holds true or false." }
    },
    {
        title: "Input, Output, and Conversion",
        blocks: [
            ["p", "Programs talk to users through the console. <code>Console.Write()</code> prints text and stays on the same line. <code>Console.WriteLine()</code> prints text and moves to the next line."],
            ["code", `Console.Write("Enter your age: ");
string text = Console.ReadLine();
int age = int.Parse(text);

Console.WriteLine("Next year you will be " + (age + 1));`],
            ["p", "<code>Console.ReadLine()</code> always returns a <b>string</b>. To do math, convert it first."],
            ["h", "Ways to convert"],
            ["ul", [
                "<code>int.Parse(\"25\")</code> turns text into an int.",
                "<code>double.Parse(\"3.5\")</code> turns text into a double.",
                "<code>Convert.ToInt32(\"25\")</code> converts a value to an int.",
                "<code>number.ToString()</code> turns a number into text."
            ]],
            ["h", "String interpolation"],
            ["code", `string name = "Alex";
int age = 17;
Console.WriteLine($"{name} is {age} years old.");`],
            ["tip", "Put <code>$</code> before the opening quote, then place variables inside curly braces."]
        ],
        check: { q: "What type of value does Console.ReadLine() return?", options: ["int", "string", "double", "bool"], answer: 1, why: "ReadLine always returns text, so convert it with int.Parse() when you need a number." }
    },
    {
        title: "Operators",
        blocks: [
            ["p", "Operators perform operations on values and variables."],
            ["h", "Arithmetic operators"],
            ["ul", [
                "<code>+</code> addition, <code>-</code> subtraction, <code>*</code> multiplication",
                "<code>/</code> division. With two ints, the decimal part is dropped: <code>10 / 4</code> is <code>2</code>.",
                "<code>%</code> modulus gives the remainder: <code>10 % 3</code> is <code>1</code>."
            ]],
            ["code", `int a = 10;
int b = 3;
Console.WriteLine(a + b);  // 13
Console.WriteLine(a / b);  // 3
Console.WriteLine(a % b);  // 1`],
            ["h", "Assignment shortcuts"],
            ["code", `int score = 5;
score += 3;   // score is now 8
score++;      // score is now 9`],
            ["h", "Comparison and logical operators"],
            ["ul", [
                "<code>==</code> equal to, <code>!=</code> not equal to, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>",
                "<code>&amp;&amp;</code> AND: both sides must be true.",
                "<code>||</code> OR: at least one side must be true.",
                "<code>!</code> NOT: reverses true and false."
            ]],
            ["tip", "<code>=</code> assigns a value. <code>==</code> compares two values. Mixing them up is a very common mistake."]
        ],
        check: { q: "What is the value of 17 % 5?", options: ["3", "2", "12", "3.4"], answer: 1, why: "17 divided by 5 is 3 with a remainder of 2." }
    },
    {
        title: "Conditional Statements",
        blocks: [
            ["p", "Conditional statements run different code depending on whether a condition is true or false."],
            ["code", `int score = 85;

if (score >= 90)
{
    Console.WriteLine("Excellent");
}
else if (score >= 75)
{
    Console.WriteLine("Passed");
}
else
{
    Console.WriteLine("Needs Improvement");
}`],
            ["ul", [
                "<b>if</b> checks the first condition.",
                "<b>else if</b> checks another condition when the earlier ones were false.",
                "<b>else</b> runs when no condition was true."
            ]],
            ["h", "Combining conditions"],
            ["code", `int age = 16;
bool hasId = true;

if (age >= 15 && hasId)
{
    Console.WriteLine("Allowed to enter");
}`],
            ["tip", "C# checks conditions from top to bottom and runs only the first block that is true."]
        ],
        check: { q: "With score = 85 in the example above, what is displayed?", options: ["Excellent", "Passed", "Needs Improvement", "Nothing"], answer: 1, why: "85 is not >= 90, but it is >= 75, so the second block runs." }
    },
    {
        title: "Switch Statement",
        blocks: [
            ["p", "A <b>switch</b> statement chooses one of many paths based on a single value. It is cleaner than a long chain of else if."],
            ["code", `int day = 3;

switch (day)
{
    case 1:
        Console.WriteLine("Monday");
        break;
    case 2:
        Console.WriteLine("Tuesday");
        break;
    case 3:
        Console.WriteLine("Wednesday");
        break;
    default:
        Console.WriteLine("Another day");
        break;
}`],
            ["ul", [
                "Each <b>case</b> is a possible value.",
                "<b>break</b> ends the case so the program does not continue into the next one.",
                "<b>default</b> runs when no case matches."
            ]]
        ],
        check: { q: "Which keyword runs when no case matches?", options: ["else", "default", "otherwise", "none"], answer: 1, why: "default is the fallback in a switch statement." }
    },
    {
        title: "Loops",
        blocks: [
            ["p", "Loops repeat a block of code while a condition is true."],
            ["h", "for loop"],
            ["code", `for (int i = 1; i <= 5; i++)
{
    Console.WriteLine(i);
}`],
            ["p", "A for loop has three parts: start (<code>int i = 1</code>), condition (<code>i &lt;= 5</code>), and step (<code>i++</code>). Use it when you know how many times to repeat."],
            ["h", "while loop"],
            ["code", `int i = 1;
while (i <= 5)
{
    Console.WriteLine(i);
    i++;
}`],
            ["h", "do-while loop"],
            ["code", `int n = 10;
do
{
    Console.WriteLine(n);
    n++;
} while (n < 5);   // prints 10 once`],
            ["p", "A do-while loop always runs <b>at least once</b> because it checks the condition after the body."],
            ["h", "break and continue"],
            ["ul", [
                "<code>break</code> exits the loop immediately.",
                "<code>continue</code> skips the rest of the current round and goes to the next."
            ]],
            ["tip", "If the condition never becomes false, the loop never ends. This is called an infinite loop."]
        ],
        check: { q: "How many times does for (int i = 0; i < 4; i++) repeat?", options: ["3", "4", "5", "Forever"], answer: 1, why: "i takes the values 0, 1, 2, and 3, which is 4 rounds." }
    },
    {
        title: "Arrays",
        blocks: [
            ["p", "An <b>array</b> stores several values of the same type under one name."],
            ["code", `int[] scores = new int[3];
scores[0] = 90;
scores[1] = 85;
scores[2] = 78;

string[] names = { "Ana", "Ben", "Cara" };

Console.WriteLine(names[1]);      // Ben
Console.WriteLine(names.Length);  // 3`],
            ["ul", [
                "Index numbers start at <b>0</b>.",
                "An array of size 5 has indexes 0 to 4.",
                "<code>.Length</code> gives the number of elements."
            ]],
            ["h", "Looping through an array"],
            ["code", `foreach (string n in names)
{
    Console.WriteLine(n);
}`],
            ["tip", "Using an index that does not exist, like <code>names[3]</code> here, causes an IndexOutOfRangeException."]
        ],
        check: { q: "What is the last valid index of an array with 6 elements?", options: ["6", "7", "5", "1"], answer: 2, why: "Indexes start at 0, so 6 elements use indexes 0 to 5." }
    },
    {
        title: "Strings",
        blocks: [
            ["p", "A <b>string</b> is text. C# gives you many built-in tools to work with strings."],
            ["code", `string word = "Programming";

Console.WriteLine(word.Length);          // 11
Console.WriteLine(word.ToUpper());       // PROGRAMMING
Console.WriteLine(word.ToLower());       // programming
Console.WriteLine(word.Substring(0, 3)); // Pro
Console.WriteLine(word.Contains("gram"));// True
Console.WriteLine(word.Replace("m", "M"));// PrograMMing
Console.WriteLine("  hi  ".Trim());      // hi`],
            ["h", "Joining strings"],
            ["code", `string first = "Code";
string second = "Sharp";
Console.WriteLine(first + second);        // CodeSharp
Console.WriteLine($"{first} {second}");   // Code Sharp`],
            ["tip", "If one side of + is a string, C# joins instead of adds: <code>\"5\" + 3</code> gives <code>\"53\"</code>."]
        ],
        check: { q: "What does \"Programming\".Substring(0, 3) return?", options: ["Prog", "Pro", "rog", "Pr"], answer: 1, why: "Substring(start, length) takes 3 characters starting at index 0." }
    },
    {
        title: "Methods",
        blocks: [
            ["p", "A <b>method</b> is a named block of code that does one job. Methods make programs organized and reusable."],
            ["code", `static void Greet(string name)
{
    Console.WriteLine("Welcome, " + name + "!");
}

static int Add(int a, int b)
{
    return a + b;
}

static void Main()
{
    Greet("Alex");
    int total = Add(4, 6);
    Console.WriteLine(total);   // 10
}`],
            ["ul", [
                "<b>void</b> means the method does not return a value.",
                "A return type such as <b>int</b> means the method must <code>return</code> a value of that type.",
                "<b>Parameters</b> are the values a method receives, like <code>name</code> or <code>a</code> and <code>b</code>.",
                "Calling a method runs its code."
            ]]
        ],
        check: { q: "Which keyword sends a value back from a method?", options: ["send", "give", "return", "out"], answer: 2, why: "return ends the method and sends a value to the caller." }
    },
    {
        title: "Classes and Objects",
        blocks: [
            ["p", "A <b>class</b> is a blueprint. An <b>object</b> is something created from that blueprint using <code>new</code>."],
            ["code", `class Student
{
    public string Name;
    public int Grade;

    public Student(string name, int grade)
    {
        Name = name;
        Grade = grade;
    }

    public void Introduce()
    {
        Console.WriteLine($"I am {Name}, Grade {Grade}.");
    }
}

static void Main()
{
    Student s = new Student("Ana", 12);
    s.Introduce();   // I am Ana, Grade 12.
}`],
            ["ul", [
                "<b>Fields</b> store data (<code>Name</code>, <code>Grade</code>).",
                "A <b>constructor</b> has the same name as the class and runs when an object is created.",
                "<b>Methods</b> define what the object can do.",
                "<b>public</b> means the member can be accessed from outside the class."
            ]]
        ],
        check: { q: "Which keyword creates a new object?", options: ["make", "create", "new", "object"], answer: 2, why: "new creates an object and runs its constructor." }
    },
    {
        title: "Exception Handling",
        blocks: [
            ["p", "An <b>exception</b> is an error that happens while the program runs. Use <b>try-catch</b> so the program does not crash."],
            ["code", `try
{
    Console.Write("Enter a number: ");
    int n = int.Parse(Console.ReadLine());
    Console.WriteLine(100 / n);
}
catch (FormatException)
{
    Console.WriteLine("Please type digits only.");
}
catch (DivideByZeroException)
{
    Console.WriteLine("You cannot divide by zero.");
}
finally
{
    Console.WriteLine("Done.");
}`],
            ["ul", [
                "<b>try</b> holds code that might fail.",
                "<b>catch</b> handles a specific kind of error.",
                "<b>finally</b> always runs, whether or not an error happened."
            ]]
        ],
        check: { q: "Which block always runs, even after an error?", options: ["try", "catch", "finally", "else"], answer: 2, why: "finally runs whether or not an exception occurred." }
    }
];

function renderBlocks(blocks) {
    return blocks.map(([type, value]) => {
        if (type === "h") return `<h3>${value}</h3>`;
        if (type === "p") return `<p>${value}</p>`;
        if (type === "code") return `<pre><code>${esc(value)}</code></pre>`;
        if (type === "ul") return `<ul>${value.map(i => `<li>${i}</li>`).join("")}</ul>`;
        if (type === "tip") return `<div class="tip"><b>Tip:</b> ${value}</div>`;
        return "";
    }).join("");
}

function renderLessons() {
    const area = document.getElementById("lessonList");
    let completed = getSaved("ss_lessons", []);

    function startIndex() {
        const n = parseInt(location.hash.slice(1), 10);
        if (n >= 1 && n <= lessons.length) return n - 1;
        const last = getSaved("ss_lastLesson", 0);
        return last >= 0 && last < lessons.length ? last : 0;
    }

    area.innerHTML = `
        <nav class="lesson-menu" aria-label="Lessons"></nav>
        <article class="lesson-item" id="lessonBody"></article>
    `;
    const menu = area.querySelector(".lesson-menu");
    const body = document.getElementById("lessonBody");

    function drawMenu(current) {
        menu.innerHTML = lessons.map((lesson, i) => `
            <button type="button" data-index="${i}" class="${i === current ? "active" : ""}">
                <span>${i + 1}. ${esc(lesson.title)}</span>
                <span class="tick">${completed.includes(i) ? "✓" : ""}</span>
            </button>
        `).join("");
    }

    function setCompleted(i, state) {
        completed = completed.filter(x => x !== i);
        if (state) completed.push(i);
        save("ss_lessons", completed);
    }

    function show(i, scroll) {
        const lesson = lessons[i];
        const done = completed.includes(i);
        save("ss_lastLesson", i);
        try { history.replaceState(null, "", "#" + (i + 1)); } catch { /* file:// restrictions */ }
        drawMenu(i);

        body.innerHTML = `
            <div class="lesson-top">
                <span class="muted">Lesson ${i + 1} of ${lessons.length}. ${completed.length} completed.</span>
                <div class="meter"><span style="width:${completed.length / lessons.length * 100}%"></span></div>
            </div>
            <h2>${esc(lesson.title)}</h2>
            ${renderBlocks(lesson.blocks)}
            <section class="check-box">
                <h3>Checkpoint</h3>
                <p>${fmt(lesson.check.q)}</p>
                <div id="checkOptions">
                    ${lesson.check.options.map((o, j) => `
                        <button type="button" class="answer-option" data-opt="${j}">${esc(o)}</button>
                    `).join("")}
                </div>
                <div class="feedback" id="checkFb" role="status"></div>
            </section>
            <div class="lesson-actions">
                <button type="button" class="btn btn-ghost" id="prevLesson" ${i === 0 ? "disabled" : ""}>Previous lesson</button>
                <button type="button" class="btn ${done ? "btn-done" : ""}" id="toggleDone">${done ? "✓ Completed (click to undo)" : "Mark as completed"}</button>
                <button type="button" class="btn" id="nextLesson" ${i === lessons.length - 1 ? "disabled" : ""}>Next lesson</button>
            </div>
        `;

        body.querySelectorAll("#checkOptions .answer-option").forEach(btn => {
            btn.addEventListener("click", () => {
                const picked = Number(btn.dataset.opt);
                const fb = document.getElementById("checkFb");
                if (picked === lesson.check.answer) {
                    body.querySelectorAll("#checkOptions .answer-option").forEach((b, j) => {
                        b.disabled = true;
                        if (j === picked) b.classList.add("correct");
                    });
                    fb.className = "feedback good";
                    fb.textContent = "Correct! " + lesson.check.why + (done ? "" : " Lesson marked as completed.");
                    if (!done) {
                        setCompleted(i, true);
                        drawMenu(i);
                        const toggle = document.getElementById("toggleDone");
                        toggle.textContent = "✓ Completed (click to undo)";
                        toggle.classList.add("btn-done");
                    }
                } else {
                    btn.classList.add("wrong");
                    btn.disabled = true;
                    fb.className = "feedback bad";
                    fb.textContent = "Not quite. Try another answer.";
                }
            });
        });

        document.getElementById("toggleDone").addEventListener("click", () => {
            setCompleted(i, !completed.includes(i));
            show(i, false);
        });
        document.getElementById("prevLesson").addEventListener("click", () => show(i - 1, true));
        document.getElementById("nextLesson").addEventListener("click", () => show(i + 1, true));

        if (scroll) body.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    menu.addEventListener("click", event => {
        const button = event.target.closest("button[data-index]");
        if (button) show(Number(button.dataset.index), true);
    });

    show(startIndex(), false);
}

/* ---------- Practice ---------- */

// type "choice": predict the output. type "fill": type the missing code (___).
const exercises = [
    { type: "fill", title: "Display text", instruction: "Complete the statement so it prints Hello on the console.", code: 'Console.___("Hello");', accept: ["WriteLine", "Write"], hint: "It is the method that displays text.", show: "WriteLine" },
    { type: "fill", title: "Declare a variable", instruction: "Declare an integer variable named `age`.", code: "___ age = 17;", accept: ["int"], hint: "Whole numbers use this data type.", show: "int" },
    { type: "choice", title: "Add two numbers", instruction: "What is the output?", code: "int a = 4;\nint b = 3;\nConsole.WriteLine(a + b);", options: ["43", "7", "a + b", "1"], answer: 1, hint: "Both values are ints, so + adds them.", show: "7" },
    { type: "fill", title: "Read user input", instruction: "Complete the code to read a line of text typed by the user.", code: "string name = Console.___();", accept: ["ReadLine"], hint: "It is the opposite of WriteLine.", show: "ReadLine" },
    { type: "choice", title: "Modulus", instruction: "What is the output?", code: "Console.WriteLine(10 % 3);", options: ["3", "0", "1", "3.33"], answer: 2, hint: "% gives the remainder of a division.", show: "1" },
    { type: "fill", title: "Write a condition", instruction: "Complete the if statement so it checks whether `number` is greater than 10.", code: "if (number ___ 10)", accept: [">"], hint: "Use a comparison operator.", show: ">" },
    { type: "choice", title: "Integer division", instruction: "What is the output?", code: "Console.WriteLine(7 / 2);", options: ["3.5", "3", "4", "2"], answer: 1, hint: "Both numbers are ints, so the decimal part is dropped.", show: "3" },
    { type: "fill", title: "For loop step", instruction: "Complete the for loop so it counts from 1 to 5.", code: "for (int i = 1; i <= 5; ___)", accept: ["i++", "++i", "i+=1", "i=i+1"], hint: "Increase i by 1 each round.", show: "i++" },
    { type: "choice", title: "Loop sum", instruction: "What is the output?", code: "int sum = 0;\nfor (int i = 1; i <= 3; i++)\n{\n    sum += i;\n}\nConsole.WriteLine(sum);", options: ["3", "5", "6", "123"], answer: 2, hint: "Add 1 + 2 + 3.", show: "6" },
    { type: "choice", title: "Joining text and numbers", instruction: "What is the output?", code: 'Console.WriteLine("5" + 3);', options: ["8", "53", "5 3", "Error"], answer: 1, hint: "One side is a string, so + joins them.", show: "53" },
    { type: "fill", title: "Create an array", instruction: "Complete the code to create an int array with 3 elements.", code: "int[] nums = ___ int[3];", accept: ["new"], hint: "This keyword creates new objects and arrays.", show: "new" },
    { type: "choice", title: "Array index", instruction: "What is the output?", code: "int[] n = { 2, 4, 6 };\nConsole.WriteLine(n[1]);", options: ["2", "4", "6", "1"], answer: 1, hint: "Index 0 is the first element.", show: "4" },
    { type: "fill", title: "A method with no return", instruction: "Complete the method header for a method that returns nothing.", code: "static ___ Greet()", accept: ["void"], hint: "It means no value is returned.", show: "void" },
    { type: "fill", title: "Handle errors", instruction: "Complete the block that handles an exception.", code: "try { ... }\n___ (Exception ex) { ... }", accept: ["catch"], hint: "try is paired with this keyword.", show: "catch" },
    { type: "fill", title: "Create an object", instruction: "Complete the code to create a Student object.", code: "Student s = ___ Student();", accept: ["new"], hint: "Same keyword used to create arrays.", show: "new" }
];

function renderPractice() {
    const area = document.getElementById("practiceList");
    const summary = document.getElementById("practiceSummary");
    const solved = new Set(getSaved("ss_solved", []));

    function updateSummary() {
        summary.innerHTML = `<b>${solved.size}</b> of ${exercises.length} exercises solved
            <div class="meter"><span style="width:${solved.size / exercises.length * 100}%"></span></div>`;
    }

    area.innerHTML = exercises.map((ex, i) => `
        <article class="content-card exercise" id="ex${i}">
            <h2>${i + 1}. ${esc(ex.title)}</h2>
            <p>${fmt(ex.instruction)}</p>
            <pre><code>${esc(ex.code)}</code></pre>
            ${ex.type === "choice" ? `
                <div>${ex.options.map((o, j) => `
                    <button type="button" class="answer-option" data-ex="${i}" data-opt="${j}">${esc(o)}</button>
                `).join("")}</div>
            ` : `
                <div class="fill-row">
                    <input type="text" class="fill" id="fill${i}" autocomplete="off" spellcheck="false" placeholder="Type the missing code" aria-label="Your answer for exercise ${i + 1}">
                    <button type="button" class="btn" data-check="${i}">Check</button>
                </div>
            `}
            <div class="feedback" id="fb${i}" role="status"></div>
            <div class="info-box" id="info${i}" hidden></div>
            <p class="ex-tools">
                <button type="button" class="link-btn" data-hint="${i}">Show hint</button>
                <button type="button" class="link-btn" data-reveal="${i}">Show answer</button>
            </p>
        </article>
    `).join("");

    function markSolved(i, message) {
        const ex = exercises[i];
        const card = document.getElementById("ex" + i);
        card.classList.add("solved");
        const fb = document.getElementById("fb" + i);
        fb.className = "feedback good";
        fb.textContent = message;
        if (ex.type === "choice") {
            card.querySelectorAll(".answer-option").forEach((b, j) => {
                b.disabled = true;
                if (j === ex.answer) b.classList.add("correct");
            });
        } else {
            const input = document.getElementById("fill" + i);
            input.disabled = true;
            card.querySelector("[data-check]").disabled = true;
        }
        solved.add(i);
        save("ss_solved", [...solved]);
        updateSummary();
    }

    function checkFill(i) {
        const ex = exercises[i];
        const input = document.getElementById("fill" + i);
        const value = input.value.replace(/\s+/g, "");
        const fb = document.getElementById("fb" + i);
        if (!value) {
            fb.className = "feedback bad";
            fb.textContent = "Type your answer first.";
            return;
        }
        if (ex.accept.some(a => a.replace(/\s+/g, "") === value)) {
            markSolved(i, "Correct!");
        } else {
            fb.className = "feedback bad";
            fb.textContent = "Not quite. Remember that C# is case-sensitive. Try the hint.";
        }
    }

    area.addEventListener("click", event => {
        const t = event.target;
        if (t.matches("[data-opt]")) {
            const i = Number(t.dataset.ex);
            if (Number(t.dataset.opt) === exercises[i].answer) {
                markSolved(i, "Correct!");
            } else {
                t.classList.add("wrong");
                t.disabled = true;
                const fb = document.getElementById("fb" + i);
                fb.className = "feedback bad";
                fb.textContent = "Not quite. Try again.";
            }
        } else if (t.matches("[data-check]")) {
            checkFill(Number(t.dataset.check));
        } else if (t.matches("[data-hint]") || t.matches("[data-reveal]")) {
            const reveal = t.matches("[data-reveal]");
            const i = Number(reveal ? t.dataset.reveal : t.dataset.hint);
            const box = document.getElementById("info" + i);
            const text = reveal ? "Answer: " + exercises[i].show : "Hint: " + exercises[i].hint;
            box.hidden = false;
            box.innerHTML = fmt(text).replace(/^(Answer: )(.*)$/, "$1<code>$2</code>");
        }
    });

    area.addEventListener("keydown", event => {
        if (event.key === "Enter" && event.target.matches("input.fill")) {
            checkFill(Number(event.target.id.replace("fill", "")));
        }
    });

    solved.forEach(i => { if (i < exercises.length) markSolved(i, "Solved"); });
    updateSummary();
}

/* ---------- Quiz (50 questions, shuffled each attempt) ---------- */

const Q = (question, correct, ...wrong) => ({ question, correct, options: [correct, ...wrong] });

const bank = [
    Q("Who developed the C# programming language?", "Microsoft", "Google", "Apple", "IBM"),
    Q("C# is best described as which type of language?", "Object-oriented programming language", "Markup language", "Styling language", "Database query language"),
    Q("What does `using System;` do?", "Gives access to basic system classes such as Console", "Declares a variable", "Ends the program", "Creates a new class"),
    Q("Which method is the entry point of a C# program?", "Main()", "Start()", "Run()", "Begin()"),
    Q("Which symbol ends most C# statements?", "Semicolon (;)", "Colon (:)", "Period (.)", "Comma (,)"),
    Q("Which method displays text and then moves to a new line?", "Console.WriteLine()", "Console.ReadLine()", "Console.Clear()", "Console.Input()"),
    Q("What data type does `Console.ReadLine()` return?", "string", "int", "bool", "char"),
    Q("Which symbols start a single-line comment?", "//", "#", "--", "<!--"),
    Q("Which data type stores whole numbers?", "int", "string", "double", "bool"),
    Q("Which data type stores decimal numbers?", "double", "int", "char", "bool"),
    Q("Which data type stores a single character?", "char", "string", "int", "bool"),
    Q("Which data type stores text?", "string", "char", "int", "bool"),
    Q("Which data type stores true or false?", "bool", "int", "string", "double"),
    Q("Which is a valid variable name?", "totalScore", "2score", "total score", "class"),
    Q("Which keyword creates a value that cannot be changed?", "const", "var", "static", "void"),
    Q("What does `int.Parse(\"25\")` return?", "The number 25 as an int", "The text 25", "The decimal 25.0", "An error every time"),
    Q("Which symbol starts an interpolated string, as in `$\"Hi {name}\"`?", "$", "@", "#", "&"),
    Q("What is the result of `7 % 3`?", "1", "2", "0", "3"),
    Q("What is the result of `10 / 4` when both numbers are ints?", "2", "2.5", "3", "4"),
    Q("Which operator checks whether two values are equal?", "==", "=", "!=", "=>"),
    Q("Which operator assigns a value to a variable?", "=", "==", "!=", "&&"),
    Q("Which operator means logical AND?", "&&", "||", "!", "%"),
    Q("Which operator means logical OR?", "||", "&&", "!", "=="),
    Q("What is printed? `int a = 5; a += 3; Console.WriteLine(a);`", "8", "5", "3", "53"),
    Q("Which statement is used for decision-making?", "if", "using", "class", "namespace"),
    Q("Which block runs when none of the earlier conditions are true?", "else", "case", "finally", "break"),
    Q("Which keyword ends a case in a switch statement?", "break", "stop", "exit", "end"),
    Q("Which switch label runs when no case matches?", "default", "else", "otherwise", "none"),
    Q("Which loop is best when the number of repetitions is known?", "for", "if", "switch", "class"),
    Q("Which loop repeats as long as its condition is true?", "while", "if", "using", "namespace"),
    Q("What is special about a do-while loop?", "It always runs at least once", "It never runs", "It runs only twice", "It runs only if the condition is false"),
    Q("How many times does `for (int i = 1; i <= 3; i++)` repeat?", "3", "1", "2", "4"),
    Q("What does `break` do inside a loop?", "Exits the loop immediately", "Skips to the next round", "Restarts the loop", "Pauses the program"),
    Q("What does `continue` do inside a loop?", "Skips to the next round of the loop", "Exits the loop", "Stops the program", "Declares a variable"),
    Q("Which line correctly creates an int array of 5 elements?", "int[] nums = new int[5];", "int nums = [5];", "array int nums(5);", "int nums{5};"),
    Q("What is the index of the first element in an array?", "0", "1", "-1", "2"),
    Q("What is the last valid index of an array with 5 elements?", "4", "5", "6", "3"),
    Q("Which property gives the number of elements in an array?", "Length", "Size", "Count()", "Total"),
    Q("Which loop goes through every item in a collection?", "foreach", "do", "switch", "goto"),
    Q("What is the value of `\"Hello\".Length`?", "5", "4", "6", "0"),
    Q("What does `\"hello\".ToUpper()` return?", "HELLO", "Hello", "hello", "hELLO"),
    Q("What is printed? `Console.WriteLine(\"5\" + 3);`", "53", "8", "5 3", "Error"),
    Q("What does `void` mean in a method declaration?", "The method does not return a value", "The method returns an int", "The method returns a string", "The method repeats forever"),
    Q("Which keyword sends a value back from a method?", "return", "send", "give", "out"),
    Q("What are the values a method receives called?", "Parameters", "Loops", "Operators", "Comments"),
    Q("What is a class in C#?", "A blueprint for creating objects", "A data type for decimals", "A loop structure", "A type of comment"),
    Q("Which keyword creates a new object?", "new", "make", "create", "object"),
    Q("What is a constructor?", "A special method that runs when an object is created", "A loop that never ends", "A type of variable", "A comment style"),
    Q("What is the purpose of a try-catch block?", "To handle errors that happen while the program runs", "To repeat code", "To declare variables", "To compare two values"),
    Q("Which block always runs, whether or not an error occurred?", "finally", "catch", "try", "else")
];

let quiz = null;

function showQuizStart() {
    const area = document.getElementById("quizArea");
    const best = getSaved("ss_best", null);
    area.innerHTML = `
        <h2>Ready for ${bank.length} questions?</h2>
        <p>Questions appear in a random order, and the answer choices are shuffled every time you play. You see the correct answer right after you choose.</p>
        ${best !== null ? `<p>Your best score so far: <b>${best}%</b></p>` : ""}
        <button type="button" class="btn" id="startQuiz">Start quiz</button>
    `;
    document.getElementById("startQuiz").addEventListener("click", startQuiz);
}

function startQuiz() {
    quiz = {
        items: shuffle(bank).map(q => ({ question: q.question, correct: q.correct, options: shuffle(q.options) })),
        index: 0,
        score: 0,
        picked: null,
        missed: []
    };
    showQuestion();
}

function showQuestion() {
    const area = document.getElementById("quizArea");
    const total = quiz.items.length;
    const item = quiz.items[quiz.index];
    quiz.picked = null;

    area.innerHTML = `
        <div class="quiz-meta">
            <span>Question ${quiz.index + 1} of ${total}</span>
            <span>Score: ${quiz.score}</span>
        </div>
        <div class="progress-track">
            <div class="progress-fill" style="width:${quiz.index / total * 100}%"></div>
        </div>
        <h2>${fmt(item.question)}</h2>
        <div id="quizOptions">
            ${item.options.map((o, i) => `
                <button type="button" class="answer-option" data-index="${i}">${String.fromCharCode(65 + i)}. ${esc(o)}</button>
            `).join("")}
        </div>
        <div id="quizFeedback" class="quiz-feedback" role="status"></div>
        <div class="quiz-controls">
            <button type="button" class="btn" id="nextQuestion" disabled>${quiz.index === total - 1 ? "Finish quiz" : "Next question"}</button>
        </div>
    `;

    area.querySelectorAll(".answer-option").forEach(button => {
        button.addEventListener("click", () => chooseAnswer(Number(button.dataset.index)));
    });
    document.getElementById("nextQuestion").addEventListener("click", nextQuestion);
}

function chooseAnswer(index) {
    if (quiz.picked !== null) return;
    quiz.picked = index;

    const item = quiz.items[quiz.index];
    const correctIndex = item.options.indexOf(item.correct);
    const feedback = document.getElementById("quizFeedback");

    document.querySelectorAll(".answer-option").forEach((option, i) => {
        option.disabled = true;
        if (i === correctIndex) option.classList.add("correct");
        if (i === index && i !== correctIndex) option.classList.add("wrong");
    });

    if (index === correctIndex) {
        quiz.score++;
        feedback.textContent = "Correct!";
        feedback.style.color = "#16865a";
    } else {
        quiz.missed.push({ question: item.question, yours: item.options[index], correct: item.correct });
        feedback.textContent = "Incorrect. Correct answer: " + item.correct;
        feedback.style.color = "#c04b4b";
    }
    document.getElementById("nextQuestion").disabled = false;
}

function nextQuestion() {
    if (quiz.picked === null) return;
    quiz.index++;
    if (quiz.index < quiz.items.length) showQuestion();
    else finishQuiz();
}

function finishQuiz() {
    const total = quiz.items.length;
    const percentage = Math.round(quiz.score / total * 100);

    const history = getSaved("ss_history", []);
    history.push({ date: new Date().toLocaleString(), score: quiz.score, total, percentage });
    save("ss_history", history);
    save("ss_last", percentage);
    save("ss_best", Math.max(getSaved("ss_best", 0), percentage));

    const message = percentage >= 90 ? "Excellent work!"
        : percentage >= 75 ? "Good work! Keep learning."
        : "Keep practicing. Review the lessons and try again.";

    document.getElementById("quizArea").innerHTML = `
        <div class="quiz-result">
            <h2>Quiz completed</h2>
            <p>You scored ${quiz.score} out of ${total}.</p>
            <div class="big">${percentage}%</div>
            <p>${message}</p>
            <button type="button" class="btn" id="retryQuiz">Try again with new order</button>
            <a href="progress.html" class="btn btn-ghost">View progress</a>
        </div>
        ${quiz.missed.length ? `
            <div class="review-list">
                <h3>Questions to review (${quiz.missed.length})</h3>
                ${quiz.missed.map(m => `
                    <div class="review-item">
                        <b>${fmt(m.question)}</b>
                        <span class="your">Your answer: ${esc(m.yours)}</span><br>
                        <span class="right">Correct answer: ${esc(m.correct)}</span>
                    </div>
                `).join("")}
            </div>
        ` : ""}
    `;
    document.getElementById("retryQuiz").addEventListener("click", startQuiz);
}

/* ---------- Progress ---------- */

function renderProgress() {
    const area = document.getElementById("progressArea");
    const completed = getSaved("ss_lessons", []);
    const solved = getSaved("ss_solved", []);
    const last = getSaved("ss_last", 0);
    const best = getSaved("ss_best", 0);
    const history = getSaved("ss_history", []);

    area.innerHTML = `
        <div class="stat-grid">
            <div class="stat-card"><h2>${completed.length}/${lessons.length}</h2><p>Completed lessons</p></div>
            <div class="stat-card"><h2>${solved.length}/${exercises.length}</h2><p>Solved exercises</p></div>
            <div class="stat-card"><h2>${last}%</h2><p>Latest quiz score</p></div>
            <div class="stat-card"><h2>${best}%</h2><p>Best quiz score</p></div>
        </div>

        <article class="content-card check-list" style="margin-top:25px;">
            <h2>Lesson completion</h2>
            ${lessons.map((lesson, i) => `
                <p>${completed.includes(i) ? "✓" : "○"} <a href="lessons.html#${i + 1}">${esc(lesson.title)}</a></p>
            `).join("")}
        </article>

        <article class="content-card" style="margin-top:20px;">
            <h2>Quiz history</h2>
            ${history.length ? history.slice().reverse().map(item => `
                <p>${esc(item.date)}: <b>${item.score}/${item.total} (${item.percentage}%)</b></p>
            `).join("") : "<p>No quiz attempts yet. Take the quiz to see your results here.</p>"}
        </article>

        <button type="button" class="reset-btn" id="resetProgress">Reset my progress</button>
    `;

    document.getElementById("resetProgress").addEventListener("click", () => {
        if (!confirm("Reset your lesson progress, solved exercises, and quiz history?")) return;
        ["ss_lessons", "ss_lastLesson", "ss_solved", "ss_last", "ss_best", "ss_history"].forEach(key => {
            try { localStorage.removeItem(key); } catch { /* ignore */ }
        });
        renderProgress();
    });
}

/* ---------- Home ---------- */

function renderHome() {
    const box = document.getElementById("homeStatus");
    const completed = getSaved("ss_lessons", []);
    const last = getSaved("ss_lastLesson", 0);

    if (completed.length === 0) {
        box.innerHTML = `<a href="lessons.html" class="btn">Start learning</a>`;
    } else if (completed.length >= lessons.length) {
        box.innerHTML = `
            <a href="quiz.html" class="btn">Take the quiz</a>
            <span class="muted">All ${lessons.length} lessons completed.</span>`;
    } else {
        const next = completed.includes(last) ? completed.length : last;
        const target = lessons.findIndex((_, i) => !completed.includes(i));
        const go = target === -1 ? next : target;
        box.innerHTML = `
            <a href="lessons.html#${go + 1}" class="btn">Continue: ${esc(lessons[go].title)}</a>
            <span class="muted">${completed.length} of ${lessons.length} lessons completed.</span>`;
    }
}

/* ---------- Interactive header ---------- */

function buildHeader() {
    const badges = {
        lessons: getSaved("ss_lessons", []).length + "/" + lessons.length,
        practice: getSaved("ss_solved", []).length + "/" + exercises.length,
        quiz: getSaved("ss_best", null) !== null ? getSaved("ss_best", 0) + "%" : ""
    };

    const header = document.getElementById("siteHeader");
    header.innerHTML = `
        <div class="navbar">
            <a href="index.html" class="brand" aria-label="SharpStart home">
                <img src="logo.svg" alt="" class="brand-logo">
                <span class="brand-text">
                    <b>SharpStart</b>
                </span>
            </a>
            <button type="button" class="menu-toggle" id="menuToggle"
                aria-expanded="false" aria-controls="navLinks" aria-label="Toggle menu">
                <span></span><span></span><span></span>
            </button>
            <nav class="nav-links" id="navLinks">
                ${navigation.map(item => `
                    <a href="${item[1]}" class="${page === item[2] ? "active" : ""}"
                       ${page === item[2] ? 'aria-current="page"' : ""}>
                        ${item[0]}
                        ${badges[item[2]] ? `<span class="nav-badge">${badges[item[2]]}</span>` : ""}
                    </a>
                `).join("")}
            </nav>
        </div>
        <div class="scroll-bar" id="scrollBar"></div>
    `;

    const toggle = document.getElementById("menuToggle");
    const links = document.getElementById("navLinks");

    function setMenu(open) {
        links.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
    links.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", event => { if (event.key === "Escape") setMenu(false); });
    document.addEventListener("click", event => { if (!header.contains(event.target)) setMenu(false); });

    const bar = document.getElementById("scrollBar");
    function onScroll() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
        header.classList.toggle("scrolled", window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
}

/* ---------- Start ---------- */

buildHeader();

if (page === "home") renderHome();
if (page === "lessons") renderLessons();
if (page === "practice") renderPractice();
if (page === "quiz") showQuizStart();
if (page === "progress") renderProgress();.
