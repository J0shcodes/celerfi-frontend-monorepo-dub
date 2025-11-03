import { type ButtonHTMLAttributes, type FC, type ReactNode } from "react"
import { cn } from "../../utils/cn"

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "danger"
  | "text"
  | "selectedPlan"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: ButtonVariant
  fullWidth?: boolean
}

export const Button: FC<ButtonProps> = ({
  children,
  className,
  variant = "primary",
  fullWidth = false,
  ...rest
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case "primary":
        return "bg-[#8a2be2] border-[#8a2be2] hover:bg-[#1e2025] hover:border-[#1e2025]"
      case "secondary":
        return "bg-[#1E2025] border-[#1E2025] hover:bg-[#2A2D35] hover:border-[#2A2D35]"
      case "outline":
        return "bg-transparent border-[#1e2025] hover:bg-[#1e2025]"
      case "danger":
        return "bg-[#DF1C41] border-[#DF1C41] hover:bg-[#C91838] hover:border-[#C91838]"
      case "text":
        return "bg-transparent border-transparent hover:bg-[#1E2025] text-[#4e4e4e] font-base"
      case "selectedPlan":
        return "bg-[#292D32] border-[#292D32] hover:bg-[#8a2be2] hover:border-[#8a2be2]"
      default:
        return "bg-[#8a2be2] border-[#8a2be2] hover:bg-[#1e2025] hover:border-[#1e2025]"
    }
  }

  return (
    <button
      className={cn(
        "h-10 cursor-pointer rounded-xl border border-solid px-6 text-sm font-bold text-[#f5f5f5] transition-colors duration-200 outline-none focus:ring-2 focus:ring-[#8a2be2] focus:ring-offset-2 focus:ring-offset-transparent disabled:cursor-not-allowed disabled:opacity-50",
        getVariantClasses(),
        fullWidth && "w-full",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
