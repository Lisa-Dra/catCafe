const catImg = document.getElementById('catImg');
const scoreText = document.getElementById('scoreText');
let score = 0;
const container = catImg.parentElement;
const containerWidth = container.offsetWidth;
const containerHeight = container.offsetHeight;

function moveCat() {
  const maxX = containerWidth - catImg.offsetWidth;
  const maxY = containerHeight - catImg.offsetHeight;
  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);

  catImg.style.left = x + "px";
  catImg.style.top = y + "px";
}


let interval = setInterval(moveCat, 1000);

catImg.addEventListener('click', () => {
  score++;
  scoreText.textContent = `Punkte: ${score}`;
  clearInterval(interval)
  moveCat();
  setTimeout(() => {
    interval = setInterval(moveCat, 1000);
  }, 150);
});
