const express = require("express");
const bodyParser = require("body-parser");

const app = express();
let users = []; // temporary storage

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Home route
app.get("/", (req, res) => {
    res.render("form");
});

// Form submit route
app.post("/submit", (req, res) => {
    const { username, email, age, password } = req.body;

    // Server-side validation
    if (!username || !email || !age || !password) {
        return res.send("All fields are required");
    }

    if (password.length < 8) {
        return res.send("Password must be at least 8 characters");
    }

    users.push({ username, email, age });

    res.render("result", { users });
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
