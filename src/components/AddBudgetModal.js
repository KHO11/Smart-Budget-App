import { useState } from "react"
import { Modal, Form, Button } from "react-bootstrap"
import { useBudgets } from "../context/BudgetsContext"

export default function AddBudgetModal({ show, handleClose }) {
  const { addBudget } = useBudgets()

  // Form state
  const [name, setName] = useState("")
  const [max, setMax] = useState("")

  function handleSubmit(e) {
    e.preventDefault()

    addBudget({
      name,
      max: parseFloat(max),
    })

    // Reset form + close modal
    setName("")
    setMax("")
    handleClose()
  }

  return (
    <Modal show={show} onHide={handleClose}>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>New Budget</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Name field */}
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </Form.Group>

          {/* Max spending field */}
          <Form.Group className="mb-3" controlId="max">
            <Form.Label>Maximum Spending</Form.Label>
            <Form.Control
              type="number"
              min={0}
              step={0.01}
              value={max}
              onChange={e => setMax(e.target.value)}
              required
            />
          </Form.Group>

          {/* Submit button */}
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
