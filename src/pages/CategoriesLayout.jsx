import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { categoriesData } from "../data/recipesData";

const CategoriesLayout = () => {
  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Categories</h1>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm h-fit">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Select Category
          </h2>
          <div className="flex flex-col space-y-2">
            {categoriesData.map((cat) => (
              <NavLink
                key={cat.id}
                to={`/categories/${cat.id}`}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md font-medium transition ${
                    isActive
                      ? "bg-orange-500 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
              >
                {cat.name}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Outlet area for child route */}
        <div className="md:col-span-3">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default CategoriesLayout;
