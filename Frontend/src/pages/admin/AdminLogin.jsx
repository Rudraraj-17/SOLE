import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/auth.css";

function AdminLogin({ onSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "123") {
      setError("");
      if (onSuccess) {
        onSuccess();
      }
      navigate("/admin");
    } else {
      setError("Invalid admin credentials");
    }
  };

  return (
    <div className="auth">
      <form className="auth-card" onSubmit={handleLogin}>
        <h1 className="auth-logo">Admin Login</h1>

        <label>Admin ID</label>
        <input
          placeholder="Admin ID"
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="auth-error">{error}</p>}

        <button className="auth-btn" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;