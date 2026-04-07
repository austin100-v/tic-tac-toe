// this file contains the logic for the tic-tac-toe game, including player creation, game board management, and win/draw checking.
// The player factory function creates a player object with a name, marker, and associated SVG file for display.
const player = (name, marker, svgFile) => {
    return { name, marker, svgFile };
};

// The gameBoard module manages the state of the tic-tac-toe board. It initializes an empty board and provides a method to retrieve the current state of the board.
const gameBoard = (() => {
    const board = ['', '', '', '', '', '', '', '', ''];

    const getBoard = () => board;

    return { getBoard };
})();

// The placeMarker function checks if a cell is empty and, if so, places the player's marker (as an image) in the cell. It returns true if the marker was placed successfully, and false otherwise.
function placeMarker(player, cell) {
    if (cell.textContent === '' && cell.innerHTML === '') {
        const img = document.createElement('img');
        img.src = `resources/${player.svgFile}`;
        img.alt = player.marker;
        img.style.width = '100%';
        img.style.height = '100%';
        cell.appendChild(img);
        return true;
    }
    return false;
}

// The checkWin function checks if the current player has won the game by checking all possible winning combinations (rows, columns, and diagonals) on the board. It returns true if the player has won, and false otherwise.
function checkWin(player) {
    const board = gameBoard.getBoard();
    const marker = player.marker;

    // Check rows
    for (let i = 0; i < 9; i += 3) {
        if (board[i] === marker && board[i + 1] === marker && board[i + 2] === marker) {
            return true;
        }
    }

    // Check columns
    for (let i = 0; i < 3; i++) {
        if (board[i] === marker && board[i + 3] === marker && board[i + 6] === marker) {
            return true;
        }
    }

    // Check diagonals
    if (board[0] === marker && board[4] === marker && board[8] === marker) {
        return true;
    }
    if (board[2] === marker && board[4] === marker && board[6] === marker) {
        return true;
    }

    return false;
}

function checkDraw() {
    const board = gameBoard.getBoard();
    return board.every(cell => cell !== '');
}

// Initialize players, current player, and game state. The game starts with player 1 (the human) and the game is active.
const player1 = player('Player 1', 'X', 'noun-x-1741926.svg');
const player2 = player('Computer', 'O', 'moon-hand-drawn-circle-svgrepo-com.svg');
let currentPlayer = player1;
let gameActive = true;

// Score tracking
let scores = {
    player: 0,
    computer: 0,
    draws: 0
};

// DOM elements
const gameStatus = document.getElementById('game-status');
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const drawScoreEl = document.getElementById('draw-score');

// Update score display
function updateScoreDisplay() {
    playerScoreEl.textContent = scores.player;
    computerScoreEl.textContent = scores.computer;
    drawScoreEl.textContent = scores.draws;
}

// Update game status
function updateGameStatus(message) {
    gameStatus.textContent = message;
}

// The getAvailableCells function returns an array of cells that are currently empty, which is used by the computer to determine where it can place its marker.
function getAvailableCells() {
    return Array.from(cells).filter(cell => cell.innerHTML === '');
}

