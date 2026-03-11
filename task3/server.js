const express = require("express");
const bodyParser = require("body-parser");

const app = express();
let users = [];

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("form");
});

app.post("/submit", (req, res) => {
    const { username, email, age } = req.body;

    if (!username || !email || !age) {
        return res.send("All fields are required");
    }

    users.push({ username, email, age });
    res.render("result", { users });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
