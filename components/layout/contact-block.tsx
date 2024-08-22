'use client'

import { Phone, Mail, Clock } from 'lucide-react'

export   function ContactBlock() {
  return (
    <footer className="bg-primary/10 text-primary py-4 sm:py-3">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <Phone className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm sm:text-base">(408) 943-8760</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="h-4 w-4 flex-shrink-0" />
            <a href="mailto:info@networkpcb.com" className="text-sm sm:text-base hover:underline">
              info@networkpcb.com
            </a>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm sm:text-base">Mon-Fri: 9AM-5PM</span>
          </div>
        </div>
      </div>
    </footer>
  )
}