import { render, screen, fireEvent } from "@testing-library/react"
import { vi } from "vitest"
import { toast } from "sonner"
import RemoveMemberModal from "../../../src/components/modal/team-modals/RemoveMemberModal"

vi.mock("sonner", () => ({
  toast: { success: vi.fn() },
}))

describe("RemoveMemberModal", () => {
  it("calls toast on confirm removal", () => {
    const handleOpenChange = vi.fn()
    render(<RemoveMemberModal open={true} onOpenChange={handleOpenChange} />)

    fireEvent.click(screen.getByRole("button", { name: /confirm removal/i }))

    expect(toast.success).toHaveBeenCalledWith("member removed successfully")
  })

  it("closes modal when cancel is clicked", () => {
    const handleOpenChange = vi.fn()
    render(<RemoveMemberModal open={true} onOpenChange={handleOpenChange} />)

    fireEvent.click(screen.getByText(/cancel/i))
    expect(handleOpenChange).toHaveBeenCalledWith(false)
  })
})
