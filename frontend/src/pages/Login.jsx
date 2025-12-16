import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../layout/AuthLayout";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    // TEMP frontend-only login
    login({
      name: "User",
      email,
      role: "Doctor",
    });

    navigate("/dashboard");
  };

  return (
    <AuthLayout>
      <h2 style={{ marginBottom: "20px" }}>Login</h2>

      <input
        className="input"
        placeholder="Email ID"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="input"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="btn" onClick={handleLogin}>
        Login
      </button>

      <p style={{ marginTop: "15px", color: "#cbd5e1" }}>
        New user?{" "}
        <Link to="/signup" style={{ color: "#38bdf8" }}>
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
}
