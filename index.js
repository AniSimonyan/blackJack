let firstCard = 10;
let secondCard = 4;
// 1. Create a new array - cards - that contains firstCard and secondCard
let cards = [firstCard, secondCard];
let sum = firstCard + secondCard;
let hasBlackJack = false;
let isAlive = true;
let message = "";
let messageEl = document.getElementById("message-el");
let sumEl = document.getElementById("sum-el");
let cardsEl = document.getElementById("cards-el");

function startGame() {
    renderGame();
}

function renderGame() {
    cardsEl.textContent = "Cards: " + cards[0] + " " + cards[1] ;
    sumEl.textContent = "Sum: " + sum;
    if (sum <= 20) {
        message = "Do you want to draw a new card?";
    } else if (sum === 21) {
        message = "You've got Blackjack!";
        hasBlackJack = true;
    } else {
        message = "You're out of the game!";
        isAlive = false;
    }
    messageEl.textContent = message;
}


function newCard() {
    cards.push(6);
    sum += cards[cards.length - 1];
    renderGame();
}


/*
// Check if the person is elegible for a birthday card from the King! (100)

let age = 100;

if (age < 100){
    console.log("Not elegible");
}else if (age === 100){
    console.log("Here is your birthday card from the King!");
}else {
    console.log("Not elegible, you have already gotten one");
}
// if less than 100    -> "Not elegible"
// else if exactly 100 -> "Here is your birthday card from the King!"
// else                -> "Not elegible, you have already gotten one"
*/
/*
// Check if the person is old enough to enter the nightclub (21)
// Log a suitable message to the console in both cases

let age = 22

if (age < 21){
    console.log("You can not enter the club!");
}else{
    console.log("Welcome!");
}
// if less than 21 -> "You can not enter the club!"
// else            -> "Welcome!"
*/