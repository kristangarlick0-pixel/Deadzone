/*=====================================================
    DEAD ZONE
    GAME ENGINE
=====================================================*/


/*=====================================================
    GAME STATE
=====================================================*/

let gameState = "menu"; // menu, mission, playing, gameover, victory
let gameRunning = false;


/*=====================================================
    SCREENS
=====================================================*/

const titleScreen = document.getElementById("titleScreen");
const missionScreen = document.getElementById("missionScreen");
const gameScreen = document.getElementById("gameScreen");
const gameOverScreen = document.getElementById("gameOverScreen");
const victoryScreen = document.getElementById("victoryScreen");


/*=====================================================
    BUTTONS
=====================================================*/

const startBtn = document.getElementById("startBtn");
const instructionsBtn = document.getElementById("instructionsBtn");
const beginMissionBtn = document.getElementById("beginMission");
const backBtn = document.getElementById("backBtn");
const creditsBtn = document.getElementById("creditsBtn");

const restartBtn = document.getElementById("restartBtn");
const playAgainBtn = document.getElementById("playAgainBtn");

const mainMenuBtn = document.getElementById("mainMenuBtn");
const victoryMenuBtn = document.getElementById("victoryMenuBtn");


/*=====================================================
    SCREEN MANAGER
=====================================================*/

function hideScreens(){

    titleScreen.classList.add("hidden");
    missionScreen.classList.add("hidden");
    gameScreen.classList.add("hidden");
    gameOverScreen.classList.add("hidden");
    victoryScreen.classList.add("hidden");

}

function showTitle(){

    hideScreens();

    titleScreen.classList.remove("hidden");

    gameState = "menu";

}

function showMission(){

    hideScreens();

    missionScreen.classList.remove("hidden");

    gameState = "mission";

}

function showGame(){

    hideScreens();

    gameScreen.classList.remove("hidden");

    gameState = "playing";

}

function showGameOver(){

    stopGame();

    hideScreens();

    gameOverScreen.classList.remove("hidden");

    gameState = "gameover";

}

function showVictory(){

    stopGame();

    hideScreens();

    victoryScreen.classList.remove("hidden");

    gameState = "victory";

}


/*=====================================================
    GAME MANAGER
=====================================================*/

function startGame(){

    if(gameRunning) return;

    gameRunning = true;

    showGame();

    console.log("Game Started");

}

function stopGame(){

    gameRunning = false;

    console.log("Game Stopped");

}


/*=====================================================
    BUTTON EVENTS
=====================================================*/


// Start button

startBtn.addEventListener("click",()=>{

    showMission();

});


// Instructions button

instructionsBtn.addEventListener("click",()=>{

    showMission();

});


// Begin Mission

beginMissionBtn.addEventListener("click",()=>{

    startGame();

});


// Return button

backBtn.addEventListener("click",()=>{

    showTitle();

});


// Credits

creditsBtn.addEventListener("click",()=>{

    alert(

`Dead Zone

Created by

Kristan Garlick`

    );

});


// Restart

restartBtn.addEventListener("click",()=>{

    startGame();

});


// Play Again

playAgainBtn.addEventListener("click",()=>{

    resetPlayer();

    resetTimer();

    powerRestored = false;

    startGame();

});

// Main Menu

mainMenuBtn.addEventListener("click",()=>{

    stopGame();

    showTitle();

});


// Victory Menu

victoryMenuBtn.addEventListener("click",()=>{

    powerRestored = false;

    stopGame();

    showTitle();

});

/*=====================================================
    INITIALIZE
=====================================================*/

showTitle();

/*=====================================================
    PLAYER CONTROLLER
=====================================================*/

// Player Elements
const player = document.getElementById("player");
const gameArea = document.getElementById("gameArea");

// Player Settings
const PLAYER_SPEED = 4;

// Starting Position
let playerX = 100;
let playerY = 250;

// Keyboard State
const keys = {};

/*=====================================================
    KEYBOARD INPUT
=====================================================*/

document.addEventListener("keydown", (event) => {

    keys[event.key.toLowerCase()] = true;

});

document.addEventListener("keyup", (event) => {

    keys[event.key.toLowerCase()] = false;

});

/*=====================================================
    RESET PLAYER
=====================================================*/

function resetPlayer(){

    playerX = 100;
    playerY = 250;

    updatePlayer();

}

/*=====================================================
    UPDATE PLAYER POSITION
=====================================================*/

function updatePlayer(){

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

}

/*=====================================================
    PLAYER MOVEMENT
=====================================================*/

