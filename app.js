const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});


// TEXT-TO-SPEECH LESSONS
document.querySelectorAll(".speak-btn").forEach(button => {
    button.addEventListener("click", () => {
        if (!("speechSynthesis" in window)) {
            alert("Your browser does not support text-to-speech.");
            return;
        }

        speechSynthesis.cancel();

        const text = button.dataset.speak;
        const speech = new SpeechSynthesisUtterance(text);

        speech.rate = 0.9;
        speech.pitch = 1;

        speechSynthesis.speak(speech);
    });
});


// PRACTICE CHECKLIST

const practiceChecks = document.querySelectorAll(".practice-check");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

practiceChecks.forEach((checkbox, index) => {
    checkbox.checked = localStorage.getItem("practice-" + index) === "true";

    checkbox.addEventListener("change", () => {
        localStorage.setItem("practice-" + index, checkbox.checked);
        updateProgress();
    });
});

function updateProgress() {
    const completed = document.querySelectorAll(".practice-check:checked").length;
    const total = practiceChecks.length;

    progressText.textContent = `${completed}/${total} completed`;

    progressFill.style.width = `${(completed / total) * 100}%`;
}

updateProgress();


// QUIZ

document.getElementById("submitQuiz").addEventListener("click", () => {
    const answers = {
        q1: "correct",
        q2: "correct",
        q3: "correct",
        q4: "correct", 
        q5: "correct",
        q6: "correct",
        q7: "correct",
        q8: "correct",
        q9: "correct",
        q10: "correct"
    };

    let score = 0;

    for (const question in answers) {
        const selected = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (selected && selected.value === answers[question]) {
            score++;
        }
    }

    const result = document.getElementById("quizResult");

    result.textContent = `You scored ${score} out of 4!`;

    if (score === 4) {
        result.textContent += " Excellent work! You know your pickleball basics!";
    } else {
        result.textContent += " Review the lessons and try again!";
    }
});


// PWA INSTALL BUTTON

let deferredPrompt;
const installButton = document.getElementById("installButton");

window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();

    deferredPrompt = event;
    installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();

    await deferredPrompt.userChoice;

    deferredPrompt = null;
    installButton.hidden = true;
});


// SERVICE WORKER
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .catch(error => {
                console.error("Service worker registration failed:", error);
            });
    });
}
