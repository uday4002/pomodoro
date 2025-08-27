let minutes = 45;
let seconds = 0;
let isTimeRun = false;
let intervalId;
let startTime;

const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const start = document.getElementById("start");
const reset = document.getElementById("reset");
const pomodoroElement = document.getElementById("pomodoro");
const infoElement = document.getElementById("info");
const about = document.getElementById("about");
const alarmSound = document.getElementById("alarm-sound");
const back=document.getElementById("back");

about.classList.add('display');
start.classList.remove('startButton');

infoElement.addEventListener('click', () => {
    infoElement.classList.add('display');
    pomodoroElement.classList.add('display');
    about.classList.remove('display');
});

back.addEventListener('click', () => {
    infoElement.classList.remove('display');
    pomodoroElement.classList.remove('display');
    about.classList.add('display');
});

function updateTime() {
    minutesElement.textContent = String(minutes).padStart(2, '0');
    secondsElement.textContent = String(seconds).padStart(2, '0');
}

function startTimePomodoror() {
    if (isTimeRun) return;
    isTimeRun = true;
    start.classList.add('startButton');
    startTime = Date.now();
    intervalId = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const totalSeconds = 45 * 60 - elapsed;
        if (totalSeconds <= 0) {
            clearInterval(intervalId);
            isTimeRun = false;
            start.classList.remove('startButton');
            minutes = 45;
            seconds = 0;
            updateTime();
            alarmSound.play();
        } else {
            minutes = Math.floor(totalSeconds / 60);
            seconds = totalSeconds % 60;
            updateTime();
        }
    }, 1000);
}

start.addEventListener('click', startTimePomodoror);
reset.addEventListener('click', () => {
    clearInterval(intervalId);
    start.classList.remove('startButton');
    isTimeRun = false;
    minutes = 45;
    seconds = 0;
    updateTime();
});

updateTime();

