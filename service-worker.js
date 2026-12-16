
"use strict";

/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
    });
});


/* =====================================
   PRACTICE CHECKLIST
===================================== */

const practiceChecks = Array.from(
    document.querySelectorAll(".practice-check")
);

const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const progressCount = document.getElementById("progress-count");
const progressBar = document.getElementById("progress-bar");

const STORAGE_PREFIX = "pickleball-practice-";

function updateProgress() {
    const completed = practiceChecks.filter(
        checkbox => checkbox.checked
    ).length;

    const total = practiceChecks.length;

    const percentage = total
        ? Math.round((completed / total) * 100)
        : 0;

    progressText.textContent =
        `Your progress: ${percentage}% complete`;

    progressFill.style.width = `${percentage}%`;

    progressCount.textContent = `${completed}/${total}`;

    progressBar.setAttribute(
        "aria-valuenow",
        String(percentage)
    );

    if (percentage === 100) {
        progressText.textContent =
            "Amazing! You completed all your practice goals! 🎉";
    }
}


// Load previously saved checklist progress.
practiceChecks.forEach((checkbox, index) => {
    const savedValue = localStorage.getItem(
        STORAGE_PREFIX + index
    );

    checkbox.checked = savedValue === "true";

    checkbox.addEventListener("change", () => {
        localStorage.setItem(
            STORAGE_PREFIX + index,
            String(checkbox.checked)
        );

        updateProgress();
    });
});


// Reset checklist.
document.getElementById("reset-progress").addEventListener(
    "click",
    () => {
        practiceChecks.forEach((checkbox, index) => {
            checkbox.checked = false;

            localStorage.removeItem(
                STORAGE_PREFIX + index
            );
        });

        updateProgress();
    }
);

updateProgress();


/* =====================================
   PICKLEBALL QUIZ - 10 QUESTIONS
===================================== */

const questions = [
    {
        question: "How many players are on a doubles team?",
        answers: [
            "1 player",
            "2 players",
            "3 players",
            "4 players"
        ],
        correct: 1
    },
    {
        question: "What equipment do you use to hit the ball?",
        answers: [
            "Tennis racket",
            "Paddle",
            "Baseball bat",
            "Golf club"
        ],
        correct: 1
    },
    {
        question: "What is the kitchen in pickleball?",
        answers: [
            "A place to get food",
            "The serving area",
            "The non-volley zone",
            "The area behind the court"
        ],
        correct: 2
    },
    {
        question: "How many points are games commonly played to?",
        answers: [
            "5 points",
            "7 points",
            "11 points",
            "25 points"
        ],
        correct: 2
    },
    {
        question: "What is a dink shot?",
        answers: [
            "A soft shot that lands in the kitchen",
            "A powerful serve",
            "A shot out of bounds",
            "A high defensive shot"
        ],
        correct: 0
    },
    {
        question: "What is the correct way to serve in pickleball?",
        answers: [
            "Hit the ball overhand",
            "Serve underhand or with a legal drop serve",
            "Kick the ball over the net",
            "Throw the ball to your opponent"
        ],
        correct: 1
    },
    {
        question: "What happens when the ball lands outside the court lines?",
        answers: [
            "The game continues",
            "The player gets two points",
            "The ball is out",
            "The players switch sides"
        ],
        correct: 2
    },
    {
        question: "What is the purpose of the ready position?",
        answers: [
            "To prepare to hit or return the ball",
            "To rest between points",
            "To serve the ball",
            "To leave the court"
        ],
        correct: 0
    },
    {
        question: "What is the two-bounce rule?",
        answers: [
            "The ball must bounce twice on each side",
            "The serve must bounce once on each side before volleys are allowed",
            "Players must hit the ball twice",
            "The ball must bounce twice before serving"
        ],
        correct: 1
    },
    {
        question: "What should you do after hitting the ball?",
        answers: [
            "Turn your back to the net",
            "Leave the court",
            "Return to a ready position",
            "Put down your paddle"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;


// Quiz elements.
const questionNumber = document.getElementById("question-number");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next-button");

const quizContent = document.getElementById("quiz-content");
const quizResult = document.getElementById("quiz-result");
const scoreText = document.getElementById("score-text");

const quizProgressFill = document.getElementById(
    "quiz-progress-fill"
);


/* =====================================
   DISPLAY QUIZ QUESTION
===================================== */

function displayQuestion() {
    selectedAnswer = null;

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

    questionElement.textContent = current.question;

    answersElement.replaceChildren();

    current.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";
        button.textContent = answer;

        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answersElement.appendChild(button);
    });

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "See My Results →"
            : "Next Question →";

    quizProgressFill.style.width =
        `${(currentQuestion / questions.length) * 100}%`;
}


/* =====================================
   CHECK SELECTED ANSWER
===================================== */

function selectAnswer(index) {
    if (selectedAnswer !== null) {
        return;
    }

    selectedAnswer = index;

    const current = questions[currentQuestion];

    const options = answersElement.querySelectorAll(
        ".answer-option"
    );

    options.forEach(option => {
        option.disabled = true;
        option.setAttribute("aria-pressed", "false");
    });

    // Correct answer.
    if (index === current.correct) {
        options[index].classList.add("correct");
        options[index].setAttribute("aria-pressed", "true");

        score++;
    }

    // Incorrect answer.
    else {
        options[index].classList.add("incorrect");
        options[index].setAttribute("aria-pressed", "true");

        // Show the correct answer.
        options[current.correct].classList.add("correct");
    }

    nextButton.disabled = false;
}


/* =====================================
   MOVE TO NEXT QUESTION
===================================== */

nextButton.addEventListener("click", () => {
    if (selectedAnswer === null) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
});


/* =====================================
   SHOW QUIZ RESULTS
===================================== */

function showResults() {
    quizContent.hidden = true;
    quizResult.hidden = false;

    quizProgressFill.style.width = "100%";

    let message;

    if (score === questions.length) {
        message = "Perfect score! You know your pickleball basics! 🎉";
    } else if (score >= 6) {
        message = "Great job! Keep practicing and improving!";
    } else {
        message = "Keep learning! Review the lessons and try again.";
    }

    scoreText.textContent =
        `You scored ${score} out of ${questions.length}. ${message}`;
}


/* =====================================
   RESTART QUIZ
===================================== */

document.getElementById("restart-quiz").addEventListener(
    "click",
    () => {
        currentQuestion = 0;
        score = 0;
        selectedAnswer = null;

        quizContent.hidden = false;
        quizResult.hidden = true;

        displayQuestion();
    }
);


// Start the quiz.
displayQuestion();


/* =====================================
   ONLINE / OFFLINE STATUS
===================================== */

const connectionStatus = document.getElementById(
    "connection-status"
);

function updateConnectionStatus() {
    connectionStatus.hidden = navigator.onLine;
}

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);

updateConnectionStatus();


/* =====================================
   PWA INSTALL BUTTON
===================================== */

let deferredInstallPrompt = null;

const installButton = document.getElementById(
    "install-button"
);

window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();

    deferredInstallPrompt = event;

    installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) {
        return;
    }

    deferredInstallPrompt.prompt();

    await deferredInstallPrompt.userChoice;

    deferredInstallPrompt = null;

    installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    installButton.hidden = true;
});


/* =====================================
   SERVICE WORKER
===================================== */

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(registration => {
                console.log(
                    "Service worker registered:",
                    registration.scope
                );
            })
            .catch(error => {
                console.error(
                    "Service worker registration failed:",
                    error
                );
            });
    });
}
