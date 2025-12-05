// Require the dotenv package so we can read enviroment variables
const dotenv = require("dotenv");
dotenv.config();  // Loads the environment variables from .env file

// Loading Express
const express = require('express');

// Require mongoose package so that we can use it to connect to our database
const mongoose = require("mongoose");

const app = express();

// Connect to MongoDB using the connection string in the .env file
mongoose.connect(process.env.MONGODB_URI);

// Log connection status to terminal on start
mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

// Import the Bird model
const Bird = require("./models/Bird.js");

// Middleware to parse incoming request bodies
app.use(express.urlencoded({ extended: false }));

// BUILD THE ROUTES

// GET / (Landing page route)
app.get("/", async (req, res) => {
    res.render("index.ejs");
});

// GET /birds/new
app.get("/birds/new", (req, res) => {
    res.render("birds/new.ejs");
});

// GET /birds/:birdId
app.get("/birds/:birdId", async (req, res) => {
    const foundBird = await Bird.findById(req.params.birdId);
    res.render("birds/show.ejs", { bird: foundBird });
});


// POST /birds
app.post("/birds", async (req, res) => {
    if (req.body.canFly === "on") {
        req.body.canFly = true;
    } else {
        req.body.canFly = false;
    }
    await Bird.create(req.body);
    res.redirect("/birds");  // redirect to index fruits
});

// GET /birds
app.get("/birds", async (req, res) => {
    const allBirds = await Bird.find();
    res.render("birds/index.ejs", { birds: allBirds });
});

// Start the express server listening
// for incoming HTTP requests on PORT 3000
app.listen(3000, () => {
    console.log('Listening on port 3000');
});
