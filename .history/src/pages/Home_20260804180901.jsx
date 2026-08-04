import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="max-w-4xl mx-auto text-center py-12 px-4">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
        Welcome to RecipeBook
      </h1>
      <p className="text-lg text-gray-600 mb-10">
        Discover delicious recipes, browse by cuisine, and master your kitchen
        skills!
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <Link
          to="/recipes"
          className="p-8 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition text-left group"
        >
          <h2 className="text-2xl font-bold text-gray-800 group-hover:text-orange-600 mb-2">
            📖 Browse All Recipes &rarr;
          </h2>
          <p className="text-gray-600">
            Explore our complete collection of handpicked breakfast, lunch, and
            dinner recipes.
          </p>
        </Link>

        <Link
          to="/categories"
          className="p-8 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition text-left group"
        >
          <h2 className="text-2xl font-bold text-gray-800 group-hover:text-orange-600 mb-2">
            🏷️ Explore Categories &rarr;
          </h2>
          <p className="text-gray-600">
            Find recipes tailored to your favorite cuisines like Italian,
            Mexican, Asian, and Desserts.
          </p>
        </Link>
      </div>
    </div>
  );
};

export default Home;
