

// "use client"

// import { useState, useEffect, useRef } from "react"
// import { usePathname } from "next/navigation"
// import { Menu, X, ChevronDown, Camera, Edit, LogIn, Download, BookText } from "lucide-react"
// import Link from "next/link"
// import { handleOpenPDF } from "../shared/pdfHandler"
// import Image from "next/image"

// export function MainNavigation() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)
//   const [openSubMenus, setOpenSubMenus] = useState<string[]>([])
//   const pathname = usePathname()
//   const dropdownRefs = useRef<HTMLDivElement[]>([])


//   useEffect(() => {

//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50)
//     }

//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   useEffect(() => {
//     const resizeDropdowns = () => {
//       dropdownRefs.current.forEach((dropdown) => {
//         if (dropdown) {
//           const items = dropdown.querySelectorAll("a")
//           const maxWidth = Math.max(...Array.from(items).map((item) => item.offsetWidth))
//           dropdown.style.width = `${maxWidth + 32}px` // Add some padding
//         }
//       })
//     }

//     resizeDropdowns()
//     window.addEventListener("resize", resizeDropdowns)
//     return () => window.removeEventListener("resize", resizeDropdowns)
//   }, [])

//   const isHomePage = pathname === "/"

//   const toggleSubMenu = (label: string) => {
//     setOpenSubMenus((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]))
//   }

//   const MenuItem = ({ label, href, children }: { label: string; href?: string; children?: React.ReactNode }) => {
//     const hasChildren = Boolean(children)
//     const isOpen = openSubMenus.includes(label)

//     return (
//       <div className="relative group ">
//         {hasChildren ? (
//           <button
//             onClick={() => toggleSubMenu(label)}
//             className="px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center justify-between w-full"
//           >
//             {label}
//             <ChevronDown className={`ml-1 h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
//           </button>
//         ) : (
//           <Link
//             href={href || "#"}
//             className="px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center"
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
//             className={`md:absolute md:left-0 mt-1 rounded-md shadow-lg bg-primary text-white text-sm ring-1 ring-black ring-opacity-5 transition-all duration-300 ease-in-out z-10
//               ${isOpen ? "block" : "hidden"} md:opacity-0 md:invisible md:group-hover:opacity-100 md:group-hover:visible`}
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
//       className="block px-4 py-2 text-sm text-white hover:text-yellow-500 transition-colors duration-200 whitespace-nowrap"
//       role="menuitem"
//       onClick={() => setIsMenuOpen(false)}
//     >
//       {label}
//     </Link>
//   )

//   return (

//     <nav
//       className={`w-full z-50 transition-all duration-300 ease-in-out shadow-2xl ${isScrolled && isHomePage
//         ? "bg-white py-1"
//         : isHomePage
//           ? "bg-white border-secondary border-b-1"
//           : "bg-white"
//         }`}
//     >
//       <div className="flex items-center justify-between md:justify-start px-4 container">
//         <div className="flex-grow flex items-center transition-all duration-300 py-2">
//           <Link href="/">
//             <Image className="h-16 cursor-pointer" src="/npcb_logo.png" alt="NPCB Logo" width={210} height={64} /> </Link>
//         </div>

//         <div className="md:hidden">
//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="inline-flex items-center justify-center p-2 rounded-md text-green-900 hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
//           >
//             <span className="sr-only">Open main menu</span>
//             {isMenuOpen ? (
//               <X className="block h-6 w-6" aria-hidden="true" />
//             ) : (
//               <Menu className="block h-6 w-6" aria-hidden="true" />
//             )}
//           </button>
//         </div>

