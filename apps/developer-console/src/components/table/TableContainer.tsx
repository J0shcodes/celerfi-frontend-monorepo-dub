import { DashboardTable, type Column } from "@celerfi/ui"
import TableHeader from "./TableHeader"

interface TableProps<T> {
  columns: Column[]
  className?: string
  onRowClick?: (row: T) => void
  headerTitle: string
  rows?: T[]
  renderRow?: (row: T, index: number) => React.ReactNode
  children?: React.ReactNode
  hasFilter: boolean
}

const Table = <T,>({
  columns,
  className,
  onRowClick,
  headerTitle,
  rows,
  renderRow,
  hasFilter,
  children,
}: TableProps<T>) => {
  return (
    <div
      className="border-dark-shade-2 overflow-hidden rounded-[0.625rem] border"
      role="table"
    >
      <TableHeader title={headerTitle} hasFilter={hasFilter} />
      <DashboardTable
        columns={columns}
        className={className}
        onRowClick={onRowClick}
        rows={rows}
        renderRow={renderRow}
        children={children}
      />
    </div>
  )
}

export default Table
