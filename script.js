function checkEligibility() {

    let name = document.getElementById("name").value;
    let cgpa = parseFloat(document.getElementById("cgpa").value);
    let tenth = parseFloat(document.getElementById("tenth").value);
    let twelfth = parseFloat(document.getElementById("twelfth").value);
    let skills = document.getElementById("skills").value.toLowerCase();
    let backlogs = parseInt(document.getElementById("backlogs").value);

    let result = document.getElementById("result");
    let companies = document.getElementById("companies");
    let progress = document.getElementById("progress");
    let suggestions = document.getElementById("suggestions");

    if (!name || isNaN(cgpa) || isNaN(tenth) || isNaN(twelfth) || isNaN(backlogs)) {
        result.innerHTML = "Please fill all fields correctly";
        result.style.color = "red";
        return;
    }

    let score = 0;
    let missing = [];

    if (cgpa >= 7) score += 25;
    else missing.push("Improve CGPA");

    if (tenth >= 70) score += 25;
    else missing.push("Improve 10th %");

    if (twelfth >= 70) score += 25;
    else missing.push("Improve 12th %");

    if (skills.includes("java") || skills.includes("python") || skills.includes("javascript")) {
        score += 15;
    } else {
        missing.push("Learn programming");
    }

    if (backlogs == 0) score += 10;
    else missing.push("Clear backlogs");

    progress.style.width = score + "%";
    progress.innerHTML = score + "%";

    if (score < 40) progress.style.background = "red";
    else if (score < 70) progress.style.background = "orange";
    else progress.style.background = "green";

    if (score >= 60) {
        result.innerHTML = name + " is Eligible 🎉";
        result.style.color = "green";
    } else {
        result.innerHTML = name + " is Not Eligible";
        result.style.color = "red";
    }

    let list = [];
    if (cgpa >= 6.5) list.push("TCS");
    if (cgpa >= 7) list.push("Infosys");
    if (cgpa >= 6) list.push("Wipro");
    if (cgpa >= 7.5) list.push("Accenture");

    companies.innerHTML = "<b>Companies:</b> " + list.join(", ");

    if (missing.length > 0) {
        suggestions.innerHTML = "<b>Suggestions:</b><br>- " + missing.join("<br>- ");
        suggestions.style.color = "orange";
    } else {
        suggestions.innerHTML = "Great! 🎉";
        suggestions.style.color = "green";
    }
}

/* DARK MODE */
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}