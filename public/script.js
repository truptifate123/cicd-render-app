
const healthStatus = document.getElementById("health-status");
const healthMessage = document.getElementById("health-message");
const monitorStatus = document.getElementById("monitor-status");
const lastChecked = document.getElementById("last-checked");
const refreshBtn = document.getElementById("refresh-btn");

async function checkServer() {
    refreshBtn.disabled = true;
    refreshBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking...';

    try {
        const response = await fetch("/api/health", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Server returned an error");
        }

        const data = await response.json();

        healthStatus.textContent = "Online";
        healthMessage.textContent = "Server responding successfully";
        monitorStatus.textContent = "Online";

        document.querySelector(".monitor-circle").style.borderColor = "#4ad58a";

        lastChecked.textContent = new Date().toLocaleTimeString();

    } catch (error) {
        healthStatus.textContent = "Offline";
        healthMessage.textContent = "Unable to connect";
        monitorStatus.textContent = "Offline";

        document.querySelector(".monitor-circle").style.borderColor = "#ff6b6b";
        lastChecked.textContent = new Date().toLocaleTimeString();

    } finally {
        refreshBtn.disabled = false;
        refreshBtn.innerHTML = '<i class="fa-solid fa-rotate"></i> Refresh Status';
    }
}

refreshBtn.addEventListener("click", checkServer);

checkServer();
setInterval(checkServer, 30000);
