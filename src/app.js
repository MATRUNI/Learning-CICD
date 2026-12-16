const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Hello from Node.js CI/CD!"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP"
    });
});

app.post("/product", (req, res) => {
    const data = req.body;
    res.status(201).json({message:"Product created",product:data});
});

// app.listen(4000, "localhost")

module.exports = app;
