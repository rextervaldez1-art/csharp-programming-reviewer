
const lessons = [
    {
        title: "Introduction to C#",
        description: "Understand the basics of C# programming.",
        content: `
            <h3>Introduction to C#</h3>
            <p>C# (pronounced C-Sharp) is a modern, object-oriented programming language developed by Microsoft. It is commonly used to create desktop applications, web applications, and games.</p>
            <p><b>Basic structure of a C# program:</b></p>
            <pre>using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello, World!");
    }
}</pre>
            <p><b>Explanation:</b></p>
            <ul>
                <li><b>using System;</b> - Allows access to basic system features.</li>
                <li><b>class Program</b> - Defines a class.</li>
                <li><b>static void Main()</b> - The entry point of this program.</li>
                <li><b>Console.WriteLine()</b> - Displays text in the console.</li>
            </ul>`
    },
    {
        title: "Variables and Data Types",
        description: "Learn how to store and use information.",
        content: `
            <h3>Variables and Data Types</h3>
            <p>A variable is a named storage location used to hold data in a program. Each variable has a data type that determines what kind of value it can store.</p>
            <p><b>Common data types:</b></p>
            <ul>
                <li><b>int</b> - Whole numbers.</li>
                <li><b>double</b> - Decimal numbers.</li>
                <li><b>char</b> - A single character.</li>
                <li><b>string</b> - A sequence of characters.</li>
                <li><b>bool</b> - True or false values.</li>
            </ul>
            <pre>int age = 17;
double grade = 95.5;
char letter = 'A';
string name = "Alex";
bool isStudent = true;</pre>
            <p>Choose a data type that matches the information you need to store.</p>`
    },
    {
        title: "Operators",
        description: "Understand arithmetic and comparison operators.",
        content: `
            <h3>Operators</h3>
            <p>Operators are symbols used to perform operations on values and variables.</p>
            <ul>
                <li><b>+</b> Addition</li>
                <li><b>-</b> Subtraction</li>
                <li><b>*</b> Multiplication</li>
                <li><b>/</b> Division</li>
                <li><b>%</b> Modulus (remainder)</li>
                <li><b>==</b> Equal to</li>
                <li><b>!=</b> Not equal to</li>
            </ul>
            <pre>int a = 10;
int b = 5;

int sum = a + b;
int difference = a - b;
int product = a * b;</pre>
            <p>Operators help programs calculate values and compare information.</p>`
    },
    {
        title: "Conditional Statements",
        description: "Make decisions using if, else if, and else.",
        content: `
            <h3>Conditional Statements</h3>
            <p>Conditional statements allow a program to make decisions based on whether a condition is true or false.</p>
            <pre>int score = 85;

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
    Console.WriteLine("Needs improvement");
}</pre>
            <p><b>if</b> checks the first condition. <b>else if</b> checks another condition. <b>else</b> runs when none of the previous conditions are true.</p>`
    },
    {
        title: "Loops",
        description: "Repeat instructions using loops.",
        content: `
            <h3>Loops</h3>
            <p>Loops execute a block of code repeatedly while a specified condition is satisfied.</p>
            <p><b>For loop example:</b></p>
            <pre>for (int i = 1; i <= 5; i++)
{
    Console.WriteLine(i);
}</pre>
            <p><b>While loop example:</b></p>
            <pre>int i = 1;

while (i <= 5)
{
    Console.WriteLine(i);
    i++;
}</pre>
            <p>A for loop is useful when the number of repetitions is known. A while loop repeats while its condition remains true.</p>`
    },
    {
        title: "Methods",
        description: "Organize code into reusable blocks.",
        content: `
            <h3>Methods</h3>
            <p>A method is a block of code that performs a specific task. Methods help organize programs and allow code to be reused.</p>
            <pre>static void Greet()
{
    Console.WriteLine("Welcome to C#!");
}

static void Main()
{
    Greet();
}</pre>
            <p><b>void</b> means that the method does not return a value. Calling Greet() executes the instructions inside that method.</p>`
    }
];

let completed = JSON.parse(localStorage.getItem("completedLessons") || "[]");
let bestScore = Number(localStorage.getItem("bestScore") || 0);
let lastScore = Number(localStorage.getItem("lastScore") || 0);

const lessonGrid = document.getElementById("lessonGrid");

lessons.forEach((lesson, index) => {
    const card = document.createElement("div");
    card.className = "lesson-card";
    card.innerHTML = `
        <h3>${index + 1}. ${lesson.title}</h3>
        <p>${lesson.description}</p>
        <p><b>${completed.includes(index) ? "✓ Completed" : "Open Lesson →"}</b></p>
    `;
    card.addEventListener("click", () => openLesson(index));
    lessonGrid.appendChild(card);
});

