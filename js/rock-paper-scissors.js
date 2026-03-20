let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
};

updateScoreElement();

function pickComputerMove() {
  let computerMove = "";

  const randomNumber = Math.random();
  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = "rock";
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = "paper";
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = "scissors";
  }
  return computerMove; /*returning a variable is better than using that variable in the global scope. This prevents any naming conflicts*/
}

let isAutoPlaying = false;
let intervalID;
function autoPlay() {
  if (!isAutoPlaying) {
    //setInterval() returns a number which is like an ID
    intervalID = setInterval(() => {
      const playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1000);
    isAutoPlaying = true;
    document.querySelector(".auto-play").innerHTML = "Stop Play";
  } else {
    //to stop setInterval
    document.querySelector(".auto-play").innerHTML = "Auto Play";

    clearInterval(intervalID);
    isAutoPlaying = false;
  }
}

document.querySelector(".js-rock").addEventListener("click", () => {
  playGame("rock");
});
document.querySelector(".js-paper").addEventListener("click", () => {
  playGame("paper");
});
document.querySelector(".js-scissors").addEventListener("click", () => {
  playGame("scissors");
});
document.querySelector(".js-reset").addEventListener("click", () => {
  resetMessage();
});
document.querySelector(".js-autoPlay").addEventListener("click", () => {
  autoPlay();
});

document.body.addEventListener("keydown", (event) => {
  if (event.key === "r") {
    playGame("rock");
  } else if (event.key === "p") {
    playGame("paper");
  } else if (event.key === "s") {
    playGame("scissors");
  } else if (event.key === " ") {
    resetMessage();
  } else if (event.key === "a") {
    autoPlay();
  }
});

function resetScore() {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem("score");
  updateScoreElement();
}

function playGame(playerMove) {
  const computerMove = pickComputerMove();
  let result = "";

  if (playerMove === "scissors") {
    if (computerMove === "rock") {
      result = "You lose";
    } else if (computerMove === "paper") {
      result = "You win";
    } else if (computerMove === "scissors") {
      result = "Tie";
    }
  } else if (playerMove === "paper") {
    if (computerMove === "rock") {
      result = "You win";
    } else if (computerMove === "paper") {
      result = "Tie";
    } else if (computerMove === "scissors") {
      result = "You lose";
    }
  } else if (playerMove == "rock") {
    if (computerMove === "rock") {
      result = "Tie";
    } else if (computerMove === "paper") {
      result = "You lose";
    } else if (computerMove === "scissors") {
      result = "You win";
    }
  }

  if (result === "You win") {
    score.wins += 1;
  } else if (result === "You lose") {
    score.losses += 1;
  } else if (result === "Tie") {
    score.ties += 1;
  }

  localStorage.setItem("score", JSON.stringify(score));

  updateScoreElement();

  document.querySelector(".js-result").innerHTML = result;

  document.querySelector(".js-move").innerHTML =
    `You <img class="move-icon" src="assets/${playerMove}-emoji.png" />
      <img class="move-icon" src="assets/${computerMove}-emoji.png" />
      Computer`;
}

function updateScoreElement() {
  document.querySelector(".js-score").innerHTML =
    `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function resetMessage() {
  let resetHTML = "";
  const html =
    "Are you sure you want to reset the score? <button class='yes-button js-yes'>Yes</button> <button class='no-button js-no'>No</button>";
  resetHTML += html;
  document.querySelector(".js-reset-message").innerHTML = resetHTML;

  document.querySelector(".js-yes").addEventListener("click", () => {
    resetScore();
    document.querySelector(".js-reset-message").innerHTML = "";
  });
  document.querySelector(".js-no").addEventListener("click", () => {
    document.querySelector(".js-reset-message").innerHTML = "";
  });
}
