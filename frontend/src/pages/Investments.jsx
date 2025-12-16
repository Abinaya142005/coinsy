import MainLayout from "../layout/MainLayout";
import { useAuth } from "../context/AuthContext";

export default function Investments() {
  const { user } = useAuth();

  if (!user || !user.income) {
    return (
      <MainLayout>
        <div className="glass">
          <h2>Investment Suggestions</h2>
          <p style={{ color: "#cbd5e1" }}>
            Please enter your monthly income in the Dashboard to view investment insights.
          </p>
        </div>
      </MainLayout>
    );
  }

  const personaInvestments = {
    Doctor: [
      "Long-term mutual funds (Index / Large-cap)",
      "Health insurance & retirement planning",
      "Low-risk government bonds"
    ],
    Freelancer: [
      "Emergency fund (6 months)",
      "Short-term debt funds",
      "Flexible SIP investments"
    ],
    Auditor: [
      "Tax-saving instruments (ELSS)",
      "Balanced mutual funds",
      "Fixed-income assets"
    ],
    "IT Professional": [
      "Equity mutual funds",
      "US stock exposure",
      "Retirement SIP planning"
    ],
    "Business Person": [
      "Reinvest profits into business",
      "Diversified equity funds",
      "Commercial real estate"
    ]
  };

  return (
    <MainLayout>
      <div className="glass">
        <h2>AI Investment Suggestions</h2>

        <p style={{ color: "#94a3b8" }}>
          Based on your income, expenses, and role
        </p>

        <div style={{ marginTop: "15px" }}>
          <p><strong>Role:</strong> {user.role}</p>
          <p><strong>Monthly Income:</strong> ₹{user.income}</p>
        </div>

        <div style={{ marginTop: "20px" }}>
          <h3>Recommended Investments</h3>

          <ul style={{ marginTop: "10px", color: "#e5e7eb" }}>
            {personaInvestments[user.role]?.map((item, index) => (
              <li key={index} style={{ marginBottom: "8px" }}>
                • {item}
              </li>
            ))}
          </ul>
        </div>

        <p style={{ marginTop: "20px", color: "#64748b" }}>
          AI will further personalize these suggestions once expense categorization is enabled.
        </p>
      </div>
    </MainLayout>
  );
}
