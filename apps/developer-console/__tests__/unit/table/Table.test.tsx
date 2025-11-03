import { render, screen } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"

import Table from "../../../src/components/table/TableContainer"

describe("Table container", () => {
  const columns: { key: string; label: string }[] = [
    { key: "name", label: "Name" },
    { key: "role", label: "Role" },
  ]

  type Row = { name: string; role: string }

  const rows: Row[] = [{ name: "Alice", role: "Developer" }]

  vi.mock("next/image", () => ({
    __esModule: true,
    default: (props: any) => (
      <img {...props} alt={props.alt || "mocked image"} />
    ),
  }))

  it("renders TableHeader with title", () => {
    render(
      <Table
        columns={columns}
        rows={rows}
        headerTitle="Team members"
        renderRow={row => <span>{row.name}</span>}
        hasFilter={true}
      />
    )

    expect(screen.getByText("Team members")).toBeInTheDocument()
  })

  it("renders DashboardTable rows", () => {
    render(
      <Table<Row>
        columns={columns}
        headerTitle="Team Members"
        rows={rows}
        renderRow={row => <span>{row.name}</span>}
        hasFilter={false}
      />
    )

    expect(screen.getByText("Alice")).toBeInTheDocument()
  })
})
