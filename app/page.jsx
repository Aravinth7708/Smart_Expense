"use client"

import { useState, useEffect } from "react"
import TransactionForm from "@/components/transaction-form"
import BalanceDisplay from "@/components/balance-display"
import TransactionList from "@/components/transaction-list"
import ChartDisplay from "@/components/chart-display"
import BudgetTracker from "@/components/budget-tracker"
import Analytics from "@/components/analytics"
import AccountCashTracker from "@/components/account-cash-tracker"
import "./page.css"

export default function Home() {
  const [transactions, setTransactions] = useState([])
  const [balance, setBalance] = useState(0)
  const [darkMode, setDarkMode] = useState(true)
  const [budget, setBudget] = useState(0)
  const [filterType, setFilterType] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [accountBalance, setAccountBalance] = useState(0)
  const [cashInHand, setCashInHand] = useState(0)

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
    const newTransactions = [...transactions, { ...transaction, id: Date.now() }]
    setTransactions(newTransactions)
    calculateBalance(newTransactions)
    localStorage.setItem("transactions", JSON.stringify(newTransactions))

    // Update account or cash balance based on source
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
