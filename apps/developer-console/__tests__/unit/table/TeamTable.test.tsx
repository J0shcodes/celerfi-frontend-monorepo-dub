import { fireEvent } from "@testing-library/react"
import { render, screen } from "../../test-setup"
import { describe, it, expect, vi } from "vitest"
import TeamTable from "../../../src/components/table/TeamTable"

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
  },
}))

describe("TeamTable", () => {
  const triggerEditRoleModal = vi.fn()
  const triggerRemoveMemberModal = vi.fn()

  vi.mock("../../../src/hooks/useTeam", () => ({
    useTeam: () => ({
      team: [
        {
          id: 1,
          name: "Joshua",
          email: "joshua@celerfi.io",
          role: "developer",
          status: "active",
        },
        {
          id: 2,
          name: "Moses",
          email: "moses@celerfi.io",
          role: "designer",
          status: "pending",
        },
      ],
    }),
  }))

  // Mock next/image
  vi.mock("next/image", () => ({
    __esModule: true,
    default: (props: any) => {
      // eslint-disable-next-line @next/next/no-img-element
      return <img {...props} alt={props.alt || "mocked image"} />
    },
  }))

  it("renders the table with header title", () => {
    render(
      <TeamTable
        triggerEditRoleModal={triggerEditRoleModal}
        triggerRemoveMemberModal={triggerRemoveMemberModal}
      />
    )

    expect(screen.getByText("Configure Your Team")).toBeInTheDocument()
  })

  it("shows active member with green status", () => {
    render(
      <TeamTable
        triggerEditRoleModal={triggerEditRoleModal}
        triggerRemoveMemberModal={triggerRemoveMemberModal}
      />
    )

    const status = screen.getByText("active")
    expect(status).toHaveClass("text-green-shade-1")
  })

  it("shows pending member with yellow status", () => {
    render(
      <TeamTable
        triggerEditRoleModal={triggerEditRoleModal}
        triggerRemoveMemberModal={triggerRemoveMemberModal}
      />
    )

    const status = screen.getByText("pending")
    expect(status).toHaveClass("text-yellow-shade-2")
  })

  it("renders correct actions for active member", async () => {
    render(
      <TeamTable
        triggerEditRoleModal={triggerEditRoleModal}
        triggerRemoveMemberModal={triggerRemoveMemberModal}
      />
    )

    // Assume PopoverMenu trigger is a button (first corresponds to active member)
    const buttons = screen.getAllByRole("button")
    const activeTrigger = buttons[0]
    fireEvent.click(activeTrigger)

    expect(await screen.findByText("Edit Role")).toBeInTheDocument()
    expect(await screen.findByText("Remove")).toBeInTheDocument()
  })

  it("renders correct actions for pending member", async () => {
    render(
      <TeamTable
        triggerEditRoleModal={triggerEditRoleModal}
        triggerRemoveMemberModal={triggerRemoveMemberModal}
      />
    )

    const buttons = screen.getAllByRole("button")
    const pendingTrigger = buttons[1]
    fireEvent.click(pendingTrigger)

    expect(await screen.findByText("Resend Invite")).toBeInTheDocument()
  })
})
