import Image from "next/image"
import { ListFilter } from "lucide-react"

interface TableHeaderProps {
  title: string
  hasFilter: boolean
}

const TableHeader = ({ title, hasFilter }: TableHeaderProps) => {
  return (
    <header className="bg-dark-shade-8 border-dark-shade-2 rounded-t-[0.625rem] border-b border-solid px-5 py-4">
      <div className="flex justify-between">
        <h2 className="flex self-center text-lg font-medium">{title}</h2>

        <div className="flex items-center gap-x-4">
          <div className="box border-dark-shade-2 flex h-9 w-[26.375rem] flex-row items-center gap-2 overflow-y-hidden rounded border bg-transparent px-2 py-1">
            <Image
              src="/assets/icons/header/search-icon.svg"
              alt="search"
              width={16}
              height={16}
            />
            <input
              type="search"
              placeholder="Search by validator, name or address"
              className="text-grey-2 placeholder:text-grey-3 flex-1 py-1.5 text-sm outline-none placeholder:text-sm"
            />
          </div>
          {hasFilter && (
            <button className="border-dark-shade-2 flex h-9 cursor-pointer items-center gap-x-3 rounded-lg border border-solid px-3 text-sm">
              <ListFilter size={20} />
              <div>Filter</div>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default TableHeader
