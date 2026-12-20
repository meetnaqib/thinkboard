// ../controllers/userController.js
import Note from "../Models/userModel.js"

export const createNote = async (req, res) => {
    try {
        const {title, content} = req.body

        const note = await Note.create({title, content})
        res.status(201).json(note);
    } catch (error) {
        res.status(400).json({ message: "Error creating note" });
    }
}

export const getAllNotes = async (req, res) => {
    try {
        const note = await Note.find({})

        if(!note) return res.status(404).json({ message: "No users found" })

        res.status(200).json(note)
    } catch (error) {
        res.status(500).json({ message: "Error fetching user" });
    }
}

export const getNoteById = async (req, res) => {
    try {
        const { id } = req.params
        const note = await Note.findById(id)

        if(!note) return res.status(404).json({ message: "Note not found" })

        res.status(200).json(note)
    } catch (error) {
        res.status(500).json({ message: "Error fetching note" });
    }
}

export const updateNote = async (req, res) => {
    try {
        const { id } = req.params
        const note = await Note.findByIdAndUpdate(id, req.body)

        if(!note) {
            return res.status(404).json({message: "Note not found"})
        }

        res.status(200).json(note)
    } catch (error) {
        res.status(500).json({ message: "Error updating note" });
    }
}

export const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await Note.findByIdAndDelete(id)

        if(!user) {
            return res.status(404).json({ message: "User not found"})
        }

        res.status(200).json({ message: "Use deleted successfully"})
    } catch (error) {
        res.status(500).json({ message: "Error deleting user" })
    }
}