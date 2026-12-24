
const main = document.querySelector("main");
const homeContent = main.innerHTML;

// ==========================================
// GOLDIE ACADEMY — COURSE DATA
// ==========================================

const weeks = [
    "AI Foundations",
    "Prompt Engineering",
    "Advanced ChatGPT",
    "AI Tools",
    "AI Agents",
    "AI Automation",
    "APIs and Integrations",
    "Building an AI Assistant"
];

// ==========================================
// SAVED LEARNING DATA
// ==========================================

const progress = JSON.parse(
    localStorage.getItem("goldieProgress") || "{}"
);

const answers = JSON.parse(
    localStorage.getItem("goldieAnswers") || "{}"
);

const exercises = JSON.parse(
    localStorage.getItem("goldieExercises") || "{}"
);

// ==========================================
// QUIZ BANK
// ==========================================

const quizBank = {
    1: {
        question: "A student asks an AI assistant for three academic sources. The assistant produces convincing titles and authors, but none of them exist. What is the best explanation?",

        options: [
            "The AI has experienced a temporary internet outage.",
            "The AI has generated fabricated information, known as a hallucination.",
            "The AI has encrypted the academic sources.",
            "The AI has automatically converted the sources into private data."
        ],

        correct: 1,

        explanation: "AI hallucination occurs when a model generates information that sounds convincing but is inaccurate or fabricated."
    }
};

// ==========================================
// SAVE FUNCTIONS
// ==========================================

function saveProgress() {
    localStorage.setItem(
        "goldieProgress",
        JSON.stringify(progress)
    );
}

function saveAnswers() {
    localStorage.setItem(
        "goldieAnswers",
        JSON.stringify(answers)
    );
}

function saveExercises() {
    localStorage.setItem(
        "goldieExercises",
        JSON.stringify(exercises)
    );
}

// ==========================================
// HOME PAGE
// ==========================================

function startLearning() {
    const courses = document.querySelector(".courses");

    if (courses) {
        courses.scrollIntoView({
            behavior: "smooth"
        });
    }
}

function goHome() {
    sessionStorage.removeItem("goldieCurrentPage");
    sessionStorage.removeItem("goldieCurrentWeek");
    sessionStorage.removeItem("goldieCurrentDay");

    main.innerHTML = homeContent;
}

// ==========================================
// COURSE NAVIGATION
// ==========================================

function openCourse(course) {
    sessionStorage.setItem("goldieCurrentPage", course);

    sessionStorage.removeItem("goldieCurrentWeek");
    sessionStorage.removeItem("goldieCurrentDay");

    if (course === "ai") {
        renderDashboard();
    } else {
        renderComingSoon();
    }
}

// ==========================================
// COMING SOON PAGE
// ==========================================

function renderComingSoon() {
    main.innerHTML = `
        <section class="dashboard">

            <button class="back-btn" onclick="goHome()">
                ← HOME
            </button>

            <p class="eyebrow">GOLDIE ACADEMY</p>

            <h1>CYBER<span>SECURITY</span></h1>

            <div class="course-card">
                <h3>COMING SOON</h3>

                <p>
                    The cybersecurity learning path will be
                    built alongside AI Mastery.
                </p>
            </div>

        </section>
    `;
}

// ==========================================
// AI MASTERY DASHBOARD
// ==========================================

