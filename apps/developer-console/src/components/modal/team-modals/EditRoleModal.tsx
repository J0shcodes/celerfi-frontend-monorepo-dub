"use client"

import { Modal } from "@celerfi/ui"

import { EditRoleForm } from "@/components/form/EditRoleForm"

interface EditRoleModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const EditRoleModal = ({ open, onOpenChange }: EditRoleModalProps) => {
  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Edit Role" size="md">
      <EditRoleForm
        onSubmit={() => onOpenChange(false)}
        onCancel={() => onOpenChange(false)}
      />
    </Modal>
  )
}

export default EditRoleModal
