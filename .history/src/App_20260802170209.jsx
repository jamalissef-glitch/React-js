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
}

export default StudentDashboard;
