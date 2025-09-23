import { useState } from "react"
import { Modal, Form, Button } from "react-bootstrap"
import { UNCATEGORIZED_BUDGET_ID, useBudgets } from "../context/BudgetsContext"

export default function AddExpenseModal({ show, handleClose, defaultBudgetId }) {
  const { addExpense, budgets } = useBudgets()

  // Local form state (easier than refs)
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [budgetId, setBudgetId] = useState(defaultBudgetId || UNCATEGORIZED_BUDGET_ID)

  function handleSubmit(e) {
    e.preventDefault()

    addExpense({
      description,
      amount: parseFloat(amount),
      budgetId,
    })

    // Reset form + close
    setDescription("")
    setAmount("")
    setBudgetId(defaultBudgetId || UNCATEGORIZED_BUDGET_ID)
    handleClose()
  }

  return (
    <Modal show={show} onHide={handleClose}>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>New Expense</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Description */}
          <Form.Group className="mb-3" controlId="description">
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />
          </Form.Group>

          {/* Amount */}
          <Form.Group className="mb-3" controlId="amount">
            <Form.Label>Amount</Form.Label>
            <Form.Control
              type="number"
              min={0}
              step={0.01}
              value={amount}
              onChange={e => setAmount(e.target.value)}
              required
            />
          </Form.Group>

          {/* Budget select */}
          <Form.Group className="mb-3" controlId="budgetId">
            <Form.Label>Budget</Form.Label>
            <Form.Select
              value={budgetId}
              onChange={e => setBudgetId(e.target.value)}
            >
              <option value={UNCATEGORIZED_BUDGET_ID}>Uncategorized</option>
              {budgets.map(budget => (
                <option key={budget.id} value={budget.id}>
                  {budget.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Submit */}
          <div className="d-flex justify-content-end">
            <Button variant="primary" type="submit">
              Add
            </Button>
          </div>
        </Modal.Body>
      </Form>
    </Modal>
  )
}
