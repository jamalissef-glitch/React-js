import React from "react";
import { useForm } from "react-hook-form";

const StudentRegistration = () => {
  const {
    register,
    handleSubmit,
    reset, // 1. Halkan ka soo saar reset
    formState: { errors, isSubmitting },
  } = useForm();

  // Handle Form Submission
  const onSubmit = async (data) => {
    // Tusaale: Sugitaan yar (simulating server request)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Kaydi xogta (localStorage)
    localStorage.setItem("registeredStudent", JSON.stringify(data));

    console.log("Form Submitted", data);
    alert("Registration successful!");

    // 2. Halkan ku nadiifi foomka (Reset form)
    reset();
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">
        Student Registration
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Student Name */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Student Name
          </label>
          <input
            {...register("studentName", {
              required: "Name is required",
              minLength: {
                value: 4,
                message: "Name must be at least 4 characters",
              },
            })}
            className={`w-full p-2 border rounded focus:outline-none focus:ring-2 ${
              errors.studentName
                ? "border-red-500 focus:ring-red-200 bg-red-50"
                : "border-gray-300 focus:ring-blue-200"
            }`}
            placeholder="Enter full name"
          />
          {errors.studentName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.studentName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Email
          </label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format",
              },
            })}
            className={`w-full p-2 border rounded focus:outline-none focus:ring-2 ${
              errors.email
                ? "border-red-500 focus:ring-red-200 bg-red-50"
                : "border-gray-300 focus:ring-blue-200"
            }`}
            placeholder="example@domain.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Grade Level */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Grade Level
          </label>
          <select
            {...register("gradeLevel", {
              required: "Please select a grade",
            })}
            className={`w-full p-2 border rounded focus:outline-none focus:ring-2 ${
              errors.gradeLevel
                ? "border-red-500 focus:ring-red-200 bg-red-50"
                : "border-gray-300 focus:ring-blue-200"
            }`}
          >
            <option value="">Select Grade</option>
            <option value="9">Grade 9</option>
            <option value="10">Grade 10</option>
            <option value="11">Grade 11</option>
            <option value="12">Grade 12</option>
          </select>
          {errors.gradeLevel && (
            <p className="text-red-500 text-sm mt-1">
              {errors.gradeLevel.message}
            </p>
          )}
        </div>

        {/* Subjects Interest */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">
            Subjects Interest
          </label>
          <div
            className={`space-y-2 p-3 border rounded ${
              errors.subjects ? "border-red-500 bg-red-50" : "border-gray-200"
            }`}
          >
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                {...register("subjects", {
                  required: "Select at least one subject",
                })}
                value="math"
                className="mr-2"
              />
              Mathematics
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                {...register("subjects")}
                value="science"
                className="mr-2"
              />
              Science
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                {...register("subjects")}
                value="english"
                className="mr-2"
              />
              English
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                {...register("subjects")}
                value="islamic"
                className="mr-2"
              />
              Islamic
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                {...register("subjects")}
                value="arabic"
                className="mr-2"
              />
              Arabic
            </label>
          </div>
          {errors.subjects && (
            <p className="text-red-500 text-sm mt-1">
              {errors.subjects.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 disabled:bg-green-300 font-medium transition duration-200"
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default StudentRegistration;
