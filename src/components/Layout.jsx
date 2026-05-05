import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";

const Layout = () => {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <div className="w-screen min-h-[100vh] bg-black">

      {/* Header */}
      {user && <Header user={user} />}

      {/* ⭐ THIS IS REQUIRED */}
      <Outlet />

    </div>
  );
};

export default Layout;