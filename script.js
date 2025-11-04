let scoreA = 0;
let scoreB = 0;
let setsA = 0;
let setsB = 0;
let currentSet = 0; // 0 a 4 (para os 5 sets)

// Array para armazenar o placar final de cada set (Time A, Time B)
// Exemplo: [[25, 23], [20, 25], ...]
let setScores = Array(5).fill(null).map(() => [0, 0]); 

// Elementos do DOM
const scoreADisplay = document.getElementById('scoreA');
const scoreBDisplay = document.getElementById('scoreB');
const setsADisplay = document.getElementById('setsA');
const setsBDisplay = document.getElementById('setsB');
const setScoreCells = document.querySelectorAll('.set-score');
const messageDisplay = document.getElementById('message');

/**
 * Adiciona um ponto à equipe especificada.
 * @param {string} team - 'A' ou 'B'
 */
function addPoint(team) {
    if (setsA === 3 || setsB === 3) {
        messageDisplay.textContent = 'O jogo já terminou! Reinicie para um novo jogo.';
        return;
    }

    if (team === 'A') {
        scoreA++;
        scoreADisplay.textContent = scoreA;
    } else if (team === 'B') {
        scoreB++;
        scoreBDisplay.textContent = scoreB;
    }
    
    messageDisplay.textContent = ''; // Limpa a mensagem
}

/**
 * Verifica as regras de encerramento de set (25/15 pontos e 2 pontos de diferença)
 * e atualiza o placar de sets.
 */
function endSet() {
    if (setsA === 3 || setsB === 3) {
        messageDisplay.textContent = 'O jogo já terminou! Reinicie para um novo jogo.';
        return;
    }

    const targetScore = currentSet < 4 ? 25 : 15; // 25 pontos para sets 1-4, 15 para o 5º
    const diff = Math.abs(scoreA - scoreB);

    let setWinner = null;

    if (scoreA >= targetScore && diff >= 2) {
        setWinner = 'A';
    } else if (scoreB >= targetScore && diff >= 2) {
        setWinner = 'B';
    } else {
        messageDisplay.textContent = `Ainda não é possível encerrar o set. O placar mínimo é ${targetScore} com 2 pontos de diferença.`;
        return;
    }

    // 1. Atualizar Placar de Sets
    if (setWinner === 'A') {
        setsA++;
        setsADisplay.textContent = setsA;
    } else {
        setsB++;
        setsBDisplay.textContent = setsB;
    }

    // 2. Registrar Pontuação do Set na Tabela
    setScores[currentSet] = [scoreA, scoreB];
    const indexA = currentSet;
    const indexB = currentSet + 5; // Os scores do Time B estão 5 posições à frente no array setScoreCells
    
    setScoreCells[indexA].textContent = scoreA;
    setScoreCells[indexB].textContent = scoreB;

    // 3. Resetar Pontos e Avançar Set
    scoreA = 0;
    scoreB = 0;
    scoreADisplay.textContent = 0;
    scoreBDisplay.textContent = 0;
    currentSet++;

    // 4. Checar Fim de Jogo
    if (setsA === 3 || setsB === 3) {
        messageDisplay.textContent = `FIM DE JOGO! O Time ${setWinner} venceu por ${setsA}x${setsB} sets.`;
    } else {
        const nextSetNum = currentSet + 1;
        const nextSetTarget = nextSetNum < 5 ? 25 : 15;
        messageDisplay.textContent = `Set encerrado! Próximo: ${nextSetNum}º Set (A ${setsA}x${setsB} B). Pontuação-alvo: ${nextSetTarget} pontos.`;
        
        // Ocultar colunas de sets que não serão mais jogados (se o jogo terminar 3x0 ou 3x1)
        for (let i = currentSet; i < 5; i++) {
            setScoreCells[i].style.backgroundColor = '#f0f0f0';
            setScoreCells[i + 5].style.backgroundColor = '#f0f0f0';
        }
    }
}

/**
 * Reinicia todos os contadores para um novo jogo.
 */
function resetAll() {
    scoreA = 0;
    scoreB = 0;
    setsA = 0;
    setsB = 0;
    currentSet = 0;
    setScores = Array(5).fill(null).map(() => [0, 0]);

    scoreADisplay.textContent = 0;
    scoreBDisplay.textContent = 0;
    setsADisplay.textContent = 0;
    setsBDisplay.textContent = 0;
    messageDisplay.textContent = 'Novo jogo iniciado!';

    // Resetar células da tabela de sets e cores
    setScoreCells.forEach(cell => {
        cell.textContent = 0;
        cell.style.backgroundColor = 'transparent';
    });
}