import React from "react";
import { useLocation } from "react-router-dom";

const BlogDetails = () => {

  const location = useLocation();
  const blog = location.state?.blog;

  console.log(blog);
  

  // Safety check
  if (!blog) {
    return (
      <div className="bg-black text-white min-h-screen p-6">
        <h2>No Blog Data Found</h2>
      </div>
    );
  }

  return (
    <div className="w-screen min-h-screen bg-black text-white p-6">

      {/* BLOG DETAILS */}
      <h1 className="text-3xl font-bold mb-4">
        {blog.title}
      </h1>

      <p className="mb-4">{blog.content}</p>

      <p className="text-gray-400 mb-8">
        {blog.summary}
      </p>

      {/* ---------------- COMMENTS SECTION ---------------- */}
      <div className="bg-gray-900 p-5 rounded-lg">

        <h2 className="text-xl font-bold mb-4">
          Comments
        </h2>

        {blog.comments && blog.comments.length > 0 ? (
          blog.comments.map((comment) => (
            <div
              key={comment.id}
              className="bg-gray-800 p-3 mb-3 rounded"
            >
              <p>{comment.comment}</p>

            </div>
          ))
        ) : (
          <p className="text-gray-400">
            No comments available
          </p>
        )}

      </div>

    </div>
  );
};

export default BlogDetails;