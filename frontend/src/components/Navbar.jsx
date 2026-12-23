import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
    <nav className="w-full h-16 bg-[#110e0e] border-b border-[#1d1919]">
      <div className="max-w-5xl h-full mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-green-500">
          ThinkBoard
        </Link>
        <Link
          to="/create"
          className="bg-green-500 hover:bg-green-600 text-black text-sm font-medium px-5 py-2.5 rounded-full transition"
        >
          + New Note
        </Link>
      </div>
    </nav>
    </>
  )
}

export default Navbar