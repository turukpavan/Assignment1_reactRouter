import axios from "axios";
import React, { useEffect, useState } from "react";

const Comments = ({ blog,user }) => {
  const [text, setText] = useState("");

  const addComment = async (postId, commentText, userId) => {
    // get post
    const res = await fetch(`http://localhost:3000/blogPosts/${postId}`);
    const post = await res.json();
    console.log("Updated : ", post);

    // new comment
    const newComment = {
      id: Date.now(),
      userId,
      comment: commentText,
    };

    // update post
    await fetch(`http://localhost:3000/blogPosts/${postId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        comments: [...post.comments, newComment],
      }),
    });

    setText("");
  };

  return (
    <div className="text-white">
      <h1 className="bg-gray-500 px-5 mb-4">Comments</h1>
      <div className="bg-gray-300 rounded h-15 mb-5 relative">
        <button
          onClick={() => addComment(blog.id, text, user.userId)}
          className="bg-green-400 rounded h-[40px] w-[70px] absolute right-5 top-2 cursor-pointer"
        >
          submit
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="ps-4 text-black w-[100%] h-[100%] focus:outline-none "
          type="text"
          placeholder="Write Comment"
        />
      </div>
      {blog.comments?.map((item) => (
        <div key={item.id} className="bg-gray-800 text-white p-4 mb-4">
          <h2 className="text-xl font-bold">{item.comment}</h2>
        </div>
      ))}
    </div>
  );
};

export default Comments;
