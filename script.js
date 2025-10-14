// --- Chess Piece SVG Assets ---
// These SVGs are now embedded as data URIs within this script.
// They follow a modernistic and futuristic design.

const pieceSVGs = {
    // White Pieces
    wP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M22.5 38c-3 0-5.5-2.5-5.5-5.5V23h11v9.5c0 3-2.5 5.5-5.5 5.5zM22.5 22c-1.5 0-2.5-1-2.5-2.5v-6c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5v6c0 1.5-1 2.5-2.5 2.5z" 
            fill="hsl(0, 0%, 95%)" stroke="hsl(195, 95%, 50%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`,
    wR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M12 38h21V29c0-2-1-3-3-3H15c-2 0-3 1-3 3v9zM15 26v-4h15v4H15zM15 22V11c0-2 1-3 3-3h9c2 0 3 1 3 3v11H15zM15 11h3V9h-3V11zM21 11h3V9h-3V11zM27 11h3V9h-3V11z" 
            fill="hsl(0, 0%, 95%)" stroke="hsl(195, 95%, 50%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`,
    wN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M11 38c0-3.5 2-6 5.5-6h11c3.5 0 5.5 2.5 5.5 6zM17 32l-3-6 4-3 0-6c0-2 1-3 3-3h2c2 0 3 1 3 3v6l4 3-3 6zM22 22l-2-2 2-2 2 2zM21 18h3v-3h-3z" 
            fill="hsl(0, 0%, 95%)" stroke="hsl(195, 95%, 50%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`,
    wB: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M22.5 38c-3 0-5.5-2.5-5.5-5.5V23h11v9.5c0 3-2.5 5.5-5.5 5.5zM22.5 23c-2 0-3-1-3-3V12c0-2 1-3 3-3s3 1 3 3v8c0 2-1 3-3 3zM22.5 12c-1 0-1.5-.5-1.5-1.5S21.5 9 22.5 9s1.5.5 1.5 1.5S23.5 12 22.5 12z" 
            fill="hsl(0, 0%, 95%)" stroke="hsl(195, 95%, 50%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`,
    wQ: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M22.5 38c-3 0-5.5-2.5-5.5-5.5V23h11v9.5c0 3-2.5 5.5-5.5 5.5zM22.5 23c-4 0-6-3-6-6v-6c0-3 2-6 6-6s6 3 6 6v6c0 3-2 6-6 6zM19.5 9c-1 0-1.5-.5-1.5-1.5s.5-1.5 1.5-1.5 1.5.5 1.5 1.5S20.5 9 19.5 9zM22.5 9c-1 0-1.5-.5-1.5-1.5s.5-1.5 1.5-1.5 1.5.5 1.5 1.5S23.5 9 22.5 9zM25.5 9c-1 0-1.5-.5-1.5-1.5s.5-1.5 1.5-1.5 1.5.5 1.5 1.5S26.5 9 25.5 9z" 
            fill="hsl(0, 0%, 95%)" stroke="hsl(195, 95%, 50%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`,
    wK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M22.5 38c-3 0-5.5-2.5-5.5-5.5V23h11v9.5c0 3-2.5 5.5-5.5 5.5zM22.5 23c-3 0-5-3-5-6v-6c0-3 2-6 5-6s5 3 5 6v6c0 3-2 6-5 6zM22.5 16v-6M19.5 13.5h6" 
            fill="hsl(0, 0%, 95%)" stroke="hsl(195, 95%, 50%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`,

    // Black Pieces (inverted colors)
    bP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M22.5 38c-3 0-5.5-2.5-5.5-5.5V23h11v9.5c0 3-2.5 5.5-5.5 5.5zM22.5 22c-1.5 0-2.5-1-2.5-2.5v-6c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5v6c0 1.5-1 2.5-2.5 2.5z" 
            fill="hsl(0, 0%, 15%)" stroke="hsl(0, 0%, 30%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`,
    bR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M12 38h21V29c0-2-1-3-3-3H15c-2 0-3 1-3 3v9zM15 26v-4h15v4H15zM15 22V11c0-2 1-3 3-3h9c2 0 3 1 3 3v11H15zM15 11h3V9h-3V11zM21 11h3V9h-3V11zM27 11h3V9h-3V11z" 
            fill="hsl(0, 0%, 15%)" stroke="hsl(0, 0%, 30%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`,
    bN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M11 38c0-3.5 2-6 5.5-6h11c3.5 0 5.5 2.5 5.5 6zM17 32l-3-6 4-3 0-6c0-2 1-3 3-3h2c2 0 3 1 3 3v6l4 3-3 6zM22 22l-2-2 2-2 2 2zM21 18h3v-3h-3z" 
            fill="hsl(0, 0%, 15%)" stroke="hsl(0, 0%, 30%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`,
    bB: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M22.5 38c-3 0-5.5-2.5-5.5-5.5V23h11v9.5c0 3-2.5 5.5-5.5 5.5zM22.5 23c-2 0-3-1-3-3V12c0-2 1-3 3-3s3 1 3 3v8c0 2-1 3-3 3zM22.5 12c-1 0-1.5-.5-1.5-1.5S21.5 9 22.5 9s1.5.5 1.5 1.5S23.5 12 22.5 12z" 
            fill="hsl(0, 0%, 15%)" stroke="hsl(0, 0%, 30%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`,
    bQ: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M22.5 38c-3 0-5.5-2.5-5.5-5.5V23h11v9.5c0 3-2.5 5.5-5.5 5.5zM22.5 23c-4 0-6-3-6-6v-6c0-3 2-6 6-6s6 3 6 6v6c0 3-2 6-6 6zM19.5 9c-1 0-1.5-.5-1.5-1.5s.5-1.5 1.5-1.5 1.5.5 1.5 1.5S20.5 9 19.5 9zM22.5 9c-1 0-1.5-.5-1.5-1.5s.5-1.5 1.5-1.5 1.5.5 1.5 1.5S23.5 9 22.5 9zM25.5 9c-1 0-1.5-.5-1.5-1.5s.5-1.5 1.5-1.5 1.5.5 1.5 1.5S26.5 9 25.5 9z" 
            fill="hsl(0, 0%, 15%)" stroke="hsl(0, 0%, 30%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`,
    bK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">
            <path d="M22.5 38c-3 0-5.5-2.5-5.5-5.5V23h11v9.5c0 3-2.5 5.5-5.5 5.5zM22.5 23c-3 0-5-3-5-6v-6c0-3 2-6 5-6s5 3 5 6v6c0 3-2 6-5 6zM22.5 16v-6M19.5 13.5h6" 
            fill="hsl(0, 0%, 15%)" stroke="hsl(0, 0%, 30%)" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`
};

// --- DOM Elements ---
// Top-level Game Selection
const gameTypeSelectionDiv = document.getElementById('game-type-selection');
const selectChessButton = document.getElementById('select-chess');
const selectTictactoeButton = document.getElementById('select-tictactoe');

// Theme Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
const sunIcon = themeToggleBtn.querySelector('.sun-icon');
const moonIcon = themeToggleBtn.querySelector('.moon-icon');


// Chess Elements
const chessElementsDiv = document.getElementById('chess-elements');
const chessModeSelectionDiv = document.getElementById('chess-mode-selection');
const chessModeVsAiButton = document.getElementById('chess-mode-vs-ai');
const chessModeVsPlayerButton = document.getElementById('chess-mode-vs-player');
const chessGameBoardContainer = document.getElementById('chess-game-board-container');
const chessboard = document.getElementById('chessboard');
const chessCurrentTurnDisplay = document.getElementById('chess-current-turn');
const chessGameStatusDisplay = document.getElementById('chess-game-status');
const chessResetButton = document.getElementById('chess-reset-button');
const promotionDialog = document.getElementById('promotion-dialog');
const promotionOptions = document.querySelector('.promotion-options');

// Tic-Tac-Toe Elements
const tictactoeElementsDiv = document.getElementById('tictactoe-elements');
const tictactoeModeSelectionDiv = document.getElementById('tictactoe-mode-selection');
const tictactoeModeVsAiButton = document.getElementById('tictactoe-mode-vs-ai');
const tictactoeModeVsPlayerButton = document.getElementById('tictactoe-mode-vs-player');
const tictactoeGameBoardContainer = document.getElementById('tictactoe-game-board-container');
const tictactoeBoardDiv = document.getElementById('tictactoe-board');
const tictactoeCurrentTurnDisplay = document.getElementById('tictactoe-current-turn');
const tictactoeGameStatusDisplay = document.getElementById('tictactoe-game-status');
const tictactoeResetButton = document.getElementById('tictactoe-reset-button');


// --- Global Game State Variables ---
let currentGameType = null; // 'chess' or 'tictactoe'

// Chess State
const chessBoard = []; // 8x8 array representing the chess board state
let chessSelectedSquare = null;
let chessCurrentPlayer = 'white'; // 'white' or 'black'
let chessWhiteKingPos = { row: 7, col: 4 };
let chessBlackKingPos = { row: 0, col: 4 };
let chessInCheck = false;
let chessPromotionPawn = null; // Stores the pawn awaiting promotion
let chessGameActive = true; // To stop game logic after checkmate/stalemate
let chessGameMode = null; // 'vs_ai' or 'vs_player'
const CHESS_AI_PLAYER_COLOR = 'black'; // AI will always play as black in chess
let chessSearchDepth = 3; // AI thinking depth. 3 is decent, 4 is slow.

const initialChessBoardState = [
    ['bR', 'bN', 'bB', 'bQ', 'bK', 'bB', 'bN', 'bR'],
    ['bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP'],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    ['wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP'],
    ['wR', 'wN', 'wB', 'wQ', 'wK', 'wB', 'wN', 'wR']
];

// Tic-Tac-Toe State
let tictactoeBoard = []; // 3x3 array
let tictactoeCurrentPlayer = 'X'; // 'X' or 'O'
let tictactoeGameActive = false;
let tictactoeGameMode = null; // 'vs_ai' or 'vs_player'
const TICTACTOE_AI_PLAYER = 'O'; // AI will always play as 'O' in Tic-Tac-Toe

// --- Theme Management ---
function applyThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light-theme') {
        document.body.classList.add('light-theme');
        // Icons are now handled purely by CSS `opacity` and `transform` for the `toggle-handle`
    } else {
        document.body.classList.remove('light-theme');
        // Icons are now handled purely by CSS `opacity` and `transform` for the `toggle-handle`
    }
}

function toggleTheme() {
    if (document.body.classList.contains('light-theme')) {
        document.body.classList.remove('light-theme');
        localStorage.setItem('theme', 'dark-theme');
    } else {
        document.body.classList.add('light-theme');
        localStorage.setItem('theme', 'light-theme');
    }
}

// --- Chess Helper Functions ---
function getChessPieceColor(piece) {
    if (!piece) return null;
    return piece[0] === 'w' ? 'white' : 'black';
}

function getChessPieceType(piece) {
    if (!piece) return null;
    return piece[1];
}

function updateChessTurnDisplay() {
    chessCurrentTurnDisplay.textContent = `${chessCurrentPlayer}'s Turn`;
    chessCurrentTurnDisplay.classList.remove('white-turn', 'black-turn');
    chessCurrentTurnDisplay.classList.add(`${chessCurrentPlayer}-turn`);
}

