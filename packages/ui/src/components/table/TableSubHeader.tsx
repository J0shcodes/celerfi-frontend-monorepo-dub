interface Column {
  key: string
  label: string
  width?: number
  className?: string
}

const TableSubHeader = ({ columnData }: { columnData: Column[] }) => {
  return (
    <section className="flex w-full items-center bg-[#1d1d1d] px-6 py-3">
      {columnData.map((item, index) => {
        const itemStyle = item.width
          ? { flexBasis: `${item.width}%` }
          : { flex: 1 }
        return (
          <div
            key={index}
            className={`text-xs uppercase w-[1/${columnData.length}] ${item.className || ""}`}
            style={itemStyle}
          >
            {item.label}
          </div>
        )
      })}
    </section>
  )
}

export default TableSubHeader
