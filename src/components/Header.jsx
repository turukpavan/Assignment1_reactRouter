import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Header = ({ user }) => {

  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");   
    navigate("/login");                
  };

  return (
    <div className="bg-emerald-200 px-4 py-3">

      {/* TOP BAR */}
      <div className="flex items-center justify-between">

        <h1 className="text-lg sm:text-xl font-bold font-serif">
          Hii {user?.username}
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-4">

          <button
            onClick={() => navigate("/yourBlogs")}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Your Blogs
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>

        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="flex flex-col mt-3 space-y-2 md:hidden">

          <button
            onClick={() => navigate("/yourBlogs")}
            className="bg-blue-500 text-white px-4 py-2 rounded w-full"
          >
            Your Blogs
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded w-full"
          >
            Logout
          </button>

        </div>
      )}

    </div>
  );
};

export default Header;