
const page = document.body.dataset.page;

const navigation = [
    ["Home", "index.html", "home"],
    ["Lessons", "lessons.html", "lessons"],
    ["Examples", "examples.html", "examples"],
    ["Practice", "practice.html", "practice"],
    ["Quizzes", "quiz.html", "quiz"],
    ["Progress", "progress.html", "progress"]
];

document.getElementById("siteHeader").innerHTML = `
    <div class="navbar">
        <a href="index.html" class="logo">C# Reviewer</a>
        <nav class="nav-links">
            ${navigation.map(item => `
                <a href="${item[1]}" class="${page === item[2] ? "active" : ""}">
                    ${item[0]}
                </a>
            `).join("")}
        </nav>
    </div>
`;

document.getElementById("siteFooter").innerHTML = `
    <h3>C# Programming Reviewer</h3>
    <p>A learning resource for Grade 12 TVL-ICT students.</p>
    <p>© 2026 C# Programming Reviewer</p>
`;

const lessons = [
    {
        title: "Introduction to C#",
        description: "Understand the basics of C# programming.",
        content: `
            <h2>Introduction to C#</h2>
            <p>C# (pronounced C-Sharp) is a modern, object-oriented programming language developed by Microsoft. It is used to build desktop applications, web applications, games, and other software.</p>
            <h3>Basic C# Program</h3>
            <pre>using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello, World!");
    }
}</pre>
            <h3>Explanation</h3>
            <ul>
                <li><b>using System;</b> allows access to basic system features.</li>
                <li><b>class Program</b> defines a class.</li>
                <li><b>static void Main()</b> is the entry point of the program.</li>
                <li><b>Console.WriteLine()</b> displays text in the console.</li>
            </ul>`
    },
    {
        title: "Variables and Data Types",
        description: "Learn how to store information in a program.",
        content: `
            <h2>Variables and Data Types</h2>
            <p>A variable is a named storage location used to hold information. A data type determines what kind of value a variable can store.</p>
            <h3>Common Data Types</h3>
            <ul>
                <li><b>int</b> - whole numbers</li>
                <li><b>double</b> - decimal numbers</li>
                <li><b>char</b> - a single character</li>
                <li><b>string</b> - text</li>
                <li><b>bool</b> - true or false values</li>
            </ul>
            <pre>int age = 17;
double grade = 95.5;
char letter = 'A';
string name = "Alex";
bool isStudent = true;</pre>`
    },
    {
        title: "Operators",
        description: "Learn how to perform calculations and comparisons.",
        content: `
            <h2>Operators</h2>
            <p>Operators are symbols that perform operations on values and variables.</p>
            <h3>Arithmetic Operators</h3>
            <ul>
                <li><b>+</b> Addition</li>
                <li><b>-</b> Subtraction</li>
                <li><b>*</b> Multiplication</li>
                <li><b>/</b> Division</li>
                <li><b>%</b> Modulus</li>
            </ul>
            <pre>int a = 10;
int b = 5;

int sum = a + b;
int difference = a - b;
int product = a * b;</pre>
            <p>Comparison operators include ==, !=, greater than, and less than.</p>`
    },
    {
        title: "Conditional Statements",
        description: "Use conditions to make decisions.",
        content: `
            <h2>Conditional Statements</h2>
            <p>Conditional statements allow a program to execute different instructions depending on whether a condition is true or false.</p>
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
    Console.WriteLine("Needs Improvement");
}</pre>
            <ul>
                <li><b>if</b> checks a condition.</li>
                <li><b>else if</b> checks another condition.</li>
                <li><b>else</b> executes when previous conditions are false.</li>
            </ul>`
    },
    {
        title: "Loops",
        description: "Repeat instructions using different loop structures.",
        content: `
            <h2>Loops</h2>
            <p>Loops repeat a block of code while a specified condition is satisfied.</p>
            <h3>For Loop</h3>
            <pre>for (int i = 1; i <= 5; i++)
{
    Console.WriteLine(i);
}</pre>
            <h3>While Loop</h3>
            <pre>int i = 1;

while (i <= 5)
{
    Console.WriteLine(i);
    i++;
}</pre>
            <p>A for loop is useful when the number of repetitions is known. A while loop repeats as long as its condition is true.</p>`
    },
    {
        title: "Methods",
        description: "Organize code into reusable blocks.",
        content: `
            <h2>Methods</h2>
            <p>A method is a block of code that performs a specific task. Methods make programs more organized and reusable.</p>
            <pre>static void Greet()
{
    Console.WriteLine("Welcome to C#!");
}

static void Main()
{
    Greet();
}</pre>
            <p>The keyword <b>void</b> indicates that the method does not return a value. Calling Greet() executes the instructions inside it.</p>`
    }
];

