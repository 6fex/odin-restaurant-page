export default function() {
    const contentDiv = document.createElement("div");
    contentDiv.classList.add("about-div");

    const sectionHeader = document.createElement("h3");
    sectionHeader.innerText = "ABOUT US";

    const firstParagraph = document.createElement("p");
    firstParagraph.innerText = "At BadDining, we proudly lower expectations and somehow still miss them. Our chefs work tirelessly to ensure every dish is overcooked, underseasoned, or confusing in ways science can’t explain. If you’ve ever wondered what regret tastes like, you’re in the right place."

    const secondParagraph = document.createElement("p");
    secondParagraph.innerText = "We believe consistency is overrated, which is why no two visits are ever the same—except they’re always bad. From lukewarm soups to mysteriously soggy entrées, our menu is a thrilling gamble where the house always loses (and so do you).";

    const thirdParagraph = document.createElement("p");
    thirdParagraph.innerText = "BadDining isn’t just a restaurant, it’s a cautionary tale. Come for the terrible food, stay because you’re still waiting for the check, and leave with a story you’ll tell friends as a warning. We’re not here to satisfy—we’re here to disappoint.";
    
    contentDiv.appendChild(sectionHeader);
    contentDiv.appendChild(firstParagraph);
    contentDiv.appendChild(secondParagraph);
    contentDiv.appendChild(thirdParagraph);

    return contentDiv;
};
