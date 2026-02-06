import homeComponent from "./modules/home.js";

const contentDiv = document.getElementById("content");

window.addEventListener("load", (event) => {
    contentDiv.appendChild(homeComponent());
});

console.log("test");
