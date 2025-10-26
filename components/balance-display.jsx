export default function BalanceDisplay({ balance }) {
  const isPositive = balance >= 0

  return (
    <div className="balance-card">
      <h2>Total Balance</h2>
      <div className={`balance-amount ${isPositive ? "positive" : "negative"}`}>${balance.toFixed(2)}</div>
      <p className="balance-label">{isPositive ? "✓ You are in surplus" : "⚠ You are in deficit"}</p>
    </div>
  )
}
