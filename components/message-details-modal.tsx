import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

interface MessageDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  message: {
    name: string
    email: string
    message: string
    createdAt: string
  } | null
}

export function MessageDetailsModal({ isOpen, onClose, message }: MessageDetailsModalProps) {
  if (!message) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] h-[80vh] max-h-[600px] flex flex-col">
        <DialogHeader>
          <DialogTitle>{message.name}</DialogTitle>
          <DialogDescription>{message.email}</DialogDescription>
        </DialogHeader>
        <div className="mt-4 flex-grow flex flex-col min-h-0">
          <p className="text-sm text-muted-foreground mb-2">Sent on: {new Date(message.createdAt).toLocaleString()}</p>
          <div className="flex-grow overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
            <div className="space-y-4">
              <p className="text-sm whitespace-pre-wrap break-words">{message.message}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

