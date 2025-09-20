"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Calendar, DollarSign } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import type { Expense } from "@/app/page"

interface ExpenseListProps {
  expenses: Expense[]
  onEdit: (expense: Expense) => void
  onDelete: (id: string) => void
}

const categoryColors: Record<string, string> = {
  Food: "bg-gradient-to-r from-orange-400 to-red-400 text-white",
  Transport: "bg-gradient-to-r from-blue-400 to-cyan-400 text-white",
  Groceries: "bg-gradient-to-r from-green-400 to-emerald-400 text-white",
  Rent: "bg-gradient-to-r from-purple-400 to-pink-400 text-white",
  Utilities: "bg-gradient-to-r from-yellow-400 to-orange-400 text-white",
  Entertainment: "bg-gradient-to-r from-pink-400 to-rose-400 text-white",
  Other: "bg-gradient-to-r from-gray-400 to-slate-400 text-white",
}

const categoryEmojis: Record<string, string> = {
  Food: "🍕",
  Transport: "🚗",
  Groceries: "🛒",
  Rent: "🏠",
  Utilities: "⚡",
  Entertainment: "🎬",
  Other: "📦",
}

export function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-muted-foreground mb-4">
          <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
            <DollarSign className="w-12 h-12 text-primary" />
          </div>
          <p className="text-xl font-semibold text-foreground mb-2">No expenses found</p>
          <p className="text-muted-foreground">Add your first expense to get started tracking your spending</p>
        </div>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  return (
    <div className="space-y-4">
      {expenses.map((expense, index) => (
        <Card
          key={expense.id}
          className="expense-card animate-slide-in shadow-lg border-l-4 border-l-primary hover:border-l-secondary transition-all duration-300"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-bold text-lg text-foreground truncate">{expense.description}</h3>
                  <Badge className={`${categoryColors[expense.category] || categoryColors.Other} shadow-md`}>
                    <span className="mr-1">{categoryEmojis[expense.category] || "📦"}</span>
                    {expense.category}
                  </Badge>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="font-medium">{formatDate(expense.date)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-secondary" />
                    <span className="amount-display text-xl font-bold">{formatAmount(expense.amount)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 ml-6">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onEdit(expense)}
                  className="border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <Edit className="w-4 h-4" />
                </Button>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-destructive text-destructive hover:bg-destructive hover:text-white transition-all duration-300 shadow-md hover:shadow-lg bg-transparent"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-xl font-bold">Delete Expense</AlertDialogTitle>
                      <AlertDialogDescription className="text-base">
                        Are you sure you want to delete "{expense.description}"? This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="border-primary text-primary hover:bg-primary hover:text-white">
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => onDelete(expense.id)}
                        className="bg-gradient-to-r from-destructive to-red-600 hover:from-destructive/90 hover:to-red-600/90"
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
