import React from "react";

import { Route, Routes } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Layout from "./components/Layout";
import DashBoard from "./pages/Dashboard/DashBoard";
import BlogPage from "./pages/Dashboard/BlogPage";
import YourBlogs from "./pages/Dashboard/YourBlogs";
import BlogDetails from "./pages/Dashboard/BlogsDetails";
import UpdateBlog from "./pages/Dashboard/UpdateBlog";
import Signup from "./pages/Auth/Signup";

const App = () => {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<Signup/>} />

      {/* Layout Routes */}
      <Route element={<Layout />}>
        <Route path="/" element={<DashBoard />} />
        <Route path="/blog/:id" element={<BlogPage />} />
        <Route path="/yourBlogs" element={<YourBlogs />} />
        <Route path="/yourBlogs/details" element={<BlogDetails />} />
        <Route path="/updateBlog" element={<UpdateBlog />} />


        
      </Route>

    </Routes>
  );
};

export default App;