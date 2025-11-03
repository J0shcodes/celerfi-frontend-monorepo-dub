"use client"

import DashboardHeader from "@/components/DashboardHeader"
import { Card } from "@celerfi/ui"
import ProjectsTable from "@/components/table/ProjectsTable"
import CreateProjectModal from "@/components/modal/CreateProjectModal"
import { useState } from "react"

const ProjectsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  // Mock data for metric cards
  const metricsData = [
    {
      title: "TOTAL PROJECTS",
      value: "12",
    },
    {
      title: "ACTIVE PROJECTS",
      value: "14",
    },
    {
      title: "TOTAL REQUESTS",
      value: "34K",
    },
  ]

  return (
    <div className="flex flex-col gap-y-10">
      <DashboardHeader
        title="Projects"
        text="Manage access credentials and permissions for your projects."
        hasButton={true}
        buttonText="Create new project"
        onButtonClick={() => setIsModalOpen(true)}
      />

      <div className="grid grid-cols-3 gap-6">
        {metricsData.map((metric, index) => (
          <Card key={index} title={metric.title}>
            <div className="text-3xl font-bold">{metric.value}</div>
          </Card>
        ))}
      </div>

      <ProjectsTable />

      <CreateProjectModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  )
}

export default ProjectsPage
