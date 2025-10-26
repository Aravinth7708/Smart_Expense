"use client"

import { useState } from "react"

const CATEGORIES = {
  income: ["Salary", "Freelance", "Investment", "Bonus", "Other"],
  expense: ["Food", "Transport", "Entertainment", "Utilities", "Shopping", "Health", "Other"],
}

export default function TransactionForm({ onAddTransaction }) {
  const [type, setType] = useState("expense")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState(CATEGORIES.expense[0])
  const [description, setDescription] = useState("")
  const [source, setSource] = useState("account")

  const handleTypeChange = (newType) => {
    setType(newType)
    setCategory(CATEGORIES[newType][0])
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!amount || Number.parseFloat(amount) <= 0) {
      alert("Please enter a valid amount")
      return
    }

    onAddTransaction({
      type,
      amount: Number.parseFloat(amount),
      category,
      description: description || category,
      date: new Date().toLocaleDateString(),
      source: source,
    })

    setAmount("")
    setDescription("")
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h3>Add Transaction</h3>

      <div className="form-group">
        <label>Type</label>
        <div className="type-buttons">
          <button
            type="button"
            className={`type-btn ${type === "income" ? "active income" : ""}`}
            onClick={() => handleTypeChange("income")}
          >
            Income
          </button>
          <button
            type="button"
            className={`type-btn ${type === "expense" ? "active expense" : ""}`}
            onClick={() => handleTypeChange("expense")}
          >
            Expense
          </button>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="amount">Amount</label>
        <input
          id="amount"
          type="number"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          step="0.01"
          min="0"
        />
      </div>

      <div className="form-group">
        <label htmlFor="source">{type === "income" ? "Income To" : "Expense From"}</label>
        <div className="source-buttons">
          <button
            type="button"
            className={`source-btn ${source === "account" ? "active" : ""}`}
            onClick={() => setSource("account")}
          >
            🏦 Account
          </button>
          <button
            type="button"
            className={`source-btn ${source === "cash" ? "active" : ""}`}
            onClick={() => setSource("cash")}
          >
            💵 Cash
          </button>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES[type].map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description (optional)</label>
        <input
          id="description"
          type="text"
          placeholder="Add a note..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <button type="submit" className="submit-btn">
        Add Transaction
      </button>
    </form>
  )
}
