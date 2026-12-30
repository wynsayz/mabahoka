const buttons = document.getElementById("buttons");
const windowBox = document.querySelector(".window");
const gifScreen = document.getElementById("gifScreen");
const startScreen = document.getElementById("startScreen");

function openWindow() {
    startScreen.style.display = "none";
    windowBox.style.display = "flex";
}

function showGif() {
    document.querySelector(".window").style.display = "none";
    const gifScreen = document.getElementById("gifScreen");
    gifScreen.style.display = "flex";
}

function closeWindow() {
    windowBox.style.display = "none";
    startScreen.style.display = "flex";
    document.getElementById("noButton").style.transform = "none";
}

function runAway() {
    const area = document.querySelector(".body");
    const row = document.getElementById("buttons");
    const no = document.getElementById("noButton");

    const minX = area.offsetLeft + 10;
    const maxX = area.offsetLeft + area.clientWidth - no.offsetWidth - 10;
    const maxY = area.offsetTop + area.clientHeight - no.offsetHeight - 10;
    const minY = Math.min(row.offsetTop + row.offsetHeight - area.scrollTop, maxY);

    const newX = minX + Math.random() * (maxX - minX);
    const newY = minY + Math.random() * (maxY - minY);

    const x = newX - (row.offsetLeft + no.offsetLeft);
    const y = newY - (row.offsetTop + no.offsetTop - area.scrollTop);
    no.style.transform = "translate(" + x + "px, " + y + "px)";
}