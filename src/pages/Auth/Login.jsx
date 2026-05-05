import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = React.useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3000/users");
    const data = await res.json();

    if (data.length === 0) {
      alert("No users found. Please register first.");
      return;
    }

    const user = data.find(
      (user) =>
        user.email === formData.email &&
        user.password === formData.password
    );

    if (!user) {
      alert("Invalid email or password.");
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));

    setFormData({ email: "", password: "" });

    navigate("/");
  };

  return (
    <div className="bg-black text-white h-screen flex items-center justify-center">
      <div className="border-2 border-white p-8 rounded-lg w-[300px] md:w-[400px]">

        <h1 className="text-2xl text-center font-bold mb-4">
          Login
        </h1>

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}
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

          {/* PASSWORD */}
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

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            className="w-full bg-blue-500 py-2 rounded-md hover:bg-blue-600"
          >
            Login
          </button>

        </form>

        {/* ✅ SIGNUP LINK */}
        <p className="text-center mt-4 text-gray-300">
          New user?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-blue-400 cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;