 

// Generate a random hexadecimal color
function getRandomHexColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}


// When clicking on the RANDOM COLOR button:
// -	Generate a random color
// -	Set the body background color with this color
// -	Set the color label with the value of this color
 
const button = document.querySelector("button"); // selects the first <button>
const colorDisplay = document.getElementById("result-color");

// Add click event
button.addEventListener("click", function () {
    const newColor = getRandomHexColor();
    document.body.style.backgroundColor = newColor;
    colorDisplay.textContent = newColor;
});