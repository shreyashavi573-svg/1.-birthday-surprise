
function enterStory() {
    const content = document.querySelector(".main-content");

    content.style.opacity = "0";
    content.style.transform = "translateY(15px)";

    setTimeout(() => {
        content.innerHTML = `
            <p class="small-heading">and here we go...</p>

            <h1>
                our little <span>story.</span>
            </h1>

            <p class="intro">
                from two strangers at tuition
                <br>
                to becoming each other's favourite person.
                <br><br>
                this is where our story lives, Vinayy. ♡
            </p>

            <button class="enter-button"
                onclick="location.reload()">
                GO BACK ♡
            </button>
        `;

        content.style.opacity = "1";
        content.style.transform = "translateY(0)";
    }, 500);
}

function blowCandles() {
    const flames = document.getElementById("flames");
    const button = document.getElementById("blowButton");
    const message = document.getElementById("birthdayMessage");
    const nextButton = document.getElementById("continueButton");

    flames.classList.add("off");

    button.disabled = true;
    button.textContent = "WISH MADE ♡";

    message.textContent = "Make a wish, Babyy! ♡";

    setTimeout(() => {
        nextButton.hidden = false;
    }, 1200);
}
// FLOATING HEARTS AND FLOWERS ANIMATION ♡

document.addEventListener("DOMContentLoaded", function () {

    const decorations = ["♡", "♥", "✿", "❀", "✧"];

    function createDecoration() {
        const item = document.createElement("span");

        item.classList.add("floating-decoration");

        item.textContent =
            decorations[Math.floor(Math.random() * decorations.length)];

        item.style.left = Math.random() * 100 + "vw";
       item.style.top = (
    window.scrollY + Math.random() * window.innerHeight
) + "px";
       item.style.animationDuration = (3 + Math.random() * 1.5) + "s";
        item.style.fontSize = (14 + Math.random() * 16) + "px";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 10000);
    }
    for (let i = 0; i < 30; i++) {
    createDecoration();
}
    setInterval(createDecoration, 90);

});
// BUTTON CLICK SPARKLES ✨

document.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) return;

    const decorations = [
    "♡", "♥", "💕", "💗", "💖",
    "✿", "❀", "🌸", "🌷", "✧", "✦"
];

    for (let i = 0; i < 7; i++) {
        const sparkle = document.createElement("span");

        sparkle.classList.add("click-sparkle");
        sparkle.textContent =
            sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];

        const rect = button.getBoundingClientRect();

        sparkle.style.left =
            (rect.left + rect.width / 2 + (Math.random() - 0.5) * 100) + "px";

        sparkle.style.top =
            (rect.top + rect.height / 2 + (Math.random() - 0.5) * 50) + "px";

        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 900);
    }
});
// STORY CARDS APPEAR ON SCROLL ♡

document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".story-card");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-card");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    cards.forEach((card) => {
        observer.observe(card);
    });

});
// MEMORY PHOTOS APPEAR ON SCROLL ♡

document.addEventListener("DOMContentLoaded", function () {

    const photos = document.querySelectorAll(".memory-photo");

    const photoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-photo");
                photoObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    photos.forEach((photo) => {
        photoObserver.observe(photo);
    });

});
// BACKGROUND MUSIC ♡
const birthdayMusic = new Audio("music/background-song.mp3");

birthdayMusic.loop = true;
birthdayMusic.volume = 0.35;

const savedTime = sessionStorage.getItem("birthdayMusicTime");

if (savedTime) {
    birthdayMusic.currentTime = Number(savedTime);
}

birthdayMusic.play().catch(() => {
    console.log("Music will start after a user click.");
});

setInterval(() => {
    if (!birthdayMusic.paused) {
        sessionStorage.setItem(
            "birthdayMusicTime",
            birthdayMusic.currentTime
        );
    }
}, 500);