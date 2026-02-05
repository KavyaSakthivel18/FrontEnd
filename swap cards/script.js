const container = document.getElementById("container");

const colors = ["red", "blue", "green", "orange", "purple"];

let dragged = null;

/* ------------------
   Create cards
------------------ */

colors.forEach(color => {
    const card = document.createElement("div");

    card.classList.add("card", color);
    card.setAttribute("draggable", "true");

    container.appendChild(card);
});


/* ------------------
   Add listeners using loop
------------------ */

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    // start dragging
    card.addEventListener("dragstart", () => {
        dragged = card;
    });

    // allow drop
    card.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    // drop → swap
    card.addEventListener("drop", () => {

        if (!dragged || dragged === card) return;

        swapColors(dragged, card);
    });
});


/* ------------------
   Swap function
------------------ */

function swapColors(card1, card2) {

    const color1 = getColor(card1);
    const color2 = getColor(card2);

    card1.classList.replace(color1, color2);
    card2.classList.replace(color2, color1);

    dragged = null;
}


/* helper */
function getColor(card) {
    return [...card.classList].find(c => c !== "card");
}
