const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Dino
let dino = {
  x: 50,
  y: 150,
  width: 40,
  height: 40,
  dy: 0,
  gravity: 0.6,
  jumpForce: -12,
  grounded: true
};

// Obstacles
let obstacles = [];

// Game variables
let speed = 5;
let score = 0;
let gameOver = false;

// Jump
document.addEventListener("keydown", function (e) {
  if (e.code === "Space" && dino.grounded) {
    dino.dy = dino.jumpForce;
    dino.grounded = false;
  }
});

// Update
function update() {
  if (gameOver) return;

  // Dino physics
  dino.dy += dino.gravity;
  dino.y += dino.dy;

  if (dino.y >= 150) {
    dino.y = 150;
    dino.dy = 0;
    dino.grounded = true;
  }

  // Add obstacles
  if (Math.random() < 0.02) {
    obstacles.push({
      x: canvas.width,
      y: 150,
      width: 20,
      height: 40
    });
  }

  // Move obstacles
  obstacles.forEach(ob => ob.x -= speed);

  // Collision
  obstacles.forEach(ob => {
    if (
      dino.x < ob.x + ob.width &&
      dino.x + dino.width > ob.x &&
      dino.y < ob.y + ob.height &&
      dino.y + dino.height > ob.y
    ) {
      gameOver = true;
    }
  });

  // Remove off-screen obstacles
  obstacles = obstacles.filter(ob => ob.x > -20);

  score++;
}

// Draw
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Dino
  ctx.fillRect(dino.x, dino.y, dino.width, dino.height);

  // Obstacles
  obstacles.forEach(ob => {
    ctx.fillRect(ob.x, ob.y, ob.width, ob.height);
  });

  // Score
  ctx.fillText("Score: " + score, 650, 20);

  if (gameOver) {
    ctx.fillText("GAME OVER", 350, 100);
  }
}

// Game loop
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();