import { useState } from "react";

export default function UserRagistrationForm() {
  // manage form state using a single object
  
  const [formData, setFormData] = useState({
    usename: '',
    email: '',
    password: '',
    role: 'developer',
    subscribeToNewsLetter: false,
  });

}

export default StudentDashboard;
