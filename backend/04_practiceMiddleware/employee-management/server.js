const express = require("express");
const app = express();

app.use(express.json());

let employees = [
  { id: 1, name: "Amit", role: "Developer", salary: 30000 },
  { id: 2, name: "Neha", role: "Tester", salary: 25000 },
];

// 1. Logger middleware
function logger(req, res, next) {
  console.log(req.method, req.url);
  next();
}

// 2. ID validation middleware
function checkId(req, res, next) {
  const id = Number(req.params.id);
  if (!id || id <= 0) {
    return res.status(400).json({ error: "Invalid ID" });
  }
  const emp = employees.find((e) => e.id === id);
  if (!emp) {
    return res.status(404).json({ error: "Employee not found" });
  }
  next();
}

// 3. Employee data validation middleware
function checkData(req, res, next) {
  const { name, role, salary } = req.body;
  if (!name || !role || !salary) {
    return res
      .status(400)
      .json({ error: "name, role, and salary are required" });
  }
  next();
}

// GET /employees (Logger)
app.get("/employees", logger, (req, res) => {
  res.status(200).json(employees);
});

// GET /employees/:id (ID validation)
app.get("/employees/:id", checkId, (req, res) => {
  const emp = employees.find((e) => e.id === Number(req.params.id));
  res.status(200).json(emp);
});

// POST /employees (Data validation)
app.post("/employees", checkData, (req, res) => {
  const newEmp = {
    id: employees.length + 1,
    name: req.body.name,
    role: req.body.role,
    salary: req.body.salary,
  };
  employees.push(newEmp);
  res.status(201).json(newEmp);
});

// PUT /employees/:id (ID + Data validation)
app.put("/employees/:id", checkId, checkData, (req, res) => {
  const emp = employees.find((e) => e.id === Number(req.params.id));
  emp.name = req.body.name;
  emp.role = req.body.role;
  emp.salary = req.body.salary;
  res.status(200).json(emp);
});

// DELETE /employees/:id (ID validation)
app.delete("/employees/:id", checkId, (req, res) => {
  employees = employees.filter((e) => e.id !== Number(req.params.id));
  res.status(200).json({ message: "Deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
