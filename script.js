// 1. Select the elements we need to interact with
const countDisplay = document.getElementById('count-display');
const btnIncrease = document.getElementById('btn-increase');
const btnDecrease = document.getElementById('btn-decrease');
const btnReset = document.getElementById('btn-reset');

// 2. Initialize a variable to store the count
let count = 0;

// 3. Define a function to update the text on the screen
function updateDisplay() {
    countDisplay.innerText = count;
}

// 4. Add Event Listeners (actions when buttons are clicked)

// Increase Button
btnIncrease.addEventListener('click', () => {
    count++;
    updateDisplay();
});

// Decrease Button
btnDecrease.addEventListener('click', () => {
    count--;
    updateDisplay();
});

// Reset Button
btnReset.addEventListener('click', () => {
    count = 0;
    updateDisplay();
});