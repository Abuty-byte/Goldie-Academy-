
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
    setActiveStudentTab("home");
}
// ==========================================
// SEQUENTIAL LESSON ACCESS
// ==========================================

function getUnlockedDay() {

    for (let day = 1; day <= 56; day++) {

        if (!progress[day]) {
            return day;
        }
    }

    return 57;
}

function canAccessDay(day) {

    if (!isStudentRegistered()) return false;

    if (!Number.isInteger(day) || day < 1 || day > 56) {
        return false;
    }

    return day <= getUnlockedDay();
}
// ==========================================
// COURSE NAVIGATION
// ==========================================

function openCourse(course) {

    if (!isStudentRegistered()) {
        renderRegistration();
        return;
    }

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

    if (!isStudentRegistered()) {
        renderRegistration();
        return;
    }

    sessionStorage.removeItem("goldieCurrentWeek");
    sessionStorage.removeItem("goldieCurrentDay");

    const completed = Object.keys(progress).filter(
        day => progress[day]
    ).length;

    const percentage = Math.round((completed / 56) * 100);

    const unlockedDay = getUnlockedDay();

    main.innerHTML = `
        <section class="dashboard">

            <button class="back-btn" onclick="goHome()">
                ← HOME
            </button>

            <p class="eyebrow">YOUR LEARNING JOURNEY</p>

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
                    <div class="progress-fill"
                        style="width:${percentage}%">
                    </div>
                </div>

                <p>${percentage}% overall progress</p>

            </div>

            <h2>YOUR CURRICULUM</h2>

            <div class="week-list">

                ${weeks.map((week, index) => {

                    const firstDay = index * 7 + 1;
                    const locked = firstDay > unlockedDay;

                    return `
                        <article class="week-card">

                            <div>
                                <span class="course-number">
                                    WEEK ${index + 1}
                                </span>

                                <h3>${week}</h3>

                                <p>
                                    Days ${firstDay}–${firstDay + 6}
                                </p>
                            </div>

                            <button
                                ${locked ? "disabled" : ""}
                                onclick="openWeek(${index})">

                                ${locked ? "🔒 LOCKED" : "OPEN →"}

                            </button>

                        </article>
                    `;

                }).join("")}

            </div>

        </section>
    `;
}
// ==========================================
// WEEK PAGE
// ==========================================

