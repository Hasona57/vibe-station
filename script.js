function setMood(mood){
    const text=document.getElementById("moodline");
    const buttons = document.querySelectorAll(".mood-btn");
    buttons.forEach(btn => {
        btn.style.opacity = "0.6";
        btn.style.transform = "scale(1)";
    });
    if (mood === "calm") {
        text.innerHTML="You are feeling calm and relaxed.";
        document.body.style.background="#98cdfb";
        buttons[0].style.opacity = "1";
        buttons[0].style.transform = "scale(1.1)";
    } else if (mood === "happy") {
        text.innerHTML="You are feeling happy and joyful!";
        document.body.style.background="#f9eb9e";
        buttons[1].style.opacity = "1";
        buttons[1].style.transform = "scale(1.1)";
    } else if (mood === "stressed") {
        text.innerHTML="You are feeling stressed. Take a deep breath.";
        document.body.style.background="#bb97fe";
        buttons[2].style.opacity = "1";
        buttons[2].style.transform = "scale(1.1)";
    } else if (mood === "angry") {
        text.innerHTML="You are feeling angry. Try to stay calm.";
        document.body.style.background="#ff9696";
        buttons[3].style.opacity = "1";
        buttons[3].style.transform = "scale(1.1)";
    }
}

let clicks = 0;
function releaseStress(){
    clicks += 1;
    const button = document.querySelector(".big");
    const countElement = document.getElementById("clickCount");
    countElement.innerHTML = "Clicks: " + clicks;
    button.style.transform = "scale(0.95)";
    setTimeout(function(){
        button.style.transform = "scale(1)";
    }, 100);
    if (clicks === 10) {
        countElement.innerHTML += " - Great job releasing stress! Go on you can do more!";
    } else if (clicks === 25) {
        countElement.innerHTML += " - You're doing amazing! Keep it up!";
    } else if (clicks === 50) {
        countElement.innerHTML += " - Incredible! You've released a lot of stress! You are now stress-busting champion! Keep going!";
    }
}

function resetClicks(){
    clicks = 0;
    document.getElementById("clickCount").innerHTML = "Clicks: 0";
}

let textSizeIndex = 0;
const textSizes = ["16px", "20px", "22px", "24px", "28px"];
function changeTextSize(){
    textSizeIndex = (textSizeIndex + 1) % textSizes.length;
    document.body.style.fontSize = textSizes[textSizeIndex];
}

function randomColor(){
    const colors = ["#424d62", "#4a7dff", "#98cdfb", "#f9eb9e", "#bb97fe", "#ff9696", "#75a9fc"];
    const randomIndex = Math.floor(Math.random() * colors.length);
    document.body.style.background = colors[randomIndex];
}

let seconds = 0;
setInterval(function(){
    seconds += 1;
    const timeText = document.getElementById("timeSpent");
    if (timeText){
        timeText.innerHTML = "Time Spent: " + seconds + " seconds";
    }
}, 1000);

const affirmations = [
    "You are capable of amazing things.",
    "Believe in yourself and all that you are.",
    "Every day is a more time to grow and achieve goals.",
    "You are stronger than you think.",
    "Positivity always wins.",
    "Calm mind brings great ideas.",
    "Always take breaths and stay focused."
];
function showAffirmation(){
    const randomIndex = Math.floor(Math.random() * affirmations.length);
    document.getElementById("affirmationText").textContent = affirmations[randomIndex];
}
function clearAffirmation(){
    document.getElementById("affirmationText").textContent = "";
}

let breathingInterval = null;
let growing = true;
let isCountingDown = false;

function startBreathing(){
    const button = document.getElementById("breathingButton");
    const bubble = document.getElementById("bubble");
    const text = document.getElementById("breathText");
    const countdown = document.getElementById("countdown");
    if (breathingInterval !== null){
        clearInterval(breathingInterval);
        breathingInterval = null;
        button.textContent = "Start Breathing Exercise";
        text.textContent = "Breathing Exercise Stopped. Click to start again.";
        bubble.style.width = "100px";
        bubble.style.height = "100px";
        countdown.style.display = "none";
        isCountingDown = false;
        return;
    }
    if (isCountingDown) return;

    isCountingDown = true;
    button.disabled = true;
    button.textContent = "Get Ready...";
    countdown.style.display = "block";
    let count = 3;
    countdown.textContent = count;
    const countdownInterval = setInterval(function(){
        count -= 1;
        if (count > 0) {
            countdown.textContent = count;
        } else if (count === 0) {
            countdown.textContent = "Go!";
            clearInterval(countdownInterval);
            setTimeout(function(){
                countdown.style.display = "none";
                button.disabled = false;
                button.textContent = "Stop Breathing Exercise";
                isCountingDown = false;
                growing = true;
                breathingInterval = setInterval(function(){
                    if (!bubble || !text) return;
                    if (growing) {
                        bubble.style.width = "160px";
                        bubble.style.height = "160px";
                        bubble.style.background = "#4a7dff";
                        text.textContent = "Breathe In";
                    } else {
                        bubble.style.width = "100px";
                        bubble.style.height = "100px";
                        bubble.style.background = "#75a9fc";
                        text.textContent = "Breathe Out";
                    }
                    growing = !growing;
                }, 3000);
            }, 500);
        }
    }, 1000);
}

let calmMode = false;
function toggleCalmMode(){
    calmMode = !calmMode;
    if (calmMode){
        document.body.style.background = "#202035"
    }else{
        document.body.style.background = "#424d62"
    }
}