function renderDashboard() {

    sessionStorage.removeItem("goldieCurrentWeek");
    sessionStorage.removeItem("goldieCurrentDay");

    const completed = Object.keys(progress).length;

    const percentage = Math.round(
        (completed / 56) * 100
    );

    main.innerHTML = `
        <section class="dashboard">

            <button class="back-btn" onclick="goHome()">
                ← HOME
            </button>

            <p class="eyebrow">
                YOUR LEARNING JOURNEY
            </p>

            <h1>AI <span>MASTERY</span></h1>

            <p class="intro">
                Learn artificial intelligence through structured
                lessons, challenging questions and practical work.
            </p>

            <div class="progress-box">

                <div class="progress-info">
                    <span>COMPLETED DAYS</span>
                    <span>${completed} / 56</span>
                </div>

                <div class="progress-track">
                    <div
                        class="progress-fill"
                        style="width:${percentage}%">
                    </div>
                </div>

                <p>${percentage}% overall progress</p>

            </div>

            <h2>YOUR CURRICULUM</h2>

            <div class="week-list">

                ${weeks.map((week, index) => `
                    <article class="week-card">

                        <div>
                            <span class="course-number">
                                WEEK ${index + 1}
                            </span>

                            <h3>${week}</h3>

                            <p>
                                Days ${index * 7 + 1}–${index * 7 + 7}
                            </p>
                        </div>

                        <button onclick="openWeek(${index})">
                            OPEN →
                        </button>

                    </article>
                `).join("")}

            </div>

        </section>
    `;
}

// ==========================================
// WEEK PAGE
// ==========================================

function openWeek(index) {

    sessionStorage.setItem("goldieCurrentPage", "ai");

    sessionStorage.setItem(
        "goldieCurrentWeek",
        String(index)
    );

    sessionStorage.removeItem("goldieCurrentDay");

    const firstDay = index * 7 + 1;

    main.innerHTML = `
        <section class="dashboard">

            <button
                class="back-btn"
                onclick="renderDashboard()">
                ← CURRICULUM
            </button>

            <p class="eyebrow">
                AI MASTERY / WEEK ${index + 1}
            </p>

            <h1>${weeks[index]}</h1>

            <p class="intro">
                Seven days of learning and practice.
            </p>

            <div class="day-list">

                ${Array.from({ length: 7 }, (_, i) => {

                    const day = firstDay + i;
                    const done = progress[day];

                    return `
                        <button
                            class="day-card"
                            onclick="openDay(${day}, ${index})">

                            <span>DAY ${day}</span>

                            <strong>
                                ${done ? "COMPLETED ✓" : "OPEN LESSON →"}
                            </strong>

                        </button>
                    `;

                }).join("")}

            </div>

        </section>
    `;
}

// ==========================================
// DAILY LESSON PAGE
// ==========================================

function openDay(day, week) {

    sessionStorage.setItem("goldieCurrentPage", "ai");

    sessionStorage.setItem(
        "goldieCurrentWeek",
        String(week)
    );

    sessionStorage.setItem(
        "goldieCurrentDay",
        String(day)
    );

    const quiz = quizBank[day];

    const done = progress[day];

    main.innerHTML = `
        <section class="dashboard">

            <button
                class="back-btn"
                onclick="openWeek(${week})">

                ← WEEK ${week + 1}

            </button>

            <p class="eyebrow">
                AI MASTERY / DAY ${day}
            </p>

            <h1>DAILY <span>LESSON</span></h1>

            <div class="course-card">

                <h3>${weeks[week]}</h3>

                <p>
                    Your full coursebook lesson will appear here,
                    including explanations, examples and learning objectives.
                </p>

                <p class="lesson-status">
                    ${done
                        ? "LESSON COMPLETED ✓"
                        : "LESSON CONTENT TO BE ADDED"}
                </p>

            </div>

            <h2>KNOWLEDGE EXAMINATION</h2>

            ${quiz ? `

                <div class="quiz-card">

                    <p class="eyebrow">
                        CHALLENGE QUESTION
                    </p>

                    <h3>${quiz.question}</h3>

                    <div class="quiz-options">

                        ${quiz.options.map((option, i) => `
                            <label class="quiz-option">

                                <input
                                    type="radio"
                                    name="answer"
                                    value="${i}"
                                    ${answers[day] &&
                                      answers[day].selected === i
                                        ? "checked"
                                        : ""}>

                                <span>
                                    ${String.fromCharCode(65 + i)}. ${option}
                                </span>

                            </label>
                        `).join("")}

                    </div>

                    <button
                        class="primary-btn"
                        onclick="submitQuiz(${day})">

                        SUBMIT ANSWER

                    </button>

                    <div id="quiz-feedback"></div>

                </div>

            ` : `

                <div class="course-card">
                    <p>
                        Question bank for this day is being prepared.
                    </p>
                </div>

            `}

            <h2>PRACTICAL EXERCISE</h2>

            <div class="exercise-card">

                <p>
                    Write your solution, reasoning or practical work
                    in the space below.
                </p>

                <textarea
                    id="exercise-${day}"
                    placeholder="Write your work here...">${exercises[day] || ""}</textarea>

                <button
                    class="primary-btn"
                    onclick="saveExercise(${day})">

                    SAVE EXERCISE

                </button>

                <p id="exercise-status"></p>

            </div>

            <button
                class="complete-btn"
                onclick="completeDay(${day}, ${week})">

                ${done ? "COMPLETED ✓" : "MARK DAY COMPLETE"}

            </button>

        </section>
    `;

    // Restore previous quiz feedback when available.
    if (quiz && answers[day]) {

        const feedback = document.getElementById("quiz-feedback");

        const correct = answers[day].correct;

        feedback.innerHTML = `
            <div class="${correct ? "correct-answer" : "wrong-answer"}">

                <h3>
                    ${correct ? "CORRECT ✓" : "NOT QUITE ✗"}
                </h3>

                <p>${quiz.explanation}</p>

            </div>
        `;
    }
}

