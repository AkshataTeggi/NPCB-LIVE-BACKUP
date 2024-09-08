'use client'

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

interface ChatButtonProps {
  onClick: () => void
}

export default function ChatButton({ onClick }: ChatButtonProps) {
  return (
    <Button
      onClick={onClick}
      className="fixed bottom-4 right-4 rounded-full p-4 z-[9999] shadow-lg hover:shadow-xl transition-shadow duration-300"
      aria-label="Open chat"
    >
      <MessageCircle size={24} />
      <span className="sr-only">Open chat</span>
    </Button>
  )
}