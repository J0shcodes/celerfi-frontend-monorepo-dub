import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { PopoverMenu } from "./PopoverMenu"

describe("PopoverMenu", () => {
  it("renders default trigger when no custom trigger is provided", () => {
    render(<PopoverMenu items={[]} />)
    expect(screen.getByRole("button")).toBeInTheDocument()
  })

  it("renders custom trigger when provided", () => {
    render(<PopoverMenu items={[]} trigger={<button>Custom</button>} />)
    expect(screen.getByText("Custom")).toBeInTheDocument()
  })

  it("opens the menu when trigger is clicked", () => {
    render(<PopoverMenu items={[{ label: "Item 1", onClick: vi.fn() }]} />)
    fireEvent.click(screen.getByRole("button")) // open
    expect(screen.getByText("Item 1")).toBeInTheDocument()
  })

  it("calls onClick and closes when menu item is clicked", () => {
    const handleClick = vi.fn()
    render(
      <PopoverMenu
        items={[{ label: "Delete", onClick: handleClick, variant: "danger" }]}
      />
    )

    // open menu
    fireEvent.click(screen.getByRole("button"))

    // click menu item
    fireEvent.click(screen.getByText("Delete"))
    expect(handleClick).toHaveBeenCalledTimes(1)

    // menu should close after click
    expect(screen.queryByText("Delete")).not.toBeInTheDocument()
  })

  it("applies danger variant styles", () => {
    render(
      <PopoverMenu
        items={[{ label: "Danger", onClick: vi.fn(), variant: "danger" }]}
      />
    )
    fireEvent.click(screen.getByRole("button"))
    const item = screen.getByText("Danger")
    expect(item.className).toMatch(/danger|bb6b6b/i) // or exact class
  })
})
