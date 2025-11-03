import clsx from "clsx"
import React from "react"
import { Button } from "@celerfi/ui"
import { ConfigProvider, Switch } from "antd"
import "@ant-design/v5-patch-for-react-19"

interface CardProps {
  className?: string
  image: string
  title: string
  link: string
  text: string
  integrate: string
  remove: string
  onRemove?: () => void
  onIntegrate?: () => void
}

const CustomCard: React.FC<CardProps> = ({
  className,
  image,
  title,
  link,
  text,
  onRemove,
  onIntegrate,
}) => {
  return (
    <div
      className={clsx(
        "border-dark-shade-2 max-w-s w-full rounded-lg border border-solid",
        className
      )}
    >
      <div className="flex items-start justify-between p-4">
        <div className="flex items-center gap-2">
          <img src={image} alt={title} className="h-8 w-8" />
          <div>
            <div className="font-medium text-white">{title}</div>
            <div className="text-xs text-[#B8B8B8]">{link}</div>
          </div>
        </div>
        <ConfigProvider
          theme={{
            components: {
              Switch: {
                colorPrimary: "#38C793",
              },
            },
          }}
        >
          <Switch defaultChecked />
        </ConfigProvider>
      </div>

      <div className="mt-3 p-4 text-sm text-[#B8B8B8]">{text}</div>

      <div className="bg-dark-shade-8 mt-4 flex items-center gap-2 rounded-b-[8px] p-4">
        <Button
          variant="outline"
          className="font-base rounded"
          onClick={onIntegrate}
        >
          Integrate
        </Button>
        <Button variant="text" className="rounded" onClick={onRemove}>
          Remove
        </Button>
      </div>
    </div>
  )
}

export default CustomCard
