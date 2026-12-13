const express = require("express");
const router = express.Router();

const authors = [
  { id: 1, name: "Geroge Orwell" },
  { id: 2, name: "Joseph Marpht" },
];

router.get("/authors", (req, res) => {
  res.json(authors);
});

router.post("/authors", (req, res) => {
  const newAuthor = {
    id: authors.length + 1,
    name: req.body.name,
  };
  authors.push(newAuthor);
  res.status(201).json(newAuthor);
});

router.get("/authors/:id", (req, res) => {
  const author = authors.find((a) => a.id === parseInt(req.params.id));
  if (!author) {
    return res.status(404).json({ message: "author not found" });
  }
  res.json(author);
});

module.exports = router;