//         <div className="hidden md:flex items-center space-x-2 ml-8">
//           <MenuItem label="Home" href="/" />
//           <MenuItem label="About" href="/about">
//             <SubMenuItem href="/about" label="Overview" />
//             <SubMenuItem href="/about/our-journey" label="Our Journey" />
//             <SubMenuItem href="/about/partners" label="Partners" />
//           </MenuItem>
//           <MenuItem label="Services" href="/services" />
//           <MenuItem label="Products" href="/products">
//             <SubMenuItem href="/products" label="Overview" />
//             <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
//             <SubMenuItem href="/products/probe-card" label="Probe Card" />
//             <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
//             <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
//             <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
//             <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
//           </MenuItem>
//           <MenuItem label="Manufacturing">
//             <SubMenuItem href="/manufacturing" label="Walkthrough" />
//             <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
//             <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
//           </MenuItem>
//           <MenuItem label="Capabilities">
//             <SubMenuItem href="/capability" label="Specifications & Tolerances" />
//             <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
//             <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
//             <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
//           </MenuItem>
//           <MenuItem label="Contact Us" href="/contact" />
//           <MenuItem label="Certifications" href="/about/certifications" />
//         </div>
//         <div className="hidden md:flex items-center space-x-3">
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
//         <div className="md:hidden bg-gray-300 mobile-menu">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <MenuItem label="Home" href="/" />
//             <MenuItem label="About" href="/about">
//               <SubMenuItem href="/about" label="Overview" />
//               <SubMenuItem href="/about/our-journey" label="Our Journey" />
//               <SubMenuItem href="/about/partners" label="Partners" />
//             </MenuItem>
//             <MenuItem label="Services" href="/services" />
//             <MenuItem label="Products">
//               <SubMenuItem href="/products" label="Overview" />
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
//             <MenuItem label="Contact Us" href="/contact" />
//             <MenuItem label="Certifications" href="/about/certifications" />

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

//           <button onClick={handleOpenPDF} className="flex items-center hover:text-accent text-sm">
//             <Download className="h-4 w-4 mr-2" />
//             <span>Brochure</span>
//           </button>
//           <Link href="/tour" className="flex items-center hover:text-accent transition-colors duration-200 text-sm">
//               <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
//               <span>Virtual Tour</span>
//             </Link>
//             <Link href="/auth/signin" className="flex items-center hover:text-accent transition-colors text-sm duration-200">
//               <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
//               <span>Login</span>
//             </Link>


//           </div>
//         </div>
//       )}
//     </nav>
//   )
// }



















// "use client"

// import { useState, useEffect, useRef } from "react"
// import { usePathname } from "next/navigation"
// import { Menu, X, ChevronDown, Camera, Edit, LogIn, Download, BookText } from "lucide-react"
// import Link from "next/link"
// import { handleOpenPDF } from "../shared/pdfHandler"
// import Image from "next/image"

// export function MainNavigation() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)
//   const [openSubMenus, setOpenSubMenus] = useState<string[]>([])
//   const pathname = usePathname()
//   const dropdownRefs = useRef<HTMLDivElement[]>([])

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50)
//     }

//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   useEffect(() => {
//     const resizeDropdowns = () => {
//       dropdownRefs.current.forEach((dropdown) => {
//         if (dropdown) {
//           const items = dropdown.querySelectorAll("a")
//           const maxWidth = Math.max(...Array.from(items).map((item) => item.offsetWidth))
//           dropdown.style.width = `${maxWidth + 32}px` // Add some padding
//         }
//       })
//     }

//     resizeDropdowns()
//     window.addEventListener("resize", resizeDropdowns)
//     return () => window.removeEventListener("resize", resizeDropdowns)
//   }, [])

//   const isHomePage = pathname === "/"

//   const toggleSubMenu = (label: string) => {
//     setOpenSubMenus((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]))
//   }

//   const MenuItem = ({ label, href, children }: { label: string; href?: string; children?: React.ReactNode }) => {
//     const hasChildren = Boolean(children)
//     const isOpen = openSubMenus.includes(label)

