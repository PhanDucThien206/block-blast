const boardSize = 10;
const board = document.getElementById("board");
const piecesDiv = document.getElementById("pieces");
const reloadButton = document.getElementById("reload-pieces"); // Nút reload

// Tạo bảng
const cells = [];
for (let i = 0; i < boardSize * boardSize; i++) {
  const div = document.createElement("div");
  div.classList.add("cell");
  div.dataset.index = i;
  board.appendChild(div);
  cells.push(div);
}

// Các khối có thể sinh ra
const pieceShapes = [
  [[1]],                         // ô đơn
  [[1, 1]],                      // thanh ngang 2
  [[1], [1]],                    // thanh dọc 2
  [[1, 1], [1, 1]],              // ô vuông 2x2
  [[1, 1, 1]],                   // thanh ngang 3
  [[1], [1], [1]],               // thanh dọc 3
  [[1, 1, 1, 1]],                // thanh ngang 4
  [[1], [1], [1], [1]],          // thanh dọc 4
  [[1, 1, 1], [0, 1, 0]],        // chữ T
  [[1, 1, 0], [0, 1, 1]],        // chữ Z
  [[0, 1, 1], [1, 1, 0]],        // chữ S
  [[1, 0], [1, 0], [1, 1]]       // chữ L
];

// Tạo các khối từ danh sách các khối
function createPiece(shape) {
  const piece = document.createElement("div");
  piece.classList.add("piece");
  piece.style.gridTemplateColumns = `repeat(${shape[0].length}, 60px)`; // Điều chỉnh kích thước ô
  shape.forEach(row => {
    row.forEach(val => {
      if (val) {
        const block = document.createElement("div");
        block.classList.add("block");
        piece.appendChild(block);
      } else {
        const empty = document.createElement("div");
        empty.style.width = "60px";
        empty.style.height = "60px";
        piece.appendChild(empty);
      }
    });
  });
  piece.draggable = true;
  piece.dataset.shape = JSON.stringify(shape);
  piecesDiv.appendChild(piece);
}

// Sinh ra 3 khối ngẫu nhiên
function loadPieces() {
  piecesDiv.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const shape = pieceShapes[Math.floor(Math.random() * pieceShapes.length)];
    createPiece(shape);
}
}
loadPieces();

// Xử lý sự kiện drag and drop
piecesDiv.addEventListener("dragstart", e => {
  if (e.target.classList.contains("piece")) {
    e.dataTransfer.setData("shape", e.target.dataset.shape);
    e.target.classList.add("dragging");
  }
});

piecesDiv.addEventListener("dragend", e => {
  e.target.classList.remove("dragging");
});

board.addEventListener("dragover", e => {
  e.preventDefault();
});

board.addEventListener("drop", e => {
  const index = e.target.dataset.index;
  if (!index) return;

  const shape = JSON.parse(e.dataTransfer.getData("shape"));
  const startRow = Math.floor(index / boardSize);
  const startCol = index % boardSize;

  // Đặt khối vào bảng
  let canPlace = true;
  shape.forEach((row, r) => {
    row.forEach((val, c) => {
      if (val) {
        const rowIndex = startRow + r;
        const colIndex = startCol + c;

        // Kiểm tra ô có hợp lệ hay không
        if (rowIndex >= boardSize || colIndex >= boardSize || board.children[rowIndex * boardSize + colIndex].classList.contains('occupied')) {
          canPlace = false;
        }
      }
    });
  });

  if (canPlace) {
    shape.forEach((row, r) => {
      row.forEach((val, c) => {
        if (val) {
          const rowIndex = startRow + r;
          const colIndex = startCol + c;
          const cell = board.children[rowIndex * boardSize + colIndex];
          cell.classList.add('occupied');
          const block = document.createElement('div');
          block.classList.add('block');
          cell.appendChild(block);
        }
      });
    });
  } else {
    console.log("Không thể đặt khối ở vị trí này.");
  }
});

// Reload khối mới
reloadButton.addEventListener("click", loadPieces);
