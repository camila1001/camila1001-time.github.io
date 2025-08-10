document.addEventListener("DOMContentLoaded", () => {
    let focusTimer = document.getElementById("focuus");
    let breakTimer = document.getElementById("breakt");
    let shortTimer = document.getElementById("short");
    let startBtn = document.getElementById("start");
    let stopBtn = document.getElementById("stop");
    let resetBtn = document.getElementById("reset");
    let timerMsg = document.getElementById("timer-message");

    let currentTimer = null;
    let myInterval = null;

    function hideAll() {
        focusTimer.classList.add("hidden");
        breakTimer.classList.add("hidden");
        shortTimer.classList.add("hidden");
    }

    hideAll();
    focusTimer.classList.remove("hidden");
    currentTimer = focusTimer;

    document.getElementById("pomodoro-focus").addEventListener("click", () => {
        hideAll();
        focusTimer.classList.remove("hidden");
        currentTimer = focusTimer;
    });

    document.getElementById("pomodoro-break").addEventListener("click", () => {
        hideAll();
        breakTimer.classList.remove("hidden");
        currentTimer = breakTimer;
    });

    document.getElementById("pomodoro-shorttime").addEventListener("click", () => {
        hideAll();
        shortTimer.classList.remove("hidden");
        currentTimer = shortTimer;
    });

    function startTimer(timerDisplay) {
        if (myInterval) {
            clearInterval(myInterval);
        }

        let timerDuration = timerDisplay.getAttribute("data-duration") * 60;
        let endTime = Date.now() + timerDuration * 1000;

        myInterval = setInterval(() => {
            let timeRemaining = endTime - Date.now();

            if (timeRemaining <= 0) {
                clearInterval(myInterval);
                timerDisplay.querySelector(".time").textContent = "00:00";
            } else {
                let minutes = Math.floor((timeRemaining / 1000) / 60);
                let seconds = Math.floor((timeRemaining / 1000) % 60);
                let formattedTime = `${minutes}:${seconds.toString().padStart(2, "0")}`;
                timerDisplay.querySelector(".time").textContent = formattedTime;
            }
        }, 1000);
    }

    startBtn.addEventListener("click", () => {
        if (currentTimer) {
            startTimer(currentTimer);
            timerMsg.classList.add("hidden");
        } else {
            timerMsg.classList.remove("hidden");
        }
    });

    stopBtn.addEventListener("click", () => {
        clearInterval(myInterval);
    });

    resetBtn.addEventListener("click", () => {
        if (currentTimer) {
            clearInterval(myInterval);
            let initialTime = currentTimer.getAttribute("data-duration");
            currentTimer.querySelector(".time").textContent = initialTime;
        }
    });
});