function updateChessGameStatus(message = '') {
    chessGameStatusDisplay.textContent = message;
}

function clearChessHighlights() {
    document.querySelectorAll('#chessboard .square').forEach(square => {
        square.classList.remove('selected', 'highlight-move', 'highlight-capture', 'in-check');
    });
}

function getChessKingPosition(color) {
    return color === 'white' ? chessWhiteKingPos : chessBlackKingPos;
}

function setChessKingPosition(color, row, col) {
    if (color === 'white') {
        chessWhiteKingPos = { row, col };
    } else {
        chessBlackKingPos = { row, col };
    }
}

function isChessValidSquare(row, col) {
    return row >= 0 && row < 8 && col >= 0 && col < 8;
}

// Helper for deep cloning board
function deepCloneChessBoard(boardArray) {
    return JSON.parse(JSON.stringify(boardArray));
}

function addChessSlidingMovesOnBoard(startRow, startCol, color, moves, directions, boardState) {
    directions.forEach(([dr, dc]) => {
        let newRow = startRow + dr;
        let newCol = startCol + dc;
        while (isChessValidSquare(newRow, newCol)) {
            const targetPiece = boardState[newRow][newCol];
            if (!targetPiece) {
                moves.push({ startR: startRow, startC: startCol, endR: newRow, endC: newCol });
            } else {
                if (getChessPieceColor(targetPiece) !== color) {
                    moves.push({ startR: startRow, startC: startCol, endR: newRow, endC: newCol }); // Can capture
                }
                break; // Blocked by own piece or captured opponent's piece
            }
            newRow += dr;
            newCol += dc;
        }
    });
}

