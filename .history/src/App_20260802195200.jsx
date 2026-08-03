import { useState } from "react";

function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const courses = [
    {
      id: 1,
      name: "React Fundamentals",
      progress: 45,
      instructor: "Amir Jamal",
      nextLesson: "Components & Props",
      color: "#3B82F6", // Blue
    },
    {
      id: 2,
      name: "Advanced JavaScript",
      progress: 78,
      instructor: "Amir Jamal",
      nextLesson: "Async/Await",
      color: "#EAB308", // Yellow
    },
    {
      id: 3,
      name: "UI/UX Design",
      progress: 95,
      instructor: "Amir Jamal",
      nextLesson: "Color Theory",
      color: "#22C55E", // Green
    },
  ];

  const assignments = [
    {
      id: 1,
      title: "Build a Todo App",
      course: "React Fundamentals",
      dueDate: "2026-02-08",
      status: "pending",
    },
    {
      id: 2,
      title: "API Integration",
      course: "Advanced JavaScript",
      dueDate: "2026-08-17",
      status: "in-progress",
    },
    {
      id: 3,
      title: "Design System",
      course: "UI/UX Design",
      dueDate: "2026-08-01",
      status: "completed",
    },
  ];

  const announcements = [
    {
      id: 1,
      title: "New Course Available",
      message: "Check out our new TypeScript course!",
      time: "2 hours ago",
    },
    {
      id: 2,
      title: "Maintenance Notice",
      message: "Platform updates scheduled for tonight",
      time: "6 hours ago",
    },
  ];

  const status = [
    { label: "Average Grade", value: "88%", icon: "📊" },
    { label: "Courses", value: "3", icon: "📚" },
    { label: "Study Hours", value: "4hr", icon: "⏰" },
    { label: "Assignments", value: "12", icon: "✍️" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Welcome Back, Amir Jamal!
              </h1>
              <p className="text-gray-500">
                Here's what is happening with your courses today
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-yellow-400 ring-2 ring-white"></span>
                <button className="p-2 text-gray-400 hover:text-gray-500">
                  🔔
                </button>
              </div>
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center text-white font-semibold">
                J
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex space-x-3 mb-6">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 ${
              activeTab === "overview"
                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("courses")}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 ${
              activeTab === "courses"
                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            My Courses
          </button>
          <button
            onClick={() => setActiveTab("assignments")}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 ${
              activeTab === "assignments"
                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            Assignments
          </button>
        </div>

        {/*  Content Based on Active Tab */}
        {activeTab === "overview" && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-6">
              {status.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center">
                    <div className="text-2xl mr-4">{stat.icon}</div>
                    <div>
                      <div className="text-sm text-gray-500">{stat.label}</div>
                      <div className="text-2xl font-bold text-gray-800">
                        {stat.value}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Course Progress Section */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">
                    Course Progress
                  </h2>
                  <div className="space-y-4">
                    {courses.map((course) => (
                      <div
                        key={course.id}
                        className="bg-gray-50 rounded-lg p-4"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="font-medium text-gray-800">
                            {course.name}
                          </h3>
                          <span className="text-sm text-gray-500">
                            {course.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div
                            className="h-2.5 rounded-full"
                            style={{
                              width: `${course.progress}%`,
                              backgroundColor: course.color,
                            }}
                          ></div>
                        </div>
                        <div className="mt-2 flex justify-between text-sm">
                          <span className="text-gray-500">
                            Next: {course.nextLesson}
                          </span>
                          <span className="text-gray-500">
                            {course.instructor}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar Content */}
              <div className="space-y-6">
                {/* Upcoming Assignments */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">
                    Upcoming Assignments
                  </h2>
                  <div className="space-y-4">
                    {assignments.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between"
                      >
                        <div>
                          <h3 className="font-medium text-gray-800">
                            {item.title}
                          </h3>
                          <p className="text-sm text-gray-500">{item.course}</p>
                        </div>
                        <div className="text-right">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              item.status === "completed"
                                ? "bg-green-100 text-green-800"
                                : item.status === "in-progress"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                            }`}
                          >
                            {item.status}
                          </span>
                          <p className="text-xs text-gray-500 mt-1">
                            Due {item.dueDate}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Announcements */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">
                    Announcements
                  </h2>
                  <div className="space-y-4">
                    {announcements.map((item) => (
                      <div
                        key={item.id}
                        className="border-l-4 border-blue-500 pl-4"
                      >
                        <h3 className="font-medium text-gray-800">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {item.message}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {item.time}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Courses View Only */}
        {activeTab === "courses" && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              All Enrolled Courses
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="bg-gray-50 rounded-xl p-5 border border-gray-100"
                >
                  <h3 className="font-bold text-lg text-gray-800 mb-2">
                    {course.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Instructor: {course.instructor}
                  </p>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progress</span>
                      <span className="font-semibold">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${course.progress}%`,
                          backgroundColor: course.color,
                        }}
                      ></div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">
                    Up next:{" "}
                    <span className="font-medium">{course.nextLesson}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Assignments View Only */}
        {activeTab === "assignments" && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Your Assignments
            </h2>
            <div className="divide-y divide-gray-100">
              {assignments.map((item) => (
                <div
                  key={item.id}
                  className="py-4 flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500">{item.course}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">
                      Due: {item.dueDate}
                    </span>
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium capitalize ${
                        item.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : item.status === "in-progress"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;
