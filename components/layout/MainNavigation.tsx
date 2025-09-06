


// "use client"

// import { useState, useEffect, useRef } from "react"
// import { usePathname } from "next/navigation"
// import { Menu, X, ChevronDown, Camera, Edit, LogIn, Download, BookText } from "lucide-react"
// import Link from "next/link"
// import { handleOpenPDF } from "../shared/pdfHandler"
// import Image from "next/image"
// import type React from "react"

// // Make sure the component is exported as default
// export default function MainNavigation() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)
//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
//   const pathname = usePathname()
//   const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50)
//     }

//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (activeDropdown && !dropdownRefs.current[activeDropdown]?.contains(event.target as Node)) {
//         setActiveDropdown(null)
//       }
//     }

//     document.addEventListener("mousedown", handleClickOutside)
//     return () => document.removeEventListener("mousedown", handleClickOutside)
//   }, [activeDropdown])

//   const isHomePage = pathname === "/"

//   const MenuItem = ({ label, href, children }: { label: string; href?: string; children?: React.ReactNode }) => {
//     const hasChildren = Boolean(children)
//     const isActive = activeDropdown === label

//     const handleMouseEnter = () => {
//       if (hasChildren) {
//         setActiveDropdown(label)
//       }
//     }

//     const handleMouseLeave = () => {
//       setTimeout(() => {
//         if (activeDropdown === label) {
//           setActiveDropdown(null)
//         }
//       }, 100)
//     }

//     return (
//       <div
//         className="relative group"
//         onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//         ref={(el) => {
//           dropdownRefs.current[label] = el
//         }}
//       >
//         <Link
//           href={href || "#"}
//           className="px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center"
//         >
//           {label}
//           {hasChildren && (
//             <ChevronDown className={`ml-1 h-3 w-3 transition-transform ${isActive ? "rotate-180" : ""}`} />
//           )}
//         </Link>
//         {children && (
//           <div
//             className={`absolute left-0 top-full pt-2 ${
//               isActive ? "block" : "hidden"
//             } rounded-md shadow-lg bg-primary text-white text-sm ring-1 ring-black ring-opacity-5 transition-all duration-300 ease-in-out z-10 w-max min-w-full`}
//           >
//             <div
//               className="py-1 bg-primary rounded-md"
//               role="menu"
//               aria-orientation="vertical"
//               aria-labelledby="options-menu"
//             >
//               {children}
//             </div>
//           </div>
//         )}
//       </div>
//     )
//   }

//   const SubMenuItem = ({ href, label }: { href: string; label: string }) => (
//     <Link
//       href={href}
//       className="block px-4 py-2 text-sm text-white hover:bg-primary-dark hover:text-yellow-500 transition-colors duration-200 whitespace-nowrap"
//       role="menuitem"
//       onClick={() => {
//         setIsMenuOpen(false)
//         setActiveDropdown(null)
//       }}
//     >
//       {label}
//     </Link>
//   )

//   return (
//     <nav
//       className={`w-full z-50 transition-all duration-300 ease-in-out shadow-2xl ${
//         isScrolled && isHomePage ? "bg-white py-1" : isHomePage ? "bg-white border-secondary border-b-1" : "bg-white"
//       }`}
//     >
//       <div className="flex items-center justify-between xl:justify-start px-4 container">
//         <div className="flex-grow flex items-center transition-all duration-300 py-2">
//           <Link href="/">
//             <Image className="h-16 cursor-pointer" src="/npcb_logo.png" alt="NPCB Logo" width={210} height={64} />
//           </Link>
//         </div>

//         <div className="xl:hidden">
//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="inline-flex items-center justify-center p-2 rounded-md text-green-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
//           >
//             <span className="sr-only">Open main menu</span>
//             {isMenuOpen ? (
//               <X className="block h-6 w-6" aria-hidden="true" />
//             ) : (
//               <Menu className="block h-6 w-6" aria-hidden="true" />
//             )}
//           </button>
//         </div>

