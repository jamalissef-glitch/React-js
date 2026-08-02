import { useState } from "react";

function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const courses = [
    {
      id: 1,
      name: "React Fundementals",
      progress: 75,
      instructor: "Mohamed Abdi",
      nextLesson: "components & props",
      color: "blue",
    },
    {
      id: 2,
      name: "Advanced JavaScript",
      progress: 55,
      instructor: "Salma Abdi",
      nextLesson: "Async/Await",
      color: "yellow",
    },
    {
      id: 3,
      name: "UI/UX Design",
      progress: 87,
      instructor: "Ahlam Jamal",
      nextLesson: "color Theory",
      color: "Green",
    },
  ];

  const assignment = [
    {
      id: 1,
      title: "Build a Todo App",
      course: "React Fundementals",
      dueDate: "2026-02-08",
      status: "pending",
    },
    {
      id: 2,
      title: "API integration",
      course: "Advanced JavaScript",
      dueDate: "2026-17-08",
      status: "progress",
    },
    {
      id: 2,
      title: "Design System",
      course: "UX/UX Design",
      dueDate: "2026-01-08",
      status: "completed",
    },
  ];

  const announcement = [
    {
      id: 1,
      title: "New Course Available ",
      message: "Check ou our new TypaScript course!",
      time: "2 hours ago",
    },
    {
      id: 2,
      title: "Maintainance Notice ",
      message: "PlatForm  updates scheduled for tonight",
      time: "6 hours ago",
    },
  ];

  const status = [
    { label: "Avarage Grade", value: "88%", icon: "📊" },
    { label: "Courses", value: "3", icon: "📚" },
    { label: "Study Hours", value: "4hr", icon: "⏰" },
    { label: "Assignments", value: "12", icon: "✍️" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl max-auto">
        {/* {Header Section} */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Welcome Back, Student!
              </h1>
              <p className="text-gray-500">
                Here's what is happening with your courses today
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <span
                  className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-yellow-400"
                  ring-white
                ></span>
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
        {/* { stats Grid }  */}
        <div className="gird grid-cols-1 md:grid-clos-4 gap-6 mb-6">
          {status.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p6">
              <div className="flex items-center">
                <div className="text-2xl mr-4">{stat.icon}</div>
                <div>
                  <div>
                    <div className="text-sm text-gray-500">{stat.label}</div>

                    <div className="text-2xl font-bold text-gray-800">
                      {stat.value}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* {main content grid} */}
        <div className="gird gird-cols-1 lg:grid-cols-3 gap-6">
          {/* {course progress section } */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Course Progress
              </h2>
              <div className="space-y-4">
                {courses.map((course) => (
                  <div key={course.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex justfy-between items-center mb-2">
                      <h3 className="font-medium text-gray-800">
                        {course.name}
                      </h3>
                      <span className="text-sm text-gray-500">
                        {course.progress}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="{`h-2.5 rounded-full bg ${course.color}-500`} style={{width: `${cours.progress}`}}"></div>
                    </div>
                    <div className="mt-2 flex justify-between text-sm">
                      <span className="text-gray-500">
                        Next: {course.nextLesson}
                      </span>
                      <span className="text-gray-500">{course.instructor}</span>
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
                {assignments.map((assignment) => (
                  <div
                    key={assignment.id}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <h3 className="font-medium text-gray-800">
                        {assignment.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {assignment.course}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${
                          assignment.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : assignment.status === "in-progress"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {assignment.status}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        Due {assignment.dueDate}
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
                {announcements.map((announcement) => (
                  <div
                    key={announcement.id}
                    className="border-l-4 border-blue-500 pl-4"
                  >
                    <h3 className="font-medium text-gray-800">
                      {announcement.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {announcement.message}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {announcement.time}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
