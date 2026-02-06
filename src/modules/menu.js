export default function() {
    const contentDiv = document.createElement("div");
    contentDiv.classList.add("menu-div");

    const startersDiv = createSection("Starters");
    startersDiv.appendChild(createItem("Lukewarm Soup of the Day", "Served at a temperature that’s legally confusing."));
    startersDiv.appendChild(createItem("Soggy Caesar Salad", "Pre-dressed hours in advance for maximum sadness."));
    startersDiv.appendChild(createItem("Stale Bread Basket", "Complimentary, but still feels overpriced."));

    const mainsDiv = createSection("Mains");
    mainsDiv.appendChild(createItem("Chef’s Regret Surprise", "We won’t tell you what it is, and neither can the chef."));
    mainsDiv.appendChild(createItem("Overcooked Steak (Well Past Well-Done)", "Tough enough to build character."));
    mainsDiv.appendChild(createItem("Mystery Fish Fillet", "Fish-adjacent, lightly seasoned with doubt."));
    mainsDiv.appendChild(createItem("Rubbery Chicken Alfredo", "Creamy, clumpy, and emotionally draining."));

    const sidesDiv = createSection("Sides");
    sidesDiv.appendChild(createItem("Burnt-But-Cold French Fries", "A true culinary paradox."));
    sidesDiv.appendChild(createItem("Microwaved Vegetable Medley", "Once frozen, now just… here."));

    const dessertDiv = createSection("Dessert");
    dessertDiv.appendChild(createItem("Dessert “Special”", "We forgot what it was, but it’s probably dry."));

    function createSection(name) {
        const sectionDiv = document.createElement("div");
        sectionDiv.classList.add("section-div");
        const sectionHeader = document.createElement("h3");
        sectionHeader.classList.add("section-header");
        sectionHeader.textContent = name;

        sectionDiv.appendChild(sectionHeader);

        return sectionDiv;
    };

    function createItem(name, description) {
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("item-div");
        const itemName = document.createElement("p");
        itemName.classList.add("item-name");
        itemName.textContent = name;
        const itemDesc = document.createElement("p");
        itemDesc.classList.add("item-description");
        itemDesc.textContent = description;

        itemDiv.appendChild(itemName);
        itemDiv.appendChild(itemDesc);

        return itemDiv;
    };

    contentDiv.appendChild(startersDiv);
    contentDiv.appendChild(mainsDiv);
    contentDiv.appendChild(sidesDiv);
    contentDiv.appendChild(dessertDiv);

    return contentDiv;
};
