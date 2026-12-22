
const roadmap = [
    {
        topic: "Introduction to Cybersecurity",
        description: "Understand cybersecurity, its importance and the different types of cyber threats.",
        tasks: [
            "Understand what cybersecurity means.",
            "Learn the CIA Triad: Confidentiality, Integrity and Availability.",
            "Study different types of cyber attacks.",
            "Write notes on why cybersecurity is important."
        ]
    },
    {
        topic: "Cybersecurity Domains",
        description: "Explore the major areas and career opportunities in cybersecurity.",
        tasks: [
            "Learn about network security.",
            "Understand application security.",
            "Explore cloud security.",
            "Research cybersecurity career roles."
        ]
    },
    {
        topic: "Linux Introduction",
        description: "Understand Linux operating systems and their importance in security.",
        tasks: [
            "Learn Linux distributions.",
            "Understand the Linux file system.",
            "Explore the terminal.",
            "Install or open a Linux environment."
        ]
    },
    {
        topic: "Linux Basic Commands",
        description: "Practice essential Linux commands used by cybersecurity professionals.",
        tasks: [
            "Practice pwd, ls and cd.",
            "Practice mkdir, touch and cat.",
            "Learn cp, mv and rm.",
            "Practice 10 commands in your terminal."
        ]
    },
    {
        topic: "Linux Users and Permissions",
        description: "Understand users, groups and file permissions.",
        tasks: [
            "Learn user and group management.",
            "Understand chmod and chown.",
            "Study read, write and execute permissions.",
            "Practice permissions in a Linux lab."
        ]
    },
    {
        topic: "Networking Fundamentals",
        description: "Learn how computers communicate across networks.",
        tasks: [
            "Understand LAN, WAN and MAN.",
            "Learn IP addresses.",
            "Understand MAC addresses.",
            "Draw a basic network diagram."
        ]
    },
    {
        topic: "TCP/IP and OSI Models",
        description: "Understand networking layers and data communication.",
        tasks: [
            "Study all seven OSI layers.",
            "Learn the TCP/IP model.",
            "Compare OSI and TCP/IP.",
            "Write one example for each layer."
        ]
    },
    {
        topic: "Ports and Protocols",
        description: "Understand common network protocols and their ports.",
        tasks: [
            "Study HTTP and HTTPS.",
            "Learn SSH, FTP and DNS.",
            "Understand common port numbers.",
            "Create a networking ports reference sheet."
        ]
    },
    {
        topic: "DNS and Network Tools",
        description: "Explore tools used to understand and troubleshoot networks.",
        tasks: [
            "Practice ping.",
            "Practice ipconfig or ip addr.",
            "Explore nslookup.",
            "Understand traceroute or tracert."
        ]
    },
    {
        topic: "Network Security",
        description: "Learn how networks are protected from unauthorized access.",
        tasks: [
            "Understand firewalls.",
            "Learn about VPNs.",
            "Study IDS and IPS.",
            "Understand network segmentation."
        ]
    },
    {
        topic: "Python Fundamentals",
        description: "Start learning Python for cybersecurity automation.",
        tasks: [
            "Install Python.",
            "Learn variables and data types.",
            "Practice conditions and loops.",
            "Write a simple Python program."
        ]
    },
    {
        topic: "Python Functions",
        description: "Learn reusable code and basic programming structures.",
        tasks: [
            "Understand functions.",
            "Practice lists and dictionaries.",
            "Learn file handling.",
            "Write a program using functions."
        ]
    },
    {
        topic: "Python File Handling",
        description: "Work with files and understand how security tools process data.",
        tasks: [
            "Read text files using Python.",
            "Write data into files.",
            "Understand exception handling.",
            "Create a basic log file reader."
        ]
    },
    {
        topic: "Python Security Basics",
        description: "Explore simple security-related Python programming.",
        tasks: [
            "Understand hashing concepts.",
            "Explore the hashlib library.",
            "Build a file hash calculator.",
            "Compare SHA-256 hashes."
        ]
    },
    {
        topic: "Python Mini Project",
        description: "Apply your Python knowledge in a beginner security project.",
        tasks: [
            "Create a password strength checker.",
            "Test different password examples.",
            "Add input validation.",
            "Document your project."
        ]
    },
    {
        topic: "Ethical Hacking Introduction",
        description: "Understand ethical hacking, its principles and legal boundaries.",
        tasks: [
            "Understand ethical hacking.",
            "Study the penetration testing lifecycle.",
            "Learn authorization and responsible disclosure.",
            "Explore legal cybersecurity practice labs."
        ]
    },
    {
        topic: "Reconnaissance",
        description: "Learn about authorized information gathering and attack surface discovery.",
        tasks: [
            "Understand passive reconnaissance.",
            "Understand active reconnaissance.",
            "Explore WHOIS concepts.",
            "Practice only on an authorized lab."
        ]
    },
    {
        topic: "Vulnerability Assessment",
        description: "Understand how security weaknesses are identified and documented.",
        tasks: [
            "Learn vulnerability concepts.",
            "Understand CVE and CVSS.",
            "Study vulnerability reports.",
            "Explore a safe vulnerability lab."
        ]
    },
    {
        topic: "Web Application Security",
        description: "Learn common web security risks and protection methods.",
        tasks: [
            "Understand authentication security.",
            "Learn about SQL injection concepts.",
            "Study cross-site scripting concepts.",
            "Read the OWASP Top 10."
        ]
    },
    {
        topic: "Security Testing Lab",
        description: "Practice basic security assessment in a deliberately vulnerable environment.",
        tasks: [
            "Set up a legal practice lab.",
            "Explore the lab application.",
            "Identify a sample vulnerability.",
            "Write a basic security finding."
        ]
    },
    {
        topic: "SOC Fundamentals",
        description: "Understand Security Operations Centers and their responsibilities.",
        tasks: [
            "Understand SOC roles.",
            "Learn Tier 1, Tier 2 and Tier 3 responsibilities.",
            "Understand security monitoring.",
            "Explore a SOC analyst job description."
        ]
    },
    {
        topic: "Logs and Monitoring",
        description: "Learn how system and application logs help detect security events.",
        tasks: [
            "Understand system logs.",
            "Explore Linux authentication logs.",
            "Learn about Windows Event Viewer.",
            "Identify sample suspicious events."
        ]
    },
    {
        topic: "SIEM Fundamentals",
        description: "Understand how SIEM platforms collect and analyze security data.",
        tasks: [
            "Learn what SIEM means.",
            "Understand log collection.",
            "Explore Splunk or Wazuh documentation.",
            "Understand security alerts."
        ]
    },
    {
        topic: "Incident Response",
        description: "Learn how security teams investigate and respond to incidents.",
        tasks: [
            "Study incident response phases.",
            "Understand incident identification.",
            "Learn containment and recovery.",
            "Create a sample incident response checklist."
        ]
    },
    {
        topic: "Threat Intelligence",
        description: "Understand indicators of compromise and threat intelligence.",
        tasks: [
            "Learn about IOCs.",
            "Understand malware categories.",
            "Explore threat intelligence concepts.",
            "Study a public threat report."
        ]
    },
    {
        topic: "Cloud Computing Fundamentals",
        description: "Understand cloud infrastructure and cloud service models.",
        tasks: [
            "Learn IaaS, PaaS and SaaS.",
            "Understand public and private clouds.",
            "Explore AWS, Azure and Google Cloud.",
            "Understand the shared responsibility model."
        ]
    },
    {
        topic: "Cloud Security",
        description: "Learn how cloud environments are protected.",
        tasks: [
            "Understand cloud IAM.",
            "Learn about MFA.",
            "Study cloud data protection.",
            "Understand cloud misconfigurations."
        ]
    },
    {
        topic: "Identity and Access Management",
        description: "Understand authentication, authorization and access control.",
        tasks: [
            "Learn authentication vs authorization.",
            "Understand RBAC.",
            "Explore least privilege.",
            "Understand multi-factor authentication."
        ]
    },
    {
        topic: "Cybersecurity Practical Project",
        description: "Combine your learning into a small practical security project.",
        tasks: [
            "Choose a beginner security project.",
            "Implement its basic features.",
            "Test and document your project.",
            "Prepare a project demonstration."
        ]
    },
    {
        topic: "Revision and Career Preparation",
        description: "Review your learning and prepare for the next stage of your cybersecurity journey.",
        tasks: [
            "Revise Linux and networking.",
            "Review Python and security concepts.",
            "Update your cybersecurity resume.",
            "Plan your next 30 days of learning."
        ]
    }
];

