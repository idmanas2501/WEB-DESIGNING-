const c = document.getElementById("game");
const ctx = c.getContext("2d");

let x = 350, y = 200, dx = 4, dy = 3;
let player = 150, computer = 150;
let pScore = 0, cScore = 0;

c.onmousemove = e => {
    player = Math.max(0, Math.min(300,
        e.clientY - c.getBoundingClientRect().top - 50));
};

function game() {
    ctx.clearRect(0, 0, 700, 400);
    ctx.fillStyle = "white";

    ctx.fillRect(10, player, 10, 100);
    ctx.fillRect(680, computer, 10, 100);

    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();

    x += dx;
    y += dy;

    computer += Math.sign(y - computer - 50) * 3;
    computer = Math.max(0, Math.min(300, computer));

    if (y <= 8 || y >= 392) dy *= -1;

    if (dx < 0 && x <= 28 && y >= player && y <= player + 100)
        dx *= -1;

    if (dx > 0 && x >= 672 && y >= computer && y <= computer + 100)
        dx *= -1;

    if (x < 0 || x > 700) {
        x < 0 ? cScore++ : pScore++;
        x = 350;
        y = 200;
        dx *= -1;
    }

    ctx.font = "30px Arial";
    ctx.fillText(pScore + " : " + cScore, 315, 40);

    requestAnimationFrame(game);
}

game();
