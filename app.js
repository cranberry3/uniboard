const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Hello Student Dashboard!");
});

app.listen(3000, () => {
    console.log("Server running");
});