const examples = [
    {
        title: "1. Hello World",
        description: "Displays a simple message.",
        code: `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello, World!");
    }
}`,
        explanation: "Console.WriteLine() displays the message on a new line in the console."
    },
    {
        title: "2. User Input",
        description: "Accepts information from the user.",
        code: `using System;

class Program
{
    static void Main()
    {
        Console.Write("Enter your name: ");
        string name = Console.ReadLine();

        Console.WriteLine("Hello, " + name);
    }
}`,
        explanation: "Console.ReadLine() accepts text entered by the user."
    },
    {
        title: "3. Simple Addition",
        description: "Adds two numbers.",
        code: `int firstNumber = 10;
int secondNumber = 5;

int sum = firstNumber + secondNumber;

Console.WriteLine("Sum: " + sum);`,
        explanation: "The plus operator adds two integer values."
    },
    {
        title: "4. Conditional Statement",
        description: "Checks whether a number is positive.",
        code: `int number = 10;

if (number > 0)
{
    Console.WriteLine("Positive");
}
else
{
    Console.WriteLine("Not positive");
}`,
        explanation: "The if statement checks whether the number is greater than zero."
    }
];

const exercises = [
    {
        title: "Exercise 1: Display Your Name",
        instruction: "Create a C# program that displays your name using Console.WriteLine().",
        expected: "Console.WriteLine(\"Your Name\");"
    },
    {
        title: "Exercise 2: Create a Variable",
        instruction: "Declare an integer variable named age and assign it a value.",
        expected: "int age = 17;"
    },
    {
        title: "Exercise 3: Addition",
        instruction: "Create two integer variables, add their values, and display the result.",
        expected: "int sum = firstNumber + secondNumber;"
    },
    {
        title: "Exercise 4: Use an If Statement",
        instruction: "Write an if statement that checks whether a number is greater than 10.",
        expected: "if (number > 10)"
    },
    {
        title: "Exercise 5: Use a For Loop",
        instruction: "Create a for loop that displays numbers from 1 to 5.",
        expected: "for (int i = 1; i <= 5; i++)"
    }
];

const questions = [
    {
        question: "Who developed the C# programming language?",
        options: ["Google", "Microsoft", "Apple", "IBM"],
        answer: 1
    },
    {
        question: "Which data type stores whole numbers?",
        options: ["string", "double", "int", "bool"],
        answer: 2
    },
    {
        question: "Which method displays text in the console?",
        options: ["Console.ReadLine()", "Console.WriteLine()", "Console.Input()", "Console.Open()"],
        answer: 1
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
        question: "Which loop is useful when the number of repetitions is known?",
        options: ["if", "for", "switch", "class"],
        answer: 1
    },
    {
        question: "Which data type stores true or false?",
        options: ["int", "string", "bool", "double"],
        answer: 2
    },
    {
        question: "Which data type stores text?",
        options: ["int", "string", "char", "bool"],
        answer: 1
    },
    {
        question: "What is a method?",
        options: [
            "A reusable block of code",
            "A data type",
            "An operator",
            "A comment"
        ],
        answer: 0
    },
    {
        question: "What does void mean in a method declaration?",
        options: [
            "Returns an integer",
            "Returns a string",
            "Does not return a value",
            "Repeats forever"
        ],
        answer: 2
    }
];

function getSaved(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch {
        return fallback;
    }
}

