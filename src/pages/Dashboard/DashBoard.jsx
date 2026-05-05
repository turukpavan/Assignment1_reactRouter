import React, { useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const DashBoard = () => {
    const navigate = useNavigate();
    const [user,setUser] = useState({});

    const [blogs, setBlogs] = React.useState([]);
    const fetchBlogs = async () => {
        const res = await axios.get("http://localhost:3000/blogPosts");
     
        setBlogs(res.data);
       
    };
    

    React.useEffect(() => {

        const fetchUser = () => {
  const resUser = localStorage.getItem("user");
            if(!resUser){
                navigate("/login")
            }
            
  setUser(JSON.parse(resUser));
};
        fetchUser();

        fetchBlogs();
    }, []);

  return (
    <div className='w-screen bg-black h-[100vh]'>
        <div className='p-4'>
            {blogs.map((blog) => (
                <div onClick={()=>navigate(`/blog/${blog.id}`)} key={blog.id} className='bg-gray-800 text-white p-4 mb-4'>
                    <h2 className='text-xl font-bold'>{blog.title}</h2>
                    <p>{blog.content}</p>
                    <p>{blog.summary}</p>

                </div>
            ))}
        </div>
    </div>
  )
}

export default DashBoard