function openLesson(index) {
    const content = document.getElementById("lessonContent");
    content.innerHTML = lessons[index].content +
        `<button class="primary-btn" onclick="completeLesson(${index})">
            Mark as Completed
        </button>`;
    content.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function completeLesson(index) {
    if (!completed.includes(index)) {
        completed.push(index);
        localStorage.setItem("completedLessons", JSON.stringify(completed));
    }

    updateProgress();
    lessonGrid.innerHTML = "";

    lessons.forEach((lesson, i) => {
        const card = document.createElement("div");
        card.className = "lesson-card";
        card.innerHTML = `
            <h3>${i + 1}. ${lesson.title}</h3>
            <p>${lesson.description}</p>
            <p><b>${completed.includes(i) ? "✓ Completed" : "Open Lesson →"}</b></p>
        `;
        card.addEventListener("click", () => openLesson(i));
        lessonGrid.appendChild(card);
    });

    document.getElementById("lessonContent").innerHTML =
        "<p>Lesson marked as completed! Choose another lesson when ready.</p>";
}

function copyCode() {
    const code = document.getElementById("sampleCode").innerText;
    navigator.clipboard.writeText(code).then(() => {
        document.getElementById("copyMessage").innerText = " Code copied!";
    }).catch(() => {
        document.getElementById("copyMessage").innerText =
            " Copy unavailable in this browser.";
    });
}

const questions = [
    {
        question: "What is C# primarily used for?",
        options: ["Creating applications", "Editing photos only", "Browsing websites only", "Playing music only"],
        answer: 0
    },
    {
        question: "Which keyword declares a whole-number variable?",
        options: ["string", "int", "bool", "char"],
        answer: 1
    },
    {
        question: "Which method displays text in the console?",
        options: ["Console.ReadLine()", "Console.Clear()", "Console.WriteLine()", "Console.Open()"],
        answer: 2
    },
    {
        question: "Which operator is used for addition?",
        options: ["*", "+", "/", "%"],
        answer: 1
    },
    {
        question: "Which statement is used for decision-making?",
        options: ["if", "using", "class", "namespace"],
        answer: 0
    },
    {
        question: "Which loop is commonly used when the number of repetitions is known?",
        options: ["if", "for", "switch", "class"],
        answer: 1
    },
    {
        question: "What does bool store?",
        options: ["Decimal numbers", "Text", "True or false", "Characters"],
        answer: 2
    },
    {
        question: "Which data type stores text?",
        options: ["int", "string", "double", "bool"],
        answer: 1
    },
    {
        question: "What is a method?",
        options: ["A reusable block of code", "A data type", "A mathematical operator", "A comment"],
        answer: 0
    },
    {
        question: "What does the void keyword indicate?",
        options: ["The method returns a string", "The method returns an integer", "The method does not return a value", "The method repeats forever"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let quizFinished = false;

function loadQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("questionNumber").innerText =
        `Question ${currentQuestion + 1}`;

    document.getElementById("quizTotal").innerText =
        `of ${questions.length}`;

    document.getElementById("questionText").innerText = q.question;

    document.getElementById("quizProgress").style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    document.getElementById("answerOptions").innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "answer-option";
        button.innerText = option;

        button.addEventListener("click", () => selectAnswer(index, button));

        document.getElementById("answerOptions").appendChild(button);
    });

    selectedAnswer = null;
    document.getElementById("nextButton").disabled = true;
    document.getElementById("nextButton").innerText =
        currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next Question";
    document.getElementById("quizResult").innerText = "";
}

function selectAnswer(index, button) {
    if (selectedAnswer !== null || quizFinished) return;

    selectedAnswer = index;

    document.querySelectorAll(".answer-option").forEach(option => {
        option.disabled = true;
    });

    button.classList.add("selected");

    if (index === questions[currentQuestion].answer) {
        score++;
        document.getElementById("quizResult").innerText = "Correct answer!";
    } else {
        document.getElementById("quizResult").innerText =
            "Incorrect. Correct answer: " +
            questions[currentQuestion].options[questions[currentQuestion].answer];
    }

    document.getElementById("nextButton").disabled = false;
}

function nextQuestion() {
    if (selectedAnswer === null || quizFinished) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    quizFinished = true;

    const percentage = Math.round((score / questions.length) * 100);

    lastScore = percentage;
    bestScore = Math.max(bestScore, percentage);

    localStorage.setItem("lastScore", lastScore);
    localStorage.setItem("bestScore", bestScore);

    document.getElementById("questionNumber").innerText = "Quiz Completed";
    document.getElementById("quizTotal").innerText = "";
    document.getElementById("questionText").innerText =
        `You scored ${score} out of ${questions.length}!`;
    document.getElementById("answerOptions").innerHTML = "";
    document.getElementById("quizProgress").style.width = "100%";
    document.getElementById("quizResult").innerText =
        `Your final score is ${percentage}%.`;

    const button = document.getElementById("nextButton");
    button.disabled = false;
    button.innerText = "Try Again";
    button.onclick = restartQuiz;

    updateProgress();
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    quizFinished = false;

    const button = document.getElementById("nextButton");
    button.onclick = nextQuestion;

    loadQuestion();
}

function updateProgress() {
    document.getElementById("completedLessons").innerText =
        completed.length;

    document.getElementById("lastScore").innerText =
        `${lastScore}%`;

    document.getElementById("bestScore").innerText =
        `${bestScore}%`;
}

document.getElementById("quizTotal").innerText =
    `of ${questions.length}`;

loadQuestion();
updateProgress();

