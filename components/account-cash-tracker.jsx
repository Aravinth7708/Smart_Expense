"use client"

import { useState } from "react"

export default function AccountCashTracker({ accountBalance, cashInHand, onAccountUpdate, onCashUpdate }) {
  const [editingAccount, setEditingAccount] = useState(false)
  const [editingCash, setEditingCash] = useState(false)
  const [accountInput, setAccountInput] = useState(accountBalance.toString())
  const [cashInput, setCashInput] = useState(cashInHand.toString())

  const handleAccountSave = () => {
    const amount = Number.parseFloat(accountInput)
    if (!isNaN(amount)) {
      onAccountUpdate(amount)
      setEditingAccount(false)
    }
  }

  const handleCashSave = () => {
    const amount = Number.parseFloat(cashInput)
    if (!isNaN(amount)) {
      onCashUpdate(amount)
      setEditingCash(false)
    }
  }

  const totalLiquidAssets = accountBalance + cashInHand

  return (
    <div className="account-cash-container">
      <div className="account-card">
        <div className="account-header">
          <div className="account-icon">🏦</div>
          <div className="account-info">
            <h3>Bank Account</h3>
            <p className="account-label">Account Balance</p>
          </div>
          <button
            className="edit-account-btn"
            onClick={() => {
              setEditingAccount(!editingAccount)
              setAccountInput(accountBalance.toString())
            }}
            title="Edit account balance"
          >
            ✏️
          </button>
        </div>

        {editingAccount ? (
          <div className="account-edit">
            <input
              type="number"
              value={accountInput}
              onChange={(e) => setAccountInput(e.target.value)}
              placeholder="Enter amount"
              step="0.01"
            />
            <button className="save-account-btn" onClick={handleAccountSave}>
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
            <p className="cash-label">Physical Cash</p>
          </div>
          <button
            className="edit-cash-btn"
            onClick={() => {
              setEditingCash(!editingCash)
              setCashInput(cashInHand.toString())
            }}
            title="Edit cash amount"
          >
            ✏️
          </button>
        </div>

        {editingCash ? (
          <div className="cash-edit">
            <input
              type="number"
              value={cashInput}
              onChange={(e) => setCashInput(e.target.value)}
              placeholder="Enter amount"
              step="0.01"
            />
            <button className="save-cash-btn" onClick={handleCashSave}>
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
          <div className="total-icon">💎</div>
          <div className="total-info">
            <h3>Total Liquid Assets</h3>
            <p className="total-label">Account + Cash</p>
          </div>
        </div>
        <div className="total-amount">${totalLiquidAssets.toFixed(2)}</div>
      </div>
    </div>
  )
}
