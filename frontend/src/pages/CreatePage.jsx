import { Link } from "react-router-dom"
import axios from "axios"
import { useState , useEffect} from "react"

const CreatePage = () => {
  
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
   
  const handleInputChange = (e) => {
    const {name, value} = e.target

    switch(name) {
      case "title":
        setTitle(value)
        break;
      case "content":
        setContent(value)
        break;
    }

  }

  const handleFormSubmit = async (event) => {
    event.preventDefault()

    const formdata = {
      title: title,
      content: content
    }

    try {
      await axios.post("http://localhost:3001/api/note", formdata)
    } catch (error) {
      console.log("There is an error when sending data to backend", error.message)
    }
  }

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

        <form onSubmit={handleFormSubmit}>
          <div className="mt-8 bg-[#151111] border border-[#211b1b] rounded-xl p-7">
          <h1 className="text-xl font-semibold text-gray-100 mb-7">
            Create New Note
          </h1>
          <div className="mb-5">
            <label htmlFor="title" className="block text-sm text-gray-400 mb-2">
              Title
            </label>
            <input
              type="text"
              placeholder="Note Title"
              name="title"
              required
              value={title}
              onChange={handleInputChange}
              className="w-full bg-transparent border border-[#383030] rounded-full px-4 py-3 text-sm text-gray-200 placeholder:text-gray-600 outline-none focus:border-green-500 transition"
            />
          </div>

          <div className="mb-5">
            <label htmlFor="content" className="block text-sm text-gray-400 mb-2">
              Content
            </label>
            <textarea
              rows="5"
              placeholder="Write your note here..."
              name="content"
              required
              value={content}
              onChange={handleInputChange}
              className="w-full bg-transparent border border-[#383030] rounded-2xl px-4 py-3 text-sm text-gray-200 placeholder:text-gray-600 outline-none resize-y focus:border-green-500 transition"
            />
          </div>

          <div className="flex justify-end">
              {/* <Link to="/"> */}
                <button
                  type="submit"
                  className="bg-green-500 hover:bg-green-600 text-black text-sm font-medium px-6 py-3 rounded-full transition"
                >
                  Create Note
                </button>  
              {/* </Link> */}
          </div>
        </div>
        </form>
      </main>
    </div>
    </>
  )
}

export default CreatePage