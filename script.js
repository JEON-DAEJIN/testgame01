(() => {
  const CHOICE_INFO = {
    rock: { label: '바위', emoji: '✊' },
    paper: { label: '보', emoji: '✋' },
    scissors: { label: '가위', emoji: '✌️' },
  };
  const WIN_TARGET = 3;

  const beats = {
    rock: 'scissors',
    scissors: 'paper',
    paper: 'rock',
  };

  const el = {
    choices: document.getElementById('choices'),
    playerScore: document.getElementById('playerScore'),
    computerScore: document.getElementById('computerScore'),
    playerDots: document.getElementById('playerDots').querySelectorAll('.dot'),
    computerDots: document.getElementById('computerDots').querySelectorAll('.dot'),
    statusBanner: document.getElementById('statusBanner'),
    statusText: document.getElementById('statusText'),
    playerEmoji: document.getElementById('playerEmoji'),
    computerEmoji: document.getElementById('computerEmoji'),
    resultText: document.getElementById('resultText'),
    gameOver: document.getElementById('gameOver'),
    gameOverText: document.getElementById('gameOverText'),
    restartBtn: document.getElementById('restartBtn'),
  };

  let playerScore = 0;
  let computerScore = 0;
  let gameOver = false;

  function randomChoice() {
    const keys = Object.keys(CHOICE_INFO);
    return keys[Math.floor(Math.random() * keys.length)];
  }

  function judge(player, computer) {
    if (player === computer) return 'tie';
    return beats[player] === computer ? 'win' : 'lose';
  }

  function setStatus(stateClass, text) {
    el.statusBanner.className = 'status-banner' + (stateClass ? ' ' + stateClass : '');
    el.statusText.textContent = text;
  }

  function updateScoreboard() {
    el.playerScore.textContent = String(playerScore);
    el.computerScore.textContent = String(computerScore);
    el.playerDots.forEach((dot, i) => {
      dot.classList.toggle('filled-player', i < playerScore);
    });
    el.computerDots.forEach((dot, i) => {
      dot.classList.toggle('filled-computer', i < computerScore);
    });
  }

  function setChoicesDisabled(disabled) {
    el.choices.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.disabled = disabled;
    });
  }

  function handleChoice(playerChoice) {
    if (gameOver) return;

    const computerChoice = randomChoice();
    const result = judge(playerChoice, computerChoice);

    el.playerEmoji.textContent = CHOICE_INFO[playerChoice].emoji;
    el.computerEmoji.textContent = CHOICE_INFO[computerChoice].emoji;

    if (result === 'tie') {
      setStatus('state-tie', '무승부! 무효 처리 후 다시 대결합니다');
      el.resultText.textContent = `둘 다 ${CHOICE_INFO[playerChoice].label}를 냈어요. 다시 선택하세요.`;
      return;
    }

    if (result === 'win') {
      playerScore += 1;
      setStatus('state-win', '이번 판 승리!');
      el.resultText.textContent = `${CHOICE_INFO[playerChoice].label}가 ${CHOICE_INFO[computerChoice].label}를 이겼어요.`;
    } else {
      computerScore += 1;
      setStatus('state-lose', '이번 판 패배...');
      el.resultText.textContent = `${CHOICE_INFO[computerChoice].label}가 ${CHOICE_INFO[playerChoice].label}를 이겼어요.`;
    }

    updateScoreboard();

    if (playerScore >= WIN_TARGET || computerScore >= WIN_TARGET) {
      endGame(playerScore >= WIN_TARGET);
    }
  }

  function endGame(playerWon) {
    gameOver = true;
    setChoicesDisabled(true);

    if (playerWon) {
      setStatus('state-gameover-win', '🎉 최종 승리!');
      el.gameOverText.textContent = `${WIN_TARGET}승 선취! 당신의 승리입니다 🎉`;
    } else {
      setStatus('state-gameover-lose', '😵 최종 패배');
      el.gameOverText.textContent = `컴퓨터가 ${WIN_TARGET}승을 먼저 냈습니다. 다음엔 이길 수 있어요!`;
    }

    el.gameOver.classList.add('visible');
  }

  function resetGame() {
    playerScore = 0;
    computerScore = 0;
    gameOver = false;

    updateScoreboard();
    setChoicesDisabled(false);
    setStatus('', '가위·바위·보 중 하나를 선택하세요');
    el.resultText.textContent = ' ';
    el.playerEmoji.textContent = '❓';
    el.computerEmoji.textContent = '❓';
    el.gameOver.classList.remove('visible');
  }

  el.choices.addEventListener('click', (e) => {
    const btn = e.target.closest('.choice-btn');
    if (!btn) return;
    handleChoice(btn.dataset.choice);
  });

  el.restartBtn.addEventListener('click', resetGame);

  resetGame();
})();
