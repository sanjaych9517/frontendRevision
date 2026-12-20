const express = require("express");
const expressSession = require("express-session");

const app = express();

// As we know http protocol is stateless - each request is independent
// hence server can not remember if user is logged in or not.
// to persist data we have two ways, cookies and session
// cookies are stored in the client browser
// sensitive information are stored in server(session)
// express-session is a middleware used to create and manage session

const session = expressSession({
  secret: "mySecretKey",
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 60000,
  },
});
app.use(session);

app.get("/", (req, res) => {
  if (req.session.views) {
    req.session.views++;
    res.send(`You visited this page ${req.session.views} times`);
  } else {
    req.session.views = 1;
    res.send("Welcome, refresh to track visit");
  }
});

// Note: In website we use database to store session so that information can not be lost.
app.listen(3000, () => {
  console.log("server started");
});
