// Require the dotenv package so we can read enviroment variables
const dotenv = require("dotenv");
dotenv.config();  // Loads the environment variables from .env file

// Loading Express
const express = require('express');

// Create an express app instance
const app = express();

// Require mongoose package so that we can use it to connect to our database
const mongoose = require("mongoose");

// Method overrride and Morgan to assist deleting the route
const methodOverride = require("method-override");
const morgan = require("morgan");

// Require the path module for styling the app
const path = require("path");

// Connect to MongoDB using the connection string in the .env file
mongoose.connect(process.env.MONGODB_URI);

// Log connection status to terminal on start
mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

// Import the Bird model
const Bird = require("./models/Bird.js");

// Middlewares to parse incoming request bodies
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
// app.use(morgan("dev"));

// Middleware to serve static files for styling the app
 app.use(express.static(path.join(__dirname, "public")));


// BUILD THE ROUTES


// Landing page route - GET /
app.get("/", async (req, res) => {
    res.render("index.ejs");
});

// Index - GET /birds
app.get("/birds", async (req, res) => {
    const allBirds = await Bird.find();
    res.render("birds/index.ejs", { birds: allBirds });
});

// New (must come before /birds/:birdId) - GET /birds/new
app.get("/birds/new", (req, res) => {
    res.render("birds/new.ejs");
});

// Create - POST /birds
app.post("/birds", async (req, res) => {
    if (req.body.canFly === "on") {
        req.body.canFly = true;
    } else {
        req.body.canFly = false;
    }
    await Bird.create(req.body);
    res.redirect("/birds");  // redirect to index birds
});

// Show - GET /birds/:birdId
app.get("/birds/:birdId", async (req, res) => {
    const foundBird = await Bird.findById(req.params.birdId);
    res.render("birds/show.ejs", { bird: foundBird });
});

// Edit - GET /birds/:birdId/edit
app.get("/birds/:birdId/edit", async (req, res) => {
    const foundBird = await Bird.findById(req.params.birdId);
    res.render("birds/edit.ejs", {
        bird: foundBird,
    });
});

// Update - PUT /birds/:birdsId
app.put("/birds/:birdId", async (req, res) => {
    // Handle the 'canFly' checkbox data
    if (req.body.canFly === "on") {
        req.body.canFly = true;
    } else {
        req.body.canFly = false;
    }

    // Update the bird in the database
    await Bird.findByIdAndUpdate(req.params.birdId, req.body);
    
    // Redirect to the bird's show page to see the updates
    res.redirect(`/birds/${req.params.birdId}`);
});

// Delete - DELETE /birds/:birdId
app.delete("/birds/:birdId", async (req, res) => {
    await Bird.findByIdAndDelete(req.params.birdId);
    res.redirect("/birds");
});

// Start the express server listening
// for incoming HTTP requests on PORT 3000
app.listen(3000, () => {
    console.log('Listening on port 3000');
});
