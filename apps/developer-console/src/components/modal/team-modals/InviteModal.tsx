import { Modal } from "@celerfi/ui"

import InviteMemberForm from "@/components/form/InviteMemberForm"

interface InviteModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const InviteModal = ({ open, onOpenChange }: InviteModalProps) => {
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Invite New Member"
      size="md"
    >
      <InviteMemberForm
        onCancel={() => onOpenChange(false)}
        onSubmit={() => onOpenChange(false)}
      />
    </Modal>
  )
}

export default InviteModal