function save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function renderLessons() {
    const list = document.getElementById("lessonList");
    const completed = getSaved("completedLessons", []);
    let selected = 0;

    function showLesson(index) {
        selected = index;
        const lesson = lessons[index];

        list.querySelectorAll(".lesson-menu button").forEach((button, i) => {
            button.classList.toggle("active", i === index);
        });

        list.querySelector(".lesson-item").innerHTML = `
            ${lesson.content}
            <button class="btn" id="completeLesson">
                ${completed.includes(index) ? "✓ Completed" : "Mark as Completed"}
            </button>
        `;

        document.getElementById("completeLesson").addEventListener("click", () => {
            if (!completed.includes(index)) {
                completed.push(index);
                save("completedLessons", completed);
            }
            showLesson(index);
        });
    }

    list.innerHTML = `
        <div class="lesson-menu">
            ${lessons.map((lesson, index) => `
                <button type="button" data-index="${index}">
                    ${index + 1}. ${lesson.title}
                </button>
            `).join("")}
        </div>
        <article class="lesson-item"></article>
    `;

    list.querySelectorAll(".lesson-menu button").forEach(button => {
        button.addEventListener("click", () => {
            showLesson(Number(button.dataset.index));
        });
    });

    showLesson(selected);
}

function renderExamples() {
    const area = document.getElementById("exampleList");

    area.innerHTML = examples.map((example, index) => `
        <article class="content-card">
            <h2>${example.title}</h2>
            <p>${example.description}</p>
            <pre><code>${escapeHTML(example.code)}</code></pre>
            <p><b>Explanation:</b> ${example.explanation}</p>
            <button class="btn copy-example" data-index="${index}">
                Copy Code
            </button>
            <span class="copy-status" id="copyStatus${index}"></span>
        </article>
    `).join("");

    area.querySelectorAll(".copy-example").forEach(button => {
        button.addEventListener("click", async () => {
            const index = Number(button.dataset.index);
            const status = document.getElementById("copyStatus" + index);

            try {
                await navigator.clipboard.writeText(examples[index].code);
                status.textContent = " Code copied!";
            } catch {
                status.textContent = " Copy unavailable. Select the code manually.";
            }
        });
    });
}

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function renderPractice() {
    const area = document.getElementById("practiceList");

    area.innerHTML = exercises.map((exercise, index) => `
        <article class="content-card">
            <h2>${exercise.title}</h2>
            <p>${exercise.instruction}</p>
            <textarea id="exercise${index}" rows="5"
                placeholder="Write your C# code here..."
                style="width:100%;padding:12px;border:1px solid #dce8f5;border-radius:8px;font-family:monospace;"></textarea>
            <p>
                <button class="btn show-answer" data-index="${index}">
                    Show Sample Answer
                </button>
            </p>
            <div id="answer${index}" hidden>
                <h3>Sample Answer</h3>
                <pre><code>${escapeHTML(exercise.expected)}</code></pre>
            </div>
        </article>
    `).join("");

    area.querySelectorAll(".show-answer").forEach(button => {
        button.addEventListener("click", () => {
            const answer = document.getElementById("answer" + button.dataset.index);
            answer.hidden = !answer.hidden;
            button.textContent = answer.hidden ? "Show Sample Answer" : "Hide Sample Answer";
        });
    });
}

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let quizFinished = false;

function renderQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    quizFinished = false;
    showQuestion();
}

function showQuestion() {
    const area = document.getElementById("quizArea");
    const question = questions[currentQuestion];

    area.innerHTML = `
        <div class="quiz-meta">
            <span>Question ${currentQuestion + 1} of ${questions.length}</span>
            <span>${Math.round(currentQuestion / questions.length * 100)}% completed</span>
        </div>
        <div class="progress-track">
            <div class="progress-fill" style="width:${currentQuestion / questions.length * 100}%"></div>
        </div>
        <h2>${question.question}</h2>
        <div id="quizOptions">
            ${question.options.map((option, index) => `
                <button class="answer-option" data-index="${index}">
                    ${String.fromCharCode(65 + index)}. ${option}
                </button>
            `).join("")}
        </div>
        <div id="quizFeedback" class="quiz-feedback"></div>
        <div class="quiz-controls">
            <button class="btn" id="nextQuestion" disabled>
                ${currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next Question"}
            </button>
        </div>
    `;

    selectedAnswer = null;

    area.querySelectorAll(".answer-option").forEach(button => {
        button.addEventListener("click", () => chooseAnswer(button));
    });

    document.getElementById("nextQuestion").addEventListener("click", nextQuestion);
}

