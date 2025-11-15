var mcqsQuestions = [
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "let", "const", "All of the above"],
        answer: "4",
    },
    {
        question: "Which operator is used to compare both value and type in JavaScript?",
        options: ["==", "===", "!=", "="],
        answer: "2",
    },
    {
        question: "Which statement is used to stop a loop in JavaScript?",
        options: ["Break", "Exit", "Stop", "Return"],
        answer: "1",
    },
    {
        question: "Which JavaScript method is used to write content to the browser’s console?",
        options: ["document.writeln()", "print()", "console.log()", "console.print()"],
        answer: "3",
    },
    {
        question: "Which of the following JavaScript data types is used to represent text values?",
        options: ["Array", "String", "Boolean", "Number"],
        answer: "2",
    },
        {
        question: "What symbol is used for single-line comments?",
        options: ["//", "/*", "<!==", "**"],
        answer: "4",
    },
    {
        question: "What does NaN() stands for in JavaScript?",
        options: ["CNot a Null", "Not a Number", "No any Number", "Null and None"],
        answer: "2",
    },
    {
        question: "Which of the following is a primitive data type in JavaScript",
        options: ["Array", "Object", "Function", "String"],
        answer: "4",
    },
    {
        question: "What is the default value of an uninitialized variable??",
        options: ["0", "null","undefined", "Nan"],
        answer: "1",
    },
    {
        question: "How do you declare a variable that cannot be reassigned?",
        options: ["var", "const", "let", "static"],
        answer: "2",
    }
]

var score = 0;
var userAnswer = [];

function showMCQs() {
    score = 0;
    var totalScore = 100 / mcqsQuestions.length;
    for (var i = 0; i < mcqsQuestions.length; i++) {
        var userInput = prompt(`
            Q ${i + 1} : ${mcqsQuestions[i].question}\n
            1. ${mcqsQuestions[i].options[0]}\n
            2. ${mcqsQuestions[i].options[1]}\n
            3. ${mcqsQuestions[i].options[2]}\n            
            4. ${mcqsQuestions[i].options[3]}\n            
            `)
        userAnswer.push(userInput);
        if (userInput == mcqsQuestions[i].answer) {
            score = score + totalScore
        }
    }
    alert("Your Score is : " + Math.floor(score));
    showOutput();
}

function showOutput() {

    document.writeln(`
        <div class="score-box">
            <h2>Your Score : ${Math.floor(score)}</h2>
        </div>
    `);

    for (var i = 0; i < mcqsQuestions.length; i++) {
        var isCorrect = userAnswer[i] == mcqsQuestions[i]["answer"];
        document.writeln(`
            <div class="question-box">
                <h1>Q. ${i+1} : ${mcqsQuestions[i]["question"]}</h1>
                <ul>
                    <li>${mcqsQuestions[i]["options"][0]}</li>
                    <li>${mcqsQuestions[i]["options"][1]}</li>
                    <li>${mcqsQuestions[i]["options"][2]}</li>
                    <li>${mcqsQuestions[i]["options"][3]}</li>
                </ul>

                <div class="correct">Correct Option : ${mcqsQuestions[i]["answer"]}</div>
                <div class="your-answer">Your Answer : ${userAnswer[i]}</div>
            </div>
        `);
    }
}

showMCQs();