// ==========================================
// QUIZ SUBMISSION
// ==========================================

function submitQuiz(day) {

    const selected = document.querySelector(
        'input[name="answer"]:checked'
    );

    const feedback = document.getElementById("quiz-feedback");

    const quiz = quizBank[day];

    if (!selected) {

        feedback.innerHTML = `
            <p>Please select an answer first.</p>
        `;

        return;
    }

    const choice = Number(selected.value);

    const correct = choice === quiz.correct;

    answers[day] = {
        selected: choice,
        correct: correct
    };

    saveAnswers();

    feedback.innerHTML = `
        <div class="${correct ? "correct-answer" : "wrong-answer"}">

            <h3>
                ${correct ? "CORRECT ✓" : "NOT QUITE ✗"}
            </h3>

            <p>${quiz.explanation}</p>

        </div>
    `;
}

// ==========================================
// SAVE PRACTICAL EXERCISE
// ==========================================

function saveExercise(day) {

    const field = document.getElementById(
        `exercise-${day}`
    );

    if (!field.value.trim()) {

        alert("Write your exercise before saving.");

        return;
    }

    exercises[day] = field.value;

    saveExercises();

    document.getElementById(
        "exercise-status"
    ).textContent = "Exercise saved successfully ✓";
}

// ==========================================
// COMPLETE DAILY LESSON
// ==========================================

function completeDay(day, week) {

    if (!exercises[day] || !exercises[day].trim()) {

        alert(
            "Complete and save your practical exercise first."
        );

        return;
    }

    progress[day] = true;

    saveProgress();

    openDay(day, week);
}

// ==========================================
// RESTORE LAST PAGE AFTER REFRESH
// ==========================================

function restoreLastPage() {

    const savedPage = sessionStorage.getItem(
        "goldieCurrentPage"
    );

    const savedDay = sessionStorage.getItem(
        "goldieCurrentDay"
    );

    const savedWeek = sessionStorage.getItem(
        "goldieCurrentWeek"
    );

    if (savedPage === "ai") {

        if (savedDay !== null && savedWeek !== null) {

            openDay(
                Number(savedDay),
                Number(savedWeek)
            );

        } else if (savedWeek !== null) {

            openWeek(Number(savedWeek));

        } else {

            renderDashboard();
        }

    } else if (savedPage === "cyber") {

        renderComingSoon();
    }

    // If nothing is saved, the original HOME page stays visible.
}

// ==========================================
// INITIALIZE APPLICATION
// ==========================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        restoreLastPage
    );

} else {

    restoreLastPage();
}
