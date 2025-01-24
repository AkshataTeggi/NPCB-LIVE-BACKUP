// 'use client'

// import { useState, useEffect } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { ChevronRight, Home, Shield, FileCheck, CheckCircle, Recycle, Award, X } from 'lucide-react'
// import { Button } from "@/components/ui/button"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import Image from "next/image"

// const certifications = [
//   {
//     id: 1,
//     name: "Underwriters Laboratories (UL)",
//     description: "Parts that comply with various UL requirements such as UL 796 to demonstrate compliance for safety & functionality.",
//     icon: Shield,
//   },
//   {
//     id: 2,
//     name: "ITAR",
//     description: "Partnership with ITAR Certified manufacturers for maintaining compliance to maintain the import/export regulations.",
//     icon: FileCheck,
//   },
//   {
//     id: 3,
//     name: "IPC Acceptability Standards",
//     description: "Capabilities to manufacture, test and inspect the PCBs to fulfil the requirements of the most commonly specified standards for assemblies - IPC- 2221, IPC-2223, IPC-4562, IPC-4101, IPC-4202, IPC-4203, IPC-4204, IPC-A-600, IPC-6012, IPC-6013 & IPC-6018.",
//     icon: CheckCircle,
//   },
//   {
//     id: 4,
//     name: "Environmental Standards",
//     description: "UL approved circuit boards with a variety of final finishes that meet the requirements of RoHS, REACH and Conflict Metals regulations.",
//     icon: Recycle,
//   },
// ]

// const certificationLogos = [
//   { name: "UL Logo", src: "/certificates/ul_logo.png?height=60&width=60" },
//   { name: "ITAR Logo", src: "/certificates/itar_logo.png?height=60&width=60" },
//   { name: "IPC Logo", src: "/certificates/ipc_logo.png?height=60&width=60" },
//   { name: "WEEE Logo", src: "/certificates/weee_logo.png?height=60&width=60" },
//   { name: "RoHS Logo", src: "/certificates/rohs_logo.png?height=60&width=60" },
//   { name: "ISO 9001 Logo", src: "/certificates/iso9001-logo.png?height=60&width=60" },
// ]

// export default function Component() {
//   const [selectedCertification, setSelectedCertification] = useState<any>(null)
//   const [isDialogOpen, setIsDialogOpen] = useState(false)

//   useEffect(() => {
//     // Simulate loading a certification on window load
//     const randomIndex = Math.floor(Math.random() * certifications.length)
//     setSelectedCertification(certifications[randomIndex])
//     setIsDialogOpen(false)
//   }, [])

 
//   return (
//     <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//       {/* Hero Section with Breadcrumb */}
//       <section className="relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//         <Image
//           src="/about/banner.jpg"
//           alt="PCB Manufacturing"
//           layout="fill"
//           objectFit="cover"
//           quality={100}
//         />
//         <div className="absolute inset-0 bg-primary opacity-70">
//           <motion.header
//             className="container bg-primary text-primary-foreground py-8 px-4"
//             initial={{ opacity: 0, y: -50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <div className="container mx-auto text-center py-2">
//               <h1 className="text-xl md:text-3xl font-bold py-2">
//                 Industry Standards & Certifications
//               </h1>
//               <p className="text-sm md:text-md max-w-md mx-auto">
//                 We collaborate with industry leaders to deliver cutting-edge PCB
//                 solutions and drive innovation in electronics manufacturing.
//               </p>
//             </div>
//             {/* Breadcrumb */}
//             <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb">
//               <ol className="inline-flex items-center space-x-1 md:space-x-3">
//                 <li className="inline-flex items-center">
//                   <a
//                     href="/about"
//                     className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
//                   >
//                     <Home className="w-4 h-4 mr-2" />
//                     Home
//                   </a>
//                 </li>
//                 <li>
//                   <div className="flex items-center">
//                     <ChevronRight className="w-4 h-4 text-white" />
//                     <a
//                       href="/about"
//                       className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                     >
//                       About
//                     </a>
//                   </div>
//                 </li>
//                 <li aria-current="page">
//                   <div className="flex items-center">
//                     <ChevronRight className="w-4 h-4 text-white" />
//                     <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">
//                       Standards & Certifications
//                     </span>
//                   </div>
//                 </li>
//               </ol>
//             </nav>
//           </motion.header>
//         </div>
//       </section>

