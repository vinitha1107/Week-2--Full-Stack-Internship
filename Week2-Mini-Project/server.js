
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const noteRoutes = require("./routes/noteRoutes");
const authRoutes = require("./routes/authRoutes");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Notes App Backend is Running!");
});

app.use("/notes", noteRoutes);
app.use("/auth", authRoutes);
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error);
    });
