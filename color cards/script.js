const container = document.getElementById("container");

const colors = ["red", "blue", "green", "orange", "empty"];

let draggedCard = null;

/* ---------------------
   Create cards using loop
--------------------- */

colors.forEach(color => {
    const card = document.createElement("div");

    card.classList.add("card", color);

    // only filled cards draggable
    if (color !== "empty") {
        card.setAttribute("draggable", "true");
    }

    container.appendChild(card);
});


/* ---------------------
   Event listeners (loop)
--------------------- */

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    /* drag start */
    card.addEventListener("dragstart", () => {
        if (!card.classList.contains("empty")) {
            draggedCard = card;
        }
    });

    /* allow drop */
    card.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    /* drop */
    card.addEventListener("drop", () => {

        // only drop into empty
        if (!card.classList.contains("empty") || !draggedCard) return;

        swapCards(draggedCard, card);
    });
});


/* ---------------------
   Swap logic
--------------------- */

function swapCards(filled, empty) {

    // get color class
    const colorClass = [...filled.classList].find(c => c !== "card");

    // remove color from filled
    filled.className = "card empty";
    filled.removeAttribute("draggable");

    // add color to empty
    empty.className = `card ${colorClass}`;
    empty.setAttribute("draggable", "true");

    draggedCard = null;
}