const STORAGE_KEY = "cyberpath_student_progress";

let savedData = {};

try {
    savedData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
} catch (error) {
    savedData = {};
}

let completed = savedData.completed || {};
let selectedDay = Number(savedData.selectedDay) || 1;
let completedDates = savedData.completedDates || {};

selectedDay = Math.max(1, Math.min(30, selectedDay));

const topicTitle = document.getElementById("topic-title");
const topicDescription = document.getElementById("topic-description");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

const currentDay = document.getElementById("current-day");
const completedTasks = document.getElementById("completed-tasks");
const progressNumber = document.getElementById("progress-number");
const streakNumber = document.getElementById("streak-number");

const ringNumber = document.getElementById("ring-number");
const progressRing = document.getElementById("progress-ring");
const progressMessage = document.getElementById("progress-message");
const sideTasks = document.getElementById("side-tasks");
const progressBar = document.getElementById("progress-bar");

const previousButton = document.getElementById("previous-day");
const nextButton = document.getElementById("next-day");

function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
        completed,
        selectedDay,
        completedDates
    }));
}

function isTaskComplete(day, index) {
    return Boolean(completed[`${day}-${index}`]);
}

function getTaskTotals() {
    let done = 0;
    let total = 0;

    roadmap.forEach((day, dayIndex) => {
        day.tasks.forEach((task, taskIndex) => {
            total++;

            if (isTaskComplete(dayIndex + 1, taskIndex)) {
                done++;
            }
        });
    });

    return { done, total };
}

