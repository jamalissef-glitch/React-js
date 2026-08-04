import React from "react";
import { createBrowserRouter, useOutletContext } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import CreatePost from "./pages/CreatePost";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

// Wrapper components to pass App state via useOutletContext
const HomeWrapper = () => {
  const { posts } = useOutletContext();
  return <Home posts={posts} />;
};

const PostDetailWrapper = () => {
  const { posts } = useOutletContext();
  return <PostDetail posts={posts} />;
};

const CreatePostWrapper = () => {
  const { handleAddPost } = useOutletContext();
  return <CreatePost onAddPost={handleAddPost} />;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <HomeWrapper /> },
      { path: "posts/:postId", element: <PostDetailWrapper /> },
      {
        path: "create",
        element: (
          <ProtectedRoute>
            <CreatePostWrapper />
          </ProtectedRoute>
        ),
      },
      { path: "login", element: <Login /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
