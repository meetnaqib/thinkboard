import { Link } from "react-router-dom"
import { Pencil, Trash2 } from "lucide-react";
import axios from "axios"
import { useState , useEffect } from "react";

const NoteCard = () => {
  const [notes, setNotes] = useState([])

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await axios.get("http://localhost:3001/api/note")
        // console.log(res.data)
        setNotes(res.data)
      } catch (error) {
        console.log("An error occured while fetching the datas:", error.message)
      }
    }

    fetchdata()
  }, [])
 
  return (
    <>
      {notes.map((note) => (
        <div key={note._id} className="bg-[#151111] border border-[#282020] rounded-xl p-5 hover:border-green-500/40 transition">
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
          <Link
            to="/edit"
            className="text-xs font-medium text-blue-400 hover:text-blue-300 transition"
          >
            <Pencil size={16} className="text-white"/>
          </Link>
          <Link
            to="/"
            className="text-xs font-medium text-red-400 hover:text-red-300 transition"
          >
            <Trash2 size={16} className="text-red-400"/>
          </Link>
        </div>
      </div>
    </div>
      ))}
    </>
  )
}

export default NoteCard