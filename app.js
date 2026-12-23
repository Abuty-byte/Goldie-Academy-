
function startLearning() {
    document.querySelector(".courses").scrollIntoView({
        behavior: "smooth"
    });
}

function openCourse(course) {
    if (course === "ai") {
        alert("Welcome to AI Mastery! Your 28-day learning journey starts here.");
    }

    if (course === "cyber") {
        alert("Welcome to Cybersecurity! Your 28-day learning journey starts here.");
    }
}
