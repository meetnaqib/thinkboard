
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3001/api/note";

const CreatePage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const handleInputChange = ({ target: { name, value } }) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await axios.post(API_URL, formData);
      navigate("/");
    } catch (error) {
      console.error("Error creating note:", error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#110e0e]">
      <main className="max-w-xl mx-auto px-6 py-10">
        <Link
          to="/"
          className="text-sm text-gray-400 hover:text-green-500 transition"
        >
          ← Back to Notes
        </Link>

        <form onSubmit={handleSubmit}>
          <div className="mt-8 bg-[#151111] border border-[#211b1b] rounded-xl p-7">
            <h1 className="text-xl font-semibold text-gray-100 mb-7">
              Create New Note
            </h1>

            <div className="mb-5">
              <label htmlFor="title" className="block text-sm text-gray-400 mb-2">
                Title
              </label>

              <input
                id="title"
                type="text"
                placeholder="Note Title"
                name="title"
                required
                value={formData.title}
                onChange={handleInputChange}
                className="w-full bg-transparent border border-[#383030] rounded-full px-4 py-3 text-sm text-gray-200 placeholder:text-gray-600 outline-none focus:border-green-500 transition"
              />
            </div>

            <div className="mb-5">
              <label htmlFor="content" className="block text-sm text-gray-400 mb-2">
                Content
              </label>

              <textarea
                id="content"
                rows="5"
                placeholder="Write your note here..."
                name="content"
                required
                value={formData.content}
                onChange={handleInputChange}
                className="w-full bg-transparent border border-[#383030] rounded-2xl px-4 py-3 text-sm text-gray-200 placeholder:text-gray-600 outline-none resize-y focus:border-green-500 transition"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-black text-sm font-medium px-6 py-3 rounded-full transition"
              >
                Create Note
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CreatePage;
