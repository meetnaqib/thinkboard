import NoteCard from "../components/NoteCard"
import Navbar from "../components/Navbar"

const HomePage = () => {
  return (
    <>
    <div className="min-h-screen bg-black">
      <main className="max-w-5xl mx-auto px-6 py-12"> 
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <NoteCard />
        <NoteCard />
      </div>
    </main>
    </div>
    </>
  )
}

export default HomePage