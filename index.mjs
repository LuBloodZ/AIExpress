// ===== AI Express =====
// CST-336 Internet Programming 
// Lichen Cao
// 07/21/2026
import express from "express";
import fetch from "node-fetch";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const quotesList = require("inspirational-quotes/data/data.json");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

// 1. Overview (home)
app.get("/", (req, res) => {
    res.render("index");
});

// 2. Machine Learning
app.get("/machine-learning", (req, res) => {
    res.render("machine-learning");
});

// 3. Neural Networks
app.get("/neural-networks", (req, res) => {
    res.render("neural-networks");
});

// 4. Applications
app.get("/applications", (req, res) => {
    res.render("applications");
});

// 5. Inspirational quote - Node package (quote) + Web API (advice)
app.get("/data", async (req, res) => {
    // NODE PACKAGE: pick a random quote from the package's quote list
    // (each has text + from) - a fresh one every reload
    let randomIndex = Math.floor(Math.random() * quotesList.length);
    let quote = quotesList[randomIndex];

    // WEB API: fetch a random piece of advice
    let apiAdvice = "";
    try {
        let response = await fetch("https://api.adviceslip.com/advice");
        let data = await response.json();
        apiAdvice = data.slip.advice;
    } catch (error) {
        console.error(error);
        apiAdvice = "Could not load advice right now.";
    }

    res.render("data", { quote, apiAdvice });
});

app.listen(3000, () => {
    console.log("server started");
});