function openWeek(index) {

    if (!isStudentRegistered()) {
        renderRegistration();
        return;
    }

    if (!Number.isInteger(index) || index < 0 || index >= 8) {
        return;
    }

    const firstDay = index * 7 + 1;
    const unlockedDay = getUnlockedDay();

    if (firstDay > unlockedDay) {
        alert("Complete your previous lessons first.");
        renderDashboard();
        return;
    }

    sessionStorage.setItem("goldieCurrentPage", "ai");
    sessionStorage.setItem("goldieCurrentWeek", String(index));
    sessionStorage.removeItem("goldieCurrentDay");

    const visibleDays = Math.min(7, unlockedDay - firstDay + 1);

    main.innerHTML = `
        <section class="dashboard">

            <button class="back-btn" onclick="renderDashboard()">
                ← CURRICULUM
            </button>

            <p class="eyebrow">
                AI MASTERY / WEEK ${index + 1}
            </p>

            <h1>${weeks[index]}</h1>

            <p class="intro">
                Complete each lesson to unlock the next one.
            </p>

            <div class="day-list">

                ${Array.from({ length: visibleDays }, (_, i) => {

                    const day = firstDay + i;
                    const done = !!progress[day];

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
        if (!isStudentRegistered()) {
        renderRegistration();
        return;
    }

    if (!canAccessDay(day) || week !== Math.floor((day - 1) / 7)) {
        alert("This lesson is locked. Complete the previous lesson first.");
        renderDashboard();
        return;
    }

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
    if (!canAccessDay(day)) {
        alert("You cannot complete a locked lesson.");
        return;
    }
    if (!exercises[day] || !exercises[day].trim()) {

        alert(
            "Complete and save your practical exercise first."
        );

        return;
    }

    progress[day] = true;

const completedDates = JSON.parse(
    localStorage.getItem("goldieCompletionDates") || "[]"
);

const today = new Date().toLocaleDateString("en-CA");

if (!completedDates.includes(today)) {
    completedDates.push(today);
}

localStorage.setItem(
    "goldieCompletionDates",
    JSON.stringify(completedDates)
);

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
    if (savedPage === "student-profile") {
    renderStudentProfile();
    return;
}

if (savedPage === "student-progress") {
    renderStudentProgress();
    return;
}

if (savedPage === "student-settings") {
    renderStudentSettings();
    return;
}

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
// ==========================================
// GOLDIE STUDENT CENTER
// PROFILE, SETTINGS & PROGRESS
// ==========================================

let studentProfile = JSON.parse(
    localStorage.getItem("goldieStudentProfile") || "{}"
);

let academySettings = JSON.parse(
    localStorage.getItem("goldieSettings") || "{}"
);

async function hashStudentPassword(password, saltHex) {

    const encoder = new TextEncoder();

    const salt = saltHex
        ? new Uint8Array(
            saltHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16))
        )
        : crypto.getRandomValues(new Uint8Array(16));

    const key = await crypto.subtle.importKey(
        "raw",
        encoder.encode(password),
        "PBKDF2",
        false,
        ["deriveBits"]
    );

    const result = await crypto.subtle.deriveBits(
        {
            name: "PBKDF2",
            salt: salt,
            iterations: 150000,
            hash: "SHA-256"
        },
        key,
        256
    );

    const hash = Array.from(new Uint8Array(result))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

    const saltValue = Array.from(salt)
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

    return {
        hash: hash,
        salt: saltValue
    };
}


function saveAcademySettings() {
    localStorage.setItem(
        "goldieSettings",
        JSON.stringify(academySettings)
    );
}
// ==========================================
// LOCAL STUDENT REGISTRATION
// ==========================================

function isStudentRegistered() {
    return isStudentLoggedIn();
}

function isStudentLoggedIn() {
    return (
        studentProfile.registered === true &&
        sessionStorage.getItem("goldieLoggedIn") === "true"
    );
}


function renderRegistration() {

    const nav = document.getElementById("student-navigation");
    if (nav) nav.style.display = "none";

    main.innerHTML = `
        <section class="dashboard registration-page">

            <p class="eyebrow">GOLDIE ACADEMY / WELCOME</p>
            <h1>START YOUR <span>JOURNEY</span></h1>

            <p class="intro">Create your student account.</p>

            <div class="student-form">

                <label>FULL NAME</label>
                <input id="register-name" placeholder="Your full name">

                <label>USERNAME</label>
                <input id="register-username" placeholder="Choose a username">

                <label>EMAIL ADDRESS</label>
                <input id="register-email" type="email" placeholder="Your email">

                <label>PASSWORD</label>
                <input id="register-password" type="password"
                    placeholder="Create a password">

                <label>CONFIRM PASSWORD</label>
                <input id="register-confirm-password" type="password"
                    placeholder="Confirm your password">

                <button class="primary-btn" onclick="registerStudent()">
                    CREATE ACCOUNT →
                </button>

                <p id="registration-message"></p>

                <p>
                    Already registered?
                    <a href="#" onclick="renderLogin(); return false;">Login</a>
                </p>

            </div>
        </section>
    `;
}


async function registerStudent() {

    const name = document.getElementById("register-name").value.trim();
    const username = document.getElementById("register-username").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("register-confirm-password").value;

    const message = document.getElementById("registration-message");

    if (studentProfile.registered) {
        message.textContent = "An account already exists on this device. Please log in.";
        return;
    }

    if (!name || !username || !email || !password || !confirmPassword) {
        message.textContent = "Please complete all fields.";
        return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        message.textContent = "Username can only contain letters, numbers and underscores.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.textContent = "Please enter a valid email address.";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    try {
        const passwordData = await hashStudentPassword(password);

        studentProfile.name = name;
        studentProfile.username = username;
        studentProfile.email = email;
        studentProfile.passwordHash = passwordData.hash;
        studentProfile.passwordSalt = passwordData.salt;
        studentProfile.registered = true;

        saveStudentProfile();

        sessionStorage.setItem("goldieLoggedIn", "true");

        sessionStorage.removeItem("goldieCurrentPage");
        sessionStorage.removeItem("goldieCurrentWeek");
        sessionStorage.removeItem("goldieCurrentDay");

        const nav = document.getElementById("student-navigation");
        if (nav) nav.style.display = "flex";

        main.innerHTML = homeContent;
        setActiveStudentTab("home");

        alert("Welcome to GOLDIE ACADEMY!");

    } catch (error) {
        message.textContent = "Account creation failed. Please try again.";
        console.error(error);
    }
}

function renderLogin() {

    const nav = document.getElementById("student-navigation");
    if (nav) nav.style.display = "none";

    main.innerHTML = `
        <section class="dashboard registration-page">

            <p class="eyebrow">GOLDIE ACADEMY / STUDENT LOGIN</p>

            <h1>WELCOME <span>BACK</span></h1>

            <div class="student-form">

                <label>USERNAME OR EMAIL</label>
                <input id="login-identity" placeholder="Enter username or email">

                <label>PASSWORD</label>
                <input id="login-password" type="password"
                    placeholder="Enter your password">

                <button class="primary-btn" onclick="loginStudent()">
                    LOGIN →
                </button>

                <p id="login-message"></p>

                <p>
                    <a href="#" onclick="renderForgotPassword(); return false;">
                        Forgot password?
                    </a>
                </p>

                <p>
                    New student?
                    <a href="#" onclick="renderRegistration(); return false;">
                        Register
                    </a>
                </p>

            </div>
        </section>
    `;
}


async function loginStudent() {

    const identity = document.getElementById("login-identity").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const message = document.getElementById("login-message");

    if (!identity || !password) {
        message.textContent = "Enter your username/email and password.";
        return;
    }

    if (!studentProfile.registered ||
        !studentProfile.passwordHash ||
        !studentProfile.passwordSalt) {
        message.textContent = "No password-enabled account was found on this device.";
        return;
    }

    const matches =
        identity === (studentProfile.username || "").toLowerCase() ||
        identity === (studentProfile.email || "").toLowerCase();

    if (!matches) {
        message.textContent = "Account not found.";
        return;
    }

    try {
        const result = await hashStudentPassword(
            password,
            studentProfile.passwordSalt
        );

        if (result.hash !== studentProfile.passwordHash) {
            message.textContent = "Incorrect password.";
            return;
        }

        sessionStorage.setItem("goldieLoggedIn", "true");

        const nav = document.getElementById("student-navigation");
        if (nav) nav.style.display = "flex";

        main.innerHTML = homeContent;
        setActiveStudentTab("home");

    } catch (error) {
        message.textContent = "Login failed. Please try again.";
        console.error(error);
    }
}


function renderForgotPassword() {

    const nav = document.getElementById("student-navigation");
    if (nav) nav.style.display = "none";

    main.innerHTML = `
        <section class="dashboard registration-page">

            <p class="eyebrow">GOLDIE ACADEMY / ACCOUNT RECOVERY</p>

            <h1>FORGOT <span>PASSWORD?</span></h1>

            <p class="intro">
                Online password recovery will be available
                when GOLDIE ACADEMY connects to its online database.
            </p>

            <div class="student-form">

                <label>REGISTERED EMAIL</label>
                <input type="email" id="recovery-email"
                    placeholder="Enter your registered email">

                <p id="recovery-message"></p>

                <button class="primary-btn"
                    onclick="showRecoveryMessage()">
                    CONTINUE
                </button>

                <p>
                    <a href="#" onclick="renderLogin(); return false;">
                        Back to Login
                    </a>
                </p>

            </div>
        </section>
    `;
}


function showRecoveryMessage() {

    const email = document.getElementById("recovery-email").value.trim();
    const message = document.getElementById("recovery-message");

    if (!email) {
        message.textContent = "Enter your registered email.";
        return;
    }

    message.textContent =
        "Online email recovery is coming soon. Your password has not been changed.";
}


function logoutStudent() {

    sessionStorage.removeItem("goldieLoggedIn");

    renderLogin();
}

// ==========================================
// BOTTOM NAVIGATION
// ==========================================

function createStudentNavigation() {

    if (document.getElementById("student-navigation")) {
        return;
    }

    const nav = document.createElement("nav");

    nav.id = "student-navigation";
    nav.innerHTML = `
        <button onclick="goHome()" data-tab="home">
            <span>⌂</span>
            HOME
        </button>

        <button onclick="renderStudentProfile()" data-tab="profile">
            <span>♙</span>
            PROFILE
        </button>

        <button onclick="renderStudentProgress()" data-tab="progress">
            <span>▥</span>
            PROGRESS
        </button>

        <button onclick="renderStudentSettings()" data-tab="settings">
            <span>⚙</span>
            SETTINGS
        </button>
    `;

    document.body.appendChild(nav);
}

function setActiveStudentTab(tab) {

    document.querySelectorAll("#student-navigation button")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.tab === tab
            );

        });

    sessionStorage.setItem(
        "goldieCurrentPage",
        "student-" + tab
    );
}

// ==========================================
// PROFILE
// ==========================================

function renderStudentProfile() {

    const name = studentProfile.name || "Your Name";
    const username = studentProfile.username || "your_username";
    const email = studentProfile.email || "Add your email";

    const avatar = studentProfile.photo
        ? `<img src="${studentProfile.photo}" alt="Profile photo">`
        : `<span>${name.charAt(0).toUpperCase()}</span>`;

    main.innerHTML = `
        <section class="dashboard student-page">

            <p class="eyebrow">GOLDIE ACADEMY / STUDENT CENTER</p>

            <h1>YOUR <span>PROFILE</span></h1>

            <div class="profile-card">

                <div class="profile-avatar">
                    ${avatar}
                </div>

                <h2>${escapeStudentText(name)}</h2>

                <p>@${escapeStudentText(username)}</p>

                <small>${escapeStudentText(email)}</small>

            </div>

            <h2>PERSONAL INFORMATION</h2>

            <div class="student-form">

                <label>FULL NAME</label>

                <input
                    id="profile-name"
                    value="${escapeStudentAttribute(name === "Your Name" ? "" : name)}"
                    placeholder="Enter your full name">

                <label>USERNAME</label>

                <input
                    id="profile-username"
                    value="${escapeStudentAttribute(username === "your_username" ? "" : username)}"
                    placeholder="Choose a username">

                <label>EMAIL ADDRESS</label>

                <input
                    id="profile-email"
                    type="email"
                    value="${escapeStudentAttribute(email === "Add your email" ? "" : email)}"
                    placeholder="Enter your email">

                <label>PROFILE PHOTO</label>

                <div class="photo-upload">

    <label for="profile-photo" class="photo-upload-button">
        📷 CHOOSE PROFILE PHOTO
    </label>

    <input
        id="profile-photo"
        class="photo-file-input"
        type="file"
        accept="image/*"
        onchange="uploadStudentPhoto(event)">

    <p class="photo-upload-note">
        Select a picture from your gallery.
    </p>

</div>

                <button
                    class="primary-btn"
                    onclick="saveProfileChanges()">

                    SAVE PROFILE

                </button>

                <p id="profile-message"></p>

            </div>

        </section>
    `;

    setActiveStudentTab("profile");
}

// ==========================================
// SAFE TEXT DISPLAY
// ==========================================

function escapeStudentText(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function escapeStudentAttribute(value) {
    return escapeStudentText(value);
}

// ==========================================
// PROFILE PHOTO UPLOAD
// ==========================================

function uploadStudentPhoto(event) {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {

        const image = new Image();

        image.onload = function() {

            const canvas = document.createElement("canvas");

            const maxSize = 400;

            let width = image.width;
            let height = image.height;

            if (width > height && width > maxSize) {
                height *= maxSize / width;
                width = maxSize;
            } else if (height > maxSize) {
                width *= maxSize / height;
                height = maxSize;
            }

            canvas.width = width;
            canvas.height = height;

            const context = canvas.getContext("2d");

            context.drawImage(
                image,
                0,
                0,
                width,
                height
            );

            studentProfile.photo = canvas.toDataURL(
                "image/jpeg",
                0.65
            );

            saveStudentProfile();

            alert("Profile photo uploaded successfully!");

            renderStudentProfile();
        };

        image.src = e.target.result;
    };

    reader.readAsDataURL(file);
}

// ==========================================
// SAVE PROFILE
// ==========================================

function saveProfileChanges() {

    const name = document.getElementById("profile-name").value.trim();
    const username = document.getElementById("profile-username").value.trim();
    const email = document.getElementById("profile-email").value.trim();

    if (!name || !username || !email) {
        alert("Please complete all profile fields.");
        return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        alert("Username can only contain letters, numbers and underscores.");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    studentProfile.name = name;
    studentProfile.username = username;
    studentProfile.email = email;

    saveStudentProfile();

    renderStudentProfile();

    alert("Your profile has been saved successfully!");
}

// ==========================================
// LEARNING PROGRESS
// ==========================================

function renderStudentProgress() {

    const completed = Object.keys(progress).filter(
        day => progress[day]
    ).length;

    const percentage = Math.round(
        (completed / 56) * 100
    );

    const quizDays = Object.keys(answers);

    const quizTotal = quizDays.length;

    const quizCorrect = quizDays.filter(
        day => answers[day].correct
    ).length;

    const quizPercentage = quizTotal
        ? Math.round((quizCorrect / quizTotal) * 100)
        : 0;

    const dates = JSON.parse(
        localStorage.getItem("goldieCompletionDates") || "[]"
    ).sort();

    const streak = calculateStudentStreak(dates);

    main.innerHTML = `
        <section class="dashboard student-page">

            <p class="eyebrow">GOLDIE ACADEMY / PERFORMANCE</p>

            <h1>YOUR <span>PROGRESS</span></h1>

            <p class="intro">
                Every completed lesson is another step forward.
            </p>

            <div class="student-stats">

                <article class="student-stat">
                    <strong>${completed}/56</strong>
                    <span>COMPLETED LESSONS</span>
                </article>

                <article class="student-stat">
                    <strong>${percentage}%</strong>
                    <span>OVERALL PROGRESS</span>
                </article>

                <article class="student-stat">
                    <strong>${quizCorrect}/${quizTotal}</strong>
                    <span>QUIZ CORRECT</span>
                </article>

                <article class="student-stat">
                    <strong>${streak} 🔥</strong>
                    <span>LEARNING STREAK</span>
                </article>

            </div>

            <h2>COURSE COMPLETION</h2>

            <div class="progress-box">

                <div class="progress-info">
                    <span>AI MASTERY</span>
                    <span>${percentage}%</span>
                </div>

                <div class="progress-track">
                    <div
                        class="progress-fill"
                        style="width:${percentage}%">
                    </div>
                </div>

                <p>${completed} of 56 lessons completed.</p>

            </div>

            <h2>QUIZ PERFORMANCE</h2>

            <div class="progress-box">

                <div class="progress-info">
                    <span>ACCURACY</span>
                    <span>${quizPercentage}%</span>
                </div>

                <div class="progress-track">
                    <div
                        class="progress-fill"
                        style="width:${quizPercentage}%">
                    </div>
                </div>

                <p>
                    ${quizCorrect} correct answers out of
                    ${quizTotal} submitted quizzes.
                </p>

            </div>

            <p class="form-note">
                Quiz statistics count only quizzes you have actually submitted.
            </p>

        </section>
    `;

    setActiveStudentTab("progress");
}

// ==========================================
// STREAK CALCULATION
// ==========================================

function calculateStudentStreak(dates) {

    if (!dates.length) return 0;

    const completedDays = new Set(dates);

    const today = new Date();

    const todayKey = today.toLocaleDateString("en-CA");

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayKey = yesterday.toLocaleDateString("en-CA");

    let current = completedDays.has(todayKey)
        ? today
        : completedDays.has(yesterdayKey)
            ? yesterday
            : null;

    if (!current) return 0;

    let streak = 0;

    while (completedDays.has(current.toLocaleDateString("en-CA"))) {

        streak++;

        current.setDate(current.getDate() - 1);
    }

    return streak;
}

// ==========================================
// SETTINGS
// ==========================================

function renderStudentSettings() {

    const lightMode = academySettings.theme === "light";

    const reminders = academySettings.reminders !== false;

    main.innerHTML = `
        <section class="dashboard student-page">

            <p class="eyebrow">GOLDIE ACADEMY / PREFERENCES</p>

            <h1>APP <span>SETTINGS</span></h1>

            <div class="settings-card">

                <h3>APPEARANCE</h3>

                <p>Choose your preferred app appearance.</p>

                <button
                    class="setting-button"
                    onclick="changeStudentTheme()">

                    ${lightMode ? "☀️ LIGHT MODE" : "🌙 DARK MODE"}

                    <span>CHANGE →</span>

                </button>

            </div>

            <div class="settings-card">

                <h3>LEARNING REMINDERS</h3>

                <p>
                    Save your reminder preference for future notification support.
                </p>

                <button
                    class="setting-button"
                    onclick="toggleStudentReminders()">

                    ${reminders ? "REMINDERS: ON" : "REMINDERS: OFF"}

                    <span>CHANGE →</span>

                </button>

            </div>

            <div class="settings-card">

                <h3>LANGUAGE</h3>

                <p>Current application language.</p>

                <div class="setting-button">
                    ENGLISH
                    <span>DEFAULT</span>
                </div>

            </div>

            <div class="settings-card">

                <h3>YOUR DATA</h3>

                <p>
                    Your profile and learning records are stored
                    locally on this device.
                </p>

                <button
                    class="danger-button"
                    onclick="resetStudentData()">

                    RESET LOCAL DATA

                </button>

            </div>

        </section>
    `;

    setActiveStudentTab("settings");
}

// ==========================================
// THEME
// ==========================================

function changeStudentTheme() {

    academySettings.theme =
        academySettings.theme === "light"
            ? "dark"
            : "light";

    saveAcademySettings();

    applyStudentTheme();

    renderStudentSettings();
}

function applyStudentTheme() {

    document.body.classList.toggle(
        "light-mode",
        academySettings.theme === "light"
    );
}

// ==========================================
// REMINDER PREFERENCE
// ==========================================

function toggleStudentReminders() {

    academySettings.reminders =
        academySettings.reminders === false;

    saveAcademySettings();

    renderStudentSettings();
}

// ==========================================
// RESET LOCAL DATA
// ==========================================

function resetStudentData() {

    const confirmed = confirm(
        "This will permanently delete your profile, learning progress, quiz answers and exercises from this device. Continue?"
    );

    if (!confirmed) return;

    [
        "goldieStudentProfile",
        "goldieSettings",
        "goldieProgress",
        "goldieAnswers",
        "goldieExercises",
        "goldieCompletionDates"
    ].forEach(key => localStorage.removeItem(key));

    location.reload();
}

// ==========================================
// INITIALIZE STUDENT CENTER
// ==========================================

// ==========================================
// INITIALIZE APPLICATION
// ==========================================

createStudentNavigation();
applyStudentTheme();

if (isStudentLoggedIn()) {

    const nav = document.getElementById("student-navigation");
    if (nav) nav.style.display = "flex";

    restoreLastPage();

} else if (studentProfile.registered === true) {

    renderLogin();

} else {

    renderRegistration();
}

