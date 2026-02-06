export default function() {
    const contentDiv = document.createElement("div");
    contentDiv.classList.add("contact-div");

    const emailSection = createSection("Email:");
    emailSection.appendChild(createPara("contact@bad.dining"));

    const phoneSection = createSection("Phone:");
    phoneSection.appendChild(createPara("(777) 067-8080"));

    const addressSection = createSection("Address:");
    addressSection.appendChild(createPara("404 Flavorless Ave, Suite B"));
    addressSection.appendChild(createPara("Disappointment City, CA 90000"));

    const ohSection = createSection("Operating Hours:");
    ohSection.appendChild(createPara("Monday–Thursday: 11:37 AM – 8:03 PM"));
    ohSection.appendChild(createPara("Friday–Saturday: 11:37 AM – 9:11 PM"));
    ohSection.appendChild(createPara("Sunday: Closed (for “deep cleaning”)"));

    function createSection(name) {
        const sectionDiv = document.createElement("div");
        sectionDiv.classList.add("section-div");
        const sectionHeader = document.createElement("h3");
        sectionHeader.classList.add("section-header");
        sectionHeader.textContent = name;
        sectionDiv.appendChild(sectionHeader);

        return sectionDiv;
    };

    function createPara(text) {
        const paraNode = document.createElement("p");
        paraNode.textContent = text;
        
        return paraNode;
    }

    contentDiv.appendChild(emailSection);
    contentDiv.appendChild(phoneSection);
    contentDiv.appendChild(addressSection);
    contentDiv.appendChild(ohSection);

    return contentDiv;
};
