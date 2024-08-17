'use client'

import { Phone, Mail, Clock } from 'lucide-react'

export function  ContactBlock() {
  return (
    <footer className="bg-primary/10 text-primary py-3">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-between items-center">
          <div className="flex items-center space-x-2 mb-2 sm:mb-0">
            <Phone className="h-4 w-4" />
            <span className="text-lg">+1 (555) 123-4567</span>
          </div>
          <div className="flex items-center space-x-2 mb-2 sm:mb-0">
            <Mail className="h-4 w-4" />
            <a href="mailto:info@example.com" className="text-lg hover:underline">info@networkpcb.com</a>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4" />
            <span className="text-lg">Mon-Fri: 9AM-5PM</span>
          </div>
        </div>
      </div>
    </footer>
  )
}