function getDayCompletion(dayNumber) {
    const day = roadmap[dayNumber - 1];

    return day.tasks.every((task, index) =>
        isTaskComplete(dayNumber, index)
    );
}

function getStreak() {
    let streak = 0;

    for (let day = 1; day <= 30; day++) {
        if (getDayCompletion(day)) {
            streak++;
        } else {
            break;
        }
    }

    return streak;
}

function renderDay() {
    const day = roadmap[selectedDay - 1];

    topicTitle.textContent = day.topic;
    topicDescription.textContent = day.description;

    document.getElementById("day-badge").textContent = `DAY ${selectedDay}`;
    currentDay.textContent = `Day ${selectedDay} / 30`;

    taskList.innerHTML = "";

    day.tasks.forEach((task, index) => {
        const isDone = isTaskComplete(selectedDay, index);

        const label = document.createElement("label");
        label.className = `task ${isDone ? "done" : ""}`;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = isDone;
        checkbox.dataset.index = index;

        const span = document.createElement("span");
        span.textContent = task;

        label.append(checkbox, span);
        taskList.appendChild(label);
    });

    updateTaskCount();
    updateNavigation();
}

function updateTaskCount() {
    const day = roadmap[selectedDay - 1];

    const done = day.tasks.filter((task, index) =>
        isTaskComplete(selectedDay, index)
    ).length;

    taskCount.textContent = `${done} / ${day.tasks.length} completed`;
}

function updateNavigation() {
    previousButton.disabled = selectedDay === 1;

    nextButton.disabled =
        selectedDay === 30 || !getDayCompletion(selectedDay);
}

function updateDashboard() {
    const totals = getTaskTotals();
    const percentage = Math.round((totals.done / totals.total) * 100);

    completedTasks.textContent = totals.done;
    progressNumber.textContent = `${percentage}%`;
    ringNumber.textContent = `${percentage}%`;
    sideTasks.textContent = totals.done;
    streakNumber.textContent = `${getStreak()} days`;

    progressBar.style.width = `${percentage}%`;

    progressRing.style.background =
        `conic-gradient(#9a79fa ${percentage}%, #292c40 ${percentage}%)`;

    if (percentage === 100) {
        progressMessage.textContent =
            "Amazing! You have completed the 30-day foundation roadmap.";
    } else if (percentage >= 50) {
        progressMessage.textContent =
            "Great progress! Keep building your cybersecurity skills.";
    } else if (percentage > 0) {
        progressMessage.textContent =
            "Good start! Continue completing your daily learning tasks.";
    } else {
        progressMessage.textContent =
            "Your journey starts today. Let's make progress!";
    }
}

function render() {
    renderDay();
    updateDashboard();
    saveProgress();
}

taskList.addEventListener("change", (event) => {
    if (!event.target.matches('input[type="checkbox"]')) return;

    const index = Number(event.target.dataset.index);
    const key = `${selectedDay}-${index}`;

    if (event.target.checked) {
        completed[key] = true;
    } else {
        delete completed[key];
    }

    if (getDayCompletion(selectedDay)) {
        completedDates[selectedDay] = new Date().toISOString().slice(0, 10);
    } else {
        delete completedDates[selectedDay];
    }

    render();
});

previousButton.addEventListener("click", () => {
    if (selectedDay > 1) {
        selectedDay--;
        render();
    }
});

nextButton.addEventListener("click", () => {
    if (selectedDay < 30 && getDayCompletion(selectedDay)) {
        selectedDay++;
        render();
    }
});

// Sidebar navigation active state
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

render();
