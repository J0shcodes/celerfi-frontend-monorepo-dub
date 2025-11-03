"use client"

import PopoverMenu from "@/components/PopoverMenu"
// import DashboardTable, { type Column } from "@/components/table/Table"
import { useState } from "react"
import { toast } from "sonner"
import Toggle from "../Toggle"
import Table from "./TableContainer"
import { type Column } from "@celerfi/ui"

interface Alert {
  id: number
  name: string
  date: string
  metric: string
  assignedProject: string
  lastTriggered: string
  status: boolean
}

const AlertsTable = () => {
  const columnData: Column[] = [
    {
      key: "alert-name",
      label: "Alert name",
    },
    {
      key: "metric",
      label: "Metric",
    },
    {
      key: "assigned-project",
      label: "ASSIGNED PROJECT",
    },
    {
      key: "last-triggered",
      label: "Last Triggered",
      className: "pl-15",
    },
    {
      key: "status",
      label: "status",
      className: "pl-10",
    },
    {
      key: "actions",
      label: "",
    },
  ]

  // Mock data for projects table
  const initialAlertsData: Alert[] = [
    {
      id: 1,
      name: "Telegram Bot",
      date: "10th March, 2025",
      metric: "Latency",
      assignedProject: "Project A",
      lastTriggered: "3 hours ago",
      status: true,
    },
    {
      id: 2,
      name: "Telegram Bot",
      date: "10th March, 2025",
      metric: "Credit Usage",
      assignedProject: "Project A",
      lastTriggered: "3 hours ago",
      status: true,
    },
    {
      id: 3,
      name: "Telegram Bot",
      date: "10th March, 2025",
      metric: "Error Rate",
      assignedProject: "Project A",
      lastTriggered: "3 hours ago",
      status: false,
    },
  ]

  const [AlertsData] = useState<Alert[]>(initialAlertsData)

  const handleConfigure = (_alertId: number) => {
    void _alertId
    toast.success("Opening project configuration...")
  }

  const handleDelete = (_alertId: number) => {
    void _alertId
    toast.error("Delete functionality not implemented yet")
  }

  const renderAlertRow = (alert: Alert, _index: number) => {
    void _index

    return (
      <div className="border-dark-shade-2 grid grid-cols-6 gap-0 border-b px-6 py-4">
        {/* Project Name */}
        <div className="flex items-center gap-3">
          <div className="bg-dark-shade-10 flex h-8 w-8 items-center justify-center rounded">
            <span className="text-sm font-bold text-white">TB</span>
          </div>

          <div>
            <p className="truncate text-sm font-medium text-white">
              {alert.name}
            </p>
            <p className="text-grey-4 truncate text-xs">{alert.date}</p>
          </div>
        </div>

        <div className="flex items-center">
          <p className="truncate text-sm text-white">{alert.metric}</p>
        </div>

        <div className="flex items-center gap-2">
          <p className="truncate text-sm text-white">{alert.assignedProject}</p>
        </div>

        <div className="flex items-center gap-2 pl-15">
          <span className="text-sm">{alert.lastTriggered}</span>
        </div>

        {/* Status */}
        <div className="flex items-center pl-10">
          <Toggle checked={alert.status} onChange={() => {}} />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end">
          <PopoverMenu
            items={[
              {
                label: "Configure",
                onClick: () => handleConfigure(alert.id),
                variant: "default",
              },
              {
                label: "Delete",
                onClick: () => handleDelete(alert.id),
                variant: "danger",
              },
            ]}
          />
        </div>
      </div>
    )
  }

  return (
    <Table
      headerTitle="Configure Your Alerts"
      columns={columnData}
      rows={AlertsData}
      renderRow={renderAlertRow}
      hasFilter={true}
    />
  )
}

export default AlertsTable
