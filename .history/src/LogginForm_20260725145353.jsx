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
  const handleLogout = () => {
    setUsername("");
    setPassword("");
    setIsLoggedIn(false);
  };
  if (isLoggedIn) {
    return (
      <div>
        <h1>Welcom, {username}!</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <div>
        <label>
          User name
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
      </div>

      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </label>
    </form>
  );
};

export default LogginForm;
