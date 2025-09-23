import { Modal, Button, Stack } from "react-bootstrap"
import { currencyFormatter } from "../utils"
import { useBudgets, UNCATEGORIZED_BUDGET_ID } from "../context/BudgetsContext"

export default function ViewExpensesModal({ budgetId, handleClose }) {
  const { getBudgetExpenses, budgets, deleteBudget, deleteExpense } = useBudgets()

  // Don’t render anything if no budget is selected
  if (!budgetId) return null

  // Find current budget info
  const isUncategorized = budgetId === UNCATEGORIZED_BUDGET_ID
  const budget = isUncategorized
    ? { id: UNCATEGORIZED_BUDGET_ID, name: "Uncategorized" }
    : budgets.find(b => b.id === budgetId)

  const expenses = getBudgetExpenses(budgetId)

  function handleDeleteBudget() {
    deleteBudget(budget)
    handleClose()
  }

  return (
    <Modal show onHide={handleClose}>
      {/* Header */}
      <Modal.Header closeButton>
        <Modal.Title>
          <Stack direction="horizontal" gap="2">
            <div>Expenses - {budget?.name}</div>
            {!isUncategorized && (
              <Button
                variant="outline-danger"
                onClick={handleDeleteBudget}
              >
                Delete Budget
              </Button>
            )}
          </Stack>
        </Modal.Title>
      </Modal.Header>

      {/* Expenses list */}
      <Modal.Body>
        <Stack direction="vertical" gap="3">
          {expenses.map(expense => (
            <Stack
              key={expense.id}
              direction="horizontal"
              gap="2"
              className="align-items-center"
            >
              <div className="me-auto fs-5">{expense.description}</div>
              <div className="fs-6">
                {currencyFormatter.format(expense.amount)}
              </div>
              <Button
                size="sm"
                variant="outline-danger"
                onClick={() => deleteExpense(expense)}
              >
                &times;
              </Button>
            </Stack>
          ))}

          {expenses.length === 0 && (
            <div className="text-muted text-center">No expenses yet.</div>
          )}
        </Stack>
      </Modal.Body>
    </Modal>
  )
}
