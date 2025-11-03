"use client"

interface ToggleProps {
  checked: boolean
  onChange: () => void
  disabled?: boolean
  size?: "sm" | "md"
  className?: string
}

const Toggle = ({
  checked,
  onChange,
  disabled = false,
  size = "md",
  className = "",
}: ToggleProps) => {
  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "h-4 w-7"
      case "md":
        return "h-5 w-[32.5px]"
      default:
        return "h-5 w-9"
    }
  }

  const getThumbSizeClasses = () => {
    switch (size) {
      case "sm":
        return "h-2.5 w-2.5"
      case "md":
        return "h-[17.5px] w-[17.5px]"
      default:
        return "h-3 w-3"
    }
  }

  const getThumbPositionClasses = () => {
    switch (size) {
      case "sm":
        return checked ? "translate-x-3.5" : "translate-x-0.5"
      case "md":
        return checked ? "translate-x-[13.75px]" : "translate-x-[1.25px]"
      default:
        return checked ? "translate-x-5" : "translate-x-1"
    }
  }

  return (
    <button
      onClick={onChange}
      disabled={disabled}
      className={`relative inline-flex items-center rounded-full transition-colors focus:ring-offset-gray-800 focus:outline-none ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${getSizeClasses()} ${
        checked && !disabled
          ? "bg-primary"
          : disabled
            ? "bg-gray-500"
            : "bg-gray-600"
      } ${className}`}
    >
      <span
        className={`inline-block transform rounded-full bg-white transition-transform ${getThumbSizeClasses()} ${getThumbPositionClasses()}`}
      />
    </button>
  )
}

export default Toggle
