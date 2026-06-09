//Looping

let height = 5;
let width = 10;

for (let row = 0; row < height; row++) {
  let line = "";
  for (let col = 0; col < width; col++) {
    if (row === 0 || row === height - 1 || col === 0 || col === width - 1) {
      line += "*";
    } else {
      line += " ";
    }
  }
  console.log(line);
}
