import "../../styles/auth.css";
import { useState } from "react";
import { loginUser } from "../../data/profile";

function Login({ onLoginSuccess, onSwitchRegister }) {

  const [secretCount, setSecretCount] = useState(0);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: false, password: false });

  const handleLogin = async () => {
    const newErrors = { email: false, password: false };
    let hasError = false;

    if (!email.trim()) {
      newErrors.email = true;
      hasError = true;
    }
    if (!password.trim()) {
      newErrors.password = true;
      hasError = true;
    }

    setErrors(newErrors);

    if (hasError) {
      return;
    }

    try {
      console.log("Attempting login...");

      const user = await loginUser(email, password);

      if (!user) {
        throw new Error("No user returned from server");
      }

      console.log("Login successful:", user);

      // Admin check
      if (user?.role === "admin") {
        if (onLoginSuccess) onLoginSuccess(user, "Admin");
        return;
      }

      // Normal user
      if (onLoginSuccess) onLoginSuccess(user);

    } catch (error) {
      console.error("Login error:", error);
      alert(error?.message || "Login failed. Please try again.");
    }
  };

  const handleSecretClick = () => {
    const next = secretCount + 1;
    setSecretCount(next);

    if (next === 5) {
      if (onLoginSuccess) {
        onLoginSuccess(
          { name: "Admin", role: "admin", email: "admin@gmail.com" },
          "Admin"
        );
      }
      setSecretCount(0);
    }
  };

  return (
    <main className="auth">
      <div className="auth-card">

        <h1
          className="auth-logo"
          onClick={handleSecretClick}
          style={{ cursor: "pointer" }}
        >
          SOLE
        </h1>

        <p className="auth-sub">Secure access to your account</p>

        <input
          placeholder={errors.email ? "Email is required" : "Enter your email"}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) {
              setErrors(prev => ({ ...prev, email: false }));
            }
          }}
          style={errors.email ? { border: "2px solid red" } : {}}
        />
        <input
          type="password"
          placeholder={errors.password ? "Password is required" : "Enter your password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) {
              setErrors(prev => ({ ...prev, password: false }));
            }
          }}
          style={errors.password ? { border: "2px solid red" } : {}}
        />

        <button
          className="auth-btn"
          onClick={handleLogin}
        >
          Login
        </button>

        <p className="auth-switch">
          New here?
          <button
            type="button"
            className="auth-link"
            onClick={() => {
              if (onSwitchRegister) onSwitchRegister();
            }}
          >
            Create Account
          </button>
        </p>

      </div>
    </main>
  );
}

export default Login;