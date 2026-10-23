const inputContainer = document.querySelector(".input-container");
const inputField = document.querySelector(".input-container input");
const editButton = document.querySelector(".input-container button");

const BOARD_SIZE = 720;

let size = 16;

editButton.addEventListener("click", (e) => {
  e.preventDefault();

  const newSize = inputField.value;
  if (newSize > 100 || newSize < 2) {
    window.alert("INVALID SIZE (must be between 2 and 100)");
    return;
  }
  size = newSize || 16;

  initializeBoard();
});

function initializeBoard() {
  const boardContainer = createBoard();
  inputContainer.parentNode.insertBefore(
    boardContainer,
    inputContainer.nextSibling,
  );
  for (i = 0; i < size; i++) {
    for (j = 0; j < size; j++) {
      boardContainer.appendChild(generatePixel());
    }
  }
}

function generatePixel() {
  const pixel = document.createElement("div");

  pixel.style.width = BOARD_SIZE / size + "px";
  pixel.style.height = BOARD_SIZE / size + "px";
  pixel.style.backgroundColor = "white";

  pixel.addEventListener("mouseenter", (e) => {
    e.target.style.backgroundColor = "black";
  });

  return pixel;
}

function createBoard() {
  const oldBoard = document.querySelector(".board-container");
  oldBoard && document.body.removeChild(oldBoard);

  const newBoard = document.createElement("div");
  newBoard.classList.add("board-container");
  newBoard.style.width = BOARD_SIZE + "px";
  newBoard.style.height = BOARD_SIZE + "px";
  return newBoard;
}

initializeBoard();
