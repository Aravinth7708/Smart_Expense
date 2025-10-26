"use client"

import { useEffect, useRef } from "react"

export default function ChartDisplay({ transactions }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!canvasRef.current || transactions.length === 0) return

    // Calculate category totals
    const categoryTotals = {}
    transactions.forEach((tx) => {
      if (!categoryTotals[tx.category]) {
        categoryTotals[tx.category] = { income: 0, expense: 0 }
      }
      categoryTotals[tx.category][tx.type] += tx.amount
    })

    // Prepare data for pie chart
    const labels = Object.keys(categoryTotals)
    const expenseData = labels.map((cat) => categoryTotals[cat].expense)
    const incomeData = labels.map((cat) => categoryTotals[cat].income)

    drawChart(canvasRef.current, labels, expenseData, incomeData)
  }, [transactions])

  const drawChart = (canvas, labels, expenseData, incomeData) => {
    const ctx = canvas.getContext("2d")
    const width = canvas.width
    const height = canvas.height

    // Clear canvas
    ctx.fillStyle = "#1a1a1a"
    ctx.fillRect(0, 0, width, height)

    // Draw title
    ctx.fillStyle = "#ffffff"
    ctx.font = "bold 16px sans-serif"
    ctx.fillText("Expense Breakdown by Category", 20, 30)

    // Calculate pie chart
    const centerX = width / 2
    const centerY = height / 2 + 20
    const radius = 80

    const total = expenseData.reduce((a, b) => a + b, 0)
    if (total === 0) {
      ctx.fillStyle = "#666"
      ctx.font = "14px sans-serif"
      ctx.fillText("No expense data to display", centerX - 80, centerY)
      return
    }

    const colors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"]
    let currentAngle = -Math.PI / 2

    expenseData.forEach((value, index) => {
      if (value === 0) return

      const sliceAngle = (value / total) * 2 * Math.PI

      // Draw slice
      ctx.fillStyle = colors[index % colors.length]
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle)
      ctx.closePath()
      ctx.fill()

      // Draw label
      const labelAngle = currentAngle + sliceAngle / 2
      const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7)
      const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7)

      ctx.fillStyle = "#ffffff"
      ctx.font = "bold 12px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText(`${Math.round((value / total) * 100)}%`, labelX, labelY)

      currentAngle += sliceAngle
    })

    // Draw legend
    let legendY = height - 80
    ctx.font = "12px sans-serif"
    labels.forEach((label, index) => {
      if (expenseData[index] === 0) return

      ctx.fillStyle = colors[index % colors.length]
      ctx.fillRect(20, legendY, 12, 12)

      ctx.fillStyle = "#ffffff"
      ctx.textAlign = "left"
      ctx.fillText(`${label}: $${expenseData[index].toFixed(2)}`, 40, legendY + 10)

      legendY += 20
    })
  }

  return (
    <div className="chart-container">
      <h3>Expense Visualization</h3>
      <canvas ref={canvasRef} width={400} height={400} className="chart-canvas" />
    </div>
  )
}
