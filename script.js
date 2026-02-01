let messageIndex = 0;

const messages = [
    "Really sure??",
    "Think again 😶",
    "Last chance 🥺",
    "You might regret this 😏",
    "Okay stop clicking No 😭",
    "Why are you beign a bitch please baby"
];

function handleNoClick() {
    const noButton = document.querySelector(".no-button");
    const yesButton = document.querySelector(".yes-button");

    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    const currentSize = parseFloat(
        window.getComputedStyle(yesButton).fontSize
    );
    yesButton.style.fontSize = `${currentSize * 1.4}px`;
}

function handleYesClick() {
    window.location.href = "yes.html";
}
