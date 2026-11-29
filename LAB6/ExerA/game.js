let gameStarted = false;
let round = 0;         
let wins = 0;
let losses = 0;
let draws = 0;
let results = []; // stores win, lose or draw for every round

// validate the name and begin the game 
function startGame() {
    let name = document.getElementById("playerName").value.trim();
    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    // Show welcome message and start date/time
    document.getElementById("result").innerHTML = "Welcome, " + name + "!";
    document.getElementById("result").style.color = "black";
    document.getElementById("startTime").innerHTML =
        "Game started: " + new Date().toLocaleString();

    gameStarted = true;
}

//random choice from the array
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    return choices[Math.floor(Math.random() * 3)];
}

// player choice - play one round
function playRound(playerChoice) {
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();
    let outcome;
    let colour;

    // Update both images
    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";

    // Decide the result using if else
    if (playerChoice === computerChoice) {
        outcome = "Draw";
        colour = "grey";
        draws++;
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        outcome = "Win";
        colour = "green";
        wins++;
    } else {
        outcome = "Lose";
        colour = "red";
        losses++;
    }

    // Show result message
    let resultBox = document.getElementById("result");
    resultBox.innerHTML = "You " + outcome + "! (" + playerChoice + " vs " + computerChoice + ")";
    resultBox.style.color = colour;

    // Store result and update scoreboard
    results.push(outcome);
    round++;
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Add a new row to history table
    document.getElementById("history").innerHTML +=
        "<tr><td>" + round + "</td><td>" + playerChoice + "</td><td>" +
        computerChoice + "</td><td>" + outcome + "</td></tr>";
}

// count wins with a for loop and show percentage
function showSummary() {
    let winCount = 0;
    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            winCount++;
        }
    }

    let resultBox = document.getElementById("result");
    resultBox.style.color = "black";

    if (results.length === 0) {
        resultBox.innerHTML = "No rounds played yet.";
        return;
    }

    let percentage = Math.round((winCount / results.length) * 100);
    resultBox.innerHTML = "You played " + results.length +
        " rounds and won " + percentage + "%.";
}

// set everything back to 0 
function resetGame() {
    wins = 0;
    losses = 0;
    draws = 0;
    round = 0;
    results = [];

    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    // Keep only the header row of the history table
    document.getElementById("history").innerHTML =
        "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";

    document.getElementById("result").innerHTML = "";
    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";
}