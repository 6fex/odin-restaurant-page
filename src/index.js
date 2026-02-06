import homeComponent from "./modules/home.js";
import aboutComponent from "./modules/about.js";

const homeButton = document.getElementById("home");
const menuButton = document.getElementById("menu");
const aboutButton = document.getElementById("about");
const contactButton = document.getElementById("contact");
const contentDiv = document.getElementById("content");

window.addEventListener("load", (event) => {
    contentDiv.appendChild(homeComponent());
});

function clearContentDiv() {
    contentDiv.removeChild(contentDiv.firstChild);
};

homeButton.addEventListener("click", (event) => {
    clearContentDiv();
    contentDiv.appendChild(homeComponent());
});

aboutButton.addEventListener("click", (event) => {
    clearContentDiv();
    contentDiv.appendChild(aboutComponent());
});
