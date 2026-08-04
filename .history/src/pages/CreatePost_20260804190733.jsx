import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreatePost = ({ onAddPost }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !content) return;

    const newPost = {
      id: Date.now().toString(),
      title,
      content,
    };

    onAddPost(newPost);
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Post</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 border border-gray-200 rounded-lg shadow-sm space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
            className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Content
          </label>
          <textarea
            required
            rows="6"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write post content..."
            className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-md hover:bg-blue-700 transition"
        >
          Publish Post
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
