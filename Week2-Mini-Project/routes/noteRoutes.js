
const express = require("express");
const router = express.Router();

const Note = require("../models/Note");
const auth = require("../middleware/auth");

// Create a new note
router.post("/", auth, async (req, res) => {
    try {
        const note = new Note({
            title: req.body.title,
            content: req.body.content
        });

        await note.save();

        res.status(201).json({
            message: "Note created successfully",
            note
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all notes
router.get("/", auth, async (req, res) => {
    try {
        const notes = await Note.find();
        res.json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update a note
router.put("/:id", auth, async (req, res) => {
    try {
        const note = await Note.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                content: req.body.content
            },
            { new: true, runValidators: true }
        );

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.json({
            message: "Note updated successfully",
            note
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete a note
router.delete("/:id", auth, async (req, res) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.json({ message: "Note deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
