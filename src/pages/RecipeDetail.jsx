import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { recipesData } from "../data/recipesData";

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const recipe = recipesData.find((r) => r.id === id);

  if (!recipe) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16 px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Recipe Not Found
        </h2>
        <p className="text-gray-600 mb-6">
          The recipe you are looking for does not exist.
        </p>
        <Link
          to="/recipes"
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
        >
          Back to Recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-sm text-gray-600 hover:text-orange-600 font-medium flex items-center gap-1"
      >
        &larr; Back
      </button>

      <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-3xl font-extrabold text-gray-900">
            {recipe.title}
          </h1>
          <span className="bg-orange-100 text-orange-800 text-sm font-semibold px-3 py-1 rounded capitalize">
            {recipe.category}
          </span>
        </div>

        <p className="text-gray-600 mb-6 text-lg">{recipe.description}</p>

        <div className="flex gap-6 border-y border-gray-100 py-4 mb-6 text-sm text-gray-700">
          <div>
            <span className="font-semibold">Prep Time:</span> {recipe.prepTime}
          </div>
          <div>
            <span className="font-semibold">Cook Time:</span> {recipe.cookTime}
          </div>
          <div>
            <span className="font-semibold">Servings:</span> {recipe.servings}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-3">
              Ingredients
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              {recipe.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-3">
              Instructions
            </h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-600">
              {recipe.instructions.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
