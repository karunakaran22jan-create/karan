"use client"

import { useState, useEffect } from "react"
import { LoginForm } from "@/components/login-form"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseList } from "@/components/expense-list"
import { ExpenseSummary } from "@/components/expense-summary"
import { ExpenseFilters } from "@/components/expense-filters"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PlusCircle, Download, Trash2, LogOut } from "lucide-react"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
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
import { useToast } from "@/hooks/use-toast"

export interface Expense {
  id: string
  date: string
  description: string
  amount: number
  category: string
}

export type Category = "Food" | "Transport" | "Groceries" | "Rent" | "Utilities" | "Entertainment" | "Other"

export const CATEGORIES: Category[] = ["Food", "Transport", "Groceries", "Rent", "Utilities", "Entertainment", "Other"]

export default function ExpenseTracker() {
  const [currentUser, setCurrentUser] = useState<string | null>(null)
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([])
  const [selectedMonth, setSelectedMonth] = useState<string>("")
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser")
    if (savedUser) {
      setCurrentUser(savedUser)
    }
  }, [])

  useEffect(() => {
    if (currentUser) {
      const savedExpenses = localStorage.getItem(`expenses_${currentUser}`)
      if (savedExpenses) {
        const parsedExpenses = JSON.parse(savedExpenses)
        setExpenses(parsedExpenses)
        setFilteredExpenses(parsedExpenses)
      }
    }
  }, [currentUser])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`expenses_${currentUser}`, JSON.stringify(expenses))
    }
  }, [expenses, currentUser])

  const handleLogin = (userId: string) => {
    setCurrentUser(userId)
    localStorage.setItem("currentUser", userId)
    toast({
      title: "Login Successful",
      description: `Welcome back, ${userId}!`,
    })
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setExpenses([])
    setFilteredExpenses([])
    setSelectedMonth("")
    setSearchTerm("")
    localStorage.removeItem("currentUser")
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    })
  }

  const addExpense = (expenseData: Omit<Expense, "id">) => {
    const newExpense: Expense = {
      ...expenseData,
      id: Date.now().toString(),
    }
    setExpenses((prev) => [...prev, newExpense])
    setIsFormOpen(false)
    toast({
      title: "Expense Added",
      description: "Your expense has been successfully added.",
    })
  }

  const updateExpense = (updatedExpense: Expense) => {
    setExpenses((prev) => prev.map((expense) => (expense.id === updatedExpense.id ? updatedExpense : expense)))
    setEditingExpense(null)
    setIsFormOpen(false)
    toast({
      title: "Expense Updated",
      description: "Your expense has been successfully updated.",
    })
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
    toast({
      title: "Expense Deleted",
      description: "Your expense has been successfully deleted.",
    })
  }

  const exportToCSV = () => {
    if (expenses.length === 0) {
      toast({
        title: "No Data",
        description: "There are no expenses to export.",
        variant: "destructive",
      })
      return
    }

    const headers = ["Date", "Description", "Amount", "Category"]
    const csvContent = [
      headers.join(","),
      ...expenses.map((expense) => [expense.date, expense.description, expense.amount, expense.category].join(",")),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `expenses-${currentUser}-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    toast({
      title: "Export Successful",
      description: "Your expenses have been exported to CSV.",
    })
  }

  const clearAllExpenses = () => {
    setExpenses([])
    setSelectedMonth("")
    setSearchTerm("")
    toast({
      title: "All Data Cleared",
      description: "All expenses have been successfully deleted.",
    })
  }

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingExpense(null)
  }

  if (!currentUser) {
    return <LoginForm onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen gradient-bg">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8 p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-3 text-balance">
                Daily Expense Tracker
              </h1>
              <p className="text-muted-foreground text-xl mb-2">Track and manage your everyday expenses with ease</p>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                <p className="text-sm text-muted-foreground">
                  Logged in as: <span className="font-semibold text-primary">{currentUser}</span>
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="hover:bg-primary hover:text-white transition-all duration-300 bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-8">
          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <PlusCircle className="w-4 h-4 mr-2" />
                Add Expense
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <ExpenseForm
                onSubmit={editingExpense ? updateExpense : addExpense}
                onCancel={handleCloseForm}
                initialData={editingExpense}
              />
            </DialogContent>
          </Dialog>

          <Button
            variant="outline"
            onClick={exportToCSV}
            disabled={expenses.length === 0}
            className="border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 bg-transparent"
          >
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                disabled={expenses.length === 0}
                className="bg-gradient-to-r from-destructive to-red-600 hover:from-destructive/90 hover:to-red-600/90 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete all your expenses.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={clearAllExpenses}>Delete All</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <Card className="expense-card animate-slide-in shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-t-lg">
                <CardTitle className="text-2xl font-bold text-primary">📊 Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ExpenseSummary expenses={filteredExpenses} />
              </CardContent>
            </Card>
          </div>
          <div>
            <Card className="expense-card animate-slide-in shadow-lg" style={{ animationDelay: "0.1s" }}>
              <CardHeader className="bg-gradient-to-r from-secondary/5 to-primary/5 rounded-t-lg">
                <CardTitle className="text-2xl font-bold text-primary">🔍 Filters</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ExpenseFilters
                  selectedMonth={selectedMonth}
                  searchTerm={searchTerm}
                  onMonthChange={setSelectedMonth}
                  onSearchChange={setSearchTerm}
                />
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="expense-card animate-slide-in shadow-lg" style={{ animationDelay: "0.2s" }}>
          <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-t-lg">
            <CardTitle className="text-2xl font-bold text-primary">
              💰 Expenses{" "}
              {filteredExpenses.length !== expenses.length && (
                <span className="text-lg font-normal text-muted-foreground">
                  ({filteredExpenses.length} of {expenses.length})
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ExpenseList expenses={filteredExpenses} onEdit={handleEditExpense} onDelete={deleteExpense} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
