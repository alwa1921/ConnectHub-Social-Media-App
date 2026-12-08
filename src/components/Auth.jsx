
import { useState } from "react";

function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(
      localStorage.getItem("connecthub_users") || "[]"
    );

    if (isRegister) {
      if (!name.trim() || !username.trim() || !password.trim()) {
        alert("Please fill in all fields");
        return;
      }

      if (users.some((u) => u.username === username.trim())) {
        alert("Username already exists!");
        return;
      }

      const newUser = {
        id: Date.now(),
        name: name.trim(),
        username: username.trim(),
        password,
        avatar: "",
      };

      users.push(newUser);
      localStorage.setItem("connecthub_users", JSON.stringify(users));

      onLogin(newUser);
    } else {
      const user = users.find(
        (u) =>
          u.username === username.trim() &&
          u.password === password
      );

      if (!user) {
        alert("Invalid username or password!");
        return;
      }

      onLogin(user);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Connect<span>Hub.</span></h1>

        <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>
        <p>Connect with people around the world.</p>

        {isRegister && (
          <input
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="primary-btn" type="submit">
          {isRegister ? "Register" : "Login"}
        </button>

        <p className="auth-switch">
          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? " Login" : " Register"}
          </button>
        </p>
      </form>
    </div>
  );
}

export default Auth;
