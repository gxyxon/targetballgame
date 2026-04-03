const board = document.getElementById('game-board');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start-btn');

let score = 0;
let timeLeft = 30;
let gameInterval;
let targetInterval;

function startGame() {
    // 초기화
    score = 0;
    timeLeft = 30;
    scoreDisplay.innerText = score;
    timeDisplay.innerText = timeLeft;
    board.innerHTML = '';
    startBtn.style.display = 'none';

    // 타이머 시작
    gameInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.innerText = timeLeft;
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);

    // 타겟 생성 시작 (0.8초마다)
    targetInterval = setInterval(createTarget, 800);
}

function createTarget() {
    const target = document.createElement('div');
    target.classList.add('target');

    // 등장 확률 설정 (하얀 하트 70%, 똥/벌레 30%)
    const randomType = Math.random();
    let type = '🤍';
    let points = 1;

    if (randomType > 0.7) {
        const trap = Math.random() > 0.5 ? '💩' : '🪲';
        type = trap;
        points = -5;
    }

    target.innerText = type;

    // 랜덤 위치 계산 (박스 크기 안에서)
    const x = Math.random() * (board.clientWidth - 50);
    const y = Math.random() * (board.clientHeight - 50);

    target.style.left = `${x}px`;
    target.style.top = `${y}px`;

    // 클릭 이벤트
    target.onclick = () => {
        score += points;
        scoreDisplay.innerText = score;
        target.remove(); // 클릭하면 사라짐
    };

    board.appendChild(target);

    // 1.5초 뒤에 자동으로 사라지게 설정 (안 누르면 없어짐)
    setTimeout(() => {
        if (target.parentNode) {
            target.remove();
        }
    }, 1500);
}

function endGame() {
    clearInterval(gameInterval);
    clearInterval(targetInterval);
    alert(`게임 종료! 최종 점수: ${score}점`);
    startBtn.style.display = 'inline-block';
    startBtn.innerText = '다시 시작';
}

startBtn.addEventListener('click', startGame);