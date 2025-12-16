import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.title}>Coinsy</h2>

      <div style={styles.menu}>
        <button style={styles.btn} onClick={() => navigate("/dashboard")}>
          Dashboard
        </button>

        <button style={styles.btn} onClick={() => navigate("/expenses")}>
          Expenses
        </button>

        <button style={styles.btn} onClick={() => navigate("/assistant")}>
          AI Assistant
        </button>

        <button style={styles.btn} onClick={() => navigate("/insights")}>
          Insights
        </button>

        <button style={styles.btn} onClick={() => navigate("/investments")}>
          Investments
        </button>

        <button style={styles.btn} onClick={() => navigate("/reports")}>
          Reports
        </button>
      </div>

      <button style={styles.logout} onClick={logout}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "260px",
    minHeight: "100vh",
    padding: "24px",
    background: "linear-gradient(180deg, #020617, #020617)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  title: {
    color: "white",
    marginBottom: "30px",
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  btn: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(135deg, #38bdf8, #6366f1)",
    color: "white",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },

  logout: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "#ef4444",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },
};
