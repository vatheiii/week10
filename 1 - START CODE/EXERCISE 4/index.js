// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;

let attemptsleft = 3;
// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPasserord);

const instructionLabel = document.getElementById("instructionLabel");
const attemptsLabel = document.getElementById("attemptsLabel");
const lostMessage = document.getElementById("lostMessage");
 
// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  // You can use this function to dispaly the Game view
  hide(wonView);
  hide(lostView);
  show(passwordView);
  passwordInput.value = "";
  instructionLabel.textContent = "Please enter the secret code to win:";  
}

function showWin() {
  // You can use this function to dispaly the Win View
  hide(passwordView);
  hide(lostView);
  show(wonView);
}
function showLost() {
    // You can use this function to dispaly the Lost View
    hide(passwordView);
    hide(wonView);
    show(lostView);

}
function updateAttemptsLabel() {
  if (attemptsLabel) attemptsLabel.textContent = `Attempts left: ${attemptsleft}`;
}

 
function handleCheck() {
     // Manage your logic when the button is pressed
        const userCode = parseInt(passwordInput.value);

  if (userCode === SECRET_CODE) {
    showWin();
  } else {
    attemptsleft--;

    if (attemptsleft > 0) {
      showLost(`You lost! Try again (${attemptsleft} chances left)`);
    } else {
      showLost(`You lost! No chances left.`);
    }

    updateAttemptsLabel();
  }
}

// MAIN   ---------------------------------------------------------

showGame();
function handleEnterPasserord(event) {
    if (event.key === "Enter") {
        handleCheck();
    }
} 

checkButton.addEventListener("click", handleCheck);
tryAgainButton.addEventListener("click", showGame);
passwordInput.addEventListener("keypress", handleEnterPasserord);