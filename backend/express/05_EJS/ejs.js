const express = require("express");
const app = express();

// EJS: Embeded JavaScript
// It is a template engine which allow you to generate html with js
// npm i ejs

// first we need to set engine to ejs
app.set("view engine", "ejs");

const employees = [
  {
    id: 101,
    name: "Aarav Sharma",
    role: "Software Engineer",
    department: "IT",
    salary: "₹8,50,000",
  },
  {
    id: 102,
    name: "Priya Verma",
    role: "HR Manager",
    department: "Human Resources",
    salary: "₹7,20,000",
  },
  {
    id: 103,
    name: "Rohan Gupta",
    role: "Data Analyst",
    department: "Analytics",
    salary: "₹6,80,000",
  },
  {
    id: 104,
    name: "Neha Singh",
    role: "UI/UX Designer",
    department: "Design",
    salary: "₹7,50,000",
  },
  {
    id: 105,
    name: "Vikram Patel",
    role: "Project Manager",
    department: "Operations",
    salary: "₹11,00,000",
  },
];

app.get("/", (req, res) => {
  res.render("employees", { employeeList: employees });
});

app.get("/user", (req, res) => {
  // this ejs file must be present in views folder
  // this render method is used to render html content
  res.render("index", {
    user: {
      name: "Sanjay Kumar",
      isAdmin: true,
    },
  });
});

// app.get("/user2", (req, res) => {
//   res.render("index", {
//     user: { name: "Alice", isAdmin: false },
//   });
// });

app.listen(3000, () => {
  console.log("server started");
});
