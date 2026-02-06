export default function() {
    const contentDiv = document.createElement("div");
    contentDiv.classList.add("home-div");
    
    const restName = document.createElement("h1");
    restName.innerText = "badDining";

    const shortDesc = document.createElement("p");
    shortDesc.innerText = "we serve terrible food";

    contentDiv.appendChild(restName);
    contentDiv.appendChild(shortDesc);

    return contentDiv;
};
