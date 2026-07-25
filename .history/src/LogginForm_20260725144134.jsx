import { useState } from "react";

const LogginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (event) => {
    event.preventDefualt();

    // simulate authentication

    if (username && password) {
      setIsLoggedIn(true);
    }
  };
};

export default LogginForm;
