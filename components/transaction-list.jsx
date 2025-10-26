"use client"

export default function TransactionList({ transactions, onDeleteTransaction }) {
  const sortedTransactions = [...transactions].reverse()

  return (
    <div className="transactions-list">
      <h3>Transaction History</h3>

      {transactions.length === 0 ? (
        <p className="empty-state">No transactions yet. Add one to get started!</p>
      ) : (
        <div className="transactions-table">
          <div className="table-header">
            <div className="col-date">Date</div>
            <div className="col-description">Description</div>
            <div className="col-category">Category</div>
            <div className="col-source">Source</div>
            <div className="col-amount">Amount</div>
            <div className="col-action">Action</div>
          </div>

          {sortedTransactions.map((tx) => (
            <div key={tx.id} className="table-row">
              <div className="col-date">{tx.date}</div>
              <div className="col-description">{tx.description}</div>
              <div className="col-category">
                <span className={`category-badge ${tx.type}`}>{tx.category}</span>
              </div>
              <div className="col-source">
                <span className={`source-badge ${tx.source}`}>
                  {tx.source === "account" ? "🏦 Account" : "💵 Cash"}
                </span>
              </div>
              <div className={`col-amount ${tx.type}`}>
                {tx.type === "income" ? "+" : "-"}${tx.amount.toFixed(2)}
              </div>
              <div className="col-action">
                <button className="delete-btn" onClick={() => onDeleteTransaction(tx.id)} title="Delete transaction">
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
