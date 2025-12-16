import { useState } from "react";
import MainLayout from "../layout/MainLayout";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, login } = useAuth();
  const [income, setIncome] = useState("");

  if (!user) return null;

  const saveIncome = () => {
    if (!income || isNaN(income)) {
      alert("Please enter a valid monthly income");
      return;
    }

    login({
      ...user,
      income: Number(income),
    });
  };

  const personaText = {
    Doctor: "Focus on long-term investments, insurance planning, and stable savings.",
    Freelancer: "Maintain emergency funds and manage irregular income efficiently.",
    Auditor: "Optimize tax planning and disciplined savings strategies.",
    "IT Professional": "Balance growth investments with consistent monthly savings.",
    "Business Person": "Monitor cash flow carefully and reinvest profits wisely.",
  };

  return (
    <MainLayout>
      {!user.income ? (
        <div className="glass" style={{ maxWidth: "400px" }}>
          <h2>Complete Your Profile</h2>
          <p style={{ color: "#cbd5e1" }}>
            Please enter your monthly income to receive personalized insights.
          </p>

          <input
            className="input"
            placeholder="Monthly Income (₹)"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
          />

          <button className="btn" onClick={saveIncome}>
            Save & Continue
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "20px" }}>
          <div className="glass">
            <h2>Hello {user.name}</h2>

            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>Monthly Income:</strong> ₹{user.income}</p>
          </div>

          <div className="glass">
            <h3>AI-Powered Financial Guidance</h3>
            <p style={{ color: "#cbd5e1" }}>
              {personaText[user.role]}
            </p>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
