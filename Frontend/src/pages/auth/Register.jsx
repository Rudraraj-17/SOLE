import "../../styles/auth.css";
import { useState } from "react";
import axios from "axios";

export default function Register({ onSwitchLogin }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    setErrors({ ...errors, [name]: "" });
  };

  const handleRegister = async () => {
    let newErrors = {};
    setServerError("");
    setSuccess("");

    if (!form.name) newErrors.name = "Name is required";
    if (!form.email) newErrors.email = "Email is required";
    if (!form.password) newErrors.password = "Password is required";
    if (!form.confirmPassword) newErrors.confirmPassword = "Confirm password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (form.password !== form.confirmPassword) {
      setErrors({ confirmPassword: "Passwords do not match" });
      return;
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:8000/api/users/register", form);

      setSuccess("Registration successful.");
      setTimeout(() => {
        if (onSwitchLogin) onSwitchLogin();
      }, 800);

    } catch (err) {
      console.error(err);
      setServerError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth">
      <div className="auth-card">

        <h1 className="auth-logo">SOLE</h1>
        <p className="auth-sub">Create your account to get started</p>

        <input
          name="name"
          placeholder={errors.name || "Name"}
          value={form.name}
          onChange={handleChange}
          style={{ border: errors.name ? "2px solid red" : "" }}
        />

        <input
          name="email"
          placeholder={errors.email || "Email"}
          value={form.email}
          onChange={handleChange}
          style={{ border: errors.email ? "2px solid red" : "" }}
        />

        <input
          type="password"
          name="password"
          placeholder={errors.password || "Password"}
          value={form.password}
          onChange={handleChange}
          style={{ border: errors.password ? "2px solid red" : "" }}
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder={errors.confirmPassword || "Confirm Password"}
          value={form.confirmPassword}
          onChange={handleChange}
          style={{ border: errors.confirmPassword ? "2px solid red" : "" }}
        />

        {serverError && <p className="auth-error">{serverError}</p>}
        {success && <p className="auth-success">{success}</p>}

        <button className="auth-btn" onClick={handleRegister} disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        <p className="auth-switch">
          Already have an account?
          <button
            type="button"
            className="auth-link-btn"
            onClick={() => {
              if (onSwitchLogin) {
                onSwitchLogin();
              }
            }}
          >
            Login
          </button>
        </p>

      </div>
    </main>
  );
}