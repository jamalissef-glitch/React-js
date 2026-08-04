import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Home = ({ posts }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Parse query parameters (?search=term)
  const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get("search") || "";

  // Handle Search Input Change
  const handleSearchChange = (e) => {
    const value = e.target.value;
    if (value) {
      navigate(`/?search=${encodeURIComponent(value)}`);
    } else {
      navigate("/");
    }
  };

  // Filter posts based on query parameter
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Blog Posts</h1>
        <button
          onClick={() => navigate("/create")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition font-medium"
        >
          + Create Post
        </button>
      </div>

      {/* Bonus Challenge: Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search posts by title..."
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Posts List */}
      {filteredPosts.length === 0 ? (
        <p className="text-gray-500 italic">No posts found.</p>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <Link
                to={`/posts/${post.id}`}
                className="text-xl font-bold text-gray-800 hover:text-blue-600 transition"
              >
                {post.title}
              </Link>
              <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                {post.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