//     return (
//       <div className="relative group">
//         {hasChildren ? (
//           <button
//             onClick={() => toggleSubMenu(label)}
//             className="px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center justify-between w-full"
//           >
//             {label}
//             <ChevronDown className={`ml-1 h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
//           </button>
//         ) : (
//           <Link
//             href={href || "#"}
//             className="px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center"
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
//             className={`md:absolute md:left-0 mt-1 rounded-md shadow-lg bg-primary text-white text-sm ring-1 ring-black ring-opacity-5 transition-all duration-300 ease-in-out z-10
//               ${isOpen ? "block" : "hidden"} md:opacity-0 md:invisible md:group-hover:opacity-100 md:group-hover:visible`}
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
//       className="block px-4 py-2 text-sm text-white hover:text-yellow-500 transition-colors duration-200 whitespace-nowrap"
//       role="menuitem"
//       onClick={() => setIsMenuOpen(false)}
//     >
//       {label}
//     </Link>
//   )

//   return (
//     <nav
//       className={`w-full z-50 transition-all duration-300 ease-in-out shadow-2xl ${isScrolled && isHomePage
//         ? "bg-white py-1"
//         : isHomePage
//           ? "bg-white border-secondary border-b-1"
//           : "bg-white"
//         }`}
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
//             className="inline-flex items-center justify-center p-2 rounded-md text-green-900 hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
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
//             <SubMenuItem href="/about" label="Overview" />
//             <SubMenuItem href="/about/our-journey" label="Our Journey" />
//             <SubMenuItem href="/about/partners" label="Partners" />
//           </MenuItem>
//           <MenuItem label="Services" href="/services" />
//           <MenuItem label="Products" href="/products">
//             <SubMenuItem href="/products" label="Overview" />
//             <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
//             <SubMenuItem href="/products/probe-card" label="Probe Card" />
//             <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
//             <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
//             <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
//             <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
//           </MenuItem>
//           <MenuItem label="Manufacturing">
//             <SubMenuItem href="/manufacturing" label="Walkthrough" />
//             <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
//             <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
//           </MenuItem>
//           <MenuItem label="Capabilities">
//             <SubMenuItem href="/capability" label="Specifications & Tolerances" />
//             <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
//             <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
//             <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
//           </MenuItem>
//           <MenuItem label="Contact Us" href="/contact" />
//           <MenuItem label="Certifications" href="/about/certifications" />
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
//               <SubMenuItem href="/about" label="Overview" />
//               <SubMenuItem href="/about/our-journey" label="Our Journey" />
//               <SubMenuItem href="/about/partners" label="Partners" />
//             </MenuItem>
//             <MenuItem label="Services" href="/services" />
//             <MenuItem label="Products">
//               <SubMenuItem href="/products" label="Overview" />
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
//             <MenuItem label="Contact Us" href="/contact" />
//             <MenuItem label="Certifications" href="/about/certifications" />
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
//             <button onClick={handleOpenPDF} className="flex items-center hover:text-accent text-sm">
//               <Download className="h-4 w-4 mr-2" />
//               <span>Brochure</span>
//             </button>
//             <Link href="/tour" className="flex items-center hover:text-accent transition-colors duration-200 text-sm">
//               <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
//               <span>Virtual Tour</span>
//             </Link>
//             <Link href="/auth/signin" className="flex items-center hover:text-accent transition-colors text-sm duration-200">
//               <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
//               <span>Login</span>
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   )
// }



















// "use client"

// import { useState, useEffect, useRef } from "react"
// import { usePathname } from "next/navigation"
// import { Menu, X, ChevronDown, Camera, Edit, LogIn, Download, BookText } from "lucide-react"
// import Link from "next/link"
// import { handleOpenPDF } from "../shared/pdfHandler"
// import Image from "next/image"

// export function MainNavigation() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)
//   const [openSubMenus, setOpenSubMenus] = useState<string[]>([])
//   const pathname = usePathname()
//   const dropdownRefs = useRef<HTMLDivElement[]>([])

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50)
//     }

