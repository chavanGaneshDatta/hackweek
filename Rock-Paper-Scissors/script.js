const choices = document.querySelectorAll(".choice");

const playerChoice = document.getElementById("playerChoice");
const computerChoice = document.getElementById("computerChoice");
const winner = document.getElementById("winner");

const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");

const resetBtn = document.getElementById("resetBtn");

let playerScore = 0;
let computerScore = 0;

const options = ["rock","paper","scissors"];

choices.forEach(button=>{

    button.addEventListener("click",()=>{

        const player = button.dataset.choice;

        const computer =
            options[Math.floor(Math.random()*3)];

        playerChoice.textContent = player;
        computerChoice.textContent = computer;

        if(player===computer){

            winner.textContent="Draw 🤝";

        }
        else if(
            (player==="rock" && computer==="scissors") ||
            (player==="paper" && computer==="rock") ||
            (player==="scissors" && computer==="paper")
        ){

            winner.textContent="You Win 🎉";
            playerScore++;

        }
        else{

            winner.textContent="Computer Wins 💻";
            computerScore++;

        }

        playerScoreText.textContent = playerScore;
        computerScoreText.textContent = computerScore;

    });

});

resetBtn.onclick=()=>{

    playerScore=0;
    computerScore=0;

    playerScoreText.textContent=0;
    computerScoreText.textContent=0;

    playerChoice.textContent="-";
    computerChoice.textContent="-";

    winner.textContent="Choose an option!";

};