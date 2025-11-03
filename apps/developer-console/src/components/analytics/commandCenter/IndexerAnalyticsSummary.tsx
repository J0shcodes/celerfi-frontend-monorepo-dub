import { Card } from "@celerfi/ui"
import Image from "next/image"
import CommandCenterAnalytics from "./CommandCenterAnalytics"

const IndexerAnalyticsSummary = () => {
  const usedCredits = 250
  const totalBars = 40
  const usedPercentage = (usedCredits / 1000) * 100
  const filledBars = Math.round((usedPercentage / 100) * totalBars)

  return (
    <div className="flex flex-col gap-y-4">
      <div className="grid grid-cols-3 gap-x-6">
        <Card title="total Request" className="col-span-1">
          <div className="space-y-3">
            <h2 className="text-[2rem] font-bold">1.4M</h2>
            <div className="flex gap-x-2 text-xs">
              <div className="bg-red-shade-2/50 border-red-shade-2/60 flex h-[17px] gap-x-1.5 rounded-sm border border-solid px-1">
                <Image
                  src="/assets/icons/trend-down.svg"
                  alt="trend"
                  width={15}
                  height={15}
                />
                <div className="text-red-shade-1 font-medium">3.5%</div>
              </div>
              <div className="text-grey-1">from yesterday</div>
            </div>
          </div>
        </Card>
        <Card title="Average response time" className="col-span-1">
          <div className="space-y-3">
            <h2 className="text-[2rem] font-bold">20MS</h2>
            <div className="flex gap-x-2 text-xs">
              <div className="bg-red-shade-2/50 border-red-shade-2/60 flex h-[17px] gap-x-1.5 rounded-sm border border-solid px-1">
                <Image
                  src="/assets/icons/trend-down.svg"
                  alt="trend"
                  width={15}
                  height={15}
                />
                <div className="text-red-shade-1 font-medium">3.5%</div>
              </div>
              <div className="text-grey-1">from yesterday</div>
            </div>
          </div>
        </Card>
        <Card title="credits used" className="col-span-1">
          <div className="space-y-3">
            <h2 className="text-[2rem] font-bold">
              {usedCredits}/<span className="text-grey-4">1000</span>
            </h2>
            <div className="flex justify-between">
              {Array.from({ length: totalBars }, (_, index) => (
                <div
                  key={index}
                  className={`h-4 w-1 ${index < filledBars ? "bg-green-shade-2" : "bg-off-white-5"}`}
                />
              ))}
            </div>
          </div>
        </Card>
      </div>
      <CommandCenterAnalytics />
    </div>
  )
}

export default IndexerAnalyticsSummary