//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   useEffect(() => {
//     const resizeDropdowns = () => {
//       dropdownRefs.current.forEach((dropdown) => {
//         if (dropdown) {
//           const items = dropdown.querySelectorAll("a");
//           const maxWidth = items.length > 0
//             ? Math.max(...Array.from(items).map((item) => item.getBoundingClientRect().width))
//             : 0;

//           dropdown.style.width = `${maxWidth + 32}px`; // Add some padding
//         }
//       });
//     };

//     const timer = setTimeout(resizeDropdowns, 100); // Delay for rendering
//     window.addEventListener("resize", resizeDropdowns);
//     return () => {
//       clearTimeout(timer);
//       window.removeEventListener("resize", resizeDropdowns);
//     };
//   }, [openSubMenus]);


//   const isHomePage = pathname === "/"

//   const toggleSubMenu = (label: string) => {
//     setOpenSubMenus((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]))
//   }

//   const MenuItem = ({ label, href, children }: { label: string; href?: string; children?: React.ReactNode }) => {
//     const hasChildren = Boolean(children)
//     const isOpen = openSubMenus.includes(label)

//     return (
//       <div className="relative group">
//         {hasChildren ? (
//           <button
//             onClick={() => toggleSubMenu(label)}
//             className="px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center justify-between w-full"
//           >
//             {label}
//             <ChevronDown className={`ml-1 h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
//           </button>
//         ) : (
//           <Link
//             href={href || "#"}
//             className="px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center"
//             onClick={() => setIsMenuOpen(false)}
//           >
//             {label}
//           </Link>
//         )}
//         {children && (
//           <div
//             ref={(el) => {
//               if (el) {
//                 const index = dropdownRefs.current.findIndex((ref) => ref === el);
//                 if (index === -1) {
//                   dropdownRefs.current.push(el);
//                 } else {
//                   dropdownRefs.current[index] = el; // Ensure correct reference update
//                 }
//               }
//             }}

//             className={`md:absolute md:left-0 mt-1 rounded-md shadow-lg bg-primary text-white text-sm ring-1 ring-black ring-opacity-5 transition-all duration-300 ease-in-out z-10
//             ${isOpen ? "block" : "hidden"} md:opacity-0 md:invisible md:group-hover:opacity-100 md:group-hover:visible`}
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
//       className="block px-4 py-2 text-sm text-white hover:text-yellow-500 transition-colors duration-200 whitespace-nowrap"
//       role="menuitem"
//       onClick={() => setIsMenuOpen(false)}
//     >
//       {label}
//     </Link>
//   )

//   return (
//     <nav
//       className={`w-full z-50 transition-all duration-300 ease-in-out shadow-2xl ${isScrolled && isHomePage
//         ? "bg-white py-1"
//         : isHomePage
//           ? "bg-white border-secondary border-b-1"
//           : "bg-white"
//         }`}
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
//             className="inline-flex items-center justify-center p-2 rounded-md text-green-900 hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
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
//             <SubMenuItem href="/about" label="Overview" />
//             <SubMenuItem href="/about/our-journey" label="Our Journey" />
//             <SubMenuItem href="/about/partners" label="Partners" />
//           </MenuItem>
//           <MenuItem label="Services" href="/services" />
//           <MenuItem label="Products" href="/products">
//             <SubMenuItem href="/products" label="Overview" />
//             <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
//             <SubMenuItem href="/products/probe-card" label="Probe Card" />
//             <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
//             <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
//             <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
//             <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
//           </MenuItem>
//           <MenuItem label="Manufacturing">
//             <SubMenuItem href="/manufacturing" label="Walkthrough" />
//             <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
//             <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
//           </MenuItem>
//           <MenuItem label="Capabilities">
//             <SubMenuItem href="/capability" label="Specifications & Tolerances" />
//             <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
//             <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
//             <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
//           </MenuItem>
//           <MenuItem label="Contact Us" href="/contact" />
//           <MenuItem label="Certifications" href="/about/certifications" />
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
//               <SubMenuItem href="/about" label="Overview" />
//               <SubMenuItem href="/about/our-journey" label="Our Journey" />
//               <SubMenuItem href="/about/partners" label="Partners" />
//             </MenuItem>
//             <MenuItem label="Services" href="/services" />
//             <MenuItem label="Products">
//               <SubMenuItem href="/products" label="Overview" />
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
//             <MenuItem label="Contact Us" href="/contact" />
//             <MenuItem label="Certifications" href="/about/certifications" />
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
//             <button onClick={handleOpenPDF} className="flex items-center hover:text-accent text-sm ipad-air:hidden">
//               <Download className="h-4 w-4 mr-2" />
//               <span>Brochure</span>
//             </button>
//             <Link href="/tour" className="flex items-center hover:text-accent transition-colors duration-200 text-sm ipad-air:hidden">
//               <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
//               <span>Virtual Tour</span>
//             </Link>
//             <Link href="/auth/signin" className="flex items-center hover:text-accent transition-colors text-sm duration-200 ipad-air:hidden">
//               <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
//               <span>Login</span>
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   )
// }
















