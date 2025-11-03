import { Card } from "@celerfi/ui"
import CelerFiAreaChart from "@/components/charts/AreaChart"
import CelerfiPieChart from "@/components/charts/PieChart"
import CelerfiStackedAreaChart from "@/components/charts/StackedAreaChart"

const CommandCenterAnalytics = () => {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-4">
      <Card title="request volume rate" className="col-span-8">
        <CelerFiAreaChart height={312} />
        <section className="mt-6 flex gap-x-2 text-sm font-medium">
          <div className="flex gap-x-1.5">
            <div className="bg-blue-shade-5 flex h-2.5 w-2.5 self-center rounded-[3px]"></div>
            <div>RPC Requests</div>
          </div>
          <div className="flex gap-x-1.5">
            <div className="bg-green-shade-3 flex h-2.5 w-2.5 self-center rounded-[3px]" />
            <div>Indexer Requests</div>
          </div>
        </section>
      </Card>
      <Card title="top chains" className="relative col-span-4 text-center">
        <div className="relative">
          <div className="absolute top-1/4 right-[44.5%] left-[44.5%] font-bold">
            <div className="mx-auto text-[1.75rem]">3</div>
            <p className="text-sm">Services</p>
          </div>
          <CelerfiPieChart />
        </div>

        <section className="mt-1.5">
          <div className="border-dark-shade-2 flex justify-between border-b border-solid py-2">
            <div className="flex gap-x-2">
              <div className="bg-primary flex h-2 w-2.5 self-center rounded-[3px]" />
              <div className="font-medium">ETH</div>
            </div>
            <div>45%</div>
          </div>
          <div className="border-dark-shade-2 flex justify-between border-b border-solid py-2">
            <div className="flex gap-x-2">
              <div className="bg-green-shade-3 flex h-2 w-2.5 self-center rounded-[3px]" />
              <div className="font-medium">SOL</div>
            </div>
            <div>23%</div>
          </div>
          <div className="border-dark-shade-2 flex justify-between border-b border-solid py-2">
            <div className="flex gap-x-2">
              <div className="bg-blue-shade-7 flex h-2 w-2.5 self-center rounded-[3px]" />
              <div className="font-medium">BASE</div>
            </div>
            <div>15%</div>
          </div>
          <div className="flex justify-between py-2">
            <div className="flex gap-x-2">
              <div className="bg-yellow-shade-1 flex h-2 w-2.5 self-center rounded-[3px]" />
              <div className="font-medium">Others</div>
            </div>
            <div>17%</div>
          </div>
        </section>
      </Card>
      <Card title="latency" className="col-span-6">
        <CelerfiStackedAreaChart
          height={278}
          stroke1="#3694EB"
          stroke2="#7eff9a"
        />
        <section className="mt-6 flex gap-x-2 text-sm font-medium">
          <div className="flex gap-x-1.5">
            <div className="bg-blue-shade-5 flex h-2.5 w-2.5 self-center rounded-[3px]"></div>
            <div>P90</div>
          </div>
          <div className="flex gap-x-1.5">
            <div className="bg-green-shade-3 flex h-2.5 w-2.5 self-center rounded-[3px]" />
            <div>P95</div>
          </div>
        </section>
      </Card>
      <Card title="success vs error rate" className="col-span-6">
        <CelerfiStackedAreaChart
          height={278}
          stroke1="#4EEB36"
          stroke2="#F04438"
        />
        <section className="mt-6 flex gap-x-2 text-sm font-medium">
          <div className="flex gap-x-1.5">
            <div className="bg-green-shade-5 flex h-2.5 w-2.5 self-center rounded-[3px]" />
            <div>Success Rate</div>
          </div>
          <div className="flex gap-x-1.5">
            <div className="bg-red-shade-5 flex h-2.5 w-2.5 self-center rounded-[3px]" />
            <div>Error Rate</div>
          </div>
        </section>
      </Card>
    </div>
  )
}

export default CommandCenterAnalytics