// Generates all *possible* moves for a piece without checking king safety
function getPossibleChessMovesForPieceOnBoard(row, col, boardState, pieceColor) {
    const piece = boardState[row][col];
    if (!piece || getChessPieceColor(piece) !== pieceColor) return [];

    const moves = [];
    const type = getChessPieceType(piece);

    switch (type) {
        case 'P': // Pawn
            const direction = (pieceColor === 'white') ? -1 : 1;
            const startRowP = (pieceColor === 'white') ? 6 : 1;

            // Forward 1 square
            if (isChessValidSquare(row + direction, col) && !boardState[row + direction][col]) {
                moves.push({ startR: row, startC: col, endR: row + direction, endC: col });
            }
            // Forward 2 squares (from starting position)
            if (row === startRowP && !boardState[row + direction][col] && !boardState[row + 2 * direction][col]) {
                moves.push({ startR: row, startC: col, endR: row + 2 * direction, endC: col });
            }
            // Captures (diagonals)
            [col - 1, col + 1].forEach(targetCol => {
                if (isChessValidSquare(row + direction, targetCol)) {
                    const targetPiece = boardState[row + direction][targetCol];
                    if (targetPiece && getChessPieceColor(targetPiece) !== pieceColor) {
                        moves.push({ startR: row, startC: col, endR: row + direction, endC: targetCol });
                    }
                }
            });
            break;

        case 'R': // Rook
            addChessSlidingMovesOnBoard(row, col, pieceColor, moves, [
                [-1, 0], [1, 0], [0, -1], [0, 1]
            ], boardState);
            break;

        case 'N': // Knight
            const knightMoves = [
                [-2, -1], [-2, 1], [-1, -2], [-1, 2],
                [1, -2], [1, 2], [2, -1], [2, 1]
            ];
            knightMoves.forEach(([dr, dc]) => {
                const newRow = row + dr;
                const newCol = col + dc;
                if (isChessValidSquare(newRow, newCol)) {
                    const targetPiece = boardState[newRow][newCol];
                    if (!targetPiece || getChessPieceColor(targetPiece) !== pieceColor) {
                        moves.push({ startR: row, startC: col, endR: newRow, endC: newCol });
                    }
                }
            });
            break;

        case 'B': // Bishop
            addChessSlidingMovesOnBoard(row, col, pieceColor, moves, [
                [-1, -1], [-1, 1], [1, -1], [1, 1]
            ], boardState);
            break;

        case 'Q': // Queen
            addChessSlidingMovesOnBoard(row, col, pieceColor, moves, [
                [-1, 0], [1, 0], [0, -1], [0, 1], // Rook moves
                [-1, -1], [-1, 1], [1, -1], [1, 1]  // Bishop moves
            ], boardState);
            break;

        case 'K': // King
            const kingMoves = [
                [-1, -1], [-1, 0], [-1, 1],
                [0, -1],           [0, 1],
                [1, -1], [1, 0], [1, 1]
            ];
            kingMoves.forEach(([dr, dc]) => {
                const newRow = row + dr;
                const newCol = col + dc;
                if (isChessValidSquare(newRow, newCol)) {
                    const targetPiece = boardState[newRow][newCol];
                    if (!targetPiece || getChessPieceColor(targetPiece) !== pieceColor) {
                        moves.push({ startR: row, startC: col, endR: newRow, endC: newCol });
                    }
                }
            });
            break;
    }
    return moves;
}

// Function to find king's position on a given boardState
function getChessKingPositionOnBoard(color, boardState) {
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const piece = boardState[r][c];
            if (piece && getChessPieceType(piece) === 'K' && getChessPieceColor(piece) === color) {
                return { row: r, col: c };
            }
        }
    }
    return null; // Should not happen in a valid game
}

// Checks if a square is attacked by a given color on a given boardState
function isChessSquareAttackedOnBoard(attackerColor, targetRow, targetCol, boardState) {
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const piece = boardState[r][c];
            if (piece && getChessPieceColor(piece) === attackerColor) {
                // Get all possible moves for this piece (without checking for king safety yet)
                const possibleMoves = getPossibleChessMovesForPieceOnBoard(r, c, boardState, attackerColor);
                if (possibleMoves.some(move => move.endR === targetRow && move.endC === targetCol)) {
                    return true;
                }
            }
        }
    }
    return false;
}

