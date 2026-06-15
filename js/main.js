/*  BACKGROUND MUSIC CONTROL*/

const backgroundMusic = document.getElementById("backgroundSound");
const volumeSlider = document.getElementById("volume");
const muteButton = document.querySelector(".muted");

backgroundMusic.volume = volumeSlider.value;

volumeSlider.addEventListener("input", () => {
    backgroundMusic.volume = volumeSlider.value;
});

muteButton.addEventListener("click", () => {
    backgroundMusic.volume = 0;
    volumeSlider.value = 0;
});


/*START GAME */

const startButton = document.querySelector(".controle-buttons span");

startButton.addEventListener("click", () => {
    const playerName = prompt("What's your Name?");
    if (playerName === null || playerName === "") {
        document.querySelector(".name span").textContent = "Unknown";
    } else {
        document.querySelector(".name span").textContent = playerName;
    }
    document.querySelector(".controle-buttons").remove();
    backgroundMusic.play();
});


/*MEMORY GAME SETUP */

const flipDuration = 400;
let flippedCards = [];
let isChecking = false;

const blocksContainer = document.querySelector(".memory-game-block");
const gameBlocks = Array.from(blocksContainer.children);
const orderRange = [...Array(gameBlocks.length).keys()];

shuffle(orderRange);

gameBlocks.forEach((block, index) => {
    block.style.order = orderRange[index];
});


/*CARD CLICK EVENT*/

gameBlocks.forEach((block) => {
    block.addEventListener("click", () => {
        if (isChecking) return;
        if (block.classList.contains("is-flipped")) return;

        block.classList.add("is-flipped");
        flippedCards.push(block);

        if (flippedCards.length === 2) {
            isChecking = true;
            checkMatchedCards();
        }
    });
});


/*CHECK MATCH*/

function checkMatchedCards() {
    const triesElement = document.querySelector(".tries span");
    const firstCard = flippedCards[0];
    const secondCard = flippedCards[1];

    // متشابهين
    if (firstCard.dataset.animal === secondCard.dataset.animal) {
        document.getElementById("win").play();
        flippedCards = [];
        isChecking = false;
        return;
    }

    // مش متشابهين
    triesElement.textContent = parseInt(triesElement.textContent) + 1;
    document.getElementById("faild").play();

    setTimeout(() => {
        firstCard.classList.remove("is-flipped");
        secondCard.classList.remove("is-flipped");
        flippedCards = [];
        isChecking = false;

        // لو وصل 12 غلطة
        if (parseInt(triesElement.textContent) === 12) {
            isChecking = true;
            document.getElementById("gameOver").play();
            document.getElementById("btn-restart").style.display = "block";
        }

    }, flipDuration);
}


/*SHUFFLE FUNCTION */

function shuffle(array) {
    let current = array.length;
    while (current > 0) {
        const random = Math.floor(Math.random() * current);
        current--;
        [array[current], array[random]] = [array[random], array[current]];
    }
    return array;
}


/*RESTART GAME */

document.getElementById("btn-restart").addEventListener("click", () => {
    document.querySelector(".tries span").textContent = "0";

    document.querySelectorAll(".game-block").forEach((block) => {
        block.classList.remove("is-flipped");
    });

    document.getElementById("btn-restart").style.display = "none";

    const newOrder = [...Array(gameBlocks.length).keys()];
    shuffle(newOrder);
    gameBlocks.forEach((block, index) => {
        block.style.order = newOrder[index];
    });

    flippedCards = [];
    isChecking = false;
});