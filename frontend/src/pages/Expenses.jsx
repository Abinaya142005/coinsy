import { useState } from "react";
import MainLayout from "../layout/MainLayout";

export default function Expenses() {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleAddExpense = () => {
    if (!amount || !description) {
      alert("Please enter amount and description");
      return;
    }

    alert("Expense submitted for AI categorization");

    setAmount("");
    setDescription("");
  };

  return (
    <MainLayout>
      <div className="glass">
        <h2>Add Expense</h2>

        <input
          className="input"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          className="input"
          placeholder="Description (e.g., groceries, fuel)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          className="input"
          type="file"
          accept=".jpg,.png,.pdf"
        />

        <button className="btn" onClick={handleAddExpense}>
          Submit Expense
        </button>

        <p style={{ marginTop: "10px", color: "#cbd5e1" }}>
          Expenses will be categorized automatically using AI.
        </p>
      </div>
    </MainLayout>
  );
}
