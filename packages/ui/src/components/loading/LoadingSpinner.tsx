import React, { FC } from "react"
import { cn } from "../../utils/cn"

type LoadingSpinnerProps = React.HTMLAttributes<HTMLDivElement>

export const LoadingSpinner: FC<LoadingSpinnerProps> = ({
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        "mx-auto h-10 w-10 animate-spin rounded-full border-[3px] border-solid border-[#1e2025] border-t-[#8a2be2]",
        className
      )}
      {...props}
      //   style={{borderRadius: "1000px"}}
    />
  )
}
