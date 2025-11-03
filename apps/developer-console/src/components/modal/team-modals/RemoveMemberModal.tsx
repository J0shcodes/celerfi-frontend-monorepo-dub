import { toast } from "sonner"

import { Button, Modal } from "@celerfi/ui"

interface RemoveMemberModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const RemoveMemberModal = ({ open, onOpenChange }: RemoveMemberModalProps) => {
  const handleRemoval = () => {
    toast.success(`member removed successfully`)
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Confirm Removal"
      size="sm"
    >
      <div className="flex flex-col gap-y-4">
        <p>
          Are you sure you want to remove this team member. This action cannot
          be undone once completed
        </p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={handleRemoval} fullWidth>
            Confirm Removal
          </Button>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            fullWidth
          >
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export default RemoveMemberModal
