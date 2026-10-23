const inputContainer = document.querySelector(".input-container");
const inputField = document.querySelector(".input-container input");
const editButton = document.querySelector(".input-container button");

const colorMode = document.querySelector("#color");
const opacityMode = document.querySelector("#opacity");

const BOARD_SIZE = 720;

let size = 16;

editButton.addEventListener("click", (e) => {
  e.preventDefault();

  const newSize = inputField.value;
  if (newSize && (newSize > 100 || newSize < 2)) {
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
  pixel.style.opacity = 0;

  pixel.addEventListener("mouseenter", (e) => {
    draw(e.target);
  });

  return pixel;
}

function draw(pixel) {
  const color = colorMode.checked ? generateRandomColor() : "black";
  pixel.style.opacity = opacityMode.checked
    ? Math.min(Number(pixel.style.opacity) + 0.1, 1)
    : 1;

  pixel.style.backgroundColor = color;
}

function generateRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r}, ${g}, ${b})`;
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