// The computerMove function strategically selects a cell to place its marker. It first checks if it can win immediately, then blocks the player's winning moves, and finally makes a strategic move.
function computerMove() {
    const availableCells = getAvailableCells();
    if (availableCells.length === 0) return;

    updateGameStatus("Computer is thinking...");

    // Get the board state
    const board = gameBoard.getBoard();

    // Check if computer can win in next move
    for (let i = 0; i < availableCells.length; i++) {
        const cell = availableCells[i];
        const index = parseInt(cell.dataset.index);
        board[index] = player2.marker; // Temporarily place computer's marker

        if (checkWin(player2)) {
            board[index] = ''; // Reset
            // Make this winning move
            setTimeout(() => {
                if (placeMarker(player2, cell)) {
                    board[index] = player2.marker;
                    scores.computer++;
                    updateScoreDisplay();
                    updateGameStatus("Computer wins!");
                    gameActive = false;
                    setTimeout(() => resetGame(), 2000);
                }
            }, 500);
            return;
        }
        board[index] = ''; // Reset
    }

    // Check if player can win in next move and block it
    for (let i = 0; i < availableCells.length; i++) {
        const cell = availableCells[i];
        const index = parseInt(cell.dataset.index);
        board[index] = player1.marker; // Temporarily place player's marker

        if (checkWin(player1)) {
            board[index] = ''; // Reset
            // Block this winning move
            setTimeout(() => {
                if (placeMarker(player2, cell)) {
                    board[index] = player2.marker;

                    if (checkDraw()) {
                        scores.draws++;
                        updateScoreDisplay();
                        updateGameStatus("It's a draw!");
                        gameActive = false;
                        setTimeout(() => resetGame(), 2000);
                    } else {
                        updateGameStatus("Your turn");
                        currentPlayer = player1;
                        gameActive = true;
                    }
                }
            }, 500);
            return;
        }
        board[index] = ''; // Reset
    }

    // Strategic move: prefer center, then corners, then edges
    const strategicOrder = [4, 0, 2, 6, 8, 1, 3, 5, 7]; // Center, corners, edges
    for (let i = 0; i < strategicOrder.length; i++) {
        const index = strategicOrder[i];
        if (board[index] === '') {
            const cell = cells[index];
            setTimeout(() => {
                if (placeMarker(player2, cell)) {
                    board[index] = player2.marker;

                    if (checkDraw()) {
                        scores.draws++;
                        updateScoreDisplay();
                        updateGameStatus("It's a draw!");
                        gameActive = false;
                        setTimeout(() => resetGame(), 2000);
                    } else {
                        updateGameStatus("Your turn");
                        currentPlayer = player1;
                        gameActive = true;
                    }
                }
            }, 500);
            return;
        }
    }

    // Fallback to random if something goes wrong
    const randomCell = availableCells[Math.floor(Math.random() * availableCells.length)];
    setTimeout(() => {
        if (placeMarker(player2, randomCell)) {
            const index = parseInt(randomCell.dataset.index);
            board[index] = player2.marker;

            if (checkDraw()) {
                scores.draws++;
                updateScoreDisplay();
                updateGameStatus("It's a draw!");
                gameActive = false;
                setTimeout(() => resetGame(), 2000);
            } else {
                updateGameStatus("Your turn");
                currentPlayer = player1;
                gameActive = true;
            }
        }
    }, 500);
}

// Add click event listeners to each cell on the board. When a cell is clicked, it checks if the game is active and if it's the player's turn. If so, it attempts to place the player's marker in the cell. After placing the marker, it checks for a win or draw condition. If the player wins, it updates the score and game status accordingly. If it's a draw, it also updates the score and status. If neither condition is met, it switches to the computer's turn and calls the computerMove function.
const cells = document.querySelectorAll('.cell');
cells.forEach(cell => {
    cell.addEventListener('click', () => {
        if (!gameActive || currentPlayer !== player1) return;

        if (placeMarker(currentPlayer, cell)) {
            const board = gameBoard.getBoard();
            const index = parseInt(cell.dataset.index);
            board[index] = currentPlayer.marker;

            if (checkWin(currentPlayer)) {
                scores.player++;
                updateScoreDisplay();
                updateGameStatus("You win!");
                gameActive = false;
                setTimeout(() => resetGame(), 2000);
            } else if (checkDraw()) {
                scores.draws++;
                updateScoreDisplay();
                updateGameStatus("It's a draw!");
                gameActive = false;
                setTimeout(() => resetGame(), 2000);
            } else {
                updateGameStatus("Computer is thinking...");
                currentPlayer = player2;
                gameActive = false;
                computerMove();
            }
        }
    });
});

const resetButton = document.getElementById('reset-button');
resetButton.addEventListener('click', resetGame);

// Initialize the game
updateScoreDisplay();
updateGameStatus("Your turn");

// Reset the game state and clear the board
function resetGame() {
    const board = gameBoard.getBoard();
    for (let i = 0; i < board.length; i++) {
        // Clear the board array
        board[i] = '';
    }
    cells.forEach(cell => cell.innerHTML = '');
    currentPlayer = player1;
    gameActive = true;
    updateGameStatus("Your turn");
}

