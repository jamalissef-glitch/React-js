import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect back to attempted page or fallback to /create
  const from = location.state?.from?.pathname || "/create";

  const handleLogin = () => {
    login();
    navigate(from, { replace: true });
  };

  return (
    <div className="max-w-md mx-auto my-16 p-8 bg-white border rounded-lg shadow-sm text-center">
      <h1 className="text-2xl font-bold mb-4">Login Required</h1>
      <p className="text-gray-600 mb-6">
        You must log in to access the post creation page.
      </p>
      <button
        onClick={handleLogin}
        className="w-full bg-blue-600 text-white font-medium py-2.5 rounded hover:bg-blue-700 transition"
      >
        Log In (Demo)
      </button>
    </div>
  );
};

export default Login;
