//your JS code here. If required.
//your JS code here. If required.
const container = document.querySelector(".container");

const colors = [
    "#FF0000",
    "#00FF00",
    "#0000FF",
    "#FFFF00",
    "#FF00FF",
    "#00FFFF"
];

function getRandomColor() {
    return colors[Math.floor(Math.random() * colors.length)];
}

for (let i = 0; i < 800; i++) {

    const square = document.createElement("div");

    square.classList.add("square");

    square.addEventListener("mouseenter", () => {
        square.style.transition = "none";
        square.style.backgroundColor = getRandomColor();
    });

    square.addEventListener("mouseleave", () => {
        square.style.transition = "background-color 1s ease";
        square.style.backgroundColor = "#1d1d1d";
    });

    container.appendChild(square);
}