//       <div className="container gap-4 sm:gap-6 py-16 md:gap-8">
//         <div className="max-w-3xl mx-auto text-center mb-12">
//           <p className="text-lg text-muted-foreground">
//             Network PCB strives to consistently produce high quality PCBs, thereby ensuring that we maintain a competitive position in the market. Our quality engineering ensures industry standard practices & checks throughout the entire manufacturing process - from design and purchasing to assembly and acceptance.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {certifications.map((cert) => (
//             <motion.div
//               key={cert.id}
//               className="bg-card text-card-foreground rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow duration-300"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               /* onClick={() => handleCertificationClick(cert)} */
//             >
//               <div className="flex items-center gap-4 mb-4">
//                 <cert.icon className="h-8 w-8 text-primary" />
//                 <h2 className="text-lg font-semibold">{cert.name}</h2>
//               </div>
//               <p className="text-muted-foreground">{cert.description}</p>
//             </motion.div>
//           ))}
//         </div>

//         <div className="mt-16 bg-gray-100 p-8 rounded-lg">
//           <h2 className="text-2xl font-semibold text-center mb-6">Our Certifications</h2>
//           <div className="flex flex-wrap justify-center gap-8">
//             {certificationLogos.map((logo, index) => (
//               <div key={index} className="flex flex-col items-center">
//                 <Image
//                   src={logo.src}
//                   alt={logo.name}
//                   width={60}
//                   height={60}
//                   className="mb-2"
//                 />
//                 <span className="text-sm text-muted-foreground">{logo.name}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="mt-16 text-center">
//           <Badge variant="outline" className="text-lg py-2 px-4">
//             <Award className="inline-block mr-2 h-5 w-5" />
//             One-Stop PCB Solutions & Services
//           </Badge>
//           <p className="mt-4 text-muted-foreground">
//             We offer comprehensive PCB solutions and services with our industry certified partners through various production capabilities & certifications.
//           </p>
//         </div>
//       </div>

//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>{selectedCertification?.name}</DialogTitle>
//             <DialogDescription>{selectedCertification?.description}</DialogDescription>
//           </DialogHeader>
//           <div className="mt-4">
//             <p>Certification details:</p>
//             <ul className="list-disc list-inside mt-2">
//               <li>Issuing Body: [Placeholder]</li>
//               <li>Date of Issue: [Placeholder]</li>
//               <li>Expiration Date: [Placeholder]</li>
//               <li>Scope: [Placeholder]</li>
//             </ul>
//             <p className="mt-4">For more information about this certification and how it benefits our customers, please contact our quality assurance team.</p>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }















"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronRight, Home, Shield, FileCheck, CheckCircle, Recycle, Award, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const certifications = [
  {
    id: 1,
    name: "Underwriters Laboratories (UL)",
    description:
      "Parts that comply with various UL requirements such as UL 796 to demonstrate compliance for safety & functionality.",
    icon: Shield,
  },
  {
    id: 2,
    name: "ITAR",
    description:
      "Partnership with ITAR Certified manufacturers for maintaining compliance to maintain the import/export regulations.",
    icon: FileCheck,
  },
  {
    id: 3,
    name: "IPC Acceptability Standards",
    description:
      "Capabilities to manufacture, test and inspect the PCBs to fulfil the requirements of the most commonly specified standards for assemblies - IPC- 2221, IPC-2223, IPC-4562, IPC-4101, IPC-4202, IPC-4203, IPC-4204, IPC-A-600, IPC-6012, IPC-6013 & IPC-6018.",
    icon: CheckCircle,
  },
  {
    id: 4,
    name: "Environmental Standards",
    description:
      "UL approved circuit boards with a variety of final finishes that meet the requirements of RoHS, REACH and Conflict Metals regulations.",
    icon: Recycle,
  },
]

