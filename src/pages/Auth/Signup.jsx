import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      id: Date.now(),
      ...formData,
    };

    try {
      const res = await axios.post(
        "http://localhost:3000/users",
        data
      );

      console.log(res.data);

      setFormData({
        email: "",
        password: "",
        username: "",
      });

      alert("Account created successfully");
      navigate("/login");

    } catch (error) {
      console.error("Error signing up:", error);
    }
  };

  return (
    <div className="bg-black text-white h-screen flex items-center justify-center">

      <div className="border-2 border-white p-8 rounded-lg w-[300px] md:w-[400px]">

        <h1 className="text-2xl text-center font-bold mb-4">
          Sign Up
        </h1>

        <form onSubmit={handleSubmit}>

          <div className="mb-4">
            <label className="block mb-2">Email</label>
            <input
              value={formData.email}
              onChange={(e)=>setFormData({...formData,email:e.target.value})}
              required
              type="email"
              className="w-full p-2 rounded-md bg-gray-800 border border-gray-600"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">Username</label>
            <input
              value={formData.username}
              onChange={(e)=>setFormData({...formData,username:e.target.value})}
              required
              type="text"
              className="w-full p-2 rounded-md bg-gray-800 border border-gray-600"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">Password</label>
            <input
              value={formData.password}
              onChange={(e)=>setFormData({...formData,password:e.target.value})}
              required
              type="password"
              className="w-full p-2 rounded-md bg-gray-800 border border-gray-600"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 py-2 rounded-md hover:bg-blue-600"
          >
            Sign Up
          </button>

        </form>

        <p className="text-center mt-4 text-gray-300">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-400 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

export default Signup;