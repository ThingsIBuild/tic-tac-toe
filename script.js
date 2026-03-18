const board = document.getElementById("board");

let cells = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;

function renderBoard() {
  board.innerHTML = "";

  cells.forEach((cell, index) => {
    const btn = document.createElement("button");
    btn.classList.add("cell");
    btn.innerText = cell;

    btn.addEventListener("click", () => handleClick(index));

    board.appendChild(btn);
  });
}

function handleClick(index) {
  if (cells[index] !== "" || gameOver) return;

  cells[index] = currentPlayer;

  if (checkWinner()) {
    alert(`${currentPlayer} wins!`);
    gameOver = true;
  } else if (!cells.includes("")) {
    alert("Draw!");
    gameOver = true;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  renderBoard();
}

function checkWinner() {
  const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
  ];

  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return cells[a] && cells[a] === cells[b] && cells[b] === cells[c];
  });
}

renderBoard();