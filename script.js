const input = document.getElementById("timeInput");
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let time = 0;
let timer = null;
startBtn.addEventListener("click", function () {
    if (timer !== null) return;

    if (time === 0) {
        time = Number(input.value);
    }

    timer = setInterval(function () {
        if (time > 0) {
            time--;
            display.innerText = time;
        } else {
            clearInterval(timer);
            timer = null;
            alert("Time's Up!");
        }
    }, 1000);
});

pauseBtn.addEventListener("click", function () {
    clearInterval(timer);
    timer = null;
});
resetBtn.addEventListener("click", function () {
    clearInterval(timer);
    timer = null;
    time = 0;
    display.innerText = "00";
    input.value = "";
});