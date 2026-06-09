const express = require("express"); // use it to create a web server
const mongoose = require("mongoose"); // use it to connect to MongoDB
const app = express(); // create an instance of express
const port = 3000;
require("dotenv").config(); // use it to load environment variables from a .env file
const {add,subtract} = require("./helpers/math"); // import the add function from math.js

console.log(subtract(90, 12));

const {result} = require("./helpers/loggers/result")

console.log(result())

app.get("/", (req, res) => {
  // define a route for the root URL
  res.send(`This is your Main Page`); // send a response to the client
}); // closing route

app.get("/About", (req, res) => {
  // define a route for the root URL
  res.send(`This is your About Page`); // send a response to the client
}); // closing route

app.get("/Contact", (req, res) => {
  // define a route for the root URL
  res.send(`This is your Contact Page`); // send a response to the client
}); // closing route

app.get("/Home", (req, res) => {
  // define a route for the root URL
  res.send(`This is your Home Page`); // send a response to the client
}); // closing route

app.listen(port, () => {
  // start the server and listen on port 3000
  console.log(`Server is running on port ${port}`);
});

//WKOB5IqICJ07IhOy

const connectionString = process.env.CONNECT_STRING;

mongoose
  .connect(connectionString)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));