// "use client"

// import { useState, useEffect, useRef } from "react"
// import { usePathname } from "next/navigation"
// import { Menu, X, ChevronDown, Camera, Edit, LogIn, Download, BookText } from "lucide-react"
// import Link from "next/link"
// import { handleOpenPDF } from "../shared/pdfHandler"
// import Image from "next/image"
// import type React from "react" // Added import for React

// export function MainNavigation() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)
//   const [openSubMenus, setOpenSubMenus] = useState<string[]>([])
//   const pathname = usePathname()
//   const dropdownRefs = useRef<HTMLDivElement[]>([])

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50)
//     }

//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   useEffect(() => {
//     const resizeDropdowns = () => {
//       const dropdowns = document.querySelectorAll(".group-hover\\:block")
//       dropdowns.forEach((dropdown) => {
//         if (dropdown instanceof HTMLElement) {
//           dropdown.style.width = "auto"
//         }
//       })
//     }

//     resizeDropdowns()
//     window.addEventListener("resize", resizeDropdowns)
//     return () => window.removeEventListener("resize", resizeDropdowns)
//   }, [])

//   const isHomePage = pathname === "/"

//   // Removed toggleSubMenu function

//   const MenuItem = ({ label, href, children }: { label: string; href?: string; children?: React.ReactNode }) => {
//     const hasChildren = Boolean(children)

