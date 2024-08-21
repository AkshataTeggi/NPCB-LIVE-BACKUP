import { Download, MessageSquare, FileText } from 'lucide-react'
import { Button } from "@/components/ui/button"

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2">
      <Button variant="default" size="icon" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90" aria-label="Download Brochure">
        <Download className="h-5 w-5" />
        <span className="sr-only">Download Brochure</span>
      </Button>
      <Button variant="default" size="icon" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90" aria-label="Request Quote">
        <FileText className="h-5 w-5" />
        <span className="sr-only">Request Quote</span>
      </Button>
      <Button variant="default" size="icon" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90" aria-label="Chat with Us">
        <MessageSquare className="h-5 w-5" />
        <span className="sr-only">Chat with Us</span>
      </Button>
    </div>
  )
}