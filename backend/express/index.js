const express = require("express");
const expressSession = require("express-session");
const morgan = require("morgan");
const helmet = require("helmet");

const app = express();

const session = expressSession({
  secret: "mySecretKey",
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 60000,
  },
});
app.use(session);

// urlencoded method is used to parse html form submission
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// this method is used to print request received to the server
app.use(morgan("dev"));
// helmet is used for securing websites.
app.use(helmet());

const users = [
  { id: 1, username: "admin", role: "admin", password: "theAdmin" },
  { id: 2, username: "user2", role: "user2", password: "theUser2" },
  { id: 3, username: "user3", role: "user3", password: "theUser3" },
];

function isAuthenticated(req) {
  return req.session && req.session.userId;
}

app.get("/", (req, res) => {
  if (isAuthenticated(req)) {
    const user = users.find((user) => user.id === req.session.userId);
    res.render("home", {
      user,
    });
  } else {
    console.log("user does not exist");
    res.redirect("/login");
  }
});

app.get("/login", (req, res) => {
  res.render("login");
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (user) => user.username === username && user.password === password,
  );
  if (user) {
    req.session.userId = user.id;
    req.session.role = user.role;
    res.redirect("/");
  } else {
    res.render("login", {
      msg: "Invalid Credential",
    });
  }
});
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

app.get("/admin", (req, res) => {
  if (isAuthenticated(req)) {
    const user = users.find((user) => user.id === req.session.userId);
    res.render("admin");
  } else {
    res.status(403).send("access denied");
  }
});

app.listen(3000, () => {
  console.log("sarver started");
});