// Checks if a king would be in check after a simulated move on a given boardState
function willChessKingBeInCheckOnBoard(kingColor, startR, startC, endR, endC, boardState) {
    const tempBoard = deepCloneChessBoard(boardState);
    const movedPiece = tempBoard[startR][startC];

    // Simulate move
    tempBoard[endR][endC] = movedPiece;
    tempBoard[startR][startC] = null;

    // If the king itself moved, update its position for the check
    let tempKingPos = getChessKingPositionOnBoard(kingColor, tempBoard);
    if (getChessPieceType(movedPiece) === 'K' && getChessPieceColor(movedPiece) === kingColor) {
        tempKingPos = { row: endR, col: endC };
    }

    return isChessSquareAttackedOnBoard(kingColor === 'white' ? 'black' : 'white', tempKingPos.row, tempKingPos.col, tempBoard);
}

// Checks if a king is currently in check on a given boardState
function isChessKingInCheckOnBoard(kingColor, boardState) {
    const kingPos = getChessKingPositionOnBoard(kingColor, boardState);
    if (!kingPos) return false; // King not found
    const opponentColor = kingColor === 'white' ? 'black' : 'white';
    return isChessSquareAttackedOnBoard(opponentColor, kingPos.row, kingPos.col, boardState);
}

// Generates all legal moves for a player on a given boardState (checking king safety)
function generateAllChessLegalMoves(boardState, playerColor) {
    const legalMoves = [];
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const piece = boardState[r][c];
            if (piece && getChessPieceColor(piece) === playerColor) {
                const possibleMoves = getPossibleChessMovesForPieceOnBoard(r, c, boardState, playerColor);
                possibleMoves.forEach(move => {
                    if (!willChessKingBeInCheckOnBoard(playerColor, move.startR, move.startC, move.endR, move.endC, boardState)) {
                        legalMoves.push(move);
                    }
                });
            }
        }
    }
    return legalMoves;
}

// Get legal moves for the human player (uses global 'chessBoard')
function getChessLegalMoves(row, col) {
    const piece = chessBoard[row][col];
    if (!piece || getChessPieceColor(piece) !== chessCurrentPlayer) return [];

    const moves = [];
    const color = getChessPieceColor(piece);
    const possibleMoves = getPossibleChessMovesForPieceOnBoard(row, col, chessBoard, color);

    possibleMoves.forEach(move => {
        if (!willChessKingBeInCheckOnBoard(color, move.startR, move.startC, move.endR, move.endC, chessBoard)) {
            moves.push({ row: move.endR, col: move.endC }); // Return just target square for UI highlighting
        }
    });
    return moves;
}

// Applies a move to a new (cloned) board state.
function makeChessMoveOnBoard(boardState, move) {
    const newBoard = deepCloneChessBoard(boardState);
    newBoard[move.endR][move.endC] = newBoard[move.startR][move.startC];
    newBoard[move.startR][move.startC] = null;
    return newBoard;
}

function checkChessKingInCheck() {
    // Clear 'in-check' from all squares first
    document.querySelectorAll('#chessboard .square').forEach(square => square.classList.remove('in-check'));

    const whiteKingCurrentPos = getChessKingPosition('white');
    const blackKingCurrentPos = getChessKingPosition('black');

    if (isChessKingInCheckOnBoard('white', chessBoard)) {
        document.querySelector(`#chessboard .square[data-row="${whiteKingCurrentPos.row}"][data-col="${whiteKingCurrentPos.col}"]`).classList.add('in-check');
        chessInCheck = true;
        updateChessGameStatus(`White's king is in check!`);
    } else if (isChessKingInCheckOnBoard('black', chessBoard)) {
        document.querySelector(`#chessboard .square[data-row="${blackKingCurrentPos.row}"][data-col="${blackKingCurrentPos.col}"]`).classList.add('in-check');
        chessInCheck = true;
        updateChessGameStatus(`Black's king is in check!`);
    } else {
        chessInCheck = false;
        // Don't clear status here if it was a checkmate message
        if (!chessGameStatusDisplay.textContent.includes('Checkmate') && !chessGameStatusDisplay.textContent.includes('Stalemate')) {
            updateChessGameStatus(''); // Clear status if not in check
        }
    }

    // After setting check status, check for checkmate/stalemate
    if (chessInCheck && isChessCheckmate(chessCurrentPlayer)) {
        updateChessGameStatus(`Checkmate! ${chessCurrentPlayer === 'white' ? 'Black' : 'White'} wins!`);
        endChessGame();
    } else if (!chessInCheck && isChessStalemate(chessCurrentPlayer)) {
        updateChessGameStatus('Stalemate! It\'s a draw!');
        endChessGame();
    }
}

function isChessCheckmate(kingColor) {
    if (!isChessKingInCheckOnBoard(kingColor, chessBoard)) return false; // Must be in check
    const legalMoves = generateAllChessLegalMoves(chessBoard, kingColor);
    return legalMoves.length === 0;
}

function isChessStalemate(playerColor) {
    if (isChessKingInCheckOnBoard(playerColor, chessBoard)) return false; // Cannot be stalemate if in check
    const legalMoves = generateAllChessLegalMoves(chessBoard, playerColor);
    return legalMoves.length === 0;
}


function makeChessMove(startR, startC, endR, endC) {
    const piece = chessBoard[startR][startC];
    const pieceType = getChessPieceType(piece);
    const pieceColor = getChessPieceColor(piece);

    // Update board state
    chessBoard[endR][endC] = piece;
    chessBoard[startR][startC] = null;

    // Update king position if the king moved
    if (pieceType === 'K') {
        setChessKingPosition(pieceColor, endR, endC);
    }

    // Render updates
    renderChessPiece(startR, startC); // Clear old square
    renderChessPiece(endR, endC);     // Render new square

    // Handle Pawn Promotion
    if (pieceType === 'P' && ((pieceColor === 'white' && endR === 0) || (pieceColor === 'black' && endR === 7))) {
        // AI promotion is handled in aiMakeChessMove, human player promotion here
        if (chessGameMode === 'vs_ai' && pieceColor === CHESS_AI_PLAYER_COLOR) {
            // This case should ideally not be reached if AI promotes internally
            console.error("AI pawn promotion reached human makeChessMove path unexpectedly.");
            chessBoard[endR][endC] = `${pieceColor[0]}Q`; // Default to Queen for safety
            renderChessPiece(endR, endC);
        } else {
            chessPromotionPawn = { row: endR, col: endC, color: pieceColor };
            showPromotionDialog();
            return; // Pause game flow for promotion
        }
    }

    switchChessTurn(); // Continue game
}

