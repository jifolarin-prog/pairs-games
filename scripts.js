// The symbols used in the game
const symbols = [
    "🍎", "🍎",
    "⭐", "⭐",
    "🐱", "🐱",
    "🚀", "🚀",
    "⚽", "⚽",
    "🎈", "🎈",
    "🐶", "🐶",
    "🍕", "🍕"
];

// Game variables
let firstCard = null;
let secondCard = null;

let score = 0;
let pairs = 0;
let timeLeft = 60;

let gameLocked = false;
let timer;

// Start a new game
function startGame() {

    clearInterval(timer);

    score = 0;
    pairs = 0;
    timeLeft = 60;

    firstCard = null;
    secondCard = null;
    gameLocked = false;

    // Update the information on the screen
    document.getElementById("score").textContent = score;
    document.getElementById("pairs").textContent = pairs;
    document.getElementById("timer").textContent = timeLeft;

    // Shuffle the symbols
    let shuffledCards = [...symbols];

    shuffledCards.sort(() => Math.random() - 0.5);

    // Find the game board
    const board = document.getElementById("game-board");

    // Remove the old cards
    board.innerHTML = "";

    // Create the new cards
    shuffledCards.forEach(function(symbol) {

        const card = document.createElement("button");

        card.classList.add("card");

        card.textContent = "?";

        card.dataset.symbol = symbol;

        card.onclick = function() {
            selectCard(card);
        };

        board.appendChild(card);

    });

    // Start the countdown
    timer = setInterval(function() {

        timeLeft--;

        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft === 0) {
            endGame("Time is up! Try again.");
        }

    }, 1000);

}


// When a player selects a card
function selectCard(card) {

    // Stop invalid selections
    if (gameLocked || card.disabled) || card === firstCard{return;
                                                          }

    // Reveal the card
    card.textContent = card.dataset.symbol;

    // Store the first selected card
    if (firstCard === null) {

        firstCard = card;

    } else {

        // Store the second selected card
        secondCard = card;

        // Check the two cards
        checkMatch();

    }

}


// Check if the cards match
function checkMatch() {

    gameLocked = true;

    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {

        // Correct match
        score = score + 10;
        pairs = pairs + 1;

        document.getElementById("score").textContent = score;
        document.getElementById("pairs").textContent = pairs;

        firstCard.disabled = true;
        secondCard.disabled = true;

        resetCards();

        // Check if all pairs have been found
        if (pairs === 8) {
            endGame("Congratulations! You found every pair!");
        }

    } else {

        // Incorrect match
        setTimeout(function() {

            firstCard.textContent = "?";
            secondCard.textContent = "?";

            resetCards();

        }, 1000);

    }

}


// Reset the selected cards
function resetCards() {

    firstCard = null;
    secondCard = null;

    gameLocked = false;

}


// End the game
function endGame(message) {

    clearInterval(timer);

    gameLocked = true;

    alert(message + " Your score was " + score);

}
