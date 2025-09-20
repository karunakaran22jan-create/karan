"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, X } from "lucide-react"

interface ExpenseFiltersProps {
  selectedMonth: string
  searchTerm: string
  onMonthChange: (month: string) => void
  onSearchChange: (search: string) => void
}

export function ExpenseFilters({ selectedMonth, searchTerm, onMonthChange, onSearchChange }: ExpenseFiltersProps) {
  // Generate month options for the current year and previous year
  const generateMonthOptions = () => {
    const options = []
    const currentDate = new Date()
    const currentYear = currentDate.getFullYear()

    // Add months for current year and previous year
    for (let year = currentYear; year >= currentYear - 1; year--) {
      for (let month = year === currentYear ? currentDate.getMonth() : 11; month >= 0; month--) {
        const date = new Date(year, month, 1)
        const value = `${year}-${String(month + 1).padStart(2, "0")}`
        const label = date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
        })
        options.push({ value, label })
      }
    }

    return options
  }

  const monthOptions = generateMonthOptions()

  const clearFilters = () => {
    onMonthChange("")
    onSearchChange("")
  }

  const hasActiveFilters = selectedMonth || searchTerm

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="search">Search</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            id="search"
            placeholder="Search by description or category..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="month">Filter by Month</Label>
        <Select value={selectedMonth} onValueChange={onMonthChange}>
          <SelectTrigger>
            <SelectValue placeholder="All months" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All months</SelectItem>
            {monthOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters && (
        <Button variant="outline" onClick={clearFilters} className="w-full bg-transparent">
          <X className="w-4 h-4 mr-2" />
          Clear Filters
        </Button>
      )}
    </div>
  )
}
