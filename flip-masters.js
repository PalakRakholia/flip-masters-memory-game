const container = document.querySelector("#card-container");

const pictures = [
  { name: "star", image: "images/Star.jpg" },
  { name: "moon", image: "images/Sun.jpg" },
  { name: "sun", image: "images/Moon.jpg" },
  { name: "astronaut", image: "images/Astronaut.png" },
  { name: "earth", image: "images/Earth.jpg" },
  { name: "saturn", image: "images/Saturn.jpg" },
];

const cards = [...pictures, ...pictures];

cards.sort(() => Math.random() - 0.5);

//const numOfCards = 4;
let flippedCards = []; //stores the card played flipped
let lockBoard = false; // flag to prevent player click on third card
let moves = 0; //how many times the player has revealed a card
let seconds = 0;
let timerStarted = false; //flag to check if timer is started or not
let timerInterval;

for (let i = 0; i < cards.length; i++) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
        <div class="card-inner">
            <div class="card-front"></div>
            <div class="card-back">
            <img class='card-image' src="${cards[i].image}" alt="${cards[i].name}"</div>
        </div>
    `;

  card.addEventListener("click", () => {
    //if board is locked i.e two cards are reveal then no action to perform
    if (lockBoard) return;

    //if cards are already flipped then no action to perform
    if (card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    flippedCards.push(card);
    if (!timerStarted) {
      timerStarted = true;

      timerInterval = setInterval(() => {
        seconds++;
        document.querySelector("#timer").textContent = seconds;
      }, 1000);
    }
    if (flippedCards.length == 2) {
      moves++;
      document.querySelector("#moves").textContent = moves;

      const firstCard = flippedCards[0];
      const secondCard = flippedCards[1];
      if (
        firstCard.querySelector("img").alt ===
        secondCard.querySelector("img").alt
      ) {
        lockBoard = true;

        setTimeout(() => {
          firstCard.querySelector("img").classList.add("card-matched");
          secondCard.querySelector("img").classList.add("card-matched");

          flippedCards = [];
          lockBoard = false;

          if (
            //card with 'card-matched' class length compared with actual card length
            document.querySelectorAll(".card-matched").length === cards.length
          ) {
            //paused the timer for now as need to used for later development
            clearInterval(timerInterval);
            timerStarted = false;
          }
        }, 900);
      } else {
        //if two cards are not matching pair
        lockBoard = true;

        //flip back after 1 sec
        setTimeout(() => {
          firstCard.classList.remove("flipped");
          secondCard.classList.remove("flipped");

          flippedCards = [];
          lockBoard = false;
        }, 1000);
      }
    }
  });
  container.appendChild(card);
}
