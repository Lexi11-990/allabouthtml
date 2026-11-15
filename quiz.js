
// Find the quiz form on the webpage
const quizForm = document.getElementById("quizForm");

// Find the area where quiz results will appear
const results = document.getElementById("results");

// Set the quiz time limit to 10 minutes
const timeLimit = 10 * 60 * 1000;

// The quiz has not started yet
let startTime = null;

let quizStarted = false;
let quizSubmitted = false;
let timerInterval;

// Find the Start Quiz button
const startButton = document.getElementById("startQuiz");

// Update the countdown every second
function updateTimer() {
    let elapsed = Date.now() - startTime;
    let remaining = Math.max(0, timeLimit - elapsed);

    let minutes = Math.floor(remaining / 60000);
    let seconds = Math.floor((remaining % 60000) / 1000);

    document.getElementById("timer").textContent =
        `Time remaining: ${minutes}:${String(seconds).padStart(2, "0")}`;

    // Automatically submit when time runs out
    if (remaining <= 0) {
        clearInterval(timerInterval);
        quizForm.requestSubmit();
    }
}

// Start the quiz when the Start Quiz button is clicked
startButton.addEventListener("click", function() {

    // Prevent the quiz from starting more than once
    if (quizStarted) {
        return;
    }

    // Record the starting time
    quizStarted = true;
    startTime = Date.now();

    // Start the countdown
    timerInterval = setInterval(updateTimer, 1000);
    updateTimer();

    // Disable the Start Quiz button
    startButton.disabled = true;
});


// Check the answers when the quiz is submitted
quizForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();
        // Prevent the quiz from being submitted more than once
    if (quizSubmitted) {
        return;
    }

    quizSubmitted = true;

    // Stop the countdown
    clearInterval(timerInterval);

    // Calculate the completion time
    let elapsedSeconds = Math.min(
        Math.floor((Date.now() - startTime) / 1000),
        600
    );

    let minutesSpent = Math.floor(elapsedSeconds / 60);
    let secondsSpent = elapsedSeconds % 60;

    let timeSpent = `${minutesSpent}:${String(secondsSpent).padStart(2, "0")}`;

    // Start the score at zero
    let score = 0;

// Question 1: Check the fill-in-the-blank answer
let answer1 = document.getElementById("q1").value.trim().toLowerCase();

if (answer1 === "hypertext markup language") {
    score++;
}

// Question 2: Check the multiple-choice answer
let answer2 = document.querySelector('input[name="q2"]:checked');

if (answer2 && answer2.value === "b") {
    score++;
}

// Question 3: Check the multiple-choice answer
let answer3 = document.querySelector('input[name="q3"]:checked');

if (answer3 && answer3.value === "c") {
    score++;
}

// Question 4: Check the fill-in-the-blank answer
let answer4 = document.getElementById("q4").value.trim().toLowerCase();

if (answer4 === "semantic html") {
    score++;
}

// Question 5: Check the multi-select answers
let answer5 = document.querySelectorAll('input[name="q5"]:checked');

let selected5 = Array.from(answer5).map(input => input.value).sort();

let correct5 = ["b", "d", "e"];

if (JSON.stringify(selected5) === JSON.stringify(correct5)) {
    score++;
}

// Question 6: Check the multiple-choice answer
let answer6 = document.querySelector('input[name="q6"]:checked');

if (answer6 && answer6.value === "b") {
    score++;
}

// Question 7: Check the true or false answer
let answer7 = document.querySelector('input[name="q7"]:checked');

if (answer7 && answer7.value === "true") {
    score++;
}

// Question 8: Check the multiple-choice answer
let answer8 = document.querySelector('input[name="q8"]:checked');

if (answer8 && answer8.value === "a") {
    score++;
}

// Question 9: Check the fill-in-the-blank answer
let answer9 = document.getElementById("q9").value.trim().toLowerCase();

if (answer9 === "index.html") {
    score++;
}

// Question 10: Check the multi-select answers
let answer10 = document.querySelectorAll('input[name="q10"]:checked');

let selected10 = Array.from(answer10).map(input => input.value).sort();

let correct10 = ["a", "b", "d"];

if (JSON.stringify(selected10) === JSON.stringify(correct10)) {
    score++;
}

// Calculate the percentage
let percentage = (score / 10) * 100;

// Determine whether the person passed
let passStatus;

if (score >= 7) {
    passStatus = "You passed!";
} else {
    passStatus = "You did not pass. Please try again.";
}

// Store each question's result and correct answer
let questionResults = [
    {
        question: 1,
        correct: answer1 === "hypertext markup language",
        correctAnswer: "Hypertext Markup Language"
    },
    {
        question: 2,
        correct: answer2 && answer2.value === "b",
        correctAnswer: "B. Tim Berners-Lee"
    },
    {
        question: 3,
        correct: answer3 && answer3.value === "c",
        correctAnswer: "C. HTML Document"
    },
    {
        question: 4,
        correct: answer4 === "semantic html",
        correctAnswer: "Semantic HTML"
    },
    {
        question: 5,
        correct: JSON.stringify(selected5) === JSON.stringify(correct5),
        correctAnswer: "B, D, and E"
    },
    {
        question: 6,
        correct: answer6 && answer6.value === "b",
        correctAnswer: "B. A building block of an HTML document that defines or structures content"
    },
    {
        question: 7,
        correct: answer7 && answer7.value === "true",
        correctAnswer: "True"
    },
    {
        question: 8,
        correct: answer8 && answer8.value === "a",
        correctAnswer: "A. Manipulate HTML and CSS to create interactive webpages"
    },
    {
        question: 9,
        correct: answer9 === "index.html",
        correctAnswer: "index.html"
    },
    {
        question: 10,
        correct: JSON.stringify(selected10) === JSON.stringify(correct10),
        correctAnswer: "A, B, and D"
    }
];

// Display the results
results.innerHTML = `
    <h2>Quiz Results</h2>
    <h3>${passStatus}</h3>
    <p>Your score: ${score} out of 10</p>
    <p>Percentage: ${percentage}%</p>
    <p>Time spent: ${timeSpent}</p>
`;

// Display the result for each individual question
results.innerHTML += `
    <h3>Question-by-Question Results</h3>
    ${questionResults.map(result => `
        <div class="question-result">
            <p class="${result.correct ? 'correct-answer' : 'incorrect-answer'}">
                Question ${result.question}:
                ${result.correct ? "Correct" : "Incorrect"}
            </p>
            <p>Correct answer: ${result.correctAnswer}</p>
        </div>
    `).join("")}
`;


});

// Reset the quiz and restart the timer
quizForm.addEventListener("reset", function() {
});
// Reset the quiz
quizForm.addEventListener("reset", function() {

    // Stop the previous timer
    clearInterval(timerInterval);

    // Clear the quiz results
    results.innerHTML = "";

    // Allow the quiz to be submitted again
    quizSubmitted = false;

    // Return the quiz to its initial state
    startTime = null;
    quizStarted = false;

    // Enable the Start Quiz button again
    startButton.disabled = false;

    // Reset the timer display
    document.getElementById("timer").textContent =
        "Time remaining: 10:00";
});
