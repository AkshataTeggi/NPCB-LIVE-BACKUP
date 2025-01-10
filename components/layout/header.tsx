
// 'use client'

// import { useState, useEffect, useRef } from 'react'
// import { usePathname } from 'next/navigation'
// import { Menu, X, ChevronDown, Camera, Edit, LogIn, Download, BookText, User } from 'lucide-react'
// import Link from 'next/link'

// export function LayoutHeader() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)
//   const [openSubMenus, setOpenSubMenus] = useState<string[]>([])
//   const pathname = usePathname()
//   const dropdownRefs = useRef<HTMLDivElement[]>([])

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50)
//     }

//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   useEffect(() => {
//     const resizeDropdowns = () => {
//       dropdownRefs.current.forEach((dropdown) => {
//         if (dropdown) {
//           const items = dropdown.querySelectorAll('a')
//           const maxWidth = Math.max(...Array.from(items).map((item) => item.offsetWidth))
//           dropdown.style.width = `${maxWidth + 32}px` // Add some padding
//         }
//       })
//     }

//     resizeDropdowns()
//     window.addEventListener('resize', resizeDropdowns)
//     return () => window.removeEventListener('resize', resizeDropdowns)
//   }, [])

//   const isHomePage = pathname === '/'

//   const toggleSubMenu = (label: string) => {
//     setOpenSubMenus((prev) =>
//       prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
//     )
//   }

//   const MenuItem = ({ label, href, children }: { label: string; href?: string; children?: React.ReactNode }) => {
//     const hasChildren = Boolean(children)
//     const isOpen = openSubMenus.includes(label)

//     return (
//       <div className="relative group">
//         {hasChildren ? (
//           <button
//             onClick={() => toggleSubMenu(label)}
//             className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center justify-between w-full"
//           >
//             {label}
//             <ChevronDown className={`ml-1 h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
//           </button>
//         ) : (
//           <Link
//             href={href || "#"}
//             className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center"
//             onClick={() => setIsMenuOpen(false)}
//           >
//             {label}
//           </Link>
//         )}
//         {children && (
//           <div
//             ref={(el) => {
//               if (el && !dropdownRefs.current.includes(el)) {
//                 dropdownRefs.current.push(el)
//               }
//             }}
//             className={`md:absolute md:left-0 mt-1 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 transition-all duration-300 ease-in-out z-10
//               ${isOpen ? 'block' : 'hidden'} md:opacity-0 md:invisible md:group-hover:opacity-100 md:group-hover:visible`}
//           >
//             <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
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
//       className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200 whitespace-nowrap"
//       role="menuitem"
//       onClick={() => setIsMenuOpen(false)}
//     >
//       {label}
//     </Link>
//   )

//   const handleOpenPDF = () => {
//     const pdfUrl = "/download/broucher.pdf"; // Replace with your actual PDF path or URL
//     window.open(pdfUrl, '_blank');
//   }