function switchChessTurn() {
    if (!chessGameActive) return;

    chessCurrentPlayer = (chessCurrentPlayer === 'white') ? 'black' : 'white';
    clearChessHighlights();
    chessSelectedSquare = null; // Deselect piece
    updateChessTurnDisplay();
    checkChessKingInCheck();

    if (chessGameActive && chessGameMode === 'vs_ai' && chessCurrentPlayer === CHESS_AI_PLAYER_COLOR) {
        setTimeout(aiMakeChessMove, 500); // Small delay for AI move
    }
}

function endChessGame() {
    chessGameActive = false;
    // Optionally, grey out the board or show a game over message prominently
}

// --- Chess Event Handlers ---
function handleChessSquareClick(event) {
    if (!chessGameActive || chessPromotionPawn) return; // Block clicks during promotion

    // If vs_ai mode and it's AI's turn, human cannot click
    if (chessGameMode === 'vs_ai' && chessCurrentPlayer === CHESS_AI_PLAYER_COLOR) return;

    const clickedSquare = event.currentTarget;
    const row = parseInt(clickedSquare.dataset.row);
    const col = parseInt(clickedSquare.dataset.col);
    const clickedPiece = chessBoard[row][col];
    const clickedPieceColor = getChessPieceColor(clickedPiece);

    if (chessSelectedSquare) {
        const selectedRow = parseInt(chessSelectedSquare.dataset.row);
        const selectedCol = parseInt(chessSelectedSquare.dataset.col);
        const pieceToMove = chessBoard[selectedRow][selectedCol];

        const legalMoves = getChessLegalMoves(selectedRow, selectedCol);
        const isLegalMove = legalMoves.some(move => move.row === row && move.col === col);

        if (isLegalMove) {
            makeChessMove(selectedRow, selectedCol, row, col);
        }
        clearChessHighlights();
        chessSelectedSquare = null;
    } else if (clickedPiece && clickedPieceColor === chessCurrentPlayer) {
        // Select a piece
        chessSelectedSquare = clickedSquare;
        chessSelectedSquare.classList.add('selected');

        const legalMoves = getChessLegalMoves(row, col);
        legalMoves.forEach(move => {
            const targetSquare = document.querySelector(`#chessboard .square[data-row="${move.row}"][data-col="${move.col}"]`);
            if (chessBoard[move.row][move.col]) {
                targetSquare.classList.add('highlight-capture');
            } else {
                targetSquare.classList.add('highlight-move');
            }
        });
    }
}

function showPromotionDialog() {
    promotionDialog.classList.remove('hidden');
    const colorPrefix = chessPromotionPawn.color[0];
    promotionOptions.innerHTML = `
        <img src="data:image/svg+xml;utf8,${encodeURIComponent(pieceSVGs[colorPrefix + 'Q'])}" alt="Queen" data-piece="Q" class="promotion-piece">
        <img src="data:image/svg+xml;utf8,${encodeURIComponent(pieceSVGs[colorPrefix + 'R'])}" alt="Rook" data-piece="R" class="promotion-piece">
        <img src="data:image/svg+xml;utf8,${encodeURIComponent(pieceSVGs[colorPrefix + 'B'])}" alt="Bishop" data-piece="B" class="promotion-piece">
        <img src="data:image/svg+xml;utf8,${encodeURIComponent(pieceSVGs[colorPrefix + 'N'])}" alt="Knight" data-piece="N" class="promotion-piece">
    `;
    document.querySelectorAll('.promotion-piece').forEach(img => {
        img.addEventListener('click', handlePromotionChoice);
    });
}

function handlePromotionChoice(event) {
    const chosenPieceType = event.target.dataset.piece;
    const { row, col, color } = chessPromotionPawn;

    chessBoard[row][col] = `${color[0]}${chosenPieceType}`;
    renderChessPiece(row, col);

    promotionDialog.classList.add('hidden');
    chessPromotionPawn = null; // Clear promotion state

    switchChessTurn(); // Continue game
}

// --- Chess AI Core Logic ---

const pieceValues = { 'P': 100, 'N': 320, 'B': 330, 'R': 500, 'Q': 900, 'K': 20000 };

function evaluateChessBoard(boardState) {
    let score = 0;
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const piece = boardState[r][c];
            if (piece) {
                const color = getChessPieceColor(piece);
                const type = getChessPieceType(piece);
                const value = pieceValues[type];
                // Simple piece value sum
                score += (color === 'white' ? value : -value);

                // Add some positional bonuses (simplified)
                if (type === 'P') {
                    if (color === 'white') score += (6 - r); // Pawns advancing
                    else score -= r; // Pawns advancing (for black)
                } else if (type === 'N' || type === 'B') {
                    // Center control bonus
                    if ((r >= 2 && r <= 5) && (c >= 2 && c <= 5)) {
                        score += (color === 'white' ? 5 : -5);
                    }
                }
            }
        }
    }

    // Checkmate/Stalemate evaluation (important for terminal nodes)
    const whiteMoves = generateAllChessLegalMoves(boardState, 'white');
    const blackMoves = generateAllChessLegalMoves(boardState, 'black');

    if (whiteMoves.length === 0) {
        if (isChessKingInCheckOnBoard('white', boardState)) {
            score = -Infinity; // White is checkmated (worst for white, best for black AI)
        } else {
            score = 0; // Stalemate - Draw
        }
    } else if (blackMoves.length === 0) {
        if (isChessKingInCheckOnBoard('black', boardState)) {
            score = Infinity; // Black is checkmated (best for white, worst for black AI)
        } else {
            score = 0; // Stalemate - Draw
        }
    }

    return score; // Positive is good for white, negative for black
}

