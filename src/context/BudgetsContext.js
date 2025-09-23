import React, { createContext, useContext } from "react"
import { v4 as uuidV4 } from "uuid"
import useLocalStorage from "../hooks/useLocalStorage"

const BudgetsContext = createContext()

export const UNCATEGORIZED_BUDGET_ID = "Uncategorized"

// Hook to use this context
export function useBudgets() {
  return useContext(BudgetsContext)
}

export function BudgetsProvider({ children }) {
  const [budgets, setBudgets] = useLocalStorage("budgets", [])
  const [expenses, setExpenses] = useLocalStorage("expenses", [])

  // --- Expense methods ---
  function getBudgetExpenses(budgetId) {
    return expenses.filter(e => e.budgetId === budgetId)
  }

  function addExpense({ description, amount, budgetId }) {
    setExpenses(prev => [
      ...prev,
      { id: uuidV4(), description, amount, budgetId },
    ])
  }

  function deleteExpense({ id }) {
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

  // --- Budget methods ---
  function addBudget({ name, max }) {
    setBudgets(prev => {
      const exists = prev.some(b => b.name === name)
      if (exists) return prev
      return [...prev, { id: uuidV4(), name, max }]
    })
  }

  function deleteBudget({ id }) {
    // Move expenses to Uncategorized
    setExpenses(prev =>
      prev.map(expense =>
        expense.budgetId === id
          ? { ...expense, budgetId: UNCATEGORIZED_BUDGET_ID }
          : expense
      )
    )

    // Remove the budget itself
    setBudgets(prev => prev.filter(b => b.id !== id))
  }

  // --- Context value ---
  const value = {
    budgets,
    expenses,
    getBudgetExpenses,
    addExpense,
    addBudget,
    deleteBudget,
    deleteExpense,
  }

  return (
    <BudgetsContext.Provider value={value}>
      {children}
    </BudgetsContext.Provider>
  )
}