//   return (
//     <header
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out shadow-2xl ${
//         isScrolled && isHomePage
//           ? 'bg-primary py-1 shadow-2xl'
//           : isHomePage
//           ? 'bg-primary shadow-2xl border-secondary border-b-1'
//           : 'bg-primary shadow-2xl'
//       }`}
//     >
//       <div className="container mx-auto px-4">
//         <div className="flex items-center justify-between md:justify-start">
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
//             >
//               <span className="sr-only">Open main menu</span>
//               {isMenuOpen ? (
//                 <X className="block h-6 w-6" aria-hidden="true" />
//               ) : (
//                 <Menu className="block h-6 w-6" aria-hidden="true" />
//               )}
//             </button>
//           </div>

//           <div
//             className={`flex-shrink-0 flex items-center transition-all duration-300 ${
//               isScrolled ? 'scale-75' : 'scale-90'
//             } md:mr-auto`}
//           >
//             <Link href="/">
//               <img className="h-16 w-auto cursor-pointer" src="/logo.png" alt="Logo" />
//             </Link>
//           </div>

//           <div className="hidden md:flex items-center space-x-7">
//             <MenuItem label="Home" href="/" />
//             <MenuItem label="About">
//               <SubMenuItem href="/about" label="Our Journey" />
//               <SubMenuItem href="/about/partners" label="Partners" />
//             </MenuItem>
//             <MenuItem label="Services" href="/services" />
//             <MenuItem label="Products">
//               <SubMenuItem href="/products" label="All" />
//               <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
//               <SubMenuItem href="/products/probe-card" label="Probe Card" />
//               <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
//               <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
//               <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
//               <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
//             </MenuItem>
//             <MenuItem label="Manufacturing">
//               <SubMenuItem href="/manufacturing" label="Walkthrough" />
//               <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
//               <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
//             </MenuItem>
//             <MenuItem label="Capabilities">
//               <SubMenuItem href="/capability" label="Specifications & Tolerances" />
//               <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
//               <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
//               <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
//             </MenuItem>
//             <MenuItem label="Contact" href="/contact" />
//           </div>
//           <div className="hidden md:flex items-center space-x-8">
//             <div className="border-l border-gray-400 h-6" aria-hidden="true" />
//             <Link
//               href="/request"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200"
//             >
//               <BookText className="mr-2 h-5 w-5" aria-hidden="true" />
//               <span className="text-sm font-medium">Get Quote</span>
//             </Link>
//             <button onClick={handleOpenPDF}>
//               <Download className="h-5 w-5 text-white hover:text-accent" />
//               <span className="sr-only">Download Brochure</span>
//             </button>
//             <Link
//               href="/tour"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200"
//             >
//               <Camera className="mr-2 h-5 w-5" aria-hidden="true" />
//             </Link>
//             <div className="border-l border-gray-400 h-6" aria-hidden="true" />
//             <Link
//               href="#"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200"
//             >
//               <User className="mr-2 h-5 w-5" aria-hidden="true" />
//               <span className="text-sm font-medium">Login</span>
//             </Link>
//           </div>
//         </div>
//       </div>

//       {isMenuOpen && (
//         <div className="md:hidden bg-primary">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <MenuItem label="Home" href="/" />
//             <MenuItem label="About">
//               <SubMenuItem href="/about" label="Our Journey" />
//               <SubMenuItem href="/about/partners" label="Partners" />
//             </MenuItem>
//             <MenuItem label="Services" href="/services" />
//             <MenuItem label="Products">
//               <SubMenuItem href="/products" label="All" />
//               <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
//               <SubMenuItem href="/products/probe-card" label="Probe Card" />
//               <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
//               <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
//               <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
//               <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
//             </MenuItem>
//             <MenuItem label="Manufacturing">
//               <SubMenuItem href="/manufacturing" label="Walkthrough" />
//               <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
//               <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
//             </MenuItem>
//             <MenuItem label="Capabilities">
//               <SubMenuItem href="/capability" label="Specifications & Tolerances" />
//               <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
//               <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
//               <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
//             </MenuItem>
//             <MenuItem label="Contact" href="/contact" />
//           </div>
//           <div className="px-4 py-3 border-t border-gray-700">
//             <Link
//               href="/tour"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200 mb-2"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <Camera className="mr-2 h-5 w-5" aria-hidden="true" />
//               <span className="text-sm font-medium">Virtual Tour</span>
//             </Link>
//             <Link
//               href="/request"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200 mb-2"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <Edit className="mr-2 h-5 w-5" aria-hidden="true" />
//               <span className="text-sm font-medium">Request Quote</span>
//             </Link>
//             <Link
//               href="#"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <LogIn className="mr-2 h-5 w-5" aria-hidden="true" />
//               <span className="text-sm font-medium">Login</span>
//             </Link>
//           </div>
//         </div>
//       )}
//     </header>
//   )
// }










// 'use client'

// import { useState, useEffect, useRef } from 'react'
// import { usePathname } from 'next/navigation'
// import { Menu, X, ChevronDown, Camera, Edit, LogIn, Download, BookText, User } from 'lucide-react'
// import Link from 'next/link'

// export function LayoutHeader() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)
//   const [openSubMenus, setOpenSubMenus] = useState<string[]>([])
//   const pathname = usePathname()
//   const dropdownRefs = useRef<HTMLDivElement[]>([])

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50)
//     }

//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   useEffect(() => {
//     const resizeDropdowns = () => {
//       dropdownRefs.current.forEach((dropdown) => {
//         if (dropdown) {
//           const items = dropdown.querySelectorAll('a')
//           const maxWidth = Math.max(...Array.from(items).map((item) => item.offsetWidth))
//           dropdown.style.width = `${maxWidth + 32}px` // Add some padding
//         }
//       })
//     }

//     resizeDropdowns()
//     window.addEventListener('resize', resizeDropdowns)
//     return () => window.removeEventListener('resize', resizeDropdowns)
//   }, [])