//         <div className="hidden xl:flex items-center space-x-2 ml-8">
//           <MenuItem label="Home" href="/" />
//           <MenuItem label="About" href="/about">
//             <SubMenuItem href="/about/our-journey" label="Our Journey" />
//             <SubMenuItem href="/about/partners" label="Partners" />
//             <SubMenuItem label="Certifications" href="/about/certifications" />
//           </MenuItem>
//           {/* <MenuItem label="Services" href="/services" /> */}
//           <MenuItem label="Services" href="/services">
//             <SubMenuItem href="/services/quick-turn-pcbs" label="Quick Turn PCBs" />
//             <SubMenuItem href="/services/high-volume-production" label="High Volume Production" />
//             <SubMenuItem href="/services/multilayer-pcbs" label="Multilayer PCBs" />
//             <SubMenuItem href="/services/pcb-assembly" label="PCB Assembly" />
//           </MenuItem>
//           <MenuItem label="Products" href="/products">
//             <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
//             <SubMenuItem href="/products/probe-card" label="Probe Card" />
//             <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
//             <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
//             <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
//             <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
//           </MenuItem>
//           <MenuItem label="Manufacturing" href="/manufacturing">
//             <SubMenuItem href="/manufacturing/walkthrough" label="Production Walkthrough" />
//             <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
//             <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
//           </MenuItem>
//           <MenuItem label="Capabilities" href="/capability">
//             <SubMenuItem href="/capability/specifications-tolerance" label="Specifications & Tolerances" />
//             <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
//             <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
//             <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
//           </MenuItem>
//           <MenuItem label="Contact Us" href="/contact" />
//           <MenuItem label="Blog" href="/blog" />
//         </div>
//         <div className="hidden xl:flex items-center space-x-3">
//           <div className="border-l border-gray-400 h-6" aria-hidden="true" />
//           <Link
//             href="/request"
//             className="flex items-center text-black hover:text-yellow-500 transition-colors duration-200"
//           >
//             <BookText className="mr-2 h-5 w-5" aria-hidden="true" />
//             <span className="text-sm font-medium">Request for Quote</span>
//           </Link>
//         </div>
//       </div>

//       {isMenuOpen && (
//         <div className="xl:hidden bg-gray-300 mobile-menu">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <MenuItem label="Home" href="/" />
//             <MenuItem label="About" href="/about">
//               <SubMenuItem href="/about/our-journey" label="Our Journey" />
//               <SubMenuItem href="/about/partners" label="Partners" />
//               <SubMenuItem label="Certifications" href="/about/certifications" />
//             </MenuItem>
//             <MenuItem label="Services" href="/services">
//               <SubMenuItem href="/services/quick-turn-pcbs" label="Quick Turn PCBs" />
//               <SubMenuItem href="/services/high-volume-production" label="High Volume Production" />
//               <SubMenuItem href="/services/multilayer-pcbs" label="Multilayer PCBs" />
//               <SubMenuItem href="/services/pcb-assembly" label="PCB Assembly" />
//             </MenuItem>
//             <MenuItem label="Products" href="/products">
//               <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
//               <SubMenuItem href="/products/probe-card" label="Probe Card" />
//               <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
//               <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
//               <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
//               <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
//             </MenuItem>
//             <MenuItem label="Manufacturing" href="/manufacturing">
//               <SubMenuItem href="/manufacturing/walkthrough" label="Production Walkthrough" />
//               <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
//               <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
//             </MenuItem>
//             <MenuItem label="Capabilities" href="/capability">
//               <SubMenuItem href="/capability/specifications-tolerance" label="Specifications & Tolerances" />
//               <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
//               <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
//               <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
//             </MenuItem>
//             <MenuItem label="Contact Us" href="/contact" />
//             <MenuItem label="Blog" href="/blog" />
//           </div>
//           <div className="px-4 py-3 border-t border-gray-700 space-y-1">
//             <Link
//               href="/request"
//               className="flex items-center text-black hover:text-yellow-500 transition-colors duration-200 mb-2"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <Edit className="mr-2 h-5 w-5" aria-hidden="true" />
//               <span className="text-sm font-medium">Request Quote</span>
//             </Link>
//               <Link
//               href="/download/NetworkPCB_Brochure.pdf"
//               className="flex items-center hover:text-accent transition-colors duration-200 text-sm ipad-air:hidden asus-zenbook-fold:hidden"
//             >
//               <Download className="h-4 w-4 mr-2" />
//               <span>Brochure</span>
//             </Link>
//             <Link
//               href="/tour"
//               className="flex items-center hover:text-accent transition-colors duration-200 text-sm ipad-air:hidden asus-zenbook-fold:hidden"
//             >
//               <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
//               <span>Virtual Tour</span>
//             </Link>
//             <Link
//               href="/auth/signin"
//               className="flex items-center hover:text-accent transition-colors text-sm duration-200 ipad-air:hidden asus-zenbook-fold:hidden"
//             >
//               <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
//               <span>Login</span>
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   )
// }

