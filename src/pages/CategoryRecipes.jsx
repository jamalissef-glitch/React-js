import React from "react";
import { useParams, Link } from "react-router-dom";
import { recipesData, categoriesData } from "../data/recipesData";

const CategoryRecipes = () => {
  const { categoryId } = useParams();

  const category = categoriesData.find((c) => c.id === categoryId);
  const filteredRecipes = recipesData.filter((r) => r.category === categoryId);

  if (!category) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-bold text-red-500 mb-2">
          Category Not Found
        </h2>
        <p className="text-gray-600">
          Please select a valid category from the sidebar.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 capitalize">
        {category.name} Recipes
      </h2>

      {filteredRecipes.length === 0 ? (
        <p className="text-gray-600">No recipes found for this category.</p>
      ) : (
        <div className="grid gap-4">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="p-4 border border-gray-100 rounded-lg hover:border-orange-200 transition flex justify-between items-center"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  {recipe.title}
                </h3>
                <p className="text-sm text-gray-600">{recipe.description}</p>
              </div>
              <Link
                to={`/recipes/${recipe.id}`}
                className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium py-1.5 px-3 rounded transition ml-4 shrink-0"
              >
                View
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryRecipes;