function minimaxChess(boardState, depth, isMaximizingPlayer, alpha, beta) {
    if (depth === 0) {
        return evaluateChessBoard(boardState);
    }

    const currentPlayerInSearch = isMaximizingPlayer ? 'white' : 'black';
    const legalMoves = generateAllChessLegalMoves(boardState, currentPlayerInSearch);

    // If no legal moves, it's either checkmate or stalemate
    if (legalMoves.length === 0) {
        if (isChessKingInCheckOnBoard(currentPlayerInSearch, boardState)) {
            return isMaximizingPlayer ? -Infinity : Infinity; // Checkmate for current player
        } else {
            return 0; // Stalemate
        }
    }

    if (isMaximizingPlayer) { // White's turn in search (tries to maximize score)
        let maxEval = -Infinity;
        for (const move of legalMoves) {
            const newBoard = makeChessMoveOnBoard(boardState, move);
            const evaluation = minimaxChess(newBoard, depth - 1, false, alpha, beta);
            maxEval = Math.max(maxEval, evaluation);
            alpha = Math.max(alpha, evaluation);
            if (beta <= alpha) break; // Alpha-beta pruning
        }
        return maxEval;
    } else { // Black's turn in search (tries to minimize score)
        let minEval = Infinity;
        for (const move of legalMoves) {
            const newBoard = makeChessMoveOnBoard(boardState, move);
            const evaluation = minimaxChess(newBoard, depth - 1, true, alpha, beta);
            minEval = Math.min(minEval, evaluation);
            beta = Math.min(beta, evaluation);
            if (beta <= alpha) break; // Alpha-beta pruning
        }
        return minEval;
    }
}

async function aiMakeChessMove() {
    updateChessGameStatus('AI is thinking...');
    await new Promise(resolve => setTimeout(resolve, 500)); // Visual thinking delay

    let bestMove = null;
    let bestEval = Infinity; // AI (black) wants to minimize white's score, so we initialize with a high value

    const legalMoves = generateAllChessLegalMoves(chessBoard, CHESS_AI_PLAYER_COLOR);

    if (legalMoves.length === 0) {
        if (isChessKingInCheckOnBoard(CHESS_AI_PLAYER_COLOR, chessBoard)) {
            updateChessGameStatus('Checkmate! White wins!');
        } else {
            updateChessGameStatus('Stalemate! It\'s a draw!');
        }
        endChessGame();
        return;
    }

    for (const move of legalMoves) {
        const newBoard = makeChessMoveOnBoard(chessBoard, move);
        // Call minimaxChess with `isMaximizingPlayer = true` because it's now White's hypothetical turn
        const evaluation = minimaxChess(newBoard, chessSearchDepth - 1, true, -Infinity, Infinity);
        
        if (evaluation < bestEval) {
            bestEval = evaluation;
            bestMove = move;
        }
    }

    if (bestMove) {
        // Handle AI pawn promotion if it reaches the end row
        const piece = chessBoard[bestMove.startR][bestMove.startC];
        const pieceType = getChessPieceType(piece);
        if (pieceType === 'P' && bestMove.endR === 7) { // Black pawn reaches row 7
            chessBoard[bestMove.endR][bestMove.endC] = `${CHESS_AI_PLAYER_COLOR[0]}Q`; // AI always promotes to Queen
            chessBoard[bestMove.startR][bestMove.startC] = null;
            renderChessPiece(bestMove.startR, bestMove.startC);
            renderChessPiece(bestMove.endR, bestMove.endC);
            switchChessTurn(); // Promotion completed, switch turn manually
        } else {
            makeChessMove(bestMove.startR, bestMove.startC, bestMove.endR, bestMove.endC); // Regular move, `makeChessMove` handles `switchChessTurn`
        }
    } else {
        // This case should be covered by the legalMoves.length === 0 check above,
        // but as a fallback, if no best move found.
        updateChessGameStatus('AI could not find a move. Game error or stalemate.');
        endChessGame();
    }
}

// --- Chess Board Generation and Rendering ---
function createChessBoard() {
    chessboard.innerHTML = ''; // Clear existing board
    for (let r = 0; r < 8; r++) {
        chessBoard[r] = [];
        for (let c = 0; c < 8; c++) {
            const square = document.createElement('div');
            square.classList.add('square', ((r + c) % 2 === 0) ? 'light' : 'dark');
            square.dataset.row = r;
            square.dataset.col = c;
            square.addEventListener('click', handleChessSquareClick);
            chessboard.appendChild(square);
            chessBoard[r][c] = null; // Initialize board state
        }
    }
}

function setupChessPieces(initialState) {
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            chessBoard[r][c] = initialState[r][c];
            renderChessPiece(r, c);
        }
    }
    chessWhiteKingPos = { row: 7, col: 4 }; // Reset king positions for new game
    chessBlackKingPos = { row: 0, col: 4 };
    chessInCheck = false;
    chessCurrentPlayer = 'white'; // Always start with white
    chessGameActive = true;
    updateChessTurnDisplay();
    updateChessGameStatus();
    checkChessKingInCheck();
}

function renderChessPiece(row, col) {
    const square = document.querySelector(`#chessboard .square[data-row="${row}"][data-col="${col}"]`);
    square.innerHTML = ''; // Clear previous piece image

    const piece = chessBoard[row][col];
    if (piece) {
        const img = document.createElement('img');
        img.src = `data:image/svg+xml;utf8,${encodeURIComponent(pieceSVGs[piece])}`;
        img.alt = piece;
        square.appendChild(img);
    }
}

// --- Tic-Tac-Toe Logic ---