//   const isHomePage = pathname === '/'

//   const toggleSubMenu = (label: string) => {
//     setOpenSubMenus((prev) =>
//       prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
//     )
//   }

//   const MenuItem = ({ label, href, children }: { label: string; href?: string; children?: React.ReactNode }) => {
//     const hasChildren = Boolean(children)
//     const isOpen = openSubMenus.includes(label)

//     return (
//       <div className="relative group">
//         {hasChildren ? (
//           <button
//             onClick={() => toggleSubMenu(label)}
//             onTouchStart={() => toggleSubMenu(label)} // Add touch event
//             className="px-2 py-1 rounded-md text-sm md:text-base font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center justify-between w-full"
//           >
//             {label}
//             <ChevronDown className={`ml-1 h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
//           </button>
//         ) : (
//           <Link
//             href={href || "#"}
//             className="px-2 py-1 rounded-md text-sm md:text-base font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center"
//             onClick={() => setIsMenuOpen(false)}
//           >
//             {label}
//           </Link>
//         )}
//         {children && (
//           <div
//             ref={(el) => {
//               if (el && !dropdownRefs.current.includes(el)) {
//                 dropdownRefs.current.push(el)
//               }
//             }}
//             className={`md:absolute md:left-0 mt-1 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 transition-all duration-300 ease-in-out z-10
//               ${isOpen ? 'block' : 'hidden'} md:opacity-0 md:invisible md:group-hover:opacity-100 md:group-hover:visible`}
//           >
//             <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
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
//       className="block px-4 py-2 text-sm md:text-base text-gray-700 hover:bg-gray-100 transition-colors duration-200 whitespace-nowrap"
//       role="menuitem"
//       onClick={() => setIsMenuOpen(false)}
//     >
//       {label}
//     </Link>
//   )

//   const handleOpenPDF = () => {
//     const pdfUrl = "/download/broucher.pdf"; // Replace with your actual PDF path or URL
//     window.open(pdfUrl, '_blank');
//   }

