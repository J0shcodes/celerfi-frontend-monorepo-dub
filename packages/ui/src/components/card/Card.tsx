import { type FC } from "react"
import { Info } from "lucide-react"
import clsx from "clsx"

interface CardProps {
  children: React.ReactNode
  title: string
  className?: string
}

export const Card: FC<CardProps> = ({ title, children, className }) => {
  return (
    <div
      className={clsx(
        "rounded-lg border border-solid border-[#262626]",
        className
      )}
    >
      <header className="flex justify-between rounded-t-lg bg-[#141414] px-2.5 py-4">
        <h2 className="uppercase">{title}</h2>
        <button className="cursor-pointer border-0 bg-transparent p-0">
          <Info size={12} className="flex self-center" />
        </button>
      </header>
      <div className="bg-transparent px-3 py-4">{children}</div>
    </div>
  )
}
