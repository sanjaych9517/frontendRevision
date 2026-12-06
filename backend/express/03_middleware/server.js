const express = require("express");
const app = express();

// app.use((req, res, next) => {
//   console.log("Method: ", req.method);
//   console.log("URL: ", req.url);

//   console.log(
//     "Time: ",
//     new Date().toLocaleString("en-IN", {
//       timeZone: "Asia/Kolkata",
//     }),
//   );
//   next();
// });

// app.get("/", (req, res) => {
//   res.send("Home Page");
// });

// ----------------------------------------------------- //

function logger(req, res, next) {
  console.log("Request received: ", req.url);

  next();
}
app.use(logger);

app.get("/", (req, res) => {
  res.send("Home Page");
});
app.get("/about", (req, res) => {
  res.send("About Page");
});

app.listen(3000, () => {
  console.log("server is listening on port 3000");
});
