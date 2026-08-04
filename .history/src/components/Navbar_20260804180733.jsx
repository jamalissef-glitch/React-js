import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinkStyle = ({ isActive }) =>
    `font-medium transition duration-200 ${
      isActive
        ? "text-orange-600 border-b-2 border-orange-600"
        : "text-gray-600 hover:text-orange-600"
    }`;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold text-orange-600">
          🍳 RecipeBook
        </NavLink>
        <div className="flex gap-6">
          <NavLink to="/" className={navLinkStyle}>
            Home
          </NavLink>
          <NavLink to="/recipes" className={navLinkStyle}>
            All Recipes
          </NavLink>
          <NavLink to="/categories" className={navLinkStyle}>
            Categories
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
