"use client"

import PopoverMenu from "@/components/PopoverMenu"
import { type Column } from "@celerfi/ui"
import { Copy, Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import Table from "./TableContainer"

interface Project {
  id: number
  name: string
  date: string
  requestVolume: string
  apiKey: string
  apiKeyVisible: boolean
  avgLatency: number
  status: string
}

const ProjectsTable = () => {
  const columnData: Column[] = [
    {
      key: "project-name",
      label: "project name",
    },
    {
      key: "request-volume",
      label: "request volume",
    },
    {
      key: "api-key",
      label: "api key",
    },
    {
      key: "avg-latency",
      label: "avg latency",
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
  const initialProjectsData: Project[] = [
    {
      id: 1,
      name: "Telegram Bot",
      date: "10th March, 2025",
      requestVolume: "2.1M req/day",
      apiKey: "ck_live_1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7",
      apiKeyVisible: false,
      avgLatency: 15,
      status: "Active",
    },
    {
      id: 2,
      name: "Telegram Bot",
      date: "10th March, 2025",
      requestVolume: "45K req/day",
      apiKey: "ck_live_1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7",
      apiKeyVisible: false,
      avgLatency: 200,
      status: "Active",
    },
    {
      id: 3,
      name: "Telegram Bot",
      date: "10th March, 2025",
      requestVolume: "45K req/day",
      apiKey: "ck_live_1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7",
      apiKeyVisible: false,
      avgLatency: 15,
      status: "Inactive",
    },
  ]

  const [projectsData, setProjectsData] =
    useState<Project[]>(initialProjectsData)

  // Copy API key to clipboard
  const copyApiKey = async (apiKey: string) => {
    try {
      await navigator.clipboard.writeText(apiKey)
      toast.success("API key copied to clipboard!")
    } catch (err) {
      console.error("Failed to copy API key:", err)
      // Fallback for older browsers
      try {
        const textArea = document.createElement("textarea")
        textArea.value = apiKey
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand("copy")
        document.body.removeChild(textArea)
        toast.success("API key copied to clipboard!")
      } catch {
        toast.error("Failed to copy API key")
      }
    }
  }

  const toggleApiKeyVisibility = (projectId: number) => {
    setProjectsData(prevData =>
      prevData.map(project =>
        project.id === projectId
          ? { ...project, apiKeyVisible: !project.apiKeyVisible }
          : project
      )
    )
  }

  const handleConfigure = (_projectId: number) => {
    void _projectId
    toast.success("Opening project configuration...")
  }

  const handleDelete = (_projectId: number) => {
    void _projectId
    toast.error("Delete functionality not implemented yet")
  }

  const renderProjectRow = (project: Project, _index: number) => {
    void _index
    const getLatencyColor = (latency: number) => {
      if (latency <= 100) return "text-green-shade-1"
      return "text-red-shade-1"
    }

    const getStatusColor = (status: string) => {
      return status === "Active" ? "text-green-shade-1" : "text-red-shade-1"
    }

    const getLatencyBarColor = (latency: number) => {
      if (latency <= 100) return "bg-green-shade-1"
      return "bg-red-shade-1"
    }

    return (
      <div className="border-dark-shade-2 grid grid-cols-6 gap-0 border-b px-6 py-4">
        {/* Project Name */}
        <div className="flex items-center gap-3">
          <div className="bg-dark-shade-10 flex h-8 w-8 items-center justify-center rounded">
            <span className="text-sm font-bold text-white">TB</span>
          </div>

          <div>
            <p className="truncate text-sm font-medium text-white">
              {project.name}
            </p>
            <p className="text-grey-4 truncate text-xs">{project.date}</p>
          </div>
        </div>

        <div className="flex items-center">
          <p className="truncate text-sm text-white">{project.requestVolume}</p>
        </div>

        <div className="flex items-center gap-2">
          <p className="truncate text-sm text-white">
            {project.apiKeyVisible
              ? project.apiKey
              : "•".repeat(project.apiKey.length)}
          </p>
          <button
            className="cursor-pointer rounded p-1 hover:bg-gray-700"
            onClick={() => copyApiKey(project.apiKey)}
            title="Copy API key"
          >
            <Copy size={16} className="text-gray-400" />
          </button>
          <button
            className="cursor-pointer rounded p-1 hover:bg-gray-700"
            onClick={() => toggleApiKeyVisibility(project.id)}
            title={project.apiKeyVisible ? "Hide API key" : "Show API key"}
          >
            {project.apiKeyVisible ? (
              <EyeOff size={16} className="text-gray-400" />
            ) : (
              <Eye size={16} className="text-gray-400" />
            )}
          </button>
        </div>

        {/* Avg Latency */}
        <div className="flex items-center gap-2 pl-15">
          <div className="relative h-4 w-12 bg-gray-700">
            <div
              className={`h-4 ${getLatencyBarColor(project.avgLatency)}`}
              style={{
                width: `${Math.min((project.avgLatency / 48) * 100, 100)}%`,
              }}
            />
            <div
              className="absolute -top-0.5 h-5 w-px rounded-full bg-white"
              style={{
                left: `${Math.min((project.avgLatency / 48) * 100, 100)}%`,
              }}
            />
          </div>
          <span className={`text-sm ${getLatencyColor(project.avgLatency)}`}>
            {project.avgLatency}ms
          </span>
        </div>

        {/* Status */}
        <div className="flex items-center pl-10">
          <span
            className={`bg-dark-shade-12 border-dark-shade-13 rounded-full border border-solid px-3 py-1 text-xs font-medium ${getStatusColor(project.status)}`}
          >
            {project.status}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end">
          <PopoverMenu
            items={[
              {
                label: "Configure",
                onClick: () => handleConfigure(project.id),
                variant: "default",
              },
              {
                label: "Delete",
                onClick: () => handleDelete(project.id),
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
      columns={columnData}
      rows={projectsData}
      renderRow={renderProjectRow}
      headerTitle="Configure Your Projects"
      hasFilter={true}
    />
  )
}

export default ProjectsTable
