"use client"

import { useState } from "react"

export default function BudgetTracker({ budget, transactions, onBudgetUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [inputValue, setInputValue] = useState(budget.toString())

  const monthlyExpenses = transactions.filter((tx) => tx.type === "expense").reduce((sum, tx) => sum + tx.amount, 0)

  const budgetPercentage = budget > 0 ? (monthlyExpenses / budget) * 100 : 0
  const isOverBudget = monthlyExpenses > budget && budget > 0
  const remaining = budget - monthlyExpenses

  const handleSaveBudget = () => {
    const newBudget = Number.parseFloat(inputValue)
    if (newBudget > 0) {
      onBudgetUpdate(newBudget)
      setIsEditing(false)
    }
  }

  return (
    <div className="budget-card">
      <div className="budget-header">
        <h3>Monthly Budget</h3>
        <button className="edit-btn" onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? "✓" : "✎"}
        </button>
      </div>

      {isEditing ? (
        <div className="budget-edit">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter budget amount"
            min="0"
            step="0.01"
          />
          <button onClick={handleSaveBudget} className="save-btn">
            Save
          </button>
        </div>
      ) : (
        <>
          <div className="budget-info">
            <div className="budget-amount">${budget.toFixed(2)}</div>
            <div className="budget-status">
              <span className={isOverBudget ? "over-budget" : "within-budget"}>
                {isOverBudget ? "⚠️ Over Budget" : "✓ Within Budget"}
              </span>
            </div>
          </div>

          <div className="budget-progress">
            <div className="progress-bar">
              <div
                className={`progress-fill ${isOverBudget ? "over" : "normal"}`}
                style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
              />
            </div>
            <div className="progress-text">
              <span>${monthlyExpenses.toFixed(2)} spent</span>
              <span className={remaining >= 0 ? "positive" : "negative"}>
                ${remaining.toFixed(2)} {remaining >= 0 ? "remaining" : "over"}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
