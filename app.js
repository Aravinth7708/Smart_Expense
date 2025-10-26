"use client"

import React from "react"
import ReactDOM from "react-dom"
import Chart from "chart.js/auto"

const { useState, useEffect, useRef } = React

// Transaction Form Component
function TransactionForm({ onAddTransaction }) {
  const [type, setType] = useState("expense")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("food")
  const [source, setSource] = useState("account")

  const categories = {
    expense: ["food", "transport", "entertainment", "utilities", "shopping", "other"],
    income: ["salary", "freelance", "investment", "bonus", "other"],
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!amount || !description) {
      alert("Please fill all fields")
      return
    }

    onAddTransaction({
      type,
      amount: Number.parseFloat(amount),
      description,
      category,
      source,
      date: new Date().toLocaleDateString(),
    })

    setAmount("")
    setDescription("")
    setCategory(type === "expense" ? "food" : "salary")
  }

  return (
    <div className="transaction-form">
      <h3>Add Transaction</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Type</label>
          <div className="type-buttons">
            <button
              type="button"
              className={`type-btn ${type === "income" ? "active income" : ""}`}
              onClick={() => {
                setType("income")
                setCategory("salary")
              }}
            >
              💰 Income
            </button>
            <button
              type="button"
              className={`type-btn ${type === "expense" ? "active expense" : ""}`}
              onClick={() => {
                setType("expense")
                setCategory("food")
              }}
            >
              💸 Expense
            </button>
          </div>
        </div>

        <div className="form-group">
          <label>{type === "income" ? "Income From" : "Expense From"}</label>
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
          <label>Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories[type].map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="submit-btn">
          Add {type.charAt(0).toUpperCase() + type.slice(1)}
        </button>
      </form>
    </div>
  )
}

// Balance Display Component
function BalanceDisplay({ balance }) {
  return (
    <div className="balance-card">
      <h2>Total Balance</h2>
      <div className={`balance-amount ${balance >= 0 ? "positive" : "negative"}`}>${balance.toFixed(2)}</div>
      <p className="balance-label">{balance >= 0 ? "✅ You have surplus" : "⚠️ You have deficit"}</p>
    </div>
  )
}

// Transaction List Component
function TransactionList({ transactions, onDeleteTransaction }) {
  if (transactions.length === 0) {
    return (
      <div className="transactions-list">
        <h3>Transaction History</h3>
        <div className="empty-state">No transactions yet. Start by adding one!</div>
      </div>
    )
  }

  return (
    <div className="transactions-list">
      <h3>Transaction History</h3>
      <div className="transactions-table">
        <div className="table-header">
          <div>Date</div>
          <div>Description</div>
          <div>Category</div>
          <div>Source</div>
          <div>Amount</div>
          <div>Action</div>
        </div>
        {transactions.map((tx) => (
          <div key={tx.id} className="table-row">
            <div className="col-date" data-label="Date">
              {tx.date}
            </div>
            <div className="col-description" data-label="Description">
              {tx.description}
            </div>
            <div className="col-category" data-label="Category">
              <span className={`category-badge ${tx.type}`}>
                {tx.category.charAt(0).toUpperCase() + tx.category.slice(1)}
              </span>
            </div>
            <div className="col-source" data-label="Source">
              <span className={`source-badge ${tx.source}`}>{tx.source === "account" ? "🏦 Account" : "💵 Cash"}</span>
            </div>
            <div className={`col-amount ${tx.type}`} data-label="Amount">
              {tx.type === "income" ? "+" : "-"}${tx.amount.toFixed(2)}
            </div>
            <div className="col-action" data-label="Action">
              <button className="delete-btn" onClick={() => onDeleteTransaction(tx.id)} title="Delete transaction">
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Chart Display Component
function ChartDisplay({ transactions }) {
  const canvasRef = useRef(null)
  const chartRef = useRef(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const expensesByCategory = {}
    transactions
      .filter((tx) => tx.type === "expense")
      .forEach((tx) => {
        expensesByCategory[tx.category] = (expensesByCategory[tx.category] || 0) + tx.amount
      })

    const labels = Object.keys(expensesByCategory).map((cat) => cat.charAt(0).toUpperCase() + cat.slice(1))
    const data = Object.values(expensesByCategory)

    if (chartRef.current) {
      chartRef.current.destroy()
    }

    const ctx = canvasRef.current.getContext("2d")
    chartRef.current = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"],
            borderColor: "#0f172a",
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#cbd5e1",
              font: { size: 12 },
            },
          },
        },
      },
    })

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy()
      }
    }
  }, [transactions])

  return (
    <div className="chart-container">
      <h3>Expense Breakdown</h3>
      <canvas ref={canvasRef} className="chart-canvas"></canvas>
    </div>
  )
}

