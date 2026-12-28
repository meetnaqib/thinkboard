
import { Link } from "react-router-dom"
import { Pencil, Trash2 } from "lucide-react";
import axios from "axios"
import { useState, useEffect } from "react";

const NoteCard = () => {
  const [notes, setNotes] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3001/api/note")
        setNotes(res.data)
      } catch (error) {
        console.log("Error fetching notes:", error.message)
      }
    }

    fetchData()
  }, [])

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/api/note/${id}`)

      setNotes((prevNotes) =>
        prevNotes.filter((note) => note._id !== id)
      )

    } catch (error) {
      console.error("Error deleting note:", error)
    }
  }

  return (
    <>
      {notes.map((note) => (
        <div
          key={note._id}
          className="bg-[#151111] border border-[#282020] rounded-xl p-5 hover:border-green-500/40 transition"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-md font-semibold text-gray-200">
              {note.title}
            </h2>

            <span className="text-xs text-gray-500">
              {new Date(note.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>

          <p className="text-sm text-gray-400 leading-6 line-clamp-6">
            {note.content}
          </p>

          <div className="mt-5 pt-4 flex items-center justify-between">
            <div className="flex items-center gap-4">

              <Link to={`/edit/${note._id}`}>
                <button>
                  <Pencil size={16} className="text-white" />
                </button>
              </Link>

              <button onClick={() => handleDelete(note._id)}>
                <Trash2 size={16} className="text-red-400" />
              </button>

            </div>
          </div>
        </div>
      ))}
    </>
  )
}

export default NoteCard
