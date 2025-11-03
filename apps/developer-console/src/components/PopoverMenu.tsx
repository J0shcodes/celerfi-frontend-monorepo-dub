"use client"

import * as Popover from "@radix-ui/react-popover"
import { MoreVertical } from "lucide-react"
import { type ReactNode, useState } from "react"

export interface MenuItem {
  label: string
  onClick: () => void
  variant?: "default" | "danger" | "warning"
}

interface PopoverMenuProps {
  items: MenuItem[]
  trigger?: ReactNode
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  sideOffset?: number
  className?: string
}

const PopoverMenu = ({
  items,
  trigger,
  side = "bottom",
  align = "end",
  sideOffset = 5,
  className = "",
}: PopoverMenuProps) => {
  const [open, setOpen] = useState(false)

  const defaultTrigger = (
    <button className="border-dark-shade-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-[0.5rem] border border-solid hover:bg-gray-700">
      <MoreVertical size={16} className="text-gray-400" />
    </button>
  )

  const getItemClasses = (_index: number, _variant?: string) => {
    void _index
    void _variant
    const baseClasses =
      "px-5 py-3 text-sm text-white hover:bg-grey-8 focus:outline-none rounded-lg transition-all duration-300 cursor-pointer text-left font-medium"

    return baseClasses
  }

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>{trigger || defaultTrigger}</Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          className={`data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 bg-dark-shade-8 border-dark-shade-13 z-50 w-36 rounded-lg border border-solid p-2 shadow-lg ${className}`}
          side={side}
          align={align}
          sideOffset={sideOffset}
        >
          <div className="flex flex-col">
            {items.map((item, index) => (
              <button
                key={item.label}
                className={`${getItemClasses(index, item.variant)} ${
                  item.variant === "danger"
                    ? "text-red-400 hover:text-red-300"
                    : "bg-none"
                }`}
                onClick={() => {
                  item.onClick()
                  setOpen(false)
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <Popover.Arrow className="fill-gray-800" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

export default PopoverMenu