function movePlayer(){

    // Stop immediately if the game isn't running
    if(!gameRunning) return;

    // Movement
    if(keys["w"] || keys["arrowup"]){

        playerY -= PLAYER_SPEED;

    }

    if(keys["s"] || keys["arrowdown"]){

        playerY += PLAYER_SPEED;

    }

    if(keys["a"] || keys["arrowleft"]){

        playerX -= PLAYER_SPEED;

    }

    if(keys["d"] || keys["arrowright"]){

        playerX += PLAYER_SPEED;

    }

    // Keep player inside the game area
    const maxX = gameArea.clientWidth - player.offsetWidth;
    const maxY = gameArea.clientHeight - player.offsetHeight;

    if(playerX < 0) playerX = 0;
    if(playerY < 0) playerY = 0;
    if(playerX > maxX) playerX = maxX;
    if(playerY > maxY) playerY = maxY;

    updatePlayer();

}

/*=====================================================
    GAME LOOP
=====================================================*/

function gameLoop(){

    if(gameRunning){

        movePlayer();

    }

    requestAnimationFrame(gameLoop);

}

// Start the loop once when the page loads
gameLoop();

// Set the player's initial position
resetPlayer();

/*=====================================================
    TIMER SYSTEM
=====================================================*/

const timerDisplay = document.getElementById("timer");

// Total game time (5 minutes)
const START_TIME = 300;

let timeRemaining = START_TIME;

// Used to count seconds
let lastTime = 0;


/*=====================================================
    RESET TIMER
=====================================================*/

function resetTimer(){

    timeRemaining = START_TIME;

    updateTimerDisplay();

}


/*=====================================================
    UPDATE TIMER TEXT
=====================================================*/

function updateTimerDisplay(){

    const minutes = Math.floor(timeRemaining / 60);

    const seconds = timeRemaining % 60;

    timerDisplay.textContent =
        `${minutes}:${seconds.toString().padStart(2,"0")}`;

}


/*=====================================================
    TIMER UPDATE
=====================================================*/

function updateTimer(currentTime){

    if(!gameRunning) return;

    // initialize timer
    if(lastTime === 0){

        lastTime = currentTime;

    }

    // one second has passed
    if(currentTime - lastTime >= 1000){

        lastTime = currentTime;

        timeRemaining--;

        updateTimerDisplay();

        // Last minute warning

        if(timeRemaining <= 60){

            timerDisplay.style.color = "#ff4444";

        }

        // Time expired

        if(timeRemaining <= 0){

            timeRemaining = 0;

            updateTimerDisplay();

            showGameOver();

        }

    }

}

/*=====================================================
    OBJECTIVE SYSTEM
=====================================================*/

const powerConsole = document.getElementById("powerConsole");
const objectiveText = document.getElementById("objectiveText");

// Create an interaction prompt
const interactPrompt = document.createElement("div");

interactPrompt.id = "interactPrompt";
interactPrompt.textContent = "PRESS E";

gameArea.appendChild(interactPrompt);

let powerRestored = false;


/*=====================================================
    OBJECTIVE TEXT
=====================================================*/

function setObjective(text){

    objectiveText.textContent = text;

}

setObjective("Restore Engine Power");


/*=====================================================
    COLLISION
=====================================================*/

function touching(a,b){

    const r1 = a.getBoundingClientRect();
    const r2 = b.getBoundingClientRect();

    return !(

        r1.right < r2.left ||

        r1.left > r2.right ||

        r1.bottom < r2.top ||

        r1.top > r2.bottom

    );

}


/*=====================================================
    INTERACTION
=====================================================*/

function updateInteraction(){

    if(powerRestored){

        interactPrompt.style.display = "none";
        return;

    }

    if(touching(player,powerConsole)){

        interactPrompt.style.display = "block";

        interactPrompt.style.left =
            (playerX - 10) + "px";

        interactPrompt.style.top =
            (playerY - 45) + "px";

    }

    else{

        interactPrompt.style.display = "none";

    }

}


/*=====================================================
    RESTORE POWER
=====================================================*/

/*=====================================================
    RESTORE POWER
=====================================================*/

function restorePower(){

    if(powerRestored) return;

    powerRestored = true;

    stopGame();

    powerConsole.style.background = "#00aa55";
    powerConsole.style.borderColor = "#66ff99";
    powerConsole.innerHTML = "ONLINE";

    setObjective("MISSION COMPLETE");

    // Hide the interaction prompt
    interactPrompt.style.display = "none";

    // Small delay before showing the victory screen
    setTimeout(() => {

        showVictory();

    }, 1500);

}
/*=====================================================
    KEYBOARD INTERACTION
=====================================================*/

document.addEventListener("keydown",(event)=>{

    if(!gameRunning) return;

    if(event.key.toLowerCase() !== "e") return;

    if(powerRestored) return;

    if(touching(player,powerConsole)){

        restorePower();

    }

});