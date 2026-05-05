import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const YourBlogs = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    const fetchBlogs = async () => {
      if (!user) return;

      const res = await axios.get(
        `http://localhost:3000/blogPosts?userId=${Number(user.id)}`,
      );

      setBlogs(res.data);
    };

    fetchBlogs();
  }, [user]);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/blogPosts/${id}`);

    setBlogs((prev) => prev.filter((blog) => blog.id !== id));
  };

  const handleUpdate = (blog) => {
  navigate("/updateBlog", { state: { blog } });
};

  return (
    <div className="w-screen bg-black min-h-[100vh]">
      <div className="p-4">
        <h1 className="text-white text-2xl font-bold mb-4">Your Blogs</h1>

        {blogs.length === 0 ? (
          <p className="text-gray-400">No blogs created yet</p>
        ) : (
          blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-gray-800 text-white p-4 mb-4 rounded-lg shadow-lg"
            >
              <h2 className="text-xl font-bold">{blog.title}</h2>

              <p className="text-gray-300">{blog.content}</p>
              <p className="text-gray-400">{blog.summary}</p>

              {/* BUTTONS */}
              <div className="mt-4 space-x-3">
                <button
                  onClick={() =>
                    navigate("/yourBlogs/details", {
                      state: { blog }
                    })
                  }
                  className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
                >
                  More Details
                </button>

                <button
                  onClick={() => handleUpdate(blog)}
                  className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-600"
                >
                  Update
                </button>

                <button
                  onClick={() => handleDelete(blog.id)}
                  className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default YourBlogs;