const certificationLogos = [
  { name: "UL Logo", src: "/certificates/ul_logo.png?height=60&width=60" },
  { name: "ITAR Logo", src: "/certificates/itar_logo.png?height=60&width=60" },
  { name: "IPC Logo", src: "/certificates/ipc_logo.png?height=60&width=60" },
  { name: "WEEE Logo", src: "/certificates/weee_logo.png?height=60&width=60" },
  { name: "RoHS Logo", src: "/certificates/rohs_logo.png?height=60&width=60" },
  { name: "ISO 9001 Logo", src: "/certificates/iso9001-logo.png?height=60&width=60" },
]

export default function Component() {
  const [selectedCertification, setSelectedCertification] = useState<any>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    // Simulate loading a certification on window load
    const randomIndex = Math.floor(Math.random() * certifications.length)
    setSelectedCertification(certifications[randomIndex])
    setIsDialogOpen(false)
  }, [])

  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[30vh] sm:h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
        <div className="absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-4 sm:py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2">
              <h1 className="text-xl sm:text-3xl font-bold py-2  md:-mt-7">Industry Standards & Certifications</h1>
              <p className="text-xs sm:text-sm md:text-md max-w-md mx-auto">
                We collaborate with industry leaders to deliver cutting-edge PCB solutions and drive innovation in
                electronics manufacturing.
              </p>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-2 sm:mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 sm:space-x-3 ml-8 mb-5">
                <li className="inline-flex items-center">
                  <a
                    href="/about"
                    className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                  >
                    <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Home
                  </a>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    <a
                      href="/about"
                      className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 sm:ml-2"
                    >
                      About
                    </a>
                  </div>
                </li>
                <li aria-current="page">
                  <div className="flex items-center">
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    <span className="ml-1 text-xs sm:text-sm font-medium text-gray-300 sm:ml-2">
                      Standards & Certifications
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <div className="container gap-4 sm:gap-6 py-8 sm:py-16 md:gap-8 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
          <p className="text-sm sm:text-lg text-muted-foreground">
            Network PCB strives to consistently produce high quality PCBs, thereby ensuring that we maintain a
            competitive position in the market. Our quality engineering ensures industry standard practices & checks
            throughout the entire manufacturing process - from design and purchasing to assembly and acceptance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              className="bg-card text-card-foreground rounded-lg shadow-md p-4 sm:p-6 cursor-pointer hover:shadow-lg transition-shadow duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              /* onClick={() => handleCertificationClick(cert)} */
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-2 sm:mb-4">
                <cert.icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <h2 className="text-base sm:text-lg font-semibold">{cert.name}</h2>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground">{cert.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 sm:mt-16 bg-gray-100 p-4 sm:p-8 rounded-lg">
          <h2 className="text-xl sm:text-2xl font-semibold text-center mb-4 sm:mb-6">Our Certifications</h2>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            {certificationLogos.map((logo, index) => (
              <div key={index} className="flex flex-col items-center">
                <Image
                  src={logo.src || "/placeholder.svg"}
                  alt={logo.name}
                  width={40}
                  height={40}
                  className="mb-1 sm:mb-2"
                />
                <span className="text-xs sm:text-sm text-muted-foreground">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 sm:mt-16 text-center">
          <Badge variant="outline" className="text-sm sm:text-lg py-1 sm:py-2 px-2 sm:px-4">
            <Award className="inline-block mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
            One-Stop PCB Solutions & Services
          </Badge>
          <p className="mt-2 sm:mt-4 text-sm sm:text-base text-muted-foreground">
            We offer comprehensive PCB solutions and services with our industry certified partners through various
            production capabilities & certifications.
          </p>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[90vw] max-w-md sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">{selectedCertification?.name}</DialogTitle>
            <DialogDescription className="text-sm sm:text-base">{selectedCertification?.description}</DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <p className="text-sm sm:text-base">Certification details:</p>
            <ul className="list-disc list-inside mt-2 text-sm sm:text-base">
              <li>Issuing Body: [Placeholder]</li>
              <li>Date of Issue: [Placeholder]</li>
              <li>Expiration Date: [Placeholder]</li>
              <li>Scope: [Placeholder]</li>
            </ul>
            <p className="mt-4 text-sm sm:text-base">
              For more information about this certification and how it benefits our customers, please contact our
              quality assurance team.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

