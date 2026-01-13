const messages = [
    "Vcc tem certeza?",
    "Certeza msmo?",
    "Isso foi um sim?",
    "Porfavorzinhop...",
    "Pensa um pouquinho, da tempo!",
    "Se disseer nao, vou ficar malzao...",
    "Muito muito triste...",
    "Mudou de ideia..?",
    "Ok, parei por aqui entao...",
    "Just kidding, diga que sim please! ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}
