import { Card } from "@celerfi/ui"
import DashboardHeader from "@/components/DashboardHeader"
import AlertsTable from "@/components/table/AlertsTable"

const AlertPage = () => {
  return (
    <div className="flex flex-col gap-y-10">
      <DashboardHeader
        title="Monitoring"
        text="Manage access to your alerts within your projects."
        hasButton={true}
        buttonText="Create new alert"
      />
      <div className="md:grid-col-2 grid gap-5 lg:grid-cols-3">
        <Card title="Total Alerts" className="col-span-1">
          <div className="space-y-3">
            <h2 className="text-[2rem] font-bold">8</h2>
          </div>
        </Card>
        <Card title="Active Alerts" className="col-span-1">
          <div className="space-y-3">
            <h2 className="text-[2rem] font-bold">6</h2>
          </div>
        </Card>
        <Card title="ALERTS TRIGGERED (24H)" className="col-span-1">
          <div className="space-y-3">
            <h2 className="text-[2rem] font-bold">2</h2>
          </div>
        </Card>
      </div>

      <AlertsTable />
    </div>
  )
}

export default AlertPage
