import React from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import RecipeList from "./pages/RecipeList";
import RecipeDetail from "./pages/RecipeDetail";
import CategoriesLayout from "./pages/CategoriesLayout";
import CategoryRecipes from "./pages/CategoryRecipes";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "recipes", element: <RecipeList /> },
      { path: "recipes/:id", element: <RecipeDetail /> },
      {
        path: "categories",
        element: <CategoriesLayout />,
        children: [
          // Redirect /categories to the first category by default
          { index: true, element: <Navigate to="italian" replace /> },
          { path: ":categoryId", element: <CategoryRecipes /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