//     return (
//       <div className="relative group">
//         <Link
//           href={href || "#"}
//           className="px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center"
//         >
//           {label}
//           {hasChildren && <ChevronDown className="ml-1 h-3 w-3" />}
//         </Link>
//         {children && (
//           <div className="absolute left-0 mt-1 hidden group-hover:block rounded-md shadow-lg bg-primary text-white text-sm ring-1 ring-black ring-opacity-5 transition-all duration-300 ease-in-out z-10 w-max min-w-full">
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
//       className="block px-4 py-2 text-sm text-white hover:text-yellow-500 transition-colors duration-200 whitespace-nowrap"
//       role="menuitem"
//       onClick={() => setIsMenuOpen(false)}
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
//             className="inline-flex items-center justify-center p-2 rounded-md text-green-900 hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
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
//             {/* <SubMenuItem href="/about" label="" /> */}
//             <SubMenuItem href="/about/our-journey" label="Our Journey" />
//             <SubMenuItem href="/about/partners" label="Partners" />
//           </MenuItem>
//           <MenuItem label="Services" href="/services" />
//           <MenuItem label="Products" href="/products">
//             {/* <SubMenuItem href="/products" label="" /> */}
//             <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
//             <SubMenuItem href="/products/probe-card" label="Probe Card" />
//             <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
//             <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
//             <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
//             <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
//           </MenuItem>
//           <MenuItem label="Manufacturing" href="/manufacturing">
//             <SubMenuItem href="/manufacturing" label="Walkthrough" />
//             <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
//             <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
//           </MenuItem>
//           <MenuItem label="Capabilities" href="/capability">
//             <SubMenuItem href="/capability" label="Specifications & Tolerances" />
//             <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
//             <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
//             <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
//           </MenuItem>
//           <MenuItem label="Contact Us" href="/contact" />
//           <MenuItem label="Certifications" href="/about/certifications" />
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
//             <div className="relative">
//               <button
//                 onClick={() =>
//                   setOpenSubMenus((prev) =>
//                     prev.includes("About") ? prev.filter((item) => item !== "About") : [...prev, "About"],
//                   )
//                 }
//                 className="w-full px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center justify-between"
//               >
//                 About
//                 <ChevronDown
//                   className={`ml-1 h-3 w-3 transition-transform ${openSubMenus.includes("About") ? "rotate-180" : ""}`}
//                 />
//               </button>
//               {openSubMenus.includes("About") && (
//                 <div className="mt-1 rounded-md shadow-lg bg-primary text-white text-sm ring-1 ring-black ring-opacity-5">
//                   <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
//                     <SubMenuItem href="/about" label="Overview" />
//                     <SubMenuItem href="/about/our-journey" label="Our Journey" />
//                     <SubMenuItem href="/about/partners" label="Partners" />
//                   </div>
//                 </div>
//               )}
//             </div>
//             <MenuItem label="Services" href="/services" />
//             <div className="relative">
//               <button
//                 onClick={() =>
//                   setOpenSubMenus((prev) =>
//                     prev.includes("Products") ? prev.filter((item) => item !== "Products") : [...prev, "Products"],
//                   )
//                 }
//                 className="w-full px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center justify-between"
//               >
//                 Products
//                 <ChevronDown
//                   className={`ml-1 h-3 w-3 transition-transform ${openSubMenus.includes("Products") ? "rotate-180" : ""}`}
//                 />
//               </button>
//               {openSubMenus.includes("Products") && (
//                 <div className="mt-1 rounded-md shadow-lg bg-primary text-white text-sm ring-1 ring-black ring-opacity-5">
//                   <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
//                     <SubMenuItem href="/products" label="Overview" />
//                     <SubMenuItem href="/products/bib" label="BIB - Burn In Board" />
//                     <SubMenuItem href="/products/probe-card" label="Probe Card" />
//                     <SubMenuItem href="/products/back-plane-board" label="Back Plane Board" />
//                     <SubMenuItem href="/products/hdi-boards" label="HDI Boards" />
//                     <SubMenuItem href="/products/flex-boards" label="Flex Boards" />
//                     <SubMenuItem href="/products/rf-microwave-pcb-boards" label="RF & Microwave PCB Boards" />
//                   </div>
//                 </div>
//               )}
//             </div>
//             <div className="relative">
//               <button
//                 onClick={() =>
//                   setOpenSubMenus((prev) =>
//                     prev.includes("Manufacturing")
//                       ? prev.filter((item) => item !== "Manufacturing")
//                       : [...prev, "Manufacturing"],
//                   )
//                 }
//                 className="w-full px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center justify-between"
//               >
//                 Manufacturing
//                 <ChevronDown
//                   className={`ml-1 h-3 w-3 transition-transform ${openSubMenus.includes("Manufacturing") ? "rotate-180" : ""}`}
//                 />
//               </button>
//               {openSubMenus.includes("Manufacturing") && (
//                 <div className="mt-1 rounded-md shadow-lg bg-primary text-white text-sm ring-1 ring-black ring-opacity-5">
//                   <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
//                     <SubMenuItem href="/manufacturing" label="Walkthrough" />
//                     <SubMenuItem href="/manufacturing/pcb-design-guideline" label="Design Guidelines" />
//                     <SubMenuItem href="/manufacturing/design-limit" label="Design Limits" />
//                   </div>
//                 </div>
//               )}
//             </div>
//             <div className="relative">
//               <button
//                 onClick={() =>
//                   setOpenSubMenus((prev) =>
//                     prev.includes("Capabilities")
//                       ? prev.filter((item) => item !== "Capabilities")
//                       : [...prev, "Capabilities"],
//                   )
//                 }
//                 className="w-full px-2 py-1 rounded-md text-[15px] font-medium text-black hover:text-yellow-500 transition-colors duration-200 flex items-center justify-between"
//               >
//                 Capabilities
//                 <ChevronDown
//                   className={`ml-1 h-3 w-3 transition-transform ${openSubMenus.includes("Capabilities") ? "rotate-180" : ""}`}
//                 />
//               </button>
//               {openSubMenus.includes("Capabilities") && (
//                 <div className="mt-1 rounded-md shadow-lg bg-primary text-white text-sm ring-1 ring-black ring-opacity-5">
//                   <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
//                     <SubMenuItem href="/capability" label="Specifications & Tolerances" />
//                     <SubMenuItem href="/capability/circuit-board-materials" label="Circuit Board Materials" />
//                     <SubMenuItem href="/capability/range-of-surface-finishes" label="Range of Surface Finishes" />
//                     <SubMenuItem href="/capability/industry-standards" label="Industry Standards" />
//                   </div>
//                 </div>
//               )}
//             </div>
//             <MenuItem label="Contact Us" href="/contact" />
//             <MenuItem label="Certifications" href="/about/certifications" />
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
//             <button onClick={handleOpenPDF} className="flex items-center hover:text-accent text-sm ipad-air:hidden asus-zenbook-fold:hidden surface-pro-7:hidden">
//               <Download className="h-4 w-4 mr-2" />
//               <span>Brochure</span>
//             </button>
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









