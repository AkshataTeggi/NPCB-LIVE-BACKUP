


"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Camera, Download, LogIn, Phone, Mail, Clock } from "lucide-react"

export function TopBar() {
  const [isVertical, setIsVertical] = useState(false)

  const handleOpenPDF = () => {
    const pdfUrl = "/download/NetworkPCB_Brochure.pdf"
    window.open(pdfUrl, "_blank")
  }

  useEffect(() => {
    const handleOrientationChange = () => {
      setIsVertical(window.innerHeight > window.innerWidth)
    }

    window.addEventListener("resize", handleOrientationChange)
    handleOrientationChange()

    return () => window.removeEventListener("resize", handleOrientationChange)
  }, [])

  return (
    <div className="bg-green-800 py-2 text-white text-sm hidden md:block ipad-mini:hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
          <div className={`flex-1 text-center md:text-left  overflow-hidden text-ellipsis ${isVertical ? 'hidden' : 'block'} ipad-mini:hidden`}>

            <span className="text-[10px] md:text-[12px]">Connecting Possibilities, Delivering Certainity:We Are Your PCB & Assembly Experts!</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 md:mx-4 md:py-1 md:border-r md:px-4 ">
            <div className="flex items-center space-x-2 ipad-mini:space-x-0  ipad-mini:flex-row">
              <Phone className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0 ipad-mini:mr-10" />
              <span className="text-xs md:text-sm ipad-mini:-ml-8 ipad-mini:mr-20">(408) 943-8760</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
              <a href="mailto:info@networkpcb.com" className="hover:underline text-xs md:text-sm">
                info@networkpcb.com
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
              <span className="text-xs md:text-sm">Mon-Fri: 9AM - 5PM</span>
            </div>
          </div>
          <div className="flex items-center space-x-4 md:ml-auto relative Nest ">
            <div className="flex flex-wrap justify-center ipad-mini:flex-nowrap">
              <button onClick={handleOpenPDF} className="flex items-center hover:text-accent mr-4">
                <Download className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                <span className="text-xs md:text-sm">Brochure</span>
              </button>
              <Link href="/tour" className="flex items-center hover:text-accent transition-colors duration-200 mr-4">
                <Camera className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" aria-hidden="true" />
                <span className="text-xs md:text-sm">Virtual Tour</span>
              </Link>
              <Link href="/auth/signin" className="flex items-center hover:text-accent transition-colors duration-200">
                <LogIn className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" aria-hidden="true" />
                <span className="text-xs md:text-sm">Login</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}







