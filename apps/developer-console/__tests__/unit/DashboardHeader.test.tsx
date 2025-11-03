import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import DashboardHeader from "../../src/components/DashboardHeader"

describe("DashboardHeader", () => {
  it("renders title and text", () => {
    render(
      <DashboardHeader title="Test Title" text="Test Text" hasButton={false} />
    )
    expect(screen.getByText("Test Title")).toBeInTheDocument()
    expect(screen.getByText("Test Text")).toBeInTheDocument()
  })

  it("renders button when hasButton is true", () => {
    render(<DashboardHeader title="T" text="X" hasButton buttonText="Click" />)
    expect(screen.getByRole("button", { name: "Click" })).toBeInTheDocument()
  })

  it("calls onButtonClick when button is clicked", () => {
    const onClick = vi.fn()
    render(
      <DashboardHeader
        title="T"
        text="X"
        hasButton
        buttonText="Click"
        onButtonClick={onClick}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Click" }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
