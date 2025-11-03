import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { DashboardTable } from "./DashboardTable"

describe("DashboardTable", () => {
  const columns: { key: string; label: string }[] = [
    { key: "name", label: "Name" },
    { key: "role", label: "Role" },
  ]

  type Row = { name: string; role: string }

  const rows: Row[] = [
    { name: "Alice", role: "Developer" },
    { name: "Bob", role: "Designer" },
  ]

  it("renders columns headers", () => {
    render(<DashboardTable columns={columns} rows={[]} />)

    expect(screen.getByText("Name")).toBeInTheDocument()
    expect(screen.getByText("Role")).toBeInTheDocument()
  })

  it("renders rows using renderRow when roes are provided", () => {
    render(
      <DashboardTable
        columns={columns}
        rows={rows}
        renderRow={row => (
          <>
            <span>{row.name}</span>
            <span>{row.role}</span>
          </>
        )}
      />
    )

    expect(screen.getByText("Alice")).toBeInTheDocument()
    expect(screen.getByText("Developer")).toBeInTheDocument()
    expect(screen.getByText("Bob")).toBeInTheDocument()
    expect(screen.getByText("Designer")).toBeInTheDocument()
  })

  it("renders children when rows is not provided", () => {
    render(
      <DashboardTable columns={columns}>
        <div>Custom Child</div>
      </DashboardTable>
    )

    expect(screen.getByText("Custom Child")).toBeInTheDocument()
  })

  it("appiles custom className", () => {
    const { container } = render(
      <DashboardTable columns={columns} className="custom-class" rows={[]} />
    )

    expect(container.firstChild).toHaveClass("custom-class")
  })

  // it("calls onRowClick when a row is clicked", () => {
  //   const handleClick = vi.fn()
  //   render(
  //     <DashboardTable<Row>
  //       columns={columns}
  //       rows={rows}
  //       onRowClick={handleClick}
  //       renderRow={(row) => (
  //         <span data-testid={`row-${row.name}`}>{row.name}</span>
  //       )}
  //     />
  //   )

  //   fireEvent.click(screen.getByTestId("row-Alice"))
  //   expect(handleClick).toHaveBeenCalledWith({
  //     name: "Alice",
  //     role: "Developer",
  //   })
  // })
})
