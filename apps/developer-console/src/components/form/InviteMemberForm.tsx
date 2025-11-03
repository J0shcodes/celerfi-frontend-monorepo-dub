"use client"

import { useState } from "react"
import { Button } from "@celerfi/ui"
import { toast } from "sonner"

interface InviteMemberFormProps {
  onCancel?: () => void
  onSubmit?: (email: string, role: string) => void
}

const InviteMemberForm = ({ onCancel, onSubmit }: InviteMemberFormProps) => {
  const [email, setEmail] = useState<string>("")
  const [role, setRole] = useState<string>("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Invitation sent to ${email} for ${role} role`)
    onSubmit?.(email, role)
  }

  return (
    <form className="flex flex-col gap-y-4" onSubmit={e => handleSubmit(e)}>
      <div>
        <label className="mb-2 block font-medium text-white" htmlFor="email">
          Email Address
        </label>
        <input
          type="text"
          value={email}
          name="email"
          id="email"
          onChange={e => setEmail(e.target.value)}
          className="bg-dark-shade-4 border-dark-shade-11 focus:border-primary h-10 w-full rounded-lg border px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-2 block font-medium text-white" htmlFor="role">
          Role
        </label>
        <select
          name="role"
          id="role"
          onChange={e => setRole(e.target.value)}
          className="bg-dark-shade-4 border-dark-shade-11 focus:border-primary h-10 w-full rounded-lg border px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none"
        >
          <option value="" disabled>
            Select role
          </option>
          <option value="admin">Admin</option>
          <option value="developer">Developer</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>
      <div className="flex gap-3">
        <Button className="" type="submit" variant="primary" fullWidth>
          Invite
        </Button>
        <Button variant="outline" onClick={onCancel} fullWidth>
          Cancel
        </Button>
      </div>
    </form>
  )
}

export default InviteMemberForm
