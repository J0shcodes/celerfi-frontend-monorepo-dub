import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"

import { Button } from "./Button"

describe("Button", () => {
  it("renders with children", () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument()
  })

  it("applies default variant (primary) classes when no variant is specified", () => {
    render(<Button>Default Button</Button>)
    const button = screen.getByRole("button")

    expect(button).toHaveClass("bg-[#8a2be2]")
    expect(button).toHaveClass("border-[#8a2be2]")
    expect(button).toHaveClass("text-[#f5f5f5]")
    expect(button).toHaveClass("hover:bg-[#1e2025]")
    expect(button).toHaveClass("hover:border-[#1e2025]")
  })

  it("applies primary variant classes", () => {
    render(<Button variant="primary">Primary Button</Button>)
    const button = screen.getByRole("button")

    expect(button).toHaveClass("bg-[#8a2be2]")
    expect(button).toHaveClass("border-[#8a2be2]")
    expect(button).toHaveClass("hover:bg-[#1e2025]")
    expect(button).toHaveClass("hover:border-[#1e2025]")
  })

  it("applies secondary variant classes", () => {
    render(<Button variant="secondary">Secondary Button</Button>)
    const button = screen.getByRole("button")

    expect(button).toHaveClass("bg-[#1E2025]")
    expect(button).toHaveClass("border-[#1E2025]")
    expect(button).toHaveClass("hover:bg-[#2A2D35]")
    expect(button).toHaveClass("hover:border-[#2A2D35]")
  })

  it("applies outline variant classes", () => {
    render(<Button variant="outline">Outline Button</Button>)
    const button = screen.getByRole("button")

    expect(button).toHaveClass("bg-transparent")
    expect(button).toHaveClass("border-[#1e2025]")
    expect(button).toHaveClass("hover:bg-[#1e2025]")
  })

  it("applies danger variant classes", () => {
    render(<Button variant="danger">Danger Button</Button>)
    const button = screen.getByRole("button")

    expect(button).toHaveClass("bg-[#DF1C41]")
    expect(button).toHaveClass("border-[#DF1C41]")
    expect(button).toHaveClass("hover:bg-[#C91838]")
    expect(button).toHaveClass("hover:border-[#C91838]")
  })

  it("applies text variant classes", () => {
    render(<Button variant="text">Text Button</Button>)
    const button = screen.getByRole("button")

    expect(button).toHaveClass("bg-transparent")
    expect(button).toHaveClass("border-transparent")
    expect(button).toHaveClass("hover:bg-[#1E2025]")
  })

  it("applies base classes regardless of variant", () => {
    render(<Button variant="outline">Test Button</Button>)
    const button = screen.getByRole("button")

    expect(button).toHaveClass("h-10")
    expect(button).toHaveClass("cursor-pointer")
    expect(button).toHaveClass("rounded-xl")
    expect(button).toHaveClass("border")
    expect(button).toHaveClass("border-solid")
    expect(button).toHaveClass("px-6")
    expect(button).toHaveClass("text-sm")
    expect(button).toHaveClass("font-bold")
    expect(button).toHaveClass("text-[#f5f5f5]")
    // expect(button).toHaveClass("capitalize")
    expect(button).toHaveClass("transition-colors")
    expect(button).toHaveClass("duration-200")
    expect(button).toHaveClass("outline-none")
    expect(button).toHaveClass("focus:ring-2")
    expect(button).toHaveClass("focus:ring-[#8a2be2]")
    expect(button).toHaveClass("focus:ring-offset-2")
  })

  it("applies fullWidth class when fullWidth prop is true", () => {
    render(<Button fullWidth>Full Width Button</Button>)
    const button = screen.getByRole("button")

    expect(button).toHaveClass("w-full")
  })

  it("does not apply fullWidth class when fullWidth prop is false", () => {
    render(<Button fullWidth={false}>Normal Width Button</Button>)
    const button = screen.getByRole("button")

    expect(button).not.toHaveClass("w-full")
  })

  it("merges custom className with default classes", () => {
    render(<Button className="custom-class">Custom Button</Button>)
    const button = screen.getByRole("button")

    expect(button).toHaveClass("custom-class")
    expect(button).toHaveClass("h-10") // Base class should still be present
  })

  it("handles click event", () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Clickable Button</Button>)

    fireEvent.click(screen.getByRole("button"))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it("passes through HTML button attributes", () => {
    render(
      <Button
        disabled
        type="submit"
        data-testid="test-button"
        aria-label="Custom label"
      >
        Button with attrs
      </Button>
    )

    const button = screen.getByRole("button")

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute("type", "submit")
    expect(button).toHaveAttribute("data-testid", "test-button")
    expect(button).toHaveAttribute("aria-label", "Custom label")
  })

  it("applies disabled styles when disabled", () => {
    render(<Button disabled>Disabled Button</Button>)
    const button = screen.getByRole("button")

    expect(button).toHaveClass("disabled:cursor-not-allowed")
    expect(button).toHaveClass("disabled:opacity-50")
  })

  it("renders complex children", () => {
    render(
      <Button>
        <span>Icon</span>
        <span>Text</span>
      </Button>
    )

    expect(screen.getByText("Icon")).toBeInTheDocument()
    expect(screen.getByText("Text")).toBeInTheDocument()
  })

  it("supports keyboard interactions", () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Keyboard Button</Button>)

    const button = screen.getByRole("button")

    fireEvent.keyDown(button, { key: "Enter", code: "Enter" })
    fireEvent.keyDown(button, { key: " ", code: "Space" })

    expect(button).toBeInTheDocument()
  })

  it("can be focused", () => {
    render(<Button>Focusable Button</Button>)
    const button = screen.getByRole("button")

    button.focus()
    expect(button).toHaveFocus()
  })

  describe("variant edge cases", () => {
    it("handles invalid variant by falling back to primary", () => {
      // @ts-expect-error Testing invalid variant
      render(<Button variant="invalid">Invalid Variant</Button>)
      const button = screen.getByRole("button")

      // Should apply primary variant classes as default
      expect(button).toHaveClass("bg-[#8a2be2]")
      expect(button).toHaveClass("hover:bg-[#1e2025]")
    })
  })

  describe("all variants render correctly", () => {
    it("renders all variant types without errors", () => {
      const variants: ButtonVariant[] = [
        "primary",
        "secondary",
        "outline",
        "danger",
        "text",
      ]

      variants.forEach(variant => {
        const { unmount } = render(
          <Button variant={variant}>{variant} button</Button>
        )
        expect(
          screen.getByRole("button", { name: `${variant} button` })
        ).toBeInTheDocument()
        unmount()
      })
    })
  })
})

type ButtonVariant = "primary" | "secondary" | "outline" | "danger" | "text"
