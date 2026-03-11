const express = require("express");
const bodyParser = require("body-parser");

const app = express();

// Set EJS
app.set("view engine", "ejs");

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Home page
app.get("/", (req, res) => {
    res.render("form");
});

// Form submission
app.post("/submit", (req, res) => {
    const username = req.body.username;
    res.render("result", { name: username });
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
