const { add, subtract } = require("../math.js"); // ./ means the current directory, ../ means the parent directory, so we are going to the parent directory and then looking for math.js

const result = () => {
  console.log("------------");
  console.log(add(50, 10)); //  console.log(add,subtract(50, 10)); Output : 40
  console.log("------------");
}

module.exports = {result}





