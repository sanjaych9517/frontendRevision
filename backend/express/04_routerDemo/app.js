const express = require("express");
const app = express();
app.use(express.json());

const bookRouter = require("./routes/books");
const authorRouter = require("./routes/authors");

app.use("/api", bookRouter);
app.use("/api", authorRouter);

app.listen(3000, () => {
  console.log("Server started");
});