function chooseAnswer(button) {
    if (selectedAnswer !== null) return;

    selectedAnswer = Number(button.dataset.index);
    const correct = questions[currentQuestion].answer;

    document.querySelectorAll(".answer-option").forEach(option => {
        option.disabled = true;
    });

    button.classList.add("selected");

    const feedback = document.getElementById("quizFeedback");

    if (selectedAnswer === correct) {
        score++;
        feedback.textContent = "Correct answer!";
        feedback.style.color = "#16865a";
    } else {
        feedback.textContent = "Incorrect. Correct answer: " + questions[currentQuestion].options[correct];
        feedback.style.color = "#c04b4b";
    }

    document.getElementById("nextQuestion").disabled = false;
}

function nextQuestion() {
    if (selectedAnswer === null) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    quizFinished = true;

    const percentage = Math.round(score / questions.length * 100);
    const history = getSaved("quizHistory", []);
    history.push({
        date: new Date().toLocaleString(),
        score: score,
        total: questions.length,
        percentage: percentage
    });

    save("quizHistory", history);
    save("lastScore", percentage);

    const best = Math.max(getSaved("bestScore", 0), percentage);
    save("bestScore", best);

    document.getElementById("quizArea").innerHTML = `
        <div style="text-align:center;padding:25px 5px;">
            <span style="font-size:45px;">🎉</span>
            <h2>Quiz Completed!</h2>
            <p>You scored ${score} out of ${questions.length} questions.</p>
            <h1 style="font-size:48px;color:#1685d5;">${percentage}%</h1>
            <p>${percentage >= 75 ? "Good work! Keep learning." : "Keep practicing and try again."}</p>
            <button class="btn" id="retryQuiz">Try Again</button>
            <a href="progress.html" class="btn">View Progress</a>
        </div>
    `;

    document.getElementById("retryQuiz").addEventListener("click", renderQuiz);
}

function renderProgress() {
    const area = document.getElementById("progressArea");
    const completed = getSaved("completedLessons", []);
    const last = getSaved("lastScore", 0);
    const best = getSaved("bestScore", 0);
    const history = getSaved("quizHistory", []);

    area.innerHTML = `
        <div class="stat-grid">
            <div class="stat-card">
                <h2>${completed.length}/${lessons.length}</h2>
                <p>Completed Lessons</p>
            </div>
            <div class="stat-card">
                <h2>${last}%</h2>
                <p>Latest Quiz Score</p>
            </div>
            <div class="stat-card">
                <h2>${best}%</h2>
                <p>Best Quiz Score</p>
            </div>
        </div>

        <article class="content-card" style="margin-top:25px;">
            <h2>Lesson Completion</h2>
            ${lessons.map((lesson, index) => `
                <p>${completed.includes(index) ? "✓" : "○"} ${lesson.title}</p>
            `).join("")}
        </article>

        <article class="content-card" style="margin-top:20px;">
            <h2>Quiz History</h2>
            ${history.length ? history.slice().reverse().map(item => `
                <p>${item.date} — <b>${item.score}/${item.total} (${item.percentage}%)</b></p>
            `).join("") : "<p>No quiz attempts yet. Take the quiz to see your results here.</p>"}
        </article>

        <button class="reset-btn" id="resetProgress">
            Reset My Progress
        </button>
    `;

    document.getElementById("resetProgress").addEventListener("click", () => {
        const confirmed = confirm("Are you sure you want to reset your learning progress and quiz history?");
        if (!confirmed) return;

        ["completedLessons", "lastScore", "bestScore", "quizHistory"].forEach(key => {
            localStorage.removeItem(key);
        });

        renderProgress();
    });
}

if (page === "lessons") renderLessons();
if (page === "examples") renderExamples();
if (page === "practice") renderPractice();
if (page === "quiz") renderQuiz();
if (page === "progress") renderProgress();
