'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { X } from "lucide-react"

interface ChatbotProps {
  isOpen: boolean
  onClose: () => void
}

export default function Chatbot({ isOpen, onClose }: ChatbotProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', content: string }[]>([])
  const [input, setInput] = useState('')
  const [stage, setStage] = useState('greeting')
  const [userInfo, setUserInfo] = useState({ company: '', email: '', mobile: '' })

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        { role: 'bot', content: "Welcome to Network PCB! To get started, could you please provide your company name?" }
      ])
    }
  }, [isOpen, messages.length])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = { role: 'user' as const, content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')

    if (stage === 'greeting') {
      setUserInfo(prev => ({ ...prev, company: input }))
      setMessages(prev => [...prev, { role: 'bot', content: "Great! Now, could you please provide your email address?" }])
      setStage('email')
    } else if (stage === 'email') {
      setUserInfo(prev => ({ ...prev, email: input }))
      setMessages(prev => [...prev, { role: 'bot', content: "Thank you! Lastly, what's your mobile number?" }])
      setStage('mobile')
    } else if (stage === 'mobile') {
      setUserInfo(prev => ({ ...prev, mobile: input }))
      setMessages(prev => [...prev, { role: 'bot', content: "Thank you for providing your information. I'll send this to our team, and they'll get back to you soon. How can I assist you with PCB manufacturing today?" }])
      setStage('chat')
      
      // Send user info to email
      try {
        const response = await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...userInfo, mobile: input }),
        })

        if (!response.ok) {
          throw new Error('Failed to send email')
        }
      } catch (error) {
        console.error('Error sending email:', error)
        setMessages(prev => [...prev, { role: 'bot', content: "I'm sorry, there was an error sending your information. Please try again later or contact us directly." }])
      }
    } else {
      // Chat mode: handle user questions
      try {
        const response = await fetch('/api/chatbot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: input }),
        })

        if (!response.ok) {
          throw new Error('Failed to get response')
        }

        const data = await response.json()
        const botMessage = { role: 'bot' as const, content: data.answer }
        setMessages(prev => [...prev, botMessage])
      } catch (error) {
        console.error('Error:', error)
        const errorMessage = { role: 'bot' as const, content: 'Sorry, I encountered an error. Please try again.' }
        setMessages(prev => [...prev, errorMessage])
      }
    }
  }

  if (!isOpen) return null

  return (
    <Card className="fixed bottom-4 right-4 w-96 h-[500px] flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>NetBoard Bot </CardTitle>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X size={24} />
        </Button>
      </CardHeader>
      <CardContent className="flex-grow overflow-y-auto">
        {messages.map((message, index) => (
          <div key={index} className={`mb-4 ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
            <span className={`inline-block p-2 rounded-lg ${message.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-black'}`}>
              {message.content}
            </span>
          </div>
        ))}
      </CardContent>
      <CardFooter>
        <form onSubmit={handleSubmit} className="flex w-full gap-2">
          <Input
            type="text"
            placeholder={stage === 'chat' ? "Ask about PCB manufacturing..." : "Type your answer here..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-grow"
          />
          <Button type="submit">Send</Button>
        </form>
      </CardFooter>
    </Card>
  )
}