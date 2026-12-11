const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const flipToggleBtn = document.getElementById("flipToggle");
const resetBtn = document.getElementById("resetBtn");

const SYMBOLS = {
  wK: "♔", wQ: "♕", wR: "♖", wB: "♗", wN: "♘", wP: "♙",
  bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟"
};

let board = [];
let turn = "w";
let selected = null;
let autoFlip = true;
const cells = []; // Reused 64 squares for minimal RAM

function initBoard() {
  board = [
    ["bR", "bN", "bB", "bQ", "bK", "bB", "bN", "bR"],
    ["bP", "bP", "bP", "bP", "bP", "bP", "bP", "bP"],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    ["wP", "wP", "wP", "wP", "wP", "wP", "wP", "wP"],
    ["wR", "wN", "wB", "wQ", "wK", "wB", "wN", "wR"]
  ];
  turn = "w";
  selected = null;
  render();
}

function buildGridOnce() {
  for (let r = 0; r < 8; r++) {
    cells[r] = [];
    for (let c = 0; c < 8; c++) {
      const sq = document.createElement("div");
      sq.className = "square " + ((r + c) % 2 === 0 ? "light" : "dark");
      sq.addEventListener("click", () => handleSquareClick(r, c));
      boardEl.appendChild(sq);
      cells[r][c] = sq;
    }
  }
}

function handleSquareClick(r, c) {
  const clickedPiece = board[r][c];

  if (clickedPiece && clickedPiece[0] === turn) {
    selected = { r, c };
    render();
    return;
  }

  if (selected) {
    board[r][c] = board[selected.r][selected.c];
    board[selected.r][selected.c] = null;
    selected = null;
    turn = turn === "w" ? "b" : "w";
    render();
  }
}

function render() {
  statusEl.textContent = turn === "w" ? "White's Turn" : "Black's Turn";
  boardEl.classList.toggle("flipped", autoFlip && turn === "b");

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = cells[r][c];
      const piece = board[r][c];
      sq.textContent = piece ? SYMBOLS[piece] : "";
      sq.classList.toggle("selected", selected && selected.r === r && selected.c === c);
      sq.classList.toggle("white-piece", Boolean(piece && piece[0] === "w"));
      sq.classList.toggle("black-piece", Boolean(piece && piece[0] === "b"));
    }
  }
}

flipToggleBtn.addEventListener("click", () => {
  autoFlip = !autoFlip;
  flipToggleBtn.textContent = `Auto-Flip: ${autoFlip ? "ON" : "OFF"}`;
  render();
});

resetBtn.addEventListener("click", initBoard);

buildGridOnce();
initBoard();
