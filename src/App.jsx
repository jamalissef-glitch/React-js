import React, { useState } from "react";

export default function UserRegistrationForm() {
  // 1. Manage form state using a single object
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "developer",
    subscribeToNewsletter: false,
  });

  // Track submission state and errors
  const [submittedData, setSubmittedData] = useState(null);
  const [errors, setErrors] = useState({});

  // 2. Handle input changes dynamically for all input types
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error for field on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Simple validation logic
  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.email.includes("@"))
      newErrors.email = "Valid email is required";
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  };

  // 3. Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
    } else {
      setErrors({});
      setSubmittedData(formData);
      // Optional: Reset form after submit
      // setFormData({ username: '', email: '', password: '', role: 'developer', subscribeToNewsletter: false });
    }
  };

  return (
    <div
      style={{
        maxWidth: "450px",
        margin: "2rem auto",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h2>
        <strong>Registration Form</strong>
      </h2>{" "}
      <br /> <br />
      <form onSubmit={handleSubmit} noValidate>
        {/* Text Input: Username */}
        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="username">Username:</label>
          <input
            id="username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem" }}
          />
          {errors.username && (
            <span style={{ color: "red", fontSize: "0.875rem" }}>
              {errors.username}
            </span>
          )}
        </div>

        {/* Email Input */}
        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="email">Email Address:</label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem" }}
          />
          {errors.email && (
            <span style={{ color: "red", fontSize: "0.875rem" }}>
              {errors.email}
            </span>
          )}
        </div>

        {/* Password Input */}
        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="password">Password:</label>
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem" }}
          />
          {errors.password && (
            <span style={{ color: "red", fontSize: "0.875rem" }}>
              {errors.password}
            </span>
          )}
        </div>

        {/* Select Dropdown */}
        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="role">Role:</label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem" }}
          >
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="manager">Product Manager</option>
          </select>
        </div>

        {/* Checkbox Input */}
        <div
          style={{
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <input
            id="subscribeToNewsletter"
            type="checkbox"
            name="subscribeToNewsletter"
            checked={formData.subscribeToNewsletter}
            onChange={handleChange}
          />
          <label htmlFor="subscribeToNewsletter">Subscribe to updates</label>
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "0.75rem",
            background: "#0066cc",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>
      {/* Display Submitted Data */}
      {submittedData && (
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px solid #ccc",
            borderRadius: "4px",
            background: "#f9f9f9",
          }}
        >
          <h3>Submitted Data Summary</h3>
          <ul style={{ paddingLeft: "1.25rem" }}>
            <li>
              <strong>Username:</strong> {submittedData.username}
            </li>
            <li>
              <strong>Email:</strong> {submittedData.email}
            </li>
            <li>
              <strong>Role:</strong> {submittedData.role}
            </li>
            <li>
              <strong>Subscribed:</strong>{" "}
              {submittedData.subscribeToNewsletter ? "Yes" : "No"}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
