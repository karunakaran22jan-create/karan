"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CATEGORIES, type Expense, type Category } from "@/app/page"

interface ExpenseFormProps {
  onSubmit: (expense: Omit<Expense, "id"> | Expense) => void
  onCancel: () => void
  initialData?: Expense | null
}

export function ExpenseForm({ onSubmit, onCancel, initialData }: ExpenseFormProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    description: "",
    amount: "",
    category: "" as Category | "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (initialData) {
      setFormData({
        date: initialData.date,
        description: initialData.description.trim(),
        amount: initialData.amount.toString(),
        category: initialData.category as Category,
      })
    }
  }, [initialData])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.description.trim()) {
      newErrors.description = "Description is required"
    }

    if (!formData.amount || Number.parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be a positive number"
    }

    if (!formData.category) {
      newErrors.category = "Category is required"
    }

    if (!formData.date) {
      newErrors.date = "Date is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    const expenseData = {
      date: formData.date,
      description: formData.description.trim(),
      amount: Number.parseFloat(formData.amount),
      category: formData.category as Category,
    }

    if (initialData) {
      onSubmit({ ...expenseData, id: initialData.id })
    } else {
      onSubmit(expenseData)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  return (
    <div className="p-2">
      <DialogHeader className="mb-6">
        <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          {initialData ? "✏️ Edit Expense" : "➕ Add New Expense"}
        </DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="date" className="text-sm font-semibold text-foreground">
            📅 Date
          </Label>
          <Input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => handleInputChange("date", e.target.value)}
            className={`transition-all duration-300 focus:ring-2 focus:ring-primary/20 ${
              errors.date ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
            }`}
          />
          {errors.date && <p className="text-sm text-destructive font-medium">{errors.date}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="description" className="text-sm font-semibold text-foreground">
            📝 Description
          </Label>
          <Input
            id="description"
            placeholder="Enter expense description"
            value={formData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            className={`transition-all duration-300 focus:ring-2 focus:ring-primary/20 ${
              errors.description ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
            }`}
          />
          {errors.description && <p className="text-sm text-destructive font-medium">{errors.description}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount" className="text-sm font-semibold text-foreground">
            💰 Amount ($)
          </Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => handleInputChange("amount", e.target.value)}
            className={`transition-all duration-300 focus:ring-2 focus:ring-primary/20 ${
              errors.amount ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
            }`}
          />
          {errors.amount && <p className="text-sm text-destructive font-medium">{errors.amount}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="category" className="text-sm font-semibold text-foreground">
            🏷️ Category
          </Label>
          <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
            <SelectTrigger
              className={`transition-all duration-300 focus:ring-2 focus:ring-primary/20 ${
                errors.category ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
              }`}
            >
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((category) => (
                <SelectItem key={category} value={category} className="hover:bg-primary/10">
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category && <p className="text-sm text-destructive font-medium">{errors.category}</p>}
        </div>

        <div className="flex gap-3 pt-6">
          <Button
            type="submit"
            className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            {initialData ? "Update Expense" : "Add Expense"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="flex-1 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 bg-transparent"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
