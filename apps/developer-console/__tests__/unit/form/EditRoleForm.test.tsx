import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { toast } from "sonner"
import { EditRoleForm } from "../../../src/components/form/EditRoleForm"

vi.mock("sonner", () => ({
  toast: { success: vi.fn() },
}))

describe("EditRoleForm", () => {
  it("changes selected role and calls onSubmit", () => {
    const handleSubmit = vi.fn()
    render(<EditRoleForm onSubmit={handleSubmit} />)

    const devOption = screen.getByRole("radio", { name: /developer/i })
    fireEvent.click(devOption)
    fireEvent.click(screen.getByText("Confirm"))

    expect(toast.success).toHaveBeenCalledWith("Role updated to developer")
    expect(handleSubmit).toHaveBeenCalledWith("developer")
  })

  it("calls onCancel when Cancel is clicked", () => {
    const handleCancel = vi.fn()
    render(<EditRoleForm onCancel={handleCancel} />)

    fireEvent.click(screen.getByText("Cancel"))
    expect(handleCancel).toHaveBeenCalled()
  })
})
