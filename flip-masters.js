const container = document.querySelector("#card-container");

const numOfCards = 4;

for (let i = 0; i < numOfCards; i++) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
        <div class="card-inner">
            <div class="card-front"></div>
            <div class="card-back"></div>
        </div>
    `;

  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
  container.appendChild(card);
}
