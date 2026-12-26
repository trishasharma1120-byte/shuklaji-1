
// =================================
// MINECRAFT LOVE CARD
// Made for PRABHU JI 💚
// =================================

// LOADING SCREEN

let progress = 0;

const loading = setInterval(() => {
    progress += 5;

    document.getElementById("progress").style.width =
        progress + "%";

    if (progress >= 100) {
        clearInterval(loading);

        setTimeout(() => {
            const loader = document.getElementById("loader");
            loader.style.opacity = "0";

            setTimeout(() => {
                loader.style.display = "none";
            }, 700);

        }, 400);
    }
}, 100);


// MUSIC

const music = document.getElementById("music");
let musicPlaying = false;

function toggleMusic() {

    if (musicPlaying) {
        music.pause();
        musicPlaying = false;

        document.querySelector(".music-btn").innerHTML =
            "🎵 Music";

    } else {
        music.play().then(() => {
            musicPlaying = true;

            document.querySelector(".music-btn").innerHTML =
                "🔊 Playing";
        }).catch(() => {
            alert("Please add your music file inside the music folder!");
        });
    }
}


// ENTER WORLD

function goToProposal() {

    document.getElementById("proposal")
        .scrollIntoView({ behavior: "smooth" });

    // Start music after user interaction
    if (!musicPlaying) {
        music.play().then(() => {
            musicPlaying = true;

            document.querySelector(".music-btn").innerHTML =
                "🔊 Playing";
        }).catch(() => {});
    }
}


// NO BUTTON

function moveNoButton() {

    const button = document.getElementById("noBtn");

    const messages = [
        "Are you sure? 🥺",
        "Think again! 💗",
        "One more chance? 🙈",
        "Hehe try YES! 💚"
    ];

    const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];

    button.innerText = randomMessage;
}


// YES BUTTON

function sayYes() {

    const result = document.getElementById("result");

    result.style.display = "block";

    result.scrollIntoView({
        behavior: "smooth"
    });

    createHearts();
}


// LOVE LETTER

function showLetter() {

    const letter = document.getElementById("letter");

    letter.style.display = "block";

    letter.scrollIntoView({
        behavior: "smooth"
    });

    createHearts();
}


// TREASURE CHEST

function showTreasure() {

    const treasure =
        document.getElementById("treasure");

    treasure.style.display = "block";

    treasure.scrollIntoView({
        behavior: "smooth"
    });
}


// OPEN CHEST

let chestOpened = false;

function openChest() {

    if (chestOpened) return;

    chestOpened = true;

    document.querySelector(".chest span").innerText =
        "💎";

    document.querySelector(".chest p").innerText =
        "TREASURE UNLOCKED!";

    const message =
        document.getElementById("treasureMessage");

    message.style.display = "block";

    createHearts();
}


// FLOATING HEARTS

function createHearts() {

    const hearts = ["💗", "💚", "🌸", "✨", "💖"];

    for (let i = 0; i < 18; i++) {

        const heart = document.createElement("div");

        heart.innerText =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "-30px";
        heart.style.fontSize = "25px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "9999";

        document.body.appendChild(heart);

        const duration = 2000 + Math.random() * 2000;

        heart.animate([
            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 1
            },
            {
                transform:
                    `translateY(-${window.innerHeight + 100}px) rotate(360deg)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: "ease-out"
        });

        setTimeout(() => {
            heart.remove();
        }, duration);
    }
}

console.log("Welcome to PRABHU JI's little world 💚");
