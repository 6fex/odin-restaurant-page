import "./styles.css";
import homeComponent from "./modules/home.js";
import menuComponent from "./modules/menu.js";
import aboutComponent from "./modules/about.js";
import contactComponent from "./modules/contact.js";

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

function appendContent(component) {
    contentDiv.appendChild(component);
};

homeButton.addEventListener("click", (event) => {
    clearContentDiv();
    appendContent(homeComponent());
});

menuButton.addEventListener("click", (event) => {
    clearContentDiv();
    appendContent(menuComponent());
});

aboutButton.addEventListener("click", (event) => {
    clearContentDiv();
    appendContent(aboutComponent());
});

contactButton.addEventListener("click", (event) => {
    clearContentDiv();
    appendContent(contactComponent());
});
