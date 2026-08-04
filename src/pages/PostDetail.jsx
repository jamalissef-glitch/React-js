import React from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";

const PostDetail = ({ posts }) => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const currentIndex = posts.findIndex((p) => p.id === postId);
  const post = posts[currentIndex];

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16 px-4">
        <h2 className="text-2xl font-bold text-red-500 mb-2">Post Not Found</h2>
        <p className="text-gray-600 mb-6">
          The article you are looking for does not exist.
        </p>
        <Link
          to="/"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const prevPost = posts[currentIndex - 1];
  const nextPost = posts[currentIndex + 1];

  const handleNavigate = (targetPostId) => {
    // Pass state along with navigate()
    navigate(`/posts/${targetPostId}`, {
      state: { fromPostId: postId },
    });
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <Link
        to="/"
        className="text-sm text-blue-600 hover:underline mb-4 inline-block"
      >
        &larr; Back to all posts
      </Link>

      <article className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
          {post.title}
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
          {post.content}
        </p>

        {/* Display state data if passed */}
        {location.state?.fromPostId && (
          <p className="text-xs text-gray-400 mt-6 border-t pt-2">
            Navigated here from post ID: {location.state.fromPostId}
          </p>
        )}
      </article>

      {/* Prev / Next Buttons */}
      <div className="flex justify-between">
        <button
          onClick={() => prevPost && handleNavigate(prevPost.id)}
          disabled={!prevPost}
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded disabled:opacity-50 hover:bg-gray-300 transition"
        >
          &larr; Previous Post
        </button>

        <button
          onClick={() => nextPost && handleNavigate(nextPost.id)}
          disabled={!nextPost}
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded disabled:opacity-50 hover:bg-gray-300 transition"
        >
          Next Post &rarr;
        </button>
      </div>
    </div>
  );
};

export default PostDetail;
