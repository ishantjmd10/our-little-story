console.log("JavaScript is working");

const startButton = document.getElementById("startButton");
const intro = document.getElementById("intro");
const timeline = document.getElementById("timeline");

startButton.addEventListener("click", function () {

    console.log("Button is clicked");

    intro.style.display = "none";
    timeline.style.display = "block";

});
