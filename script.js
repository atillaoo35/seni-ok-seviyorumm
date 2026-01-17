/* Müzik ilk tıklamada başlasın */
window.addEventListener("click", () => {
  const music = document.getElementById("bgMusic");
  music.play().catch(() => {});
});

/* Kalp patlaması */
document.addEventListener("click", (e) => {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "💗";

    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";

    heart.style.setProperty("--x", (Math.random() * 400 - 200) + "px");
    heart.style.setProperty("--y", (Math.random() * 400 - 200) + "px");

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
  }
});

/* Sürekli yıldız yağmuru */
setInterval(() => {
  const star = document.createElement("div");
  star.className = "star";
  star.innerHTML = "✨";

  star.style.left = Math.random() * 100 + "vw";
  star.style.animationDuration = (3 + Math.random() * 3) + "s";

  document.getElementById("stars").appendChild(star);
  setTimeout(() => star.remove(), 7000);
}, 250);
