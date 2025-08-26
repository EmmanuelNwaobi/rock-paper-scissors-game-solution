'use strict';

//SELECTING HTML ELEMENTS
const scoreDisplay = document.querySelector('.header__point');
const mainGame = document.querySelector('.main'); //Rock, paper, scissors screen
const resultScreen = document.querySelector('.main--win'); //Result screen
const resultText = document.querySelector('.you-win__text');
const playAgainBtn = document.querySelector('.you-win__btn');

//Player + House picked placeholders (in result screen)
const playerPicked = resultScreen.querySelector('.player--0 figure img');
const housePicked = resultScreen.querySelector('.player--1 figure img');

//Choices (Main game buttons)
const mainGameBtn = document.querySelectorAll('.game-btn img');
const paperBtn = document.querySelector('.main__paper');
const scissorsBtn = document.querySelector('.main__scissors');
const rockBtn = document.querySelector('.main__rock');

// Modal elements
const rulesBtn = document.querySelector('.rule');
const modal = document.querySelector('.modal');
const modalClose = document.querySelector('.modal__close');
const overlay = document.querySelector('.overlay');

//GAME STARTS
let playerScore = 12;
scoreDisplay.textContent = playerScore;

//Function Disable Game
const disableGame = function () {
  paperBtn.style.pointerEvents = 'none';
  scissorsBtn.style.pointerEvents = 'none';
  rockBtn.style.pointerEvents = 'none';
};

//Restart round
const restartRound = function () {
  resultScreen.querySelector('.player--0').classList.remove('win--container');
  resultScreen.querySelector('.player--1').classList.remove('win--container');
  playAgainBtn.style.color = 'hsl(229, 25%, 31%)';
  mainGame.classList.remove('hidden');
  resultScreen.classList.add('hidden');
};

//Restart Game
const restartGame = function () {
  playerScore = 12;
  scoreDisplay.textContent = playerScore;
  playAgainBtn.textContent = 'Play Again';
  restartRound();
  paperBtn.style.pointerEvents = 'auto';
  scissorsBtn.style.pointerEvents = 'auto';
  rockBtn.style.pointerEvents = 'auto';
};

//Open Modal
const openModal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

//close Modal
const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

//PLAYER CLICKS A CHOICE
for (let i = 0; i < mainGameBtn.length; i++) {
  mainGameBtn[i].addEventListener('click', function () {
    //Read the player choice
    const playerChoice = mainGameBtn[i].getAttribute('alt');
    const playerImg = mainGameBtn[i].getAttribute('src');

    //Generate computer choice
    const choices = [
      { name: 'paper', img: 'images/icon-paper.svg' },
      { name: 'scissors', img: 'images/icon-scissors.svg' },
      { name: 'rock', img: 'images/icon-rock.svg' },
    ];
    const randomIndex = Math.floor(Math.random() * choices.length); // 0 -2
    const computerChoice = choices[randomIndex].name;
    const computerImg = choices[randomIndex].img;

    //Update picks on result screen
    playerPicked.src = playerImg;
    housePicked.src = computerImg;

    //Determine round outcome
    if (playerChoice === computerChoice) {
      resultText.textContent = "It's a Tie!";
    } else if (
      (playerChoice === 'rock' && computerChoice === 'scissors') ||
      (playerChoice === 'paper' && computerChoice === 'rock') ||
      (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
      resultText.textContent = 'You Win!';
      resultScreen.querySelector('.player--0').classList.add('win--container');
      playerScore++;
    } else {
      resultText.textContent = 'You Lose!';
      playAgainBtn.style.color = 'hsl(349, 71%, 52%)';
      resultScreen.querySelector('.player--1').classList.add('win--container');
      playerScore--;
    }

    //Update player score on UI
    scoreDisplay.textContent = playerScore;

    //Switch screens
    mainGame.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    //check end conditions
    if (playerScore < 1) {
      resultText.textContent = 'Game Over 😢';
      playAgainBtn.textContent = 'Restart Game';
      disableGame();
    } else if (playerScore >= 24) {
      resultText.textContent = '🎉You Won the Game!';
      playAgainBtn.textContent = 'Restart Game';
      disableGame();
    }
  });
}

//Restart round or Restart Game
playAgainBtn.addEventListener('click', function () {
  if (playerScore < 1 || playerScore >= 24) {
    restartGame();
  } else {
    restartRound();
  }
});

//Open rules modal
rulesBtn.addEventListener('click', openModal);

//close rules modal
modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
});
