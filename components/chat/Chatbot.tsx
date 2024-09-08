'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Send, Loader2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface ChatbotProps {
  isOpen: boolean
  onClose: () => void
}

export default function Chatbot({ isOpen, onClose }: ChatbotProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', content: string }[]>([])
  const [input, setInput] = useState('')
  const [stage, setStage] = useState('greeting')
  const [userInfo, setUserInfo] = useState({ company: '', email: '', mobile: '' })
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        { role: 'bot', content: "Welcome to Network PCB! To get started, could you please provide your company name?" }
      ])
    }
  }, [isOpen, messages.length])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = { role: 'user' as const, content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate bot typing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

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
      
     /*  // Send user info to email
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
      } */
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

    setIsTyping(false)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed top-0 right-0 h-full w-96 bg-white shadow-lg z-[9999]"
        >
          <Card className="h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between bg-primary text-primary-foreground">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <CardTitle>Network PCB Chatbot</CardTitle>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} className="text-primary-foreground">
                <X size={24} />
              </Button>
            </CardHeader>
            <CardContent className="flex-grow overflow-y-auto p-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`mb-4 ${message.role === 'user' ? 'text-right' : 'text-left'}`}
                >
                  <span className={`inline-block p-2 rounded-lg ${
                    message.role === 'user' 
                      ? 'bg-gray-100 text-primary-foreground' 
                      : 'bg-gray-100 text-secondary-foreground'
                  }`}>
                    {message.content}
                  </span>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center space-x-2 text-muted-foreground"
                >
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Typing...</span>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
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
                <Button type="submit" size="icon">
                  <Send size={18} />
                </Button>
              </form>
            </CardFooter>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  )
}