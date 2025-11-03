"use client"

import { type Column, PopoverMenu, type MenuItem } from "@celerfi/ui"
import { type Dispatch, type SetStateAction } from "react"
import { toast } from "sonner"
import Table from "./TableContainer"
import { TeamMember } from "@/interfaces/team"
import { useTeam } from "../../hooks/useTeam"

interface TeamTableProps {
  triggerEditRoleModal: Dispatch<SetStateAction<boolean>>
  triggerRemoveMemberModal: Dispatch<SetStateAction<boolean>>
}

const TeamTable = ({
  triggerEditRoleModal,
  triggerRemoveMemberModal,
}: TeamTableProps) => {
  const { team } = useTeam("")

  const columnData: Column[] = [
    {
      key: "member-name",
      label: "member name",
    },
    {
      key: "role",
      label: "role",
    },
    {
      key: "status",
      label: "status",
    },
    {
      key: "actions",
      label: "",
    },
  ]

  const handleResendInvite = () => {
    toast.success("Invite resent successfully...")
  }

  const renderTeamRow = (team: TeamMember, _index: number) => {
    void _index

    const getStatusColor = (status: string) => {
      return status === "active" ? "text-green-shade-1" : "text-yellow-shade-2"
    }

    const acceptedItems = [
      {
        label: "Edit Role",
        onClick: () => triggerEditRoleModal(true),
        variant: "danger",
      },
      {
        label: "Remove",
        onClick: () => triggerRemoveMemberModal(true),
        variant: "danger",
      },
    ] as const satisfies MenuItem[]

    const pendingItems = [
      {
        label: "Resend Invite",
        onClick: () => handleResendInvite(),
        variant: "default",
      },
    ] as const satisfies MenuItem[]

    return (
      <div className="border-dark-shade-2 grid grid-cols-4 gap-0 border-b px-6 py-4">
        {/* Project Name */}
        <div className="flex items-center gap-3">
          <div className="bg-dark-shade-10 flex h-8 w-8 items-center justify-center rounded">
            <span className="text-sm font-bold text-white">DF</span>
          </div>

          <div>
            <p className="truncate text-sm font-medium text-white">
              {team.name}
            </p>
            <p className="text-grey-4 truncate text-xs">{team.email}</p>
          </div>
        </div>

        <div className="flex items-center text-sm capitalize">{team.role}</div>

        {/* Status */}
        <div className="flex items-center">
          <span
            className={`bg-dark-shade-12 border-dark-shade-13 rounded-full border border-solid px-3 py-1 text-xs font-medium ${getStatusColor(team.status)}`}
          >
            {team.status}
          </span>
        </div>

        {/* Actions */}
        {team.role !== "owner" && (
          <div className="flex items-center justify-end">
            <PopoverMenu
              items={team.status === "active" ? acceptedItems : pendingItems}
            />
          </div>
        )}
      </div>
    )
  }

  return (
    <Table
      columns={columnData}
      rows={team}
      renderRow={renderTeamRow}
      headerTitle="Configure Your Team"
      hasFilter={false}
    />
  )
}

export default TeamTable
