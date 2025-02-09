
// import Link from "next/link"
// import { Camera, Download, LogIn, Phone, Mail, Clock } from "lucide-react"

// export function TopBar() {
//     const handleOpenPDF = () => {
//         const pdfUrl = "/download/broucher.pdf"
//         window.open(pdfUrl, "_blank")
//     }

//     return (
//         /*  <div className="bg-gradient-to-br from-green-800 to-green-800 text-white py-2 hidden sm:block border-b-4 border-y-green-900"> */
//         <div className="bg-green-800 py-2 text-white text-sm">
//             <div className="container flex justify-between mx-auto">
//                 <div className="flex flex-1 items-center space-x-4">Cutting-edge PCB solutions for your innovative designs.</div>
//                 <div className="flex items-center space-x-4 mx-4 py-1 border-r px-4">
//                     <div className="flex items-center space-x-2 ">
//                         <Phone className="h-4 w-4 flex-shrink-0" />
//                         <span>(408) 943-8760</span>
//                     </div>
//                     <div className="flex items-center space-x-2  ">
//                         <Mail className="h-4 w-4 flex-shrink-0" />
//                         <a href="mailto:info@networkpcb.com" className="hover:underline">
//                             info@networkpcb.com
//                         </a>
//                     </div>
//                     <div className="flex items-center space-x-2  ">
//                         <Clock className="h-4 w-4 flex-shrink-0" />
//                         <span>Mon-Fri: 9AM - 5PM</span>
//                     </div>
//                 </div>
//                 <div className="flex items-center space-x-4">
//                     <button onClick={handleOpenPDF} className="flex items-center hover:text-accent">
//                         <Download className="h-4 w-4 mr-2" />
//                         <span className=" ">Brochure</span>
//                     </button>
//                     <Link href="/tour" className="flex items-center hover:text-accent transition-colors duration-200">
//                         <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
//                         <span className=" ">Virtual Tour</span>
//                     </Link>
//                     <Link href="/auth//signin" className="flex items-center hover:text-accent transition-colors duration-200">
//                         <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
//                         <span className=" ">Login</span>
//                     </Link>
//                 </div>
//             </div>
//         </div>
//     )
// }



























"use client"

import { useState } from "react"
import Link from "next/link"
import { Camera, Download, LogIn, Phone, Mail, Clock, Menu, X } from "lucide-react"

export function TopBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleOpenPDF = () => {
    const pdfUrl = "/download/brochure.pdf"
    window.open(pdfUrl, "_blank")
  }

  return (
    <div className="bg-green-800 py-2 text-white text-sm">
      <div className="container mx-auto">
        {/* Desktop View */}
        <div className="hidden lg:flex justify-between">
          <div className="flex flex-1 items-center space-x-4">
            Cutting-edge PCB solutions for your innovative designs.
          </div>
          <div className="flex items-center space-x-4 mx-4 py-1 border-r px-4">
            <div className="flex items-center space-x-2 ">
              <Phone className="h-4 w-4 flex-shrink-0" />
              <span>(408) 943-8760</span>
            </div>
            <div className="flex items-center space-x-2  ">
              <Mail className="h-4 w-4 flex-shrink-0" />
              <a href="mailto:info@networkpcb.com" className="hover:underline">
                info@networkpcb.com
              </a>
            </div>
            <div className="flex items-center space-x-2  ">
              <Clock className="h-4 w-4 flex-shrink-0" />
              <span>Mon-Fri: 9AM - 5PM</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={handleOpenPDF} className="flex items-center hover:text-accent">
              <Download className="h-4 w-4 mr-2" />
              <span className=" ">Brochure </span>
            </button>
            <Link href="/tour" className="flex items-center hover:text-accent transition-colors duration-200">
              <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
              <span className=" ">Virtual Tour</span>
            </Link>
            <Link href="/auth/signin" className="flex items-center hover:text-accent transition-colors duration-200">
              <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
              <span className=" ">Login</span>
            </Link>
          </div>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden">
          <div className="flex justify-between items-center">
            <div className="flex-1 text-xs">Cutting-edge PCB solutions</div>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
          {isMenuOpen && (
            <div className="mt-2 space-y-2">
              <div className="flex items-center space-x-2 text-xs">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>(408) 943-8760</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:info@networkpcb.com" className="hover:underline">
                  info@networkpcb.com
                </a>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <Clock className="h-4 w-4 flex-shrink-0" />
                <span>Mon-Fri: 9AM - 5PM</span>
              </div>
              <button onClick={handleOpenPDF} className="flex items-center hover:text-accent text-xs">
                <Download className="h-4 w-4 mr-2" />
                <span>Brochure</span>
              </button>
              <Link href="/tour" className="flex items-center hover:text-accent transition-colors duration-200 text-xs">
                <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
                <span>Virtual Tour</span>
              </Link>
              <Link
                href="/auth/signin"
                className="flex items-center hover:text-accent transition-colors duration-200 text-xs"
              >
                <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
                <span>Login</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

