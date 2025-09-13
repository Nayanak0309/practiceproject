const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const box = 20; // Size of snake segment & food
const canvasSize = 400;
let snake = [{x: 9 * box, y: 10 * box}];
let direction = null;
let food = spawnFood();
let score = 0;

document.addEventListener('keydown', changeDirection);

function changeDirection(e) {
    if (e.key === 'ArrowUp' && direction !== 'DOWN') direction = 'UP';
    else if (e.key === 'ArrowDown' && direction !== 'UP') direction = 'DOWN';
    else if (e.key === 'ArrowLeft' && direction !== 'RIGHT') direction = 'LEFT';
    else if (e.key === 'ArrowRight' && direction !== 'LEFT') direction = 'RIGHT';
}

function spawnFood() {
    return {
        x: Math.floor(Math.random() * (canvasSize / box)) * box,
        y: Math.floor(Math.random() * (canvasSize / box)) * box
    };
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? '#0f0' : '#fff';
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = '#222';
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // Draw food
    ctx.fillStyle = '#f00';
    ctx.fillRect(food.x, food.y, box, box);

    // Move snake
    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === 'UP') headY -= box;
    if (direction === 'DOWN') headY += box;
    if (direction === 'LEFT') headX -= box;
    if (direction === 'RIGHT') headX += box;

    // Check collision with food
    if (headX === food.x && headY === food.y) {
        score++;
        document.getElementById('score').textContent = "Score: " + score;
        food = spawnFood();
    } else {
        snake.pop();
    }

    // Add new head
    const newHead = {x: headX, y: headY};

    // Check collision with wall
    if (
        headX < 0 || headY < 0 ||
        headX >= canvas.width || headY >= canvas.height ||
        collision(newHead, snake)
    ) {
        clearInterval(game);
        ctx.fillStyle = '#ff0';
        ctx.font = '40px Arial';
        ctx.fillText('Game Over', canvas.width/4, canvas.height/2);
        return;
    }

    snake.unshift(newHead);
}

function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x === array[i].x && head.y === array[i].y) {
            return true;
        }
    }
    return false;
}

let game = setInterval(draw, 100);