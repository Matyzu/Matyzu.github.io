const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const music = document.getElementById("bgMusic");

// Música al primer toque
document.addEventListener("click", () => {
  music.play();
}, { once: true });

// Botón NO huye
const card = document.querySelector(".card");

let isMoving = false;

card.addEventListener("mousemove", (e) => {
  if (isMoving) return;

  const btnRect = noBtn.getBoundingClientRect();
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  const btnX = btnRect.left + btnRect.width / 2;
  const btnY = btnRect.top + btnRect.height / 2;

  const distance = Math.hypot(mouseX - btnX, mouseY - btnY);

  if (distance < 120) {
    isMoving = true;

    // Temblor antes de huir 😈
    noBtn.classList.add("no-shake");

    setTimeout(() => {
      noBtn.classList.remove("no-shake");

      const cardRect = card.getBoundingClientRect();
      const padding = 30;

      let x, y;

      do {
        x = Math.random() * (cardRect.width - btnRect.width - padding * 2) + padding;
        y = Math.random() * (cardRect.height - btnRect.height - padding * 2) + padding;
      } while (
        Math.hypot(
          mouseX - (cardRect.left + x + btnRect.width / 2),
          mouseY - (cardRect.top + y + btnRect.height / 2)
        ) < 150
      );

      noBtn.style.position = "absolute";
      noBtn.style.left = `${x}px`;
      noBtn.style.top = `${y}px`;

      setTimeout(() => {
        isMoving = false;
      }, 100);
    }, 200);
  }
});




// Al presionar SÍ → mostrar texto
yesBtn.addEventListener("click", () => {
  document.getElementById("page1").classList.remove("active");
  document.getElementById("page2").classList.add("active");
});

// Corazones
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💘";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 2 + 3 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}

// Spawn continuo
setInterval(createHeart, 150);
