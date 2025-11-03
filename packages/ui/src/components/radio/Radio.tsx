"use client"

import {
  createContext,
  useContext,
  useId,
  useState,
  type ReactNode,
} from "react"

type RadioGroupContextType = {
  name: string
  value: string
  onChange: (value: string) => void
}

const RadioGroupContext = createContext<RadioGroupContextType | null>(null)

interface RadioGroupProps {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  name?: string
  children: ReactNode
}

export function RadioGroup({
  value: controlledValue,
  defaultValue,
  onChange,
  name,
  children,
}: RadioGroupProps) {
  const [unControlledValue, setUncontrolledValue] = useState(defaultValue ?? "")

  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : unControlledValue
  const id = useId()
  const groupName = name ?? id

  const handleChange = (value: string) => {
    if (!isControlled) setUncontrolledValue(value)
    onChange?.(value)
  }

  return (
    <RadioGroupContext.Provider
      value={{ name: groupName, value, onChange: handleChange }}
    >
      <div role="radiogroup" className="flex flex-col gap-4">
        {children}
      </div>
    </RadioGroupContext.Provider>
  )
}

interface RadioProps {
  value: string
  children: ReactNode
  label?: string
}

export function Radio({ value, children, label }: RadioProps) {
  const context = useContext(RadioGroupContext)
  const id = useId()

  if (!context) {
    throw new Error("Radio must be used within a RadioGroup")
  }

  const { name, value: selected, onChange } = context
  const checked = selected === value

  return (
    <label
      htmlFor={id}
      className="relative inline-flex cursor-pointer items-center gap-3"
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="peer absolute h-6 w-6 opacity-0"
        id={id}
        aria-label={label}
      />
      <div className="border-grey-10 peer-checked:border-primary peer-checked:[&>div]:bg-primary flex h-6 w-6 flex-col items-center justify-center rounded-full border-[0.0425rem] border-solid">
        <div className="bg-grey-11 h-[0.9375rem] w-[0.9375rem] rounded-full" />
      </div>

      <div className="flex-1">{children}</div>
    </label>
  )
}

// export default Radio