// // Also add a named export for flexibility
// export { MainNavigation }
















"use client"

import { useState, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown, Camera, Edit, LogIn, Download, BookText } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type React from "react"

// Make sure the component is exported as default
export default function MainNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileAccordionOpen, setMobileAccordionOpen] = useState<string | null>(null)
  const pathname = usePathname()
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeDropdown && !dropdownRefs.current[activeDropdown]?.contains(event.target as Node)) {
        setActiveDropdown(null)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [activeDropdown])

  const isHomePage = pathname === "/"

  const MenuItem = ({
    label,
    href,
    children,
    isMobile = false,
  }: {
    label: string
    href?: string
    children?: React.ReactNode
    isMobile?: boolean
  }) => {
    const hasChildren = Boolean(children)
    const isActive = activeDropdown === label
    const isMobileAccordionOpen = mobileAccordionOpen === label

    const handleMouseEnter = () => {
      if (hasChildren && !isMobile) {
        setActiveDropdown(label)
      }
    }

    const handleMouseLeave = () => {
      if (!isMobile) {
        setTimeout(() => {
          if (activeDropdown === label) {
            setActiveDropdown(null)
          }
        }, 100)
      }
    }

    const handleMobileClick = (e: React.MouseEvent) => {
      if (hasChildren && isMobile) {
        e.preventDefault()
        // Check if accordion is already open - if so, navigate to main page
        if (isMobileAccordionOpen) {
          window.location.href = href || "#"
          setIsMenuOpen(false)
          setMobileAccordionOpen(null)
        } else {
          // If accordion is closed, open it
          setMobileAccordionOpen(label)
        }
      }
    }

    if (isMobile) {
      return (
        <div>
          <div className="px-4 py-2 cursor-pointer" onClick={handleMobileClick}>
            {hasChildren ? (
              <div className="flex items-center justify-between w-full">
                <span className="text-[15px] font-medium text-black flex-1">{label}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${isMobileAccordionOpen ? "rotate-180" : ""}`}
                />
              </div>
            ) : (
              <Link
                href={href || "#"}
                className="text-[15px] font-medium text-black w-full"
                onClick={() => {
                  setIsMenuOpen(false)
                  setMobileAccordionOpen(null)
                }}
              >
                {label}
              </Link>
            )}
          </div>

          {children && (
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isMobileAccordionOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="pl-4">{children}</div>
            </div>
          )}
        </div>
      )
    }

    return (
      <div
        className="relative group"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        ref={(el) => {
          dropdownRefs.current[label] = el
        }}
      >
        <Link
          href={href || "#"}
          className="px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center"
        >
          {label}
          {hasChildren && (
            <ChevronDown className={`ml-1 h-3 w-3 transition-transform ${isActive ? "rotate-180" : ""}`} />
          )}
        </Link>
        {children && (
          <div
            className={`absolute left-0 top-full pt-2 ${
              isActive ? "block" : "hidden"
            } rounded-md shadow-lg bg-primary text-white text-sm ring-1 ring-black ring-opacity-5 transition-all duration-300 ease-in-out z-10 w-max min-w-full`}
          >
            <div
              className="py-1 bg-primary rounded-md"
              role="menu"
              aria-orientation="vertical"
              aria-labelledby="options-menu"
            >
              {children}
            </div>
          </div>
        )}
      </div>
    )
  }

  const SubMenuItem = ({ href, label, isMobile = false }: { href: string; label: string; isMobile?: boolean }) => {
    if (isMobile) {
      return (
        <Link
          href={href}
          className="block px-6 py-2 text-sm text-gray-600 hover:text-yellow-500 transition-colors duration-200"
          onClick={() => {
            setIsMenuOpen(false)
            setMobileAccordionOpen(null)
          }}
        >
          {label}
        </Link>
      )
    }

    return (
      <Link
        href={href}
        className="block px-4 py-2 text-sm text-white hover:bg-primary-dark hover:text-yellow-500 transition-colors duration-200 whitespace-nowrap"
        role="menuitem"
        onClick={() => {
          setIsMenuOpen(false)
          setActiveDropdown(null)
        }}
      >
        {label}
      </Link>
    )
  }

  return (
    <nav
      className={`w-full z-50 transition-all duration-300 ease-in-out shadow-2xl ${
        isScrolled && isHomePage ? "bg-white py-1" : isHomePage ? "bg-white border-secondary border-b-1" : "bg-white"
      }`}
    >
      <div className="flex items-center justify-between xl:justify-start px-4 container">
        <div className="flex-grow flex items-center transition-all duration-300 py-2">
          <Link href="/">
            <Image className="h-16 cursor-pointer" src="/npcb_logo.png" alt="NPCB Logo" width={210} height={64} />
          </Link>
        </div>

        <div className="xl:hidden">
          <button
            onClick={() => {
              setIsMenuOpen(!isMenuOpen)
              setMobileAccordionOpen(null)
            }}
            className="inline-flex items-center justify-center p-2 rounded-md text-green-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
          >
            <span className="sr-only">Open main menu</span>
            {isMenuOpen ? (
              <X className="block h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="block h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="hidden xl:flex items-center space-x-2 ml-8">
          <MenuItem label="Home" href="/" />
          <MenuItem label="About" href="/about">
            <SubMenuItem href="/about/our-journey" label="Our Journey" />
            <SubMenuItem href="/about/partners" label="Partners" />
            <SubMenuItem label="Certifications" href="/about/certifications" />
          </MenuItem>
          <MenuItem label="Services" href="/services">
            <SubMenuItem href="/services/quick-turn-pcbs" label="Quick Turn PCBs" />
            <SubMenuItem href="/services/high-volume-production" label="High Volume Production" />
            <SubMenuItem href="/services/multilayer-pcbs" label="Multilayer PCBs" />
            <SubMenuItem href="/services/pcb-assembly" label="PCB Assembly" />
          </MenuItem>
          <MenuItem label="Products" href="/products">
            <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
            <SubMenuItem href="/products/probe-card" label="Probe Card" />
            <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
            <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
            <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
            <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
          </MenuItem>
          <MenuItem label="Manufacturing" href="/manufacturing">
            <SubMenuItem href="/manufacturing/walkthrough" label="Production Walkthrough" />
            <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
            <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
          </MenuItem>
          <MenuItem label="Capabilities" href="/capability">
            <SubMenuItem href="/capability/specifications-tolerance" label="Specifications & Tolerances" />
            <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
            <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
            <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
          </MenuItem>
          <MenuItem label="Contact Us" href="/contact" />
          <MenuItem label="Blog" href="/blog" />
        </div>
        <div className="hidden xl:flex items-center space-x-3">
          <div className="border-l border-gray-400 h-6" aria-hidden="true" />
          <Link
            href="/request"
            className="flex items-center text-black hover:text-yellow-500 transition-colors duration-200"
          >
            <BookText className="mr-2 h-5 w-5" aria-hidden="true" />
            <span className="text-sm font-medium">Request for Quote</span>
          </Link>
        </div>
      </div>

      {isMenuOpen && (
        <div className="xl:hidden bg-gray-300 mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-0">
            <MenuItem label="Home" href="/" isMobile />
            <MenuItem label="About" href="/about" isMobile>
              <SubMenuItem href="/about/our-journey" label="Our Journey" isMobile />
              <SubMenuItem href="/about/partners" label="Partners" isMobile />
              <SubMenuItem label="Certifications" href="/about/certifications" isMobile />
            </MenuItem>
            <MenuItem label="Services" href="/services" isMobile>
              <SubMenuItem href="/services/quick-turn-pcbs" label="Quick Turn PCBs" isMobile />
              <SubMenuItem href="/services/high-volume-production" label="High Volume Production" isMobile />
              <SubMenuItem href="/services/multilayer-pcbs" label="Multilayer PCBs" isMobile />
              <SubMenuItem href="/services/pcb-assembly" label="PCB Assembly" isMobile />
            </MenuItem>
            <MenuItem label="Products" href="/products" isMobile>
              <SubMenuItem href="/products/bib" label="BIB - Burn In Board" isMobile />
              <SubMenuItem href="/products/probe-card" label="Probe Card" isMobile />
              <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" isMobile />
              <SubMenuItem href="/products/hdi-boards" label="HDI Boards" isMobile />
              <SubMenuItem href="/products/flex-boards" label="Flex Boards" isMobile />
              <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" isMobile />
            </MenuItem>
            <MenuItem label="Manufacturing" href="/manufacturing" isMobile>
              <SubMenuItem href="/manufacturing/walkthrough" label="Production Walkthrough" isMobile />
              <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" isMobile />
              <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" isMobile />
            </MenuItem>
            <MenuItem label="Capabilities" href="/capability" isMobile>
              <SubMenuItem href="/capability/specifications-tolerance" label="Specifications & Tolerances" isMobile />
              <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" isMobile />
              <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" isMobile />
              <SubMenuItem href="/capability/industry-standards" label="Industry Standards" isMobile />
            </MenuItem>
            <MenuItem label="Contact Us" href="/contact" isMobile />
            <MenuItem label="Blog" href="/blog" isMobile />
          </div>
          <div className="px-4 py-3 border-t border-gray-700 space-y-1">
            <Link
              href="/request"
              className="flex items-center text-black hover:text-yellow-500 transition-colors duration-200 mb-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <Edit className="mr-2 h-5 w-5" aria-hidden="true" />
              <span className="text-sm font-medium">Request Quote</span>
            </Link>
            <Link
              href="/download/NetworkPCB_Brochure.pdf"
              className="flex items-center hover:text-accent transition-colors duration-200 text-sm ipad-air:hidden asus-zenbook-fold:hidden"
            >
              <Download className="h-4 w-4 mr-2" />
              <span>Brochure</span>
            </Link>
            <Link
              href="/tour"
              className="flex items-center hover:text-accent transition-colors duration-200 text-sm ipad-air:hidden asus-zenbook-fold:hidden"
            >
              <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
              <span>Virtual Tour</span>
            </Link>
            <Link
              href="/auth/signin"
              className="flex items-center hover:text-accent transition-colors text-sm duration-200 ipad-air:hidden asus-zenbook-fold:hidden"
            >
              <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
              <span>Login</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

// Also add a named export for flexibility
export { MainNavigation }
