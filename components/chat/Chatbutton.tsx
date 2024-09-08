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
      className="rounded-full p-4"
    >
      <MessageCircle size={24} />
      <span className="sr-only">Open chat</span>
    </Button>
  )
}