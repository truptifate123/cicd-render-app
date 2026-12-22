
// =====================================
// CYBERPATH MULTI-PAGE NAVIGATION
// =====================================

const pageNames = {
    dashboard: "Dashboard",
    roadmap: "My Roadmap",
    tracks: "Learning Tracks",
    resources: "Learning Resources",
    progress: "My Progress"
};

function showPage(pageName) {

    if (!pageNames[pageName]) return;

    // Hide every page
    document.querySelectorAll(".page-view").forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    const selectedPage = document.getElementById(`page-${pageName}`);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Update sidebar
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");

        if (link.dataset.page === pageName) {
            link.classList.add("active");
        }
    });

    // Update page heading
    document.getElementById("page-title").textContent =
        pageNames[pageName];

    document.getElementById("page-breadcrumb").textContent =
        pageNames[pageName];

    // Refresh progress display
    if (typeof updateDashboard === "function") {
        updateDashboard();
    }

    // Update extra progress page
    updateProgressPage();

    // Return to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Sidebar navigation
document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        showPage(this.dataset.page);

    });

});


// Additional progress page values
function updateProgressPage() {

    if (typeof getTaskTotals !== "function") return;

    const totals = getTaskTotals();
    const percentage = Math.round(
        (totals.done / totals.total) * 100
    );

    document.getElementById("progress-current-day").textContent =
        `Day ${selectedDay} / 30`;

    document.getElementById("progress-completed").textContent =
        totals.done;

    document.getElementById("progress-total").textContent =
        `${percentage}%`;

    document.getElementById("progress-streak").textContent =
        `${getStreak()} days`;

    document.getElementById("progress-ring-secondary-number").textContent =
        `${percentage}%`;

    document.getElementById("progress-secondary-tasks").textContent =
        `${totals.done} / ${totals.total}`;

    document.getElementById("progress-secondary-bar").style.width =
        `${percentage}%`;

    document.getElementById("progress-ring-secondary").style.background =
        `conic-gradient(#9a79fa ${percentage}%, #292c40 ${percentage}%)`;

    document.getElementById("progress-secondary-message").textContent =
        percentage === 100
            ? "Congratulations! You completed your 30-day roadmap!"
            : "Keep completing your daily tasks to reach your goal.";
}


// Initial page
showPage("dashboard");
taskList.addEventListener("change", updateProgressPage);
previousButton.addEventListener("click", updateProgressPage);
nextButton.addEventListener("click", updateProgressPage);