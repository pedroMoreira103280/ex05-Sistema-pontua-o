let score = 0;

const scoreDisplay = document.getElementById('score');
const btnAdd = document.getElementById('btn-add');
const btnRemove = document.getElementById('btn-remove');

btnAdd.addEventListener('click', () => {
    score += 10;
    updateScore();
});

btnRemove.addEventListener('click', () => {
    score -= 5;
    updateScore();
});

function updateScore() {
    scoreDisplay.textContent = score;
}
