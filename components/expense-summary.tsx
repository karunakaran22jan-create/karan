"use client"

import { Card, CardContent } from "@/components/ui/card"
import { DollarSign, Receipt, TrendingUp, PieChart } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseSummaryProps {
  expenses: Expense[]
}

export function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const totalCount = expenses.length

  // Calculate category breakdown
  const categoryTotals = expenses.reduce(
    (acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount
      return acc
    },
    {} as Record<string, number>,
  )

  const topCategory = Object.entries(categoryTotals).reduce(
    (max, [category, amount]) => (amount > max.amount ? { category, amount } : max),
    { category: "None", amount: 0 },
  )

  const averageExpense = totalCount > 0 ? totalAmount / totalCount : 0

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const summaryCards = [
    {
      title: "Total Expenses",
      value: formatCurrency(totalAmount),
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "Number of Expenses",
      value: totalCount.toString(),
      icon: Receipt,
      color: "text-blue-600",
    },
    {
      title: "Average Expense",
      value: formatCurrency(averageExpense),
      icon: TrendingUp,
      color: "text-purple-600",
    },
    {
      title: "Top Category",
      value: topCategory.category,
      subtitle: formatCurrency(topCategory.amount),
      icon: PieChart,
      color: "text-orange-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {summaryCards.map((card, index) => (
        <Card key={index} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground mb-1">{card.title}</p>
                <p className="text-2xl font-bold text-foreground">{card.value}</p>
                {card.subtitle && <p className="text-sm text-muted-foreground mt-1">{card.subtitle}</p>}
              </div>
              <div className={`${card.color} opacity-80`}>
                <card.icon className="w-8 h-8" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
