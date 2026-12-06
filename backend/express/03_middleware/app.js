const express = require("express");
const app = express();

// app.use((req, res, next) => {
//   console.log("Middleware executed");
//   next();
// });

// app.get("/", (req, res) => {
//   res.send("Welcome to home page");
// });

// ------------------------------------------- //
// app.use((req, res, next) => {
//   console.log("Middleware executed");
// });
// app.get("/", (req, res) => {
//   res.send("Welcome to home page");
// });
// // The browser keeps loading because middleware neither calls next() nor sends a response.
// // This is useful example to demonstrate the importance of next().
// --------------------------------------------------------------------------------- //
app.use((req, res, next) => {
  console.log("First Middleware");
  next();
});

app.use((req, res, next) => {
  console.log("Second Middleware");
  next();
});

app.use((req, res, next) => {
  console.log("Third Middleware");
  next();
});

app.get("/", (req, res) => {
  console.log("Route Handler");

  res.send("Welcome to Express.js");
});

app.listen(3000, () => {
  console.log("server is listening on port 3000");
});
