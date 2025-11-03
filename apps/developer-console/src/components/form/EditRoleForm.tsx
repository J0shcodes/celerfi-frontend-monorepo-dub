"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button, RadioGroup, Radio } from "@celerfi/ui"

interface EditRoleFormProps {
  defaultRole?: string
  onSubmit?: (role: string) => void
  onCancel?: () => void
}

export function EditRoleForm({
  defaultRole = "admin",
  onSubmit,
  onCancel,
}: EditRoleFormProps) {
  const [role, setRole] = useState<string>(defaultRole)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Role updated to ${role}`)
    onSubmit?.(role)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-y-4">
      <RadioGroup
        name="role"
        defaultValue={defaultRole}
        value={role}
        onChange={setRole}
      >
        <Radio value="admin">
          <div>
            <label className="block font-medium text-white">Admin</label>
            <p className="text-grey-9 text-sm">
              Full access to dashboard, manage team, payments, etc.
            </p>
          </div>
        </Radio>
        <Radio value="developer">
          <div>
            <label className="block font-medium text-white">Developer</label>
            <p className="text-grey-9 text-sm">
              Can view, create, and edit except roles and payment methods.
            </p>
          </div>
        </Radio>
        <Radio value="viewer">
          <div>
            <label className="block font-medium text-white">Viewer</label>
            <p className="text-grey-9 text-sm">
              Read-only access; cannot create or edit content.
            </p>
          </div>
        </Radio>
      </RadioGroup>

      <div className="flex gap-3">
        <Button type="submit" className="bg-primary flex-1">
          Confirm
        </Button>
        <Button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-transparent"
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
