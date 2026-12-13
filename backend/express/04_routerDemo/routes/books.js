const express = require("express");
const router = express.Router();

const books = [
  { id: 1, name: "1984" },
  { id: 2, name: "The Great Gatsby" },
];

router.get("/books", (req, res) => {
  res.json(books);
});

router.post("/books", (req, res) => {
  const newBook = {
    id: books.length + 1,
    name: req.body.name,
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

router.get("/books/:id", (req, res) => {
  const book = books.find((a) => a.id === parseInt(req.params.id));
  if (!book) {
    return res.status(404).json({ message: "book not found" });
  }
  res.json(book);
});
// ************************ PUT ***************************************

router.put("/books/:id", (req, res) => {
  const book = books.find((a) => a.id === parseInt(req.params.id));

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (!req.body || !req.body.name) {
    return res.status(400).json({ message: "Name is required" });
  }

  book.name = req.body.name;
  res.json(book);
});

// **************************** delete***********************************
router.delete("/books/:id", (req, res) => {
  const bookIndex = books.findIndex((a) => a.id === parseInt(req.params.id));

  if (bookIndex === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const deletedBook = books.splice(bookIndex, 1);
  res.json(deletedBook[0]);
});


module.exports = router;
