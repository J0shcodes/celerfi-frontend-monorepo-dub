import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { toast } from "sonner"
import InviteMemberForm from "../../../src/components/form/InviteMemberForm"

vi.mock("sonner", () => ({
  toast: { success: vi.fn() },
}))

describe("InviteMemberForm", () => {
  it("submits form with email and role", () => {
    const handleSubmit = vi.fn()

    render(<InviteMemberForm onSubmit={handleSubmit} />)

    // Fill form
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "test@example.com" },
    })

    fireEvent.change(screen.getByLabelText(/role/i), {
      target: { value: "developer" },
    })

    // Submit form
    fireEvent.click(screen.getByText(/invite/i))

    expect(toast.success).toHaveBeenCalledWith(
      "Invitation sent to test@example.com for developer role"
    )
    expect(handleSubmit).toHaveBeenCalledWith("test@example.com", "developer")
  })

  it("calls onCancel when cancel button is clicked", () => {
    const handleCancel = vi.fn()
    render(<InviteMemberForm onCancel={handleCancel} />)

    fireEvent.click(screen.getByText(/cancel/i))
    expect(handleCancel).toHaveBeenCalled()
  })
})
