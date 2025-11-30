const generateBtn = document.getElementById('generateBtn');
const guessBtn = document.getElementById('guessBtn');
const arrayDisplay = document.getElementById('arrayDisplay');
const result = document.getElementById('result');
const guessInput = document.getElementById('guessInput');

let numbers = [];

// Generate array (hidden)
generateBtn.addEventListener('click', () => {
    numbers = [];

    for (let i = 0; i < 5; i++) {
        numbers.push(Math.floor(Math.random() * 10) + 1);
    }

    arrayDisplay.textContent = "Array generated! Now enter your guess.";
    result.textContent = "";
});

// Check guess
guessBtn.addEventListener('click', () => {
    const guess = parseInt(guessInput.value);

    if (!guess || guess < 1 || guess > 10) {
        result.textContent = "Please enter a valid number between 1–10.";
        return;
    }

    const count = numbers.filter(num => num === guess).length;

    result.innerHTML = `
        The number <b>${guess}</b> appears <b>${count}</b> time(s). <br><br>
        <span style="font-size:18px; color:#0072ff;">
        Array was: [ ${numbers.join(" , ")} ]
        </span>
    `;
});