//   return (
//     <header
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out shadow-2xl ${
//         isScrolled && isHomePage
//           ? 'bg-primary py-1 shadow-2xl'
//           : isHomePage
//           ? 'bg-primary shadow-2xl border-secondary border-b-1'
//           : 'bg-primary shadow-2xl'
//       }`}
//     >
//       <div className="container mx-auto px-4">
//         <div className="flex items-center justify-between md:justify-start">
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
//             >
//               <span className="sr-only">Open main menu</span>
//               {isMenuOpen ? (
//                 <X className="block h-6 w-6" aria-hidden="true" />
//               ) : (
//                 <Menu className="block h-6 w-6" aria-hidden="true" />
//               )}
//             </button>
//           </div>

//           <div
//             className={`flex-shrink-0 flex items-center transition-all duration-300 ${isScrolled ? 'scale-75' : 'scale-90'} md:mr-auto`}
//           >
//             <Link href="/">
//               <img className="h-16 w-auto cursor-pointer" src="/logo.png" alt="Logo" />
//             </Link>
//           </div>

//           <div className="hidden md:flex items-center space-x-7">
//             <MenuItem label="Home" href="/" />
//             <MenuItem label="About">
//               <SubMenuItem href="/about" label="Our Journey" />
//               <SubMenuItem href="/about/partners" label="Partners" />
//             </MenuItem>
//             <MenuItem label="Services" href="/services" />
//             <MenuItem label="Products">
//               <SubMenuItem href="/products" label="All" />
//               <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
//               <SubMenuItem href="/products/probe-card" label="Probe Card" />
//               <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
//               <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
//               <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
//               <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
//             </MenuItem>
//             <MenuItem label="Manufacturing">
//               <SubMenuItem href="/manufacturing" label="Walkthrough" />
//               <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
//               <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
//             </MenuItem>
//             <MenuItem label="Capabilities">
//               <SubMenuItem href="/capability" label="Specifications & Tolerances" />
//               <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
//               <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
//               <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
//             </MenuItem>
//             <MenuItem label="Contact" href="/contact" />
//           </div>
//           <div className="hidden md:flex items-center space-x-8">
//             <div className="border-l border-gray-400 h-6" aria-hidden="true" />
//             <Link
//               href="/request"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200"
//             >
//               <BookText className="mr-2 h-5 w-5" aria-hidden="true" />
//               <span className="text-sm md:text-base font-medium">Get Quote</span>
//             </Link>
//             <button onClick={handleOpenPDF}>
//               <Download className="h-5 w-5 text-white hover:text-accent" />
//               <span className="sr-only">Download Brochure</span>
//             </button>
//             <Link
//               href="/tour"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200"
//             >
//               <Camera className="mr-2 h-5 w-5" aria-hidden="true" />
//             </Link>
//             <div className="border-l border-gray-400 h-6" aria-hidden="true" />
//             <Link
//               href="#"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200"
//             >
//               <User className="mr-2 h-5 w-5" aria-hidden="true" />
//               <span className="text-sm md:text-base font-medium">Login</span>
//             </Link>
//           </div>
//         </div>
//       </div>

//       {isMenuOpen && (
//         <div className="md:hidden bg-primary">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <MenuItem label="Home" href="/" />
//             <MenuItem label="About">
//               <SubMenuItem href="/about" label="Our Journey" />
//               <SubMenuItem href="/about/partners" label="Partners" />
//             </MenuItem>
//             <MenuItem label="Services" href="/services" />
//             <MenuItem label="Products">
//               <SubMenuItem href="/products" label="All" />
//               <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
//               <SubMenuItem href="/products/probe-card" label="Probe Card" />
//               <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
//               <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
//               <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
//               <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
//             </MenuItem>
//             <MenuItem label="Manufacturing">
//               <SubMenuItem href="/manufacturing" label="Walkthrough" />
//               <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
//               <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
//             </MenuItem>
//             <MenuItem label="Capabilities">
//               <SubMenuItem href="/capability" label="Specifications & Tolerances" />
//               <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
//               <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
//               <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
//             </MenuItem>
//             <MenuItem label="Contact" href="/contact" />
//           </div>
//           <div className="px-4 py-3 border-t border-gray-700">
//             <Link
//               href="/tour"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200 mb-2"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <Camera className="mr-2 h-5 w-5" aria-hidden="true" />
//               <span className="text-sm md:text-base font-medium">Virtual Tour</span>
//             </Link>
//             <Link
//               href="/request"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200 mb-2"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <Edit className="mr-2 h-5 w-5" aria-hidden="true" />
//               <span className="text-sm md:text-base font-medium">Request Quote</span>
//             </Link>
//             <Link
//               href="#"
//               className="flex items-center text-white hover:text-accent transition-colors duration-200"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <LogIn className="mr-2 h-5 w-5" aria-hidden="true" />
//               <span className="text-sm md:text-base font-medium">Login</span>
//             </Link>
//           </div>
//         </div>
//       )}
//     </header>
//   )
// }










'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, Camera, Edit, LogIn, Download, BookText, User } from 'lucide-react'
import Link from 'next/link'

export function LayoutHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [openSubMenus, setOpenSubMenus] = useState<string[]>([])
  const pathname = usePathname()

  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement }>({})

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isHomePage = pathname === '/'

  const toggleSubMenu = useCallback((label: string) => {
    setOpenSubMenus((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    )
  }, [])

  const MenuItem = ({ label, href, children }: { label: string; href?: string; children?: React.ReactNode }) => {
    const hasChildren = Boolean(children)
    const isOpen = openSubMenus.includes(label)

    const handleTouch = (e: React.MouseEvent) => {
      if (window.innerWidth <= 1024) { // Targeting tablets
        toggleSubMenu(label)
      }
    }

    return (
      <div className="relative group">
        {hasChildren ? (
          <button
            onClick={handleTouch}
            onMouseEnter={() => window.innerWidth > 1024 && toggleSubMenu(label)}  // Open on hover for desktop
            onMouseLeave={() => window.innerWidth > 1024 && toggleSubMenu(label)}  // Close on mouse leave for desktop
            className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center justify-between w-full"
          >
            {label}
            <ChevronDown className={`ml-1 h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>
        ) : (
          <Link
            href={href || "#"}
            className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center"
            onClick={() => setIsMenuOpen(false)}
          >
            {label}
          </Link>
        )}
        {children && (
          <div
            ref={(el) => {
              if (el) {
                dropdownRefs.current[label] = el
              }
            }}
            className={`md:absolute md:left-0 mt-1 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 transition-all duration-200 ease-in-out z-10
              ${isOpen ? 'block' : 'hidden'}`}
          >
            <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
              {children}
            </div>
          </div>
        )}
      </div>
    )
  }

  const SubMenuItem = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200 whitespace-nowrap"
      role="menuitem"
      onClick={() => setIsMenuOpen(false)}
    >
      {label}
    </Link>
  )

  const handleOpenPDF = () => {
    const pdfUrl = "/download/broucher.pdf"; // Replace with your actual PDF path or URL
    window.open(pdfUrl, '_blank');
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out shadow-2xl ${
        isScrolled && isHomePage
          ? 'bg-primary py-1 shadow-2xl'
          : isHomePage
          ? 'bg-primary shadow-2xl border-secondary border-b-1'
          : 'bg-primary shadow-2xl'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between md:justify-start">
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>

          <div
            className={`flex-shrink-0 flex items-center transition-all duration-300 ${
              isScrolled ? 'scale-75' : 'scale-90'
            } md:mr-auto`}
          >
            <Link href="/">
              <img className="h-16 w-auto cursor-pointer" src="/logo.png" alt="Logo" />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-7">
            <MenuItem label="Home" href="/" />
            <MenuItem label="About">
              <SubMenuItem href="/about" label="Our Journey" />
              <SubMenuItem href="/about/partners" label="Partners" />
            </MenuItem>
            <MenuItem label="Services" href="/services" />
            <MenuItem label="Products">
              <SubMenuItem href="/products" label="All" />
              <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
              <SubMenuItem href="/products/probe-card" label="Probe Card" />
              <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
              <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
              <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
              <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
            </MenuItem>
            <MenuItem label="Manufacturing">
              <SubMenuItem href="/manufacturing" label="Walkthrough" />
              <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
              <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
            </MenuItem>
            <MenuItem label="Capabilities">
              <SubMenuItem href="/capability" label="Specifications & Tolerances" />
              <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
              <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
              <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
            </MenuItem>
            <MenuItem label="Contact" href="/contact" />
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <div className="border-l border-gray-400 h-6" aria-hidden="true" />
            <Link
              href="/request"
              className="flex items-center text-white hover:text-accent transition-colors duration-200"
            >
              <BookText className="mr-2 h-5 w-5" aria-hidden="true" />
              <span className="text-sm font-medium">Get Quote</span>
            </Link>
            <button onClick={handleOpenPDF}>
              <Download className="h-5 w-5 text-white hover:text-accent" />
              <span className="sr-only">Download Brochure</span>
            </button>
            <Link
              href="/tour"
              className="flex items-center text-white hover:text-accent transition-colors duration-200"
            >
              <Camera className="mr-2 h-5 w-5" aria-hidden="true" />
            </Link>
            <div className="border-l border-gray-400 h-6" aria-hidden="true" />
            <Link
              href="#"
              className="flex items-center text-white hover:text-accent transition-colors duration-200"
            >
              <User className="mr-2 h-5 w-5" aria-hidden="true" />
              <span className="text-sm font-medium">Login</span>
            </Link>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-primary">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <MenuItem label="Home" href="/" />
            <MenuItem label="About">
              <SubMenuItem href="/about" label="Our Journey" />
              <SubMenuItem href="/about/partners" label="Partners" />
            </MenuItem>
            <MenuItem label="Services" href="/services" />
            <MenuItem label="Products">
              <SubMenuItem href="/products" label="All" />
              <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
              <SubMenuItem href="/products/probe-card" label="Probe Card" />
              <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
              <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
              <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
              <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
            </MenuItem>
            <MenuItem label="Manufacturing">
              <SubMenuItem href="/manufacturing" label="Walkthrough" />
              <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
              <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
            </MenuItem>
            <MenuItem label="Capabilities">
              <SubMenuItem href="/capability" label="Specifications & Tolerances" />
              <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
              <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
              <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
            </MenuItem>
            <MenuItem label="Contact" href="/contact" />
          </div>
          <div className="px-4 py-3 border-t border-gray-700">
            <Link
              href="/tour"
              className="flex items-center text-white hover:text-accent transition-colors duration-200 mb-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <Camera className="mr-2 h-5 w-5" aria-hidden="true" />
              <span className="text-sm font-medium">Virtual Tour</span>
            </Link>
            <Link
              href="/request"
              className="flex items-center text-white hover:text-accent transition-colors duration-200 mb-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <Edit className="mr-2 h-5 w-5" aria-hidden="true" />
              <span className="text-sm font-medium">Request Quote</span>
            </Link>
            <Link
              href="#"
              className="flex items-center text-white hover:text-accent transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              <LogIn className="mr-2 h-5 w-5" aria-hidden="true" />
              <span className="text-sm font-medium">Login</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
