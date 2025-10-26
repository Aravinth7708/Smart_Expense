"use client"

export default function Analytics({ transactions }) {
  const totalIncome = transactions.filter((tx) => tx.type === "income").reduce((sum, tx) => sum + tx.amount, 0)

  const totalExpense = transactions.filter((tx) => tx.type === "expense").reduce((sum, tx) => sum + tx.amount, 0)

  const avgTransaction = transactions.length > 0 ? (totalIncome + totalExpense) / transactions.length : 0

  const topCategory = (() => {
    const categories = {}
    transactions.forEach((tx) => {
      if (tx.type === "expense") {
        categories[tx.category] = (categories[tx.category] || 0) + tx.amount
      }
    })
    return Object.entries(categories).sort((a, b) => b[1] - a[1])[0] || ["N/A", 0]
  })()

  return (
    <div className="analytics-container">
      <div className="analytics-card">
        <div className="analytics-label">Total Income</div>
        <div className="analytics-value income">${totalIncome.toFixed(2)}</div>
      </div>

      <div className="analytics-card">
        <div className="analytics-label">Total Expense</div>
        <div className="analytics-value expense">${totalExpense.toFixed(2)}</div>
      </div>

      <div className="analytics-card">
        <div className="analytics-label">Avg Transaction</div>
        <div className="analytics-value">${avgTransaction.toFixed(2)}</div>
      </div>

      <div className="analytics-card">
        <div className="analytics-label">Top Category</div>
        <div className="analytics-value category">{topCategory[0]}</div>
      </div>
    </div>
  )
}
