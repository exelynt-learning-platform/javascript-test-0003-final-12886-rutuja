const ROWS = 6;
function getAlternatingValue(row, col) {
  return (row + 1 + col) % 2;
}

for (let row = 0; row < ROWS; row++) {
  let line = "";
  for (let col = 0; col <= row; col++) {
    line += (col > 0 ? " " : "") + getAlternatingValue(row, col);
  }
  console.log(line);
}