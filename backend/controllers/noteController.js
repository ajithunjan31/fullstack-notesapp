import Note from "../models/Note.js"

export const getAllNotes = async (req, res) => {

  try {
    const notes = await Note.find({user: req.userId})

    res.status(200).json(notes)
  } catch (error) {

    console.error("error in getting notes", error)
    res.status(500).json({ "message": "Internal Server error" })

  }
}

export const createNote = async (req, res) => {

  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ "message": "All fields required" })
  }

  try { 
    const note = await Note.create({
      title: title,
      content: content,
      user: req.userId
    });


    res.status(201).json({ "message": "Note created successfully", note }
    )
  }

  catch (error) {
    console.error("Error in creating note", error)
    res.status(500).json({ "message": "Internal Server Error" })
  }
}

export const updateNote = async (req, res) => {
  const { title, content } = req.body;

  const noteId = req.params.id
  if (!title || !content) return res.status(400).json({ "message": "All fields required" })

  try {
    const updatedNote = await Note.findOneAndUpdate(
      { _id: noteId,
        user: req.userId
       },
      { title, 
        content },
      { 
        new: true,
        runValidators: true
      });

      if(!updatedNote) return res.status(404).json({"message": "Note not found"})

    res.status(200).json({ "message": "Note updated successfully", updatedNote })

  } catch (error) {
    console.error("Error in updating note", error)
    res.status(500).json({
      "message": "Internal server error"
    })
  }

}

export const deleteNote = async (req, res) => {

  const noteId = req.params.id;

  try {
    const deletedNote = await Note.findOneAndDelete(
      {
        _id: noteId,
        user: req.userId
      }
    );
      if (!deletedNote) return res.status(404).json({"message": "Note not found!"})

    res.status(200).json({ "message": "Note deleted successfully" })
  } catch (error) {
    console.error("Error in deleting note", error)
    res.status(500).json({ "messsage": "Internal server error" })
  }

}

