const container = document.getElementById("card-container");


function createSkeleton() {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <div class="profile skeleton"></div>
        <div class="title skeleton"></div>
        <div class="text skeleton"></div>
        <div class="text skeleton small"></div>
    `;

    container.appendChild(card);
}


function showContent() {
    container.innerHTML = `
        <div class="card">
            <img class="profile" src="https://i.pravatar.cc/150" />
            <h3>APJ</h3>
            <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
        </div>
    `;
}


createSkeleton();


setTimeout(showContent, 2500);