"use client"

import { useState, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown, Camera, Edit, LogIn, Download, BookText } from "lucide-react"
import Link from "next/link"
import { handleOpenPDF } from "../shared/pdfHandler"
import Image from "next/image"
import type React from "react"

export function MainNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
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

  const MenuItem = ({ label, href, children }: { label: string; href?: string; children?: React.ReactNode }) => {
    const hasChildren = Boolean(children)
    const isActive = activeDropdown === label

    const handleMouseEnter = () => {
      if (hasChildren) {
        setActiveDropdown(label)
      }
    }

    const handleMouseLeave = () => {
      setTimeout(() => {
        if (activeDropdown === label) {
          setActiveDropdown(null)
        }
      }, 100)
    }

    return (
      <div
        className="relative group"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        ref={(el) => {
          dropdownRefs.current[label] = el;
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

  const SubMenuItem = ({ href, label }: { href: string; label: string }) => (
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
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-green-900 hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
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
          {/* <MenuItem label="Services" href="/services" /> */}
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
          <MenuItem label="Blog" href="/about/blog" />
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
          <div className="px-2 pt-2 pb-3 space-y-1">
            <MenuItem label="Home" href="/" />
            <MenuItem label="About" href="/about">
              <SubMenuItem href="/about/our-journey" label="Our Journey" />
              <SubMenuItem href="/about/partners" label="Partners" />
              <SubMenuItem label="Certifications" href="/about/certifications" />
            </MenuItem>
            {/* <MenuItem label="Services" href="/services" /> */}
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
            <MenuItem label="Blog" href="/about/blog" />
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
            <button
              onClick={handleOpenPDF}
              className="flex items-center hover:text-accent text-sm ipad-air:hidden asus-zenbook-fold:hidden surface-pro-7:hidden"
            >
              <Download className="h-4 w-4 mr-2" />
              <span>Brochure</span>
            </button>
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

