import NoteCard from "../components/NoteCard.jsx"
import Navbar from "../components/Navbar.jsx"
import { Link } from "react-router-dom"
import { Plus, Pencil, Trash2 } from "lucide-react";

const CreatePage = () => {
  return (
    <>
    <div className="min-h-screen bg-[#110e0e]">
      <main className="max-w-xl mx-auto px-6 py-10">
        <Link
          to="/"
          className="text-sm text-gray-400 hover:text-green-500 transition"
        >
          ← Back to Notes
        </Link>

        <div className="mt-8 bg-[#151111] border border-[#211b1b] rounded-xl p-7">
          <h1 className="text-xl font-semibold text-gray-100 mb-7">
            Create New Note
          </h1>
          <div className="mb-5">
            <label className="block text-sm text-gray-400 mb-2">
              Title
            </label>
            <input
              type="text"
              placeholder="Note Title"
              className="w-full bg-transparent border border-[#383030] rounded-full px-4 py-3 text-sm text-gray-200 placeholder:text-gray-600 outline-none focus:border-green-500 transition"
            />
          </div>

          <div className="mb-5">
            <label className="block text-sm text-gray-400 mb-2">
              Content
            </label>
            <textarea
              rows="5"
              placeholder="Write your note here..."
              className="w-full bg-transparent border border-[#383030] rounded-2xl px-4 py-3 text-sm text-gray-200 placeholder:text-gray-600 outline-none resize-y focus:border-green-500 transition"
            />
          </div>

          <div className="flex justify-end">
            <button
              className="bg-green-500 hover:bg-green-600 text-black text-sm font-medium px-6 py-3 rounded-full transition"
            >
              Create Note
            </button>
          </div>
        </div>
      </main>
    </div>
    </>
  )
}

export default CreatePage