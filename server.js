
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/outfits", require("./routes/outfitRoutes"));
app.use("/api/accessories", require("./routes/accessoryRoutes"));
app.use("/api/wishlist", require("./routes/wishlistRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
// Home route
app.get("/", (req, res) => {
    res.send("Welcome to StyleSync Backend!");
});

// Test route
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "StyleSync Backend is Working!"
    });
});

// Database and server connection
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from .env file");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`StyleSync server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Backend startup error:", error.message);
        process.exit(1);
    }
}

startServer();
