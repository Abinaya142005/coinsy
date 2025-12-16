import { useState } from "react";
import MainLayout from "../layout/MainLayout";

export default function Reports() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  return (
    <MainLayout>
      <div style={{ maxWidth: "900px", display: "grid", gap: "24px" }}>
        
        {/* Report Controls */}
        <div className="glass">
          <h2>Financial Reports</h2>

          <p style={{ color: "#cbd5e1", marginBottom: "16px" }}>
            Generate AI-powered expense reports for any selected date range.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "14px",
              marginBottom: "16px",
            }}
          >
            <div>
              <label style={{ fontSize: "14px", color: "#94a3b8" }}>
                From Date
              </label>
              <input
                className="input"
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: "14px", color: "#94a3b8" }}>
                To Date
              </label>
              <input
                className="input"
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: "14px" }}>
            <button className="btn">Generate Report</button>
            <button className="btn">Download PDF</button>
          </div>
        </div>

        {/* Report Output */}
        <div className="glass">
          <h3>Expense Summary</h3>

          <p style={{ color: "#94a3b8", marginBottom: "8px" }}>
            Categorized expenses and insights will appear here after AI analysis.
          </p>

          <p style={{ color: "#64748b" }}>
            Data is dynamically fetched from the backend based on the selected
            date range and processed using AI-driven categorization.
          </p>

          {/* Backend will render expense table & insights here */}
        </div>
      </div>
    </MainLayout>
  );
}
