'use client'

import { useState, useEffect } from 'react'
import { Download, MessageSquare, FileText, ChevronUp, ChevronDown, X } from 'lucide-react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'

export default function Component() {
  const [isExpanded, setIsExpanded] = useState(true)
  const [isVisible, setIsVisible] = useState(true)
  const [isChatOpen, setIsChatOpen] = useState(false)

  useEffect(() => {
    const savedState = localStorage.getItem('floatingButtonsState')
    if (savedState) {
      const { expanded, visible } = JSON.parse(savedState)
      setIsExpanded(expanded)
      setIsVisible(visible)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('floatingButtonsState', JSON.stringify({ expanded: isExpanded, visible: isVisible }))
  }, [isExpanded, isVisible])

  if (!isVisible) return null

  return (
    <>
      <div className={`fixed bottom-4 right-4 z-50 flex items-center transition-all duration-300 ease-in-out ${isExpanded ? 'bg-background p-4 rounded-lg shadow-lg' : ''}`}>
        {isExpanded && (
          <>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full bg-background text-foreground hover:bg-accent hover:text-accent-foreground mr-2"
              onClick={() => setIsVisible(false)}
              aria-label="Close floating menu"
            >
              <X className="h-4 w-4" />
            </Button>
            <div className="flex space-x-2 mr-2">
              <a 
                href="/download/broucher.pdf" 
                download="brochure.pdf"
                className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 w-10"
                aria-label="Download Brochure"
              >
                <Download className="h-5 w-5" />
                <span className="sr-only">Download Brochure</span>
              </a>
              <Link href="/request/" passHref>
                <Button variant="default" size="icon" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90" aria-label="Request Quote">
                  <FileText className="h-5 w-5" />
                  <span className="sr-only">Request Quote</span>
                </Button>
              </Link>
              <Button 
                variant="default" 
                size="icon" 
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90" 
                aria-label="Chat with Us"
                onClick={() => setIsChatOpen(true)}
              >
                <MessageSquare className="h-5 w-5" />
                <span className="sr-only">Chat with Us</span>
              </Button>
            </div>
          </>
        )}
        <Button 
          variant="outline" 
          size="icon" 
          className={`rounded-full bg-background text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300 ease-in-out ${isExpanded ? '' : 'shadow-lg'}`}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label={isExpanded ? "Minimize floating menu" : "Expand floating menu"}
        >
          {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </Button>
      </div>
      {isChatOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-background p-6 rounded-lg shadow-lg max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Chat with Us</h2>
              <Button variant="ghost" size="icon" onClick={() => setIsChatOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="h-64 bg-muted rounded-md mb-4">
              {/* Chat messages would go here */}
            </div>
            <div className="flex">
              <input 
                type="text" 
                className="flex-grow px-3 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Type your message..."
              />
              <Button className="rounded-l-none">Send</Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}