function createTicTacToeBoard() {
    tictactoeBoardDiv.innerHTML = '';
    tictactoeBoard = Array(3).fill(null).map(() => Array(3).fill(null));

    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const square = document.createElement('div');
            square.classList.add('tictactoe-square');
            square.dataset.row = r;
            square.dataset.col = c;
            square.addEventListener('click', handleTicTacToeSquareClick);
            tictactoeBoardDiv.appendChild(square);
        }
    }
}

function renderTicTacToeBoard() {
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const square = document.querySelector(`#tictactoe-board .tictactoe-square[data-row="${r}"][data-col="${c}"]`);
            square.textContent = tictactoeBoard[r][c] || '';
            square.classList.remove('player-X', 'player-O');
            if (tictactoeBoard[r][c]) {
                square.classList.add(`player-${tictactoeBoard[r][c]}`);
            }
        }
    }
}

function updateTicTacToeTurnDisplay() {
    tictactoeCurrentTurnDisplay.textContent = `Player ${tictactoeCurrentPlayer}'s Turn`;
    tictactoeCurrentTurnDisplay.classList.remove('player-X-turn', 'player-O-turn');
    tictactoeCurrentTurnDisplay.classList.add(`player-${tictactoeCurrentPlayer}-turn`);
}

function updateTicTacToeGameStatus(message = '') {
    tictactoeGameStatusDisplay.textContent = message;
}

function handleTicTacToeSquareClick(event) {
    if (!tictactoeGameActive) return;

    // If vs_ai mode and it's AI's turn, human cannot click
    if (tictactoeGameMode === 'vs_ai' && tictactoeCurrentPlayer === TICTACTOE_AI_PLAYER) return;

    const row = parseInt(event.currentTarget.dataset.row);
    const col = parseInt(event.currentTarget.dataset.col);

    if (tictactoeBoard[row][col] === null) {
        tictactoeBoard[row][col] = tictactoeCurrentPlayer;
        renderTicTacToeBoard();

        if (checkTicTacToeWin(tictactoeBoard, tictactoeCurrentPlayer)) {
            updateTicTacToeGameStatus(`Player ${tictactoeCurrentPlayer} wins!`);
            tictactoeGameActive = false;
        } else if (checkTicTacToeDraw(tictactoeBoard)) {
            updateTicTacToeGameStatus('It\'s a Draw!');
            tictactoeGameActive = false;
        } else {
            switchTicTacToeTurn();
        }
    }
}

function switchTicTacToeTurn() {
    if (!tictactoeGameActive) return;

    tictactoeCurrentPlayer = (tictactoeCurrentPlayer === 'X') ? 'O' : 'X';
    updateTicTacToeTurnDisplay();

    if (tictactoeGameMode === 'vs_ai' && tictactoeCurrentPlayer === TICTACTOE_AI_PLAYER) {
        setTimeout(ticTacToeAITurn, 500);
    }
}

function checkTicTacToeWin(boardState, player) {
    const winConditions = [
        // Rows
        [[0, 0], [0, 1], [0, 2]],
        [[1, 0], [1, 1], [1, 2]],
        [[2, 0], [2, 1], [2, 2]],
        // Columns
        [[0, 0], [1, 0], [2, 0]],
        [[0, 1], [1, 1], [2, 1]],
        [[0, 2], [1, 2], [2, 2]],
        // Diagonals
        [[0, 0], [1, 1], [2, 2]],
        [[0, 2], [1, 1], [2, 0]]
    ];

    return winConditions.some(condition => {
        return condition.every(([r, c]) => boardState[r][c] === player);
    });
}

function checkTicTacToeDraw(boardState) {
    return !checkTicTacToeWin(boardState, 'X') &&
           !checkTicTacToeWin(boardState, 'O') &&
           boardState.flat().every(cell => cell !== null);
}

// Tic-Tac-Toe AI (Minimax)
function ticTacToeAITurn() {
    updateTicTacToeGameStatus('AI is thinking...');
    // Simple delay for AI
    setTimeout(() => {
        if (!tictactoeGameActive) return;

        const bestMove = ticTacToeFindBestMove(tictactoeBoard, TICTACTOE_AI_PLAYER);

        if (bestMove.row !== -1 && bestMove.col !== -1) {
            tictactoeBoard[bestMove.row][bestMove.col] = TICTACTOE_AI_PLAYER;
            renderTicTacToeBoard();

            if (checkTicTacToeWin(tictactoeBoard, TICTACTOE_AI_PLAYER)) {
                updateTicTacToeGameStatus(`Player ${TICTACTOE_AI_PLAYER} wins!`);
                tictactoeGameActive = false;
            } else if (checkTicTacToeDraw(tictactoeBoard)) {
                updateTicTacToeGameStatus('It\'s a Draw!');
                tictactoeGameActive = false;
            } else {
                switchTicTacToeTurn();
            }
        }
    }, 500);
}

function ticTacToeFindBestMove(boardState, player) {
    let bestMove = { row: -1, col: -1 };
    let bestVal = (player === TICTACTOE_AI_PLAYER) ? -Infinity : Infinity;

    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            if (boardState[r][c] === null) {
                boardState[r][c] = player; // Make the move

                let moveVal = ticTacToeMinimax(boardState, 0, (player === TICTACTOE_AI_PLAYER) ? false : true);

                boardState[r][c] = null; // Undo the move

                if (player === TICTACTOE_AI_PLAYER) {
                    if (moveVal > bestVal) {
                        bestVal = moveVal;
                        bestMove = { row: r, col: c };
                    }
                } else { // Opponent (human 'X') trying to minimize AI's score
                    if (moveVal < bestVal) {
                        bestVal = moveVal;
                        bestMove = { row: r, col: c };
                    }
                }
            }
        }
    }
    return bestMove;
}

