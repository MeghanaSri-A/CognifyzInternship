const express = require("express");
const bodyParser = require("body-parser");

const app = express();

// Temporary storage
let users = [];

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("form");
});

app.post("/submit", (req, res) => {
    const { username, email, age } = req.body;

    // Server-side validation
    if (!username || !email || !age) {
        return res.send("All fields are required!");
    }

    if (age < 18) {
        return res.send("Age must be 18 or above!");
    }

    // Store data temporarily
    users.push({ username, email, age });

    res.render("result", { name: username, users });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
