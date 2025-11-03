import { Modal } from "antd"
import { type Dispatch, type SetStateAction } from "react"

interface AntModalProps {
  children: React.ReactNode
  open: boolean
  trigger?: Dispatch<SetStateAction<boolean>>
  width: number
}

const AntModal = ({ children, open }: AntModalProps) => {
  return (
    <Modal open={open} centered>
      {children}
    </Modal>
  )
}

export default AntModal
