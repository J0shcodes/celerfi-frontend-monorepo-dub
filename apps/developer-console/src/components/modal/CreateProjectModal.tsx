"use client"

import { Button, Modal } from "@celerfi/ui"
import Toggle from "../Toggle"
import { useState } from "react"

interface CreateProjectModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const CreateProjectModal = ({
  open,
  onOpenChange,
}: CreateProjectModalProps) => {
  const [projectName, setProjectName] = useState("")
  const [selectedServices, setSelectedServices] = useState({
    rpc: true,
    indexer: true,
    portal: false,
    shield: false,
  })

  const handleServiceToggle = (service: keyof typeof selectedServices) => {
    setSelectedServices(prev => ({
      ...prev,
      [service]: !prev[service],
    }))
  }

  const handleCreate = () => {
    setProjectName("")
    setSelectedServices({
      rpc: true,
      indexer: true,
      portal: false,
      shield: false,
    })
    onOpenChange(false)
  }

  const handleCancel = () => {
    // Reset form
    setProjectName("")
    setSelectedServices({
      rpc: true,
      indexer: true,
      portal: false,
      shield: false,
    })
    onOpenChange(false)
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Create New Project"
      size="md"
    >
      <div className="flex flex-col gap-4">
        {/* Project Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Project Name
          </label>
          <input
            type="text"
            value={projectName}
            onChange={e => setProjectName(e.target.value)}
            className="bg-dark-shade-4 border-dark-shade-11 focus:border-primary h-10 w-full rounded-lg border px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none"
            placeholder="Enter project name"
          />
        </div>

        <div>
          <label className="mb-3 block text-sm font-medium text-white">
            Select Service Type
          </label>
          <div className="flex flex-col gap-4">
            {/* CelerFi RPC */}
            <div className="flex items-start justify-between gap-3">
              <div className="pt-1">
                <Toggle
                  checked={selectedServices.rpc}
                  onChange={() => handleServiceToggle("rpc")}
                />
              </div>

              <div className="flex-1">
                <h4 className="text-base font-medium text-white">
                  CelerFi RPC
                </h4>

                <p className="text-grey-9 text-sm">
                  This services allow you to access data on the blockchain.
                </p>
              </div>
            </div>

            {/* CelerFi Indexer */}
            <div className="flex items-start justify-between gap-3">
              <div className="pt-1">
                <Toggle
                  checked={selectedServices.indexer}
                  onChange={() => handleServiceToggle("indexer")}
                />
              </div>

              <div className="flex-1">
                <h4 className="text-base font-medium text-white">
                  CelerFi Indexer
                </h4>

                <p className="text-grey-9 text-sm">
                  This services allow you to query indexed blockchain data.
                </p>
              </div>
            </div>

            {/* CelerFi Portal */}
            <div className="flex items-start justify-between gap-3">
              <div className="pt-1">
                <Toggle checked={false} onChange={() => {}} disabled={true} />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-base font-medium text-white">
                    CelerFi Portal
                  </h4>
                  <span className="bg-purple-1 text-purple-3 rounded-full px-2 py-1 text-xs">
                    Coming Soon
                  </span>
                </div>

                <p className="text-grey-9 text-sm">
                  This services allow you access to comprehensive infra.
                </p>
              </div>
            </div>

            {/* CelerFi Shield */}
            <div className="flex items-start justify-between gap-3">
              <div className="pt-1">
                <Toggle checked={false} onChange={() => {}} disabled={true} />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-base font-medium text-white">
                    CelerFi Shield
                  </h4>
                  <span className="bg-purple-1 text-purple-3 rounded-full px-2 py-1 text-xs">
                    Coming Soon
                  </span>
                </div>

                <p className="text-grey-9 text-sm">
                  This services allow you access to optimize AI models.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex gap-3">
        <Button onClick={handleCreate} variant="primary" fullWidth>
          Create New Project
        </Button>

        <Button onClick={handleCancel} variant="outline" fullWidth>
          Cancel
        </Button>
      </div>
    </Modal>
  )
}

export default CreateProjectModal
