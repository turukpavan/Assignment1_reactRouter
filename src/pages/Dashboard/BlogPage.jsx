import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Comments from "./Comments";

const BlogPage = () => {
  const [blog, setBlog] = useState({});
  const [user, setUser] = useState({});

  const param = useParams();
  const id = param.id;

  const getData = async () => {
    const res = await axios.get("http://localhost:3000/blogPosts");
    const blogData = res.data.filter((item) => item.id == id);
    console.log(blogData);
    setBlog(blogData[0]);
  };
  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="w-screen bg-black min-h-[100vh]">
      <div className="p-4">
        <div key={blog.id} className="bg-gray-800 text-white p-4 mb-4">
          <h2 className="text-xl font-bold">{blog.title}</h2>
          <p>{blog.content}</p>
        </div>
        <Comments blog={blog} user={user} />
      </div>
    </div>
  );
};

export default BlogPage;
