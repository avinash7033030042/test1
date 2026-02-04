const emojis = [
    "😀","😂","😍","😎","😜","🥳","😇","🤩",
    "😡","😭","😴","🤯","😈","👻","💀","🤖",
    "🐶","🐱","🦁","🐼","🍕","🍔","🍩","⚽",
    "🚗","✈️","🌈","🔥","💎","🎉"
];

function generateEmoji() {
    const randomIndex = Math.floor(Math.random() * emojis.length);
    const emojiElement = document.getElementById("emoji");
    
    emojiElement.textContent = emojis[randomIndex];

    emojiElement.classList.add("animate");

    setTimeout(() => {
        emojiElement.classList.remove("animate");
    }, 300);
}

function copyEmoji() {
    const emoji = document.getElementById("emoji").textContent;
    navigator.clipboard.writeText(emoji);
    alert("Emoji Copied! ✅");
}
