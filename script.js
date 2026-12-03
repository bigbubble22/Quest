function completeMission() {
    document.querySelector(".mission-card").style.backgroundColor = "#1B7A45";
    document.querySelector(".mission-card h2").textContent = "Mission Complete!";
}

function resetMission() {
    document.querySelector(".mission-card").style.backgroundColor = "#D71920";
    document.querySelector(".mission-card h2").textContent = "Today's Main Mission";
}
