

// "use client"

// import Link from "next/link"
// import { Camera, Download, LogIn, Phone, Mail, Clock } from "lucide-react"

// export function TopBar() {
//   const handleOpenPDF = () => {
//     const pdfUrl = "/download/brochure.pdf"
//     window.open(pdfUrl, "_blank")
//   }

//   return (
//     <div className="bg-green-800 py-2 text-white text-sm hidden md:block">
//       <div className="container mx-auto px-4">
//         <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
//           <div className="flex-1 text-center md:text-left">
//             <span className="text-xs md:text-sm">Cutting-edge PCB solutions for your innovative designs.</span>
//           </div>
//           <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 md:mx-4 md:py-1 md:border-r md:px-4">
//             <div className="flex items-center space-x-2">
//               <Phone className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
//               <span className="text-xs md:text-sm">(408) 943-8760</span>
//             </div>
//             <div className="flex items-center space-x-2">
//               <Mail className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
//               <a href="mailto:info@networkpcb.com" className="hover:underline text-xs md:text-sm">
//                 info@networkpcb.com
//               </a>
//             </div>
//             <div className="flex items-center space-x-2">
//               <Clock className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
//               <span className="text-xs md:text-sm">Mon-Fri: 9AM - 5PM</span>
//             </div>
//           </div>
//           <div className="flex items-center space-x-4">
//             <button onClick={handleOpenPDF} className="flex items-center hover:text-accent">
//               <Download className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
//               <span className="text-xs md:text-sm">Brochure</span>
//             </button>
//             <Link href="/tour" className="flex items-center hover:text-accent transition-colors duration-200">
//               <Camera className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" aria-hidden="true" />
//               <span className="text-xs md:text-sm">Virtual Tour</span>
//             </Link>
//             <Link href="/auth/signin" className="flex items-center hover:text-accent transition-colors duration-200">
//               <LogIn className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" aria-hidden="true" />
//               <span className="text-xs md:text-sm">Login</span>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

























"use client"

import { useState } from "react"
import Link from "next/link"
import { Camera, Download, LogIn, Phone, Mail, Clock, Menu } from "lucide-react"

export function TopBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleOpenPDF = () => {
    const pdfUrl = "/download/brochure.pdf"
    window.open(pdfUrl, "_blank")
  }

  return (
    <div className="bg-green-800 py-2 text-white text-sm hidden md:block">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
          <div className="flex-1 text-center md:text-left whitespace-nowrap overflow-hidden text-ellipsis">
            <span className="text-xs md:text-sm">Cutting-edge PCB solutions for your innovative designs.</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 md:mx-4 md:py-1 md:border-r md:px-4 asus-zenbook-fold:hidden">
            <div className="flex items-center space-x-2">
              <Phone className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
              <span className="text-xs md:text-sm">(408) 943-8760</span>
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
          <div className="flex items-center space-x-4 md:ml-auto relative">
            <div className="hidden nest-hub:block surface-pro-7:block ipad-pro:block ipad-air:block ipad-mini:block asus-zenbook-fold:block">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center hover:text-accent"
                aria-haspopup="true"
                aria-expanded={isMenuOpen}
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </button>
              {isMenuOpen && (
                <div className="absolute right-0 mt-2 py-2 w-48 bg-white rounded-md shadow-xl z-20">
                  <button
                    onClick={handleOpenPDF}
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    <span>Brochure</span>
                  </button>
                  <Link href="/tour" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <Camera className="h-4 w-4 mr-2" aria-hidden="true" />
                    <span>Virtual Tour</span>
                  </Link>
                  <Link
                    href="/auth/signin"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <LogIn className="h-4 w-4 mr-2" aria-hidden="true" />
                    <span>Login</span>
                  </Link>
                </div>
              )}
            </div>
            <div className="flex nest-hub:hidden surface-pro-7:hidden ipad-pro:hidden ipad-air:hidden ipad-mini:hidden asus-zenbook-fold:hidden">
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

