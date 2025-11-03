import { Button } from "@celerfi/ui"

interface DashboardHeaderProps {
  title: string
  text: string
  hasButton: boolean
  buttonText?: string
  onButtonClick?: () => void
}

const DashboardHeader = ({
  title,
  text,
  hasButton,
  buttonText,
  onButtonClick,
}: DashboardHeaderProps) => {
  return (
    <header className="flex justify-between">
      <div>
        <h1 className="text-[2rem] font-medium capitalize">{title}</h1>
        <p className="text-off-white-1">{text}</p>
      </div>
      {hasButton && (
        <Button className="" variant="primary" onClick={onButtonClick}>
          {buttonText}
        </Button>
      )}
    </header>
  )
}

export default DashboardHeader
