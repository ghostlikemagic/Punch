const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let enemies = [];
let score = 0;
let health = 3;

const scoreEl = document.getElementById("score");
const healthEl = document.getElementById("health");

class Enemy {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = -50;
    this.size = 50;
    this.speed = 1 + Math.random() * 2;
  }

  update() {
    this.y += this.speed;

    if (this.y > canvas.height) {
      this.hitPlayer();
    }
  }

  draw() {
    ctx.fillStyle = "red";
    ctx.fillRect(this.x, this.y, this.size, this.size);
  }

  isHit(x, y) {
    return (
      x > this.x &&
      x < this.x + this.size &&
      y > this.y &&
      y < this.y + this.size
    );
  }

  hitPlayer() {
    health--;
    healthEl.textContent = health;
    this.y = canvas.height + 100;

    if (health <= 0) {
      alert("Game Over! Score: " + score);
      location.reload();
    }
  }
}

function spawnEnemy() {
  enemies.push(new Enemy());
}

setInterval(spawnEnemy, 1000);

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  enemies.forEach((enemy, index) => {
    enemy.update();
    enemy.draw();

    if (enemy.y > canvas.height + 50) {
      enemies.splice(index, 1);
    }
  });

  requestAnimationFrame(gameLoop);
}

canvas.addEventListener("touchstart", handleInput);
canvas.addEventListener("mousedown", handleInput);

function handleInput(e) {
  const rect = canvas.getBoundingClientRect();
  const x = e.touches ? e.touches[0].clientX : e.clientX;
  const y = e.touches ? e.touches[0].clientY : e.clientY;

  enemies.forEach((enemy, index) => {
    if (enemy.isHit(x, y)) {
      enemies.splice(index, 1);
      score++;
      scoreEl.textContent = score;
    }
  });
}

gameLoop();
