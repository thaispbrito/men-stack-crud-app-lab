// First import the mongoose library
const mongoose = require("mongoose");

// Define the schema for the bird model
const birdSchema = new mongoose.Schema({
    name: { type: String, required: true },
    canFly: Boolean,
    description: { type: String, required: true },
    image: String,
});

// Define the model for the bird schema
// Note: There is a convention to use a capital letter for database model names
const Bird = mongoose.model("Bird", birdSchema);  // Create model

// Export the model from the Bird.js file,
// so that the rest of out application has access to it
// The Bird model is what we will use to perform CRUD on the collection
module.exports = Bird;


