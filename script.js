function start() {
  document.getElementById("page").style.display = "block";
  playMusic();
}

function next1() {
  document.getElementById("page2").style.display = "block";
}

function next2() {
  document.getElementById("page3").style.display = "block";
}

function secret() {
  document.getElementById("secret").style.display = "block";
}

/* 🎵 music */
function playMusic() {
  const music = document.getElementById("music");
  if (music) {
    music.volume = 0.4;
    music.play().catch(() => {});
  }
}

/* 💖 floating hearts */
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (3 + Math.random() * 3) + "s";

  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(createHeart, 400);