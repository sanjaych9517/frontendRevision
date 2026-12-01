const express = require("express");
// we can get app object by calling express()
const app = express();

// app.get("/about", (req, res) => {
//   res.send(`
//         URL: ${req.url}
//         Method: ${req.method}
//         `);
// });

// req.params(single route parameter)
// app.get("/student/:name", (req, res) => {
//   const name = req.params.name;
//   res.type("text/plain").send("Student Name: " + name);
// });

// multiple params
// app.get("/student/:id/:name/:course", (req, res) => {
//   const name = req.params.name;
//   res.json(req.params);
// });

// query
// app.get("/employee", (req, res) => {
//   const name = req.query.name;
//   const dept = req.query.dept;
//   const salary = req.query.salary;

//   res.json({
//     name: name,
//     dept: dept,
//     salary: salary,
//   });
// });

// POST
// app.use(express.json());
// app.post("/student", (req, res) => {
//   const name = req.body.name;
//   const age = req.body.age;
//   const course = req.body.course;

//   res.json({
//     name: name,
//     age: age,
//     course: course,
//   });
// });

// app.get("/home", (req, res) => {
//   res.send("Welcome to Home Page");
// });

// res.json - JSON response
// app.get("/students", (req, res) => {
//   const students = [
//     { id: 101, name: "Alice" },
//     { id: 102, name: "John" },
//     { id: 103, name: "Bob" },
//   ];
//   res.json(students);
// });

// res.status()
// app.get("/student/:id", (req, res) => {
//   if (req.params.id === "101") {
//     res.status(200).send("Student Found");
//   } else {
//     res.status(404).send("Student not found");
//   }
// });

// app.get("/old-page", (req, res) => {
//   res.redirect("/new-page");
// });

app.get("/home", (req, res) => {
  res.send("Welcome to Home Page");
});
app.get("/login", (req, res) => {
  res.redirect("/home");
});

app.listen(3000, () => {
  console.log("server is listening on port 3000");
});
