import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect } from "vitest"

import { Card } from "./Card"

describe("Card", () => {
  it("renders with title and children", () => {
    render(
      <Card title="Test Card">
        <div>Card content</div>
      </Card>
    )

    expect(screen.getByText("Test Card")).toBeInTheDocument()
    expect(screen.getByText("Card content")).toBeInTheDocument()
  })

  it("renders title with correct styling", () => {
    render(
      <Card title="METRIC CARD">
        <div>Content</div>
      </Card>
    )

    const title = screen.getByText("METRIC CARD")
    expect(title).toHaveClass("uppercase")
  })

  it("renders info button with correct styling", () => {
    render(
      <Card title="Test Card">
        <div>Content</div>
      </Card>
    )

    const infoButton = screen.getByRole("button")
    expect(infoButton).toHaveClass(
      "cursor-pointer",
      "border-0",
      "bg-transparent",
      "p-0"
    )
  })

  it("renders card with correct container styling", () => {
    render(
      <Card title="Test Card">
        <div>Content</div>
      </Card>
    )

    const card = screen.getByText("Test Card").closest("div")
    expect(card).toHaveClass(
      "border-[#262626]",
      "rounded-lg",
      "border",
      "border-solid"
    )
  })

  it("renders header with correct styling", () => {
    render(
      <Card title="Test Card">
        <div>Content</div>
      </Card>
    )

    const header = screen.getByText("Test Card").closest("header")
    expect(header).toHaveClass(
      "bg-[#141414]",
      "flex",
      "justify-between",
      "rounded-t-lg",
      "px-2.5",
      "py-4"
    )
  })

  it("renders content area", () => {
    render(
      <Card title="Test Card">
        <div>Content</div>
      </Card>
    )

    expect(screen.getByText("Content")).toBeInTheDocument()
  })

  it("merges custom className with default classes", () => {
    render(
      <Card title="Test Card" className="custom-card">
        <div>Content</div>
      </Card>
    )

    const card = screen.getByText("Test Card").closest("div")
    expect(card).toHaveClass("custom-card")
    expect(card).toHaveClass("border-[#262626]") // Default class should still be present
  })

  it("renders complex children", () => {
    render(
      <Card title="Complex Card">
        <div>
          <h3>Subtitle</h3>
          <p>Description</p>
          <button>Action</button>
        </div>
      </Card>
    )

    expect(screen.getByText("Subtitle")).toBeInTheDocument()
    expect(screen.getByText("Description")).toBeInTheDocument()
    expect(screen.getByText("Action")).toBeInTheDocument()
  })

  it("renders multiple children elements", () => {
    render(
      <Card title="Multi Content Card">
        <div>First content</div>
        <span>Second content</span>
        <p>Third content</p>
      </Card>
    )

    expect(screen.getByText("First content")).toBeInTheDocument()
    expect(screen.getByText("Second content")).toBeInTheDocument()
    expect(screen.getByText("Third content")).toBeInTheDocument()
  })

  it("handles empty children", () => {
    render(<Card title="Empty Card">{null}</Card>)

    expect(screen.getByText("Empty Card")).toBeInTheDocument()
  })

  it("renders with long title", () => {
    const longTitle = "VERY LONG CARD TITLE THAT SHOULD STILL RENDER PROPERLY"
    render(
      <Card title={longTitle}>
        <div>Content</div>
      </Card>
    )

    expect(screen.getByText(longTitle)).toBeInTheDocument()
  })

  it("renders with special characters in title", () => {
    render(
      <Card title="CARD @#$%^&*()">
        <div>Content</div>
      </Card>
    )

    expect(screen.getByText("CARD @#$%^&*()")).toBeInTheDocument()
  })

  it("renders info icon with correct size", () => {
    render(
      <Card title="Test Card">
        <div>Content</div>
      </Card>
    )

    const infoIcon = screen.getByRole("button").querySelector("svg")
    expect(infoIcon).toHaveClass("flex", "self-center")
  })

  it("handles info button click", () => {
    render(
      <Card title="Test Card">
        <div>Content</div>
      </Card>
    )

    const infoButton = screen.getByRole("button")
    expect(() => fireEvent.click(infoButton)).not.toThrow()
  })

  it("renders without custom className", () => {
    render(
      <Card title="Test Card">
        <div>Content</div>
      </Card>
    )

    const card = screen.getByText("Test Card").closest("div")
    expect(card).toHaveClass("border-[#262626]")
    expect(card).not.toHaveClass("custom-class")
  })

  it("renders with undefined className", () => {
    render(
      <Card title="Test Card" className={undefined}>
        <div>Content</div>
      </Card>
    )

    const card = screen.getByText("Test Card").closest("div")
    expect(card).toHaveClass("border-[#262626]")
  })

  it("renders with empty string className", () => {
    render(
      <Card title="Test Card" className="">
        <div>Content</div>
      </Card>
    )

    const card = screen.getByText("Test Card").closest("div")
    expect(card).toHaveClass("border-[#262626]")
  })

  describe("accessibility", () => {
    it("has proper heading structure", () => {
      render(
        <Card title="Test Card">
          <div>Content</div>
        </Card>
      )

      const heading = screen.getByRole("heading", { level: 2 })
      expect(heading).toHaveTextContent("Test Card")
    })

    it("info button is keyboard accessible", () => {
      render(
        <Card title="Test Card">
          <div>Content</div>
        </Card>
      )

      const infoButton = screen.getByRole("button")
      infoButton.focus()
      expect(infoButton).toHaveFocus()
    })
  })

  describe("edge cases", () => {
    it("handles very long content", () => {
      const longContent = "A".repeat(1000)
      render(
        <Card title="Test Card">
          <div>{longContent}</div>
        </Card>
      )

      expect(screen.getByText(longContent)).toBeInTheDocument()
    })

    it("handles numeric children", () => {
      render(<Card title="Numeric Card">{42}</Card>)

      expect(screen.getByText("42")).toBeInTheDocument()
    })

    it("handles boolean children", () => {
      render(<Card title="Boolean Card">{true}</Card>)

      // Boolean values don't render as text in React
      expect(screen.getByText("Boolean Card")).toBeInTheDocument()
    })
  })
})
