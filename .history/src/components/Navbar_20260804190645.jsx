import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const linkStyle = ({ isActive }) =>
    `font-medium transition ${
      isActive ? "text-blue-600 underline" : "text-gray-600 hover:text-blue-600"
    }`;

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm">
      <NavLink to="/" className="text-xl font-bold text-blue-600">
        📝 DevBlog
      </NavLink>
      <div className="flex gap-6 items-center">
        <NavLink to="/" className={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/create" className={linkStyle}>
          Create Post
        </NavLink>
        {isAuthenticated ? (
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white text-sm px-3 py-1.5 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        ) : (
          <NavLink
            to="/login"
            className="bg-blue-600 text-white text-sm px-4 py-1.5 rounded hover:bg-blue-700 transition"
          >
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