function ticTacToeMinimax(boardState, depth, isMaximizingPlayer) {
    if (checkTicTacToeWin(boardState, 'X')) return -10 + depth; // X wins (bad for AI)
    if (checkTicTacToeWin(boardState, 'O')) return 10 - depth; // O wins (good for AI)
    if (checkTicTacToeDraw(boardState)) return 0; // Draw

    if (isMaximizingPlayer) { // AI's turn ('O')
        let best = -Infinity;
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                if (boardState[r][c] === null) {
                    boardState[r][c] = TICTACTOE_AI_PLAYER;
                    best = Math.max(best, ticTacToeMinimax(boardState, depth + 1, false));
                    boardState[r][c] = null;
                }
            }
        }
        return best;
    } else { // Human's turn ('X')
        let best = Infinity;
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                if (boardState[r][c] === null) {
                    boardState[r][c] = 'X';
                    best = Math.min(best, ticTacToeMinimax(boardState, depth + 1, true));
                    boardState[r][c] = null;
                }
            }
        }
        return best;
    }
}

function resetTicTacToeGame() {
    tictactoeBoard = Array(3).fill(null).map(() => Array(3).fill(null));
    tictactoeCurrentPlayer = 'X';
    tictactoeGameActive = true;
    renderTicTacToeBoard();
    updateTicTacToeTurnDisplay();
    updateTicTacToeGameStatus('');

    if (tictactoeGameMode === 'vs_ai' && tictactoeCurrentPlayer === TICTACTOE_AI_PLAYER) {
        setTimeout(ticTacToeAITurn, 500);
    }
}


// --- Game Flow Management ---

function showGameTypeSelection() {
    // Hide all game-specific elements
    chessElementsDiv.classList.add('hidden');
    tictactoeElementsDiv.classList.add('hidden');

    // Show top-level game selection
    gameTypeSelectionDiv.classList.remove('hidden');

    // Reset current game type and clear any active game state
    currentGameType = null;
    chessGameActive = false;
    tictactoeGameActive = false;

    // Clear any messages
    updateChessGameStatus('');
    updateTicTacToeGameStatus('');
    
    // Ensure sub-menus are hidden
    chessModeSelectionDiv.classList.add('hidden');
    chessGameBoardContainer.classList.add('hidden');
    tictactoeModeSelectionDiv.classList.add('hidden');
    tictactoeGameBoardContainer.classList.add('hidden');

    // Clear chess highlights and selected square
    clearChessHighlights();
    chessSelectedSquare = null;
    chessPromotionPawn = null;
    promotionDialog.classList.add('hidden');
}

function showChessModeSelection() {
    gameTypeSelectionDiv.classList.add('hidden');
    chessElementsDiv.classList.remove('hidden');
    chessModeSelectionDiv.classList.remove('hidden');
    chessGameBoardContainer.classList.add('hidden');
    tictactoeElementsDiv.classList.add('hidden'); // Ensure TTT is hidden
}

function showTicTacToeModeSelection() {
    gameTypeSelectionDiv.classList.add('hidden');
    tictactoeElementsDiv.classList.remove('hidden');
    tictactoeModeSelectionDiv.classList.remove('hidden');
    tictactoeGameBoardContainer.classList.add('hidden');
    chessElementsDiv.classList.add('hidden'); // Ensure Chess is hidden
}

function startSelectedGame(type, mode) {
    currentGameType = type;
    if (type === 'chess') {
        initChess(mode);
    } else if (type === 'tictactoe') {
        initTicTacToe(mode);
    }
}

function initChess(mode) {
    chessGameMode = mode;
    chessModeSelectionDiv.classList.add('hidden');
    chessGameBoardContainer.classList.remove('hidden');
    
    // Clear any previous TTT state
    tictactoeGameActive = false;

    createChessBoard();
    setupChessPieces(initialChessBoardState);

    if (chessGameActive && chessGameMode === 'vs_ai' && chessCurrentPlayer === CHESS_AI_PLAYER_COLOR) {
        setTimeout(aiMakeChessMove, 500);
    }
}

function initTicTacToe(mode) {
    tictactoeGameMode = mode;
    tictactoeModeSelectionDiv.classList.add('hidden');
    tictactoeGameBoardContainer.classList.remove('hidden');

    // Clear any previous Chess state
    chessGameActive = false;
    clearChessHighlights();
    chessSelectedSquare = null;
    chessPromotionPawn = null;
    promotionDialog.classList.add('hidden');

    createTicTacToeBoard();
    resetTicTacToeGame(); // Sets initial state for TTT

    if (tictactoeGameActive && tictactoeGameMode === 'vs_ai' && tictactoeCurrentPlayer === TICTACTOE_AI_PLAYER) {
        setTimeout(ticTacToeAITurn, 500);
    }
}

// --- Initialize Game ---
document.addEventListener('DOMContentLoaded', () => {
    applyThemePreference(); // Apply theme on load

    // Initial display
    showGameTypeSelection();

    // Event listeners for game type selection
    selectChessButton.addEventListener('click', () => showChessModeSelection());
    selectTictactoeButton.addEventListener('click', () => showTicTacToeModeSelection());

    // Chess Mode Selection
    chessModeVsAiButton.addEventListener('click', () => startSelectedGame('chess', 'vs_ai'));
    chessModeVsPlayerButton.addEventListener('click', () => startSelectedGame('chess', 'vs_player'));
    chessResetButton.addEventListener('click', showGameTypeSelection); // Go back to game type selection

    // Tic-Tac-Toe Mode Selection
    tictactoeModeVsAiButton.addEventListener('click', () => startSelectedGame('tictactoe', 'vs_ai'));
    tictactoeModeVsPlayerButton.addEventListener('click', () => startSelectedGame('tictactoe', 'vs_player'));
    tictactoeResetButton.addEventListener('click', showGameTypeSelection); // Go back to game type selection

    // Theme Toggle Listener
    themeToggleBtn.addEventListener('click', toggleTheme);
});