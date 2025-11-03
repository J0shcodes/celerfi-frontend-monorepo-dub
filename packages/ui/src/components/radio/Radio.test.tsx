import { describe, it, expect, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { RadioGroup, Radio } from "./Radio"

describe("RadioGroup and Radio", () => {
  it("renders radio options correctly", () => {
    render(
      <RadioGroup defaultValue="a">
        <Radio value="a">Option A</Radio>
        <Radio value="b">Option B</Radio>
      </RadioGroup>
    )

    expect(screen.getByLabelText("Option A")).toBeInTheDocument()
    expect(screen.getByLabelText("Option B")).toBeInTheDocument()
  })

  it("selects a new option when clicked (uncontrolled mode)", () => {
    render(
      <RadioGroup defaultValue="a">
        <Radio value="a">Option A</Radio>
        <Radio value="b">Option B</Radio>
      </RadioGroup>
    )

    const optionA = screen.getByLabelText("Option A")
    const optionB = screen.getByLabelText("Option B")

    // Initially, "a" should be selected
    expect(optionA).toBeChecked()
    expect(optionB).not.toBeChecked()

    // Click to select "b"
    fireEvent.click(optionB)
    expect(optionB).toBeChecked()
    expect(optionA).not.toBeChecked()
  })

  it("calls onChange when value changes (controlled mode)", () => {
    const handleChange = vi.fn()
    const { rerender } = render(
      <RadioGroup value="a" onChange={handleChange}>
        <Radio value="a">Option A</Radio>
        <Radio value="b">Option B</Radio>
      </RadioGroup>
    )

    const optionB = screen.getByLabelText("Option B")
    fireEvent.click(optionB)

    expect(handleChange).toHaveBeenCalledWith("b")

    // Simulate controlled value change from parent
    rerender(
      <RadioGroup value="b" onChange={handleChange}>
        <Radio value="a">Option A</Radio>
        <Radio value="b">Option B</Radio>
      </RadioGroup>
    )

    expect(optionB).toBeChecked()
  })

  it("throws error if Radio is used outside of RadioGroup", () => {
    // React Testing Library wraps render in act(), so we just assert throw
    expect(() => render(<Radio value="x">Alone</Radio>)).toThrow(
      "Radio must be used within a RadioGroup"
    )
  })
})
