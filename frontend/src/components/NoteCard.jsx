import { Link } from "react-router-dom"
import { Pencil, Trash2 } from "lucide-react";

const NoteCard = () => {
  return (
    <>
      <div className="bg-[#151111] border border-[#282020] rounded-xl p-5 hover:border-green-500/40 transition">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-200">
            My First Note
          </h2>
          <span className="text-xs text-gray-500">
            Dec 23, 2026
          </span>
        </div>

        <p className="text-sm text-gray-400 leading-6 line-clamp-6">
          This is where your note content will appear. You can write your
          thoughts, ideas, plans, and anything else you want to remember.
        </p>

      <div className="mt-5 pt-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/edit"
            className="text-xs font-medium text-blue-400 hover:text-blue-300 transition"
          >
            <Pencil size={16} className="text-white"/>
          </Link>
          <button
            className="text-xs font-medium text-red-400 hover:text-red-300 transition"
          >
            <Trash2 size={16} className="text-red-400"/>
          </button>
        </div>
      </div>
    </div>
    </>
  )
}

export default NoteCard