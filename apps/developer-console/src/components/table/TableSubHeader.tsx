interface Column {
  key: string
  label: string
  width?: number
  className?: string
}

const TableSubHeader = ({ columnData }: { columnData: Column[] }) => {
  // const columnCount = columnData.length
  return (
    // <section
    //   className="bg-dark-shade-7 grid px-6 py-3"
    //   style={{
    //     gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
    //   }}
    //   role="row"
    // >
    //   {columnData.map((col, index) => (
    //     <div
    //       className={`text-xs uppercase ${col.className || ""}`}
    //       role="columnheader"
    //       key={index}
    //     >
    //       {col.label}
    //     </div>
    //   ))}
    // </section>

    <section className="bg-dark-shade-7 flex w-full items-center px-6 py-3">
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
