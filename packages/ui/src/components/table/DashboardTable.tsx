import React from "react"
import TableSubHeader from "./TableSubHeader"

export interface Column {
  key: string
  label: string
  width?: number
  className?: string
}

interface DashboardTableProps<T> {
  columns: Column[]
  className?: string
  onRowClick?: (row: T) => void
  rows?: T[]
  renderRow?: (row: T, index: number) => React.ReactNode
  children?: React.ReactNode
}

export const DashboardTable = <T,>({
  columns,
  className,
  rows,
  renderRow,
  children,
}: DashboardTableProps<T>) => {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <div className="min-w-[1000px]">
        <TableSubHeader columnData={columns} />
        <section>
          {rows && renderRow
            ? rows.map((row, index) => (
                <div key={index} role="row">
                  {renderRow(row, index)}
                </div>
              ))
            : children}
        </section>
      </div>
    </div>
  )
}