// Budget Tracker Component
function BudgetTracker({ budget, transactions, onBudgetUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [newBudget, setNewBudget] = useState(budget)

  const totalExpenses = transactions.filter((tx) => tx.type === "expense").reduce((sum, tx) => sum + tx.amount, 0)

  const remaining = budget - totalExpenses
  const percentage = budget > 0 ? (totalExpenses / budget) * 100 : 0

  const handleSave = () => {
    onBudgetUpdate(Number.parseFloat(newBudget))
    setIsEditing(false)
  }

  return (
    <div className="budget-card">
      <div className="budget-header">
        <h3>Monthly Budget</h3>
        <button className="edit-btn" onClick={() => setIsEditing(!isEditing)}>
          ✏️
        </button>
      </div>

      {isEditing ? (
        <div className="budget-edit">
          <input
            type="number"
            value={newBudget}
            onChange={(e) => setNewBudget(e.target.value)}
            placeholder="Enter budget"
          />
          <button className="save-btn" onClick={handleSave}>
            Save
          </button>
        </div>
      ) : (
        <>
          <div className="budget-info">
            <div className="budget-amount">${budget.toFixed(2)}</div>
            <div className={`budget-status ${remaining >= 0 ? "within-budget" : "over-budget"}`}>
              {remaining >= 0 ? `$${remaining.toFixed(2)} remaining` : `$${Math.abs(remaining).toFixed(2)} over budget`}
            </div>
          </div>

          <div className="budget-progress">
            <div className="progress-bar">
              <div
                className={`progress-fill ${percentage > 100 ? "over" : ""}`}
                style={{ width: `${Math.min(percentage, 100)}%` }}
              ></div>
            </div>
            <div className="progress-text">
              <span>${totalExpenses.toFixed(2)} spent</span>
              <span className={percentage > 100 ? "negative" : "positive"}>{percentage.toFixed(0)}%</span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// Analytics Component
function Analytics({ transactions }) {
  const totalIncome = transactions.filter((tx) => tx.type === "income").reduce((sum, tx) => sum + tx.amount, 0)

  const totalExpense = transactions.filter((tx) => tx.type === "expense").reduce((sum, tx) => sum + tx.amount, 0)

  const avgTransaction = transactions.length > 0 ? (totalIncome + totalExpense) / transactions.length : 0

  const topCategory =
    transactions.length > 0
      ? Object.entries(
          transactions.reduce((acc, tx) => {
            acc[tx.category] = (acc[tx.category] || 0) + 1
            return acc
          }, {}),
        ).sort((a, b) => b[1] - a[1])[0][0]
      : "N/A"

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
        <div className="analytics-value category">{topCategory.charAt(0).toUpperCase() + topCategory.slice(1)}</div>
      </div>
    </div>
  )
}

// Account Cash Tracker Component
function AccountCashTracker({ accountBalance, cashInHand, onAccountUpdate, onCashUpdate }) {
  const [editingAccount, setEditingAccount] = useState(false)
  const [editingCash, setEditingCash] = useState(false)
  const [newAccountAmount, setNewAccountAmount] = useState(accountBalance)
  const [newCashAmount, setNewCashAmount] = useState(cashInHand)

  const totalAssets = accountBalance + cashInHand

  return (
    <div className="account-cash-container">
      <div className="account-card">
        <div className="account-header">
          <div className="account-icon">🏦</div>
          <div className="account-info">
            <h3>Bank Account</h3>
            <p className="account-label">Digital Money</p>
          </div>
          <button className="edit-account-btn" onClick={() => setEditingAccount(!editingAccount)}>
            ✏️
          </button>
        </div>

        {editingAccount ? (
          <div className="account-edit">
            <input
              type="number"
              value={newAccountAmount}
              onChange={(e) => setNewAccountAmount(e.target.value)}
              placeholder="Enter amount"
              step="0.01"
            />
            <button
              className="save-account-btn"
              onClick={() => {
                onAccountUpdate(Number.parseFloat(newAccountAmount))
                setEditingAccount(false)
              }}
            >
              Save
            </button>
            <button className="cancel-btn" onClick={() => setEditingAccount(false)}>
              Cancel
            </button>
          </div>
        ) : (
          <div className="account-amount">${accountBalance.toFixed(2)}</div>
        )}
      </div>

      <div className="cash-card">
        <div className="cash-header">
          <div className="cash-icon">💵</div>
          <div className="cash-info">
            <h3>Cash in Hand</h3>
            <p className="cash-label">Physical Money</p>
          </div>
          <button className="edit-cash-btn" onClick={() => setEditingCash(!editingCash)}>
            ✏️
          </button>
        </div>

        {editingCash ? (
          <div className="cash-edit">
            <input
              type="number"
              value={newCashAmount}
              onChange={(e) => setNewCashAmount(e.target.value)}
              placeholder="Enter amount"
              step="0.01"
            />
            <button
              className="save-cash-btn"
              onClick={() => {
                onCashUpdate(Number.parseFloat(newCashAmount))
                setEditingCash(false)
              }}
            >
              Save
            </button>
            <button className="cancel-btn" onClick={() => setEditingCash(false)}>
              Cancel
            </button>
          </div>
        ) : (
          <div className="cash-amount">${cashInHand.toFixed(2)}</div>
        )}
      </div>

      <div className="total-assets-card">
        <div className="total-header">
          <div className="total-icon">💰</div>
          <div className="total-info">
            <h3>Total Assets</h3>
            <p className="total-label">Account + Cash</p>
          </div>
        </div>
        <div className="total-amount">${totalAssets.toFixed(2)}</div>
      </div>
    </div>
  )
}

// Main App Component
function App() {
  const [transactions, setTransactions] = useState([])
  const [balance, setBalance] = useState(0)
  const [darkMode, setDarkMode] = useState(true)
  const [budget, setBudget] = useState(0)
  const [filterType, setFilterType] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [accountBalance, setAccountBalance] = useState(0)
  const [cashInHand, setCashInHand] = useState(0)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedTransactions = localStorage.getItem("transactions")
    const savedBudget = localStorage.getItem("budget")
    const savedDarkMode = localStorage.getItem("darkMode")
    const savedAccountBalance = localStorage.getItem("accountBalance")
    const savedCashInHand = localStorage.getItem("cashInHand")

    if (savedTransactions) {
      const parsed = JSON.parse(savedTransactions)
      setTransactions(parsed)
      calculateBalance(parsed)
    }
    if (savedBudget) setBudget(Number.parseFloat(savedBudget))
    if (savedDarkMode) setDarkMode(JSON.parse(savedDarkMode))
    if (savedAccountBalance) setAccountBalance(Number.parseFloat(savedAccountBalance))
    if (savedCashInHand) setCashInHand(Number.parseFloat(savedCashInHand))
  }, [])

  // Update dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark-mode")
    } else {
      document.documentElement.classList.remove("dark-mode")
    }
    localStorage.setItem("darkMode", JSON.stringify(darkMode))
  }, [darkMode])

  const calculateBalance = (txns) => {
    const total = txns.reduce((sum, tx) => {
      return tx.type === "income" ? sum + tx.amount : sum - tx.amount
    }, 0)
    setBalance(total)
  }

  const handleAddTransaction = (transaction) => {
    const newTransaction = { ...transaction, id: Date.now() }
    const newTransactions = [...transactions, newTransaction]
    setTransactions(newTransactions)
    calculateBalance(newTransactions)
    localStorage.setItem("transactions", JSON.stringify(newTransactions))

    // Update account or cash balance
    if (transaction.type === "income") {
      if (transaction.source === "account") {
        const newAccountBalance = accountBalance + transaction.amount
        setAccountBalance(newAccountBalance)
        localStorage.setItem("accountBalance", newAccountBalance.toString())
      } else {
        const newCashBalance = cashInHand + transaction.amount
        setCashInHand(newCashBalance)
        localStorage.setItem("cashInHand", newCashBalance.toString())
      }
    } else {
      if (transaction.source === "account") {
        const newAccountBalance = accountBalance - transaction.amount
        setAccountBalance(newAccountBalance)
        localStorage.setItem("accountBalance", newAccountBalance.toString())
      } else {
        const newCashBalance = cashInHand - transaction.amount
        setCashInHand(newCashBalance)
        localStorage.setItem("cashInHand", newCashBalance.toString())
      }
    }
  }

  const handleDeleteTransaction = (id) => {
    const transactionToDelete = transactions.find((tx) => tx.id === id)

    if (transactionToDelete) {
      if (transactionToDelete.type === "income") {
        if (transactionToDelete.source === "account") {
          const newAccountBalance = accountBalance - transactionToDelete.amount
          setAccountBalance(newAccountBalance)
          localStorage.setItem("accountBalance", newAccountBalance.toString())
        } else {
          const newCashBalance = cashInHand - transactionToDelete.amount
          setCashInHand(newCashBalance)
          localStorage.setItem("cashInHand", newCashBalance.toString())
        }
      } else {
        if (transactionToDelete.source === "account") {
          const newAccountBalance = accountBalance + transactionToDelete.amount
          setAccountBalance(newAccountBalance)
          localStorage.setItem("accountBalance", newAccountBalance.toString())
        } else {
          const newCashBalance = cashInHand + transactionToDelete.amount
          setCashInHand(newCashBalance)
          localStorage.setItem("cashInHand", newCashBalance.toString())
        }
      }
    }

    const newTransactions = transactions.filter((tx) => tx.id !== id)
    setTransactions(newTransactions)
    calculateBalance(newTransactions)
    localStorage.setItem("transactions", JSON.stringify(newTransactions))
  }

  const handleBudgetUpdate = (newBudget) => {
    setBudget(newBudget)
    localStorage.setItem("budget", newBudget.toString())
  }

  const handleAccountUpdate = (newAmount) => {
    setAccountBalance(newAmount)
    localStorage.setItem("accountBalance", newAmount.toString())
  }

  const handleCashUpdate = (newAmount) => {
    setCashInHand(newAmount)
    localStorage.setItem("cashInHand", newAmount.toString())
  }

  const handleExportData = () => {
    const dataToExport = {
      transactions,
      budget,
      accountBalance,
      cashInHand,
      exportDate: new Date().toLocaleString(),
    }
    const dataStr = JSON.stringify(dataToExport, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `expense-tracker-${new Date().toISOString().split("T")[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const filteredTransactions = transactions.filter((tx) => {
    const matchesType = filterType === "all" || tx.type === filterType
    const matchesSearch =
      tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesType && matchesSearch
  })

  return (
    <main className={`expense-tracker ${darkMode ? "dark" : "light"}`}>
      <div className="container">
        <header className="header">
          <div className="header-content">
            <h1>💰 Smart Expense Tracker</h1>
            <p>Manage your income and expenses with ease</p>
          </div>
          <div className="header-actions">
            <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} title="Toggle theme">
              {darkMode ? "☀️" : "🌙"}
            </button>
            <button className="export-btn" onClick={handleExportData} title="Export data">
              ⬇️ Export
            </button>
          </div>
        </header>

        <div className="top-section">
          <BudgetTracker budget={budget} transactions={transactions} onBudgetUpdate={handleBudgetUpdate} />
          <Analytics transactions={transactions} />
        </div>

        <div className="account-cash-section">
          <AccountCashTracker
            accountBalance={accountBalance}
            cashInHand={cashInHand}
            onAccountUpdate={handleAccountUpdate}
            onCashUpdate={handleCashUpdate}
          />
        </div>

        <div className="dashboard">
          <div className="left-section">
            <BalanceDisplay balance={balance} />
            <TransactionForm onAddTransaction={handleAddTransaction} />
          </div>

          <div className="right-section">
            <ChartDisplay transactions={transactions} />
          </div>
        </div>

        <div className="filter-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filterType === "all" ? "active" : ""}`}
              onClick={() => setFilterType("all")}
            >
              All
            </button>
            <button
              className={`filter-btn ${filterType === "income" ? "active" : ""}`}
              onClick={() => setFilterType("income")}
            >
              Income
            </button>
            <button
              className={`filter-btn ${filterType === "expense" ? "active" : ""}`}
              onClick={() => setFilterType("expense")}
            >
              Expense
            </button>
          </div>
        </div>

        <div className="transactions-section">
          <TransactionList transactions={filteredTransactions} onDeleteTransaction={handleDeleteTransaction} />
        </div>
      </div>
    </main>
  )
}

// Render the app
ReactDOM.render(<App />, document.getElementById("root"))
