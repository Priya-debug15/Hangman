//Get reference to html elements
let container = document.querySelector(".container");
let keyboardBox = container.querySelector(".keyboard-box");
let wordSpotlight = container.querySelector(".guess-word .wordSpotlight");
let wrongGuessTxt = container.querySelector(".wrong-guesses");
let maxWrongTxt = container.querySelector(".max-wrong");
let resultBox = container.querySelector(".result-box");
let gameBox = container.querySelector(".game-box");
let message = container.querySelector(".result-box .message");
let result_box_answer = container.querySelector(".result-box .result-answer");
let resetBtn = container.querySelector(".reset-btn");
let newGameBtn = container.querySelector(".result-box .new-game-btn");

//define the list of possible words
const fruits = [
    'BANANA',
    'APPLE',
    'ORANGE',
    'MANGO',
    'GRAPES',
    'PINEAPPLE',
    'PAPAYA',
    'WATERMELON',
    'STRAWBERRY',
    'POMEGRANATE',
]
//Initailize game variables
let answer = ""; //The randomly chosen word
let WordStatus = null; //The current status of the word
let guessed = []; //The letter that have been guessed
let wrongGuess = 0; //The current number of incorrect guesses
let maxWrong = 6; //The maximum number of incorrect guesses

//Generate keyboard buttons
let generateButtons =() =>{
    //Create a string of HTML button for each letter of the alphabet
    let buttonWord = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('').map(letter =>
        `<button 
         class="keyboard-btn"
         id="` + letter +`"
         onclick="Guess('` + letter +`')">
             ` + letter +`
         </button>`
    ).join('');

    keyboardBox.innerHTML = buttonWord;
    maxWrongTxt.innerHTML = maxWrong;
}

//Generate a random word from the list
let generateRandomWord =() =>{
    answer = fruits[Math.floor(Math.random() * fruits.length)];
}

 //Update the word guess display
 let wordGuess =() =>{
    //Create a string of the current word staticRange,with guessed letters revealed
    WordStatus = answer.split('').map(letter => (guessed.indexOf(letter)>= 0 ? letter : "_")).join('');

    wordSpotlight.innerHTML = WordStatus;



 }
//Handle a player's guess
let Guess=(choosenLetter) =>{
    //Add the guessed letter to the list of guessed letters
   guessed.indexOf(choosenLetter) === -1 ? guessed.push(choosenLetter) : null;
   
  document.getElementById(choosenLetter).setAttribute('disabled', true);
  document.getElementById(choosenLetter).style.backgroundColor = "#f5f5f5";
  document.getElementById(choosenLetter).style.border = "1px solid #808080";
  document.getElementById(choosenLetter).style.color = "#808080";

  //check if the guess is correct or incorrect
  if(answer.indexOf(choosenLetter) >= 0){
    wordGuess();
    GameWon();
  } else if(answer.indexOf(choosenLetter) === -1){
    wrongGuess++;
    updateWrongGuess();
    hangmanUpdate();
    GameLost();
  }
}

//Update the display of incorrect guesses
let updateWrongGuess =() =>{
   wrongGuessTxt.innerHTML = wrongGuess; 
}

//Update the hangman graphic based on thr number of incorrect guesses
let hangmanUpdate =() =>{
    switch(wrongGuess){
        case 1:
            document.querySelector(".face").style.display = "block";
            break;
        case 2:
            document.querySelector(".stomach").style.display = "block";
            break;
        case 3:
            document.querySelector(".hand-one").style.display = "block";
            break;
        case 4:
            document.querySelector(".hand-two").style.display = "block";
            break;
        case 5:
            document.querySelector("#leg-one").style.display = "block";
            break;
        case 6:
            document.querySelector("#leg-two").style.display = "block";
            break;
            
    }
}

let GameWon =() =>{
    if(WordStatus === answer){
        resultBox.style.display = "block";
        gameBox.style.display = "none";
        message. innerHTML = "You Win !";
        message.style.color = "#ffee00e3";
        result_box_answer.innerHTML = answer;
    }
}

let GameLost =() =>{
    if(wrongGuess === maxWrong){
        resultBox.style.display = "block";
        gameBox.style.display = "none";
        message. innerHTML = "You Lose";
        message.style.color = "rgba(255, 21, 0, 0.89)";
        result_box_answer.innerHTML = answer;
    }
}

let resetGame =() =>{
    wrongGuess = 0;
    guessed = [];
    generateRandomWord();
    wordGuess();
    updateWrongGuess();
    hangmanUpdate();
    generateButtons();

    document.querySelector(".face").style.display = "none";
    document.querySelector(".stomach").style.display = "none";
    document.querySelector(".hand-one").style.display = "none";
    document.querySelector(".hand-two").style.display = "none";
    document.querySelector("#leg-one").style.display = "none";
    document.querySelector("#leg-two").style.display = "none";

}

let newGame =() =>{
     resultBox.style.display = "none";
     gameBox.style.display = "block";
     resetGame();
}

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", newGame);

generateButtons();
generateRandomWord();
wordGuess();
