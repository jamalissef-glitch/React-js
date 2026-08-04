import React from "react";
import { Link } from "react-router-dom";
import { recipesData } from "../data/recipesData";

const RecipeList = () => {
  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">All Recipes</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipesData.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            <div className="p-6">
              <span className="inline-block bg-orange-100 text-orange-800 text-xs font-semibold px-2.5 py-0.5 rounded capitalize mb-2">
                {recipe.category}
              </span>
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {recipe.title}
              </h2>
              <p className="text-gray-600 text-sm mb-4">{recipe.description}</p>
            </div>
            <div className="p-6 pt-0">
              <Link
                to={`/recipes/${recipe.id}`}
                className="inline-block w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded transition"
              >
                View Recipe
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeList;
