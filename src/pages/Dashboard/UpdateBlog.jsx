import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateBlog = () => {

  const navigate = useNavigate();
  const location = useLocation();

  // blog received from navigate state
  const blog = location.state?.blog;
  console.log(blog);
  

  const [title, setTitle] = useState(blog?.title || "");
  const [content, setContent] = useState(blog?.content || "");
  const [summary, setSummary] = useState(blog?.summary || "");

  // safety check
  if (!blog) {
    return <h1>No Blog Data Found</h1>;
  }

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.patch(
        `http://localhost:3000/blogPosts/${blog.id}`,
        {
          title,
          content,
          summary
        }
      );

      alert("Blog Updated Successfully ");

      navigate("/yourBlogs");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-screen min-h-screen bg-black flex justify-center items-center">

      <form
        onSubmit={handleUpdate}
        className="bg-gray-800 text-white p-6 rounded-lg w-[90%] md:w-[500px]"
      >

        <h1 className="text-white text-2xl mb-4 font-bold">
          Update Blog
        </h1>

        {/* TITLE */}
        <input
          className="w-full p-2 mb-3 rounded"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          placeholder="Title"
        />

        {/* CONTENT */}
        <textarea
          rows="5"
          className="w-full p-2 mb-3 rounded"
          value={content}
          onChange={(e)=>setContent(e.target.value)}
          placeholder="Content"
        />

        {/* SUMMARY */}
        <input
          className="w-full p-2 mb-4 rounded"
          value={summary}
          onChange={(e)=>setSummary(e.target.value)}
          placeholder="Summary"
        />

        <button
          type="submit"
          className="bg-emerald-500 w-full py-2 rounded text-white"
        >
          Update Blog
        </button>

      </form>
    </div>
  );
};

export default UpdateBlog;