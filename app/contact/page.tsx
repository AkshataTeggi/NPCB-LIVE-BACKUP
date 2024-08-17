'use client';
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, Send, Clock, Globe } from 'lucide-react'

export default function DynamicContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', { name, email, message })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 mt-[90px]">
      {/* Top Banner */}
      <div className="bg-primary text-white py-12 relative overflow-hidden">
  <div className="container mx-auto px-4 relative z-10 text-center"> {/* Centered text */}
  <h2 className="text-2xl md:text-3xl  mb-2 tracking-tight">
  Connect With Us
  </h2>
  <p className="text-lg text-gray-200">
  Reach out to our dedicated team of experts</p> 
     
  </div>
  <div className="absolute inset-0 opacity-20"> {/* Reduced opacity for a softer background */}
    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
      {/* Subtler shapes */}
      <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="none" stroke="white" strokeWidth="0.3"/> 
      <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="0.3"/> 
      <path d="M20,50 Q50,30 80,50 T20,50" fill="none" stroke="white" strokeWidth="0.3"/> 
    </svg>
  </div>
</div>

      <motion.div
        className="container mx-auto px-4 py-16"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Phone</h2>
                <p>Sales: +1 (555) 123-4567</p>
                <p>Support: +1 (555) 987-6543</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Email</h2>
                <p>info@networkpcb.com</p>
                <p>support@networkpcb.com</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Address</h2>
                <p>123 Circuit Board Lane</p>
                <p>Silicon Valley, CA 94000</p>
                <p>United States</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Business Hours</h2>
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants} className="flex justify-center"> {/* Center the form */}
            <div className="bg-white p-8 rounded-lg shadow-md md:w-3/4"> {/* Adjust width on medium screens */}
             <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* World Map Infographic */}
        <motion.div variants={itemVariants} className="mt-16">
          <h2 className="text-2xl font-semibold mb-6 text-center">Our Global Presence</h2>
          <div className="bg-white p-8 rounded-lg shadow-md relative">
            <img
              src="/placeholder.svg?height=300&width=800"
              alt="World Map"
              className="w-full h-auto rounded-lg"
            />
            <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary rounded-full pulse-animation" />
            <div className="absolute top-1/3 left-2/3 w-4 h-4 bg-primary rounded-full pulse-animation" />
            <div className="absolute top-2/3 left-1/2 w-4 h-4 bg-primary rounded-full pulse-animation" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}