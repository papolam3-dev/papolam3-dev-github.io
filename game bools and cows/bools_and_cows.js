let checkBtn = document.getElementById("checkBtn");
let guessInput = document.getElementById("guessInput");
let message = document.getElementById("message");
let history = document.getElementById("history");
let restartBtn = document.getElementById("restartBtn");
let secret = ""
function makeSecret() {
    secret = "";
    while (secret.length < 4) {
        let digit = String(Math.floor(Math.random() * 10));
        if (!secret.includes(digit)) {
            secret = secret + digit;
        }
    }
}

function addHistory(text) {
    let line = document.createElement("div");
    line.textContent = text;
    history.appendChild(line);
}

makeSecret();

checkBtn.addEventListener("click", function () {
    let guess = guessInput.value;

    if (guess.length !== 4) {
        message.textContent = "Нужно ровно 4 цифры!";
        return;
    }

    let bulls = 0;
    let cows = 0;

    for (let i = 0; i < 4; i++) {
        if (guess[i] === secret[i]) {
            bulls++;
        } else if (secret.includes(guess[i])) {
            cows++;
        }
    }   
    
    if (bulls === 4) {
        message.textContent = "Победа! Ты угадал число " + secret;
    } else {
        message.textContent = "Быков: " + bulls + ", коров: " + cows;
        addHistory(guess + " → быков " + bulls + ", коров " + cows);
    }
    guessInput.value = "";
});

restartBtn.addEventListener("click", function () {
    makeSecret();
    history.textContent = "";   // очистить историю 
    message.textContent = "";
    guessInput.value = "";
});











// в обработчике кнопки «Проверить» после подсчёта: 

// обработчик новой игры 



