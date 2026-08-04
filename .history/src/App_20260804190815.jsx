import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./context/AuthContext";
import { initialPosts } from "./data/postsData";

const App = () => {
  const [posts, setPosts] = useState(initialPosts);

  const handleAddPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <Navbar />
        <main>
          {/* Passing posts state to child routes */}
          <Outlet context={{ posts, handleAddPost }} />
        </main>
      </div>
    </AuthProvider>
  );
};

export default App;
