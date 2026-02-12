const express = require("express");

const app = express();
app.use(express.json());
// app.use(logger);

app.get("/", (req, res) => {
    res.send("Hello World!");
    res.end();
});

app.get("/something", (req, res) => {
    res.send("Welcome to something!");
});

app.post("/", (req, res) => {
    res.send("Hello World!");
    res.end();
});

app.post("/change", (req, res) => {
    res.send("Welcome to something!");
    res.send();
});

app.post("/loading", (req, res) => {
    const payload = req.body;
    const result ={
        cookedRice: payload.rice + 1,
    }
    console.log(payload);
    res.send(payload);

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});