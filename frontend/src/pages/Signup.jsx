import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../layout/AuthLayout";

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    dob: "",
    role: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    if (
      !form.name ||
      !form.phone ||
      !form.email ||
      !form.password ||
      !form.dob ||
      !form.role
    ) {
      alert("Please fill all fields");
      return;
    }

    // Frontend-only signup
    login({
      name: form.name,
      email: form.email,
      role: form.role,
    });

    navigate("/dashboard");
  };

  return (
    <AuthLayout>
      <h2 style={{ marginBottom: "20px" }}>Create Account</h2>

      <input
        className="input"
        name="name"
        placeholder="Full Name"
        onChange={handleChange}
      />

      <input
        className="input"
        name="phone"
        placeholder="Mobile Number"
        onChange={handleChange}
      />

      <input
        className="input"
        name="email"
        placeholder="Email ID"
        onChange={handleChange}
      />

      <input
        className="input"
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <input
        className="input"
        type="date"
        name="dob"
        onChange={handleChange}
      />

      <select
        className="input"
        name="role"
        onChange={handleChange}
        style={{ color: "white" }}
      >
        <option value="">Select Role</option>
        <option value="Doctor">Doctor</option>
        <option value="Freelancer">Freelancer</option>
        <option value="Auditor">Auditor</option>
        <option value="IT Professional">IT Professional</option>
        <option value="Business Person">Business Person</option>
      </select>

      <button className="btn" onClick={handleSignup}>
        Register
      </button>

      <p style={{ marginTop: "15px", color: "#cbd5e1" }}>
        Already have an account?{" "}
        <Link to="/login" style={{ color: "#38bdf8" }}>
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}
