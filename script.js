
let selectedMedium = "";

function selectMedium(medium) {

    selectedMedium = medium;

    alert("You selected " + medium + " Medium!");

    document.getElementById("gradeSection").style.display = "block";

    document.getElementById("gradeSection").scrollIntoView({
        behavior: "smooth"
    });
}

function selectGrade(grade) {

    document.getElementById("dashboardTitle").textContent =
        "Grade " + grade + " ICT Classroom";

    document.getElementById("dashboardSubtitle").textContent =
        selectedMedium + " Medium - Welcome to your classroom!";

    document.getElementById("studentDashboard").style.display = "block";

    document.getElementById("studentDashboard").scrollIntoView({
        behavior: "smooth"
    });

}
function backToGrades() {

    document.getElementById("studentDashboard").style.display = "none";

    document.getElementById("gradeSection").style.display = "block";

    document.getElementById("gradeSection").scrollIntoView({
        behavior: "smooth"
    });

}

// Student Registration

document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("fullName").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let grade = document.getElementById("studentGrade").value;
    let medium = document.getElementById("studentMedium").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    alert("Registration successful! Welcome " + name + "!");

    console.log("Student Name:", name);
    console.log("Email:", email);
    console.log("Grade:", grade);
    console.log("Medium:", medium);

});

function openLessons() {
    alert("Welcome to ICT Lessons!");
}

function openNotes() {
    alert("Welcome to Study Notes!");
}

function openQuizzes() {
    alert("Welcome to MCQ Quizzes!");
}

function openProgress() {
    alert("Welcome to My Progress!");
}


function startLesson(topic) {

    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

    document.getElementById("lessonContentPage").style.display = "block";

    document.getElementById("lessonTitle").innerText = topic;
}

function backToLessons() {

    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

    document.getElementById("lessonsPage").style.display = "block";
}


function backToDashboard() {
    alert("Returning to Student Dashboard!");
}

function openStudyNote(unit) {
    alert("You selected: " + unit);
}

