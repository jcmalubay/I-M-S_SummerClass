const express = require("express"); // use it to create a web server
const app = express(); // create an instance of express

app.get("/", (req, res) => {
  let c = "Joyce Malubay";
  res.send(`My Full Name is: ${c}`); // send a response to the client with the value of c
}); // define a route for the root URL

app.get("/joyce", (req, res) => {
  let j = 5;
  let m = 10;
  let cadiz = j + m;
  res.send(`The value of cadiz is: ${cadiz}`);
}); // define a route for the root URL

app.get("/cadiz", (req, res) => {
  let j = "John";
  let m = "Vee";

  if (j === m) {
    res.send(`Strictly compared: ${j} and ${m} are equal`);
  } else {
    res.send(`Strictly compared: ${j} and ${m} are NOT equal`);
  }
});

app.get("/malubay", (req, res) => {
  let a = 1;
  let result = "";
  while (a <= 12) {
    result += `${a}`;
    a += 2;
  }
  res.send(result);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
}); // start the server and listen on port 3000

const connectionString =
  "mongodb+srv://joycemalubay_db_user:<rO1beSBZk990CFjy>@cluster0.gqseuqv.mongodb.net/?appName=Cluster0";

/* nodemon is used for automatically restarting the server when changes are made to the code. 
It is a development tool that helps improve productivity by eliminating the need to manually 
stop and start the server after every change. */
