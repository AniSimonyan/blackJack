let firstCard = 10
let secondCard = 4
let sum = firstCard + secondCard
let hasBlackJack = false
let isAlive = true
let message = ""

// 2. Create a startGame() function. Move the conditional
// below (line 11-20) inside the body of the function.

function startGame(){
    // if less than or equal to 20 -> "Do you want to draw a new card? 🙂"
    // else if exactly 21 -> "Wohoo! You've got Blackjack! 🥳"
    // else -> "You're out of the game! 😭"
    if (sum <= 20){
        console.log("Do you want to draw a new card? 🙂");
    }else if (sum === 20){
        console.log("Wohoo! You've got Blackjack! 🥳");
        hasBlackJack = true;
    }else {
        console.log("You're out of the game! 😭");
        isAlive = false;
    }

    console.log(message);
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
/



