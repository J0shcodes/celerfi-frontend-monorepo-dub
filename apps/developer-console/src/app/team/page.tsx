"use client"

import { useState } from "react"

import DashboardHeader from "@/components/DashboardHeader"
import InviteModal from "@/components/modal/team-modals/InviteModal"
import TeamTable from "@/components/table/TeamTable"
import EditRoleModal from "@/components/modal/team-modals/EditRoleModal"
import RemoveMemberModal from "@/components/modal/team-modals/RemoveMemberModal"

const TeamsPage = () => {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState<boolean>(false)
  const [isEditRoleModalOpen, setIsEditRoleModalOpen] = useState<boolean>(false)
  const [isRemoveMemberModalOpen, setIsRemoveMemberModalOpen] =
    useState<boolean>(false)

  return (
    <div className="flex flex-col gap-y-10">
      <DashboardHeader
        title="Team"
        text="Manage members, roles, and access to your projects"
        hasButton={true}
        buttonText="Invite new member"
        onButtonClick={() => setIsInviteModalOpen(true)}
      />
      <TeamTable
        triggerEditRoleModal={setIsEditRoleModalOpen}
        triggerRemoveMemberModal={setIsRemoveMemberModalOpen}
      />

      <InviteModal
        open={isInviteModalOpen}
        onOpenChange={setIsInviteModalOpen}
      />

      <EditRoleModal
        open={isEditRoleModalOpen}
        onOpenChange={setIsEditRoleModalOpen}
      />

      <RemoveMemberModal
        open={isRemoveMemberModalOpen}
        onOpenChange={setIsRemoveMemberModalOpen}
      />
    </div>
  )
}

export default TeamsPage
