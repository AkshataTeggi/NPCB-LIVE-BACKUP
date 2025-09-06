// "use client"

// import { useState, useEffect } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import { ChevronRight, Home, Shield, FileCheck, CheckCircle, Recycle, Award, X } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import Image from "next/image"
// import PublicLayout from "@/components/layout/PublicLayout"

// const certifications = [
//   {
//     id: 1,
//     name: "Underwriters Laboratories (UL)",
//     description:
//       "Parts that comply with various UL requirements such as UL 796 to demonstrate compliance for safety & functionality.",
//     icon: Shield,
//   },
//   {
//     id: 2,
//     name: "ITAR",
//     description:
//       "Partnership with ITAR Certified manufacturers for maintaining compliance to maintain the import/export regulations.",
//     icon: FileCheck,
//   },
//   {
//     id: 3,
//     name: "IPC Acceptability Standards",
//     description:
//       "Capabilities to manufacture, test and inspect the PCBs to fulfil the requirements of the most commonly specified standards for assemblies - IPC- 2221, IPC-2223, IPC-4562, IPC-4101, IPC-4202, IPC-4203, IPC-4204, IPC-A-600, IPC-6012, IPC-6013 & IPC-6018.",
//     icon: CheckCircle,
//   },
//   {
//     id: 4,
//     name: "Environmental Standards",
//     description:
//       "UL approved circuit boards with a variety of final finishes that meet the requirements of RoHS, REACH and Conflict Metals regulations.",
//     icon: Recycle,
//   },
// ]

// // const certificationLogos = [
// //   { name: "UL Logo", src: "/certificates/ul_logo.png?height=60&width=60" },
// //   { name: "ITAR Logo", src: "/certificates/itar_logo.png?height=60&width=60" },
// //   { name: "IPC Logo", src: "/certificates/ipc_logo.png?height=60&width=60" },
// //   { name: "WEEE Logo", src: "/certificates/weee_logo.png?height=60&width=60" },
// //   { name: "RoHS Logo", src: "/certificates/rohs_logo.png?height=60&width=60" },
// //   { name: "ISO 9001 Logo", src: "/certificates/iso9001-logo.png?height=60&width=60" },
// // ]

// const certificationLogos = [
//   { name: "UL Logo", src: "/certificates/ul_logo.png?height=60&width=60" },
//   { name: "ISO 13485",src: "/certificates/iso 13485.png" },
//   { name: "IPC Logo", src: "/certificates/ipc_logo.png?height=60&width=60" },
//   { name: "AS 9100",src: "/certificates/as 9100.jpg" },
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

//   return (<PublicLayout>
//     <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//       {/* Hero Section with Breadcrumb */}
//       <section className="relative h-[50vh] sm:h-[400px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//         <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
//         <div className="absolute inset-0 bg-primary opacity-70">
//           <motion.header
//             className="container bg-primary text-primary-foreground py-4 sm:py-8 px-4"
//             initial={{ opacity: 0, y: -50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <div className="container mx-auto text-center py-2">
//               <h1 className="text-xl sm:text-3xl font-bold py-2 mt-20 ">Industry Standards & Certifications</h1>
//               <p className="text-xs sm:text-sm md:text-md max-w-md mx-auto">
//                 We collaborate with industry leaders to deliver cutting-edge PCB solutions and drive innovation in
//                 electronics manufacturing.
//               </p>
//             </div>
//             {/* Breadcrumb */}
//             <nav className="relative z-10 flex mt-2 sm:mt-4" aria-label="Breadcrumb">
//               <ol className="inline-flex items-center space-x-1 sm:space-x-3  mt-10 mb-5 mr-4 ml-4">
//                 <li className="inline-flex items-center">
//                   <a
//                     href="/"
//                     className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                   >
//                     <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
//                     Home
//                   </a>
//                 </li>
//                 <li>
//                   <div className="flex items-center">
//                     <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                     <a
//                       href="/capability"
//                       className="text-xs sm:text-sm font-medium text-white hover:text-gray-200 sm:ml-2"
//                     >
//                       Capabilities
//                     </a>
//                   </div>
//                 </li>
//                 <li>
//                   <div className="flex items-center">
//                     <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                     <a
//                       href="/capability/industry-standards"
//                       className="text-xs sm:text-sm font-medium text-white hover:text-gray-200 sm:ml-6 "
//                     >
//                       Standards & certificates
//                     </a>
//                   </div>
//                 </li>
//               </ol>
//             </nav>
//           </motion.header>
//         </div>
//       </section>

//       <div className="container gap-4 sm:gap-6 py-8 sm:py-16 md:gap-8 px-4 sm:px-6">
//         <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
//           <p className="text-sm sm:text-lg text-muted-foreground">
//             Network PCB strives to consistently produce high quality PCBs, thereby ensuring that we maintain a
//             competitive position in the market. Our quality engineering ensures industry standard practices & checks
//             throughout the entire manufacturing process - from design and purchasing to assembly and acceptance.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//           {certifications.map((cert) => (
//             <motion.div
//               key={cert.id}
//               className="bg-card text-card-foreground rounded-lg shadow-md p-4 sm:p-6 cursor-pointer hover:shadow-lg transition-shadow duration-300"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               /* onClick={() => handleCertificationClick(cert)} */
//             >
//               <div className="flex items-center gap-3 sm:gap-4 mb-2 sm:mb-4">
//                 <cert.icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
//                 <h2 className="text-base sm:text-lg font-semibold">{cert.name}</h2>
//               </div>
//               <p className="text-sm sm:text-base text-muted-foreground">{cert.description}</p>
//             </motion.div>
//           ))}
//         </div>

//         <div className="mt-8 sm:mt-16 bg-gray-100 p-4 sm:p-8 rounded-lg">
//           <h2 className="text-xl sm:text-2xl font-semibold text-center mb-4 sm:mb-6">Our Certifications</h2>
//           <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
//             {certificationLogos.map((logo, index) => (
//               <div key={index} className="flex flex-col items-center">
//                 <Image
//                   src={logo.src || "/placeholder.svg"}
//                   alt={logo.name}
//                   width={40}
//                   height={40}
//                   className="mb-1 sm:mb-2"
//                 />
//                 <span className="text-xs sm:text-sm text-muted-foreground">{logo.name}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="mt-8 sm:mt-16 text-center">
//           <Badge variant="outline" className="text-sm sm:text-lg py-1 sm:py-2 px-2 sm:px-4">
//             <Award className="inline-block mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
//             One-Stop PCB Solutions & Services
//           </Badge>
//           <p className="mt-2 sm:mt-4 text-sm sm:text-base text-muted-foreground">
//             We offer comprehensive PCB solutions and services with our industry certified partners through various
//             production capabilities & certifications.
//           </p>
//         </div>
//       </div>

//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="w-[90vw] max-w-md sm:max-w-lg">
//           <DialogHeader>
//             <DialogTitle className="text-lg sm:text-xl">{selectedCertification?.name}</DialogTitle>
//             <DialogDescription className="text-sm sm:text-base">{selectedCertification?.description}</DialogDescription>
//           </DialogHeader>
//           <div className="mt-4">
//             <p className="text-sm sm:text-base">Certification details:</p>
//             <ul className="list-disc list-inside mt-2 text-sm sm:text-base">
//               <li>Issuing Body: [Placeholder]</li>
//               <li>Date of Issue: [Placeholder]</li>
//               <li>Expiration Date: [Placeholder]</li>
//               <li>Scope: [Placeholder]</li>
//             </ul>
//             <p className="mt-4 text-sm sm:text-base">
//               For more information about this certification and how it benefits our customers, please contact our
//               quality assurance team.
//             </p>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </div></PublicLayout>
//   )
// }

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Home,
  Shield,
  FileCheck,
  CheckCircle,
  Recycle,
  Award,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import PublicLayout from "@/components/layout/PublicLayout";

const certifications = [
  {
    id: 1,
    name: "Underwriters Laboratories (UL)",
    description:
      "Underwriters Laboratories is a global safety certification company that specializes in product safety testing and certification services. Founded in the United States, UL evaluates products, components, materials, and systems for compliance with safety standards developed by UL, national standards organizations, and regulatory authorities. UL certification indicates that a product has been independently tested and meets specific safety requirements, helping to ensure consumer confidence and regulatory compliance. UL certification marks are widely recognized and trusted by consumers, retailers, manufacturers, and regulatory agencies around the world.",
    icon: Shield,
  },
  {
    id: 2,
    name: "ITAR",
    description:
      "The International Traffic in Arms Regulations (ITAR) is a set of United States government regulations that control the export and import of defense-related articles and services on the United States Munitions List (USML). ITAR regulates the manufacture, sale, and distribution of defense articles, including technical data and services related to defense items. It aims to protect national security and prevent the proliferation of defense-related technologies by restricting their access to foreign persons and entities. ITAR compliance is mandatory for any U.S. company or individual involved in the export or import of defense articles and services.",
    icon: FileCheck,
  },
  {
    id: 3,
    name: "IPC Acceptability Standards",
    description:
      "The IPC, or the Association Connecting Electronics Industries, is a global trade association serving the electronics manufacturing industry. IPC develops and publishes industry standards, training programs, and certification services to promote excellence and innovation in electronic product manufacturing. These standards cover various aspects of electronic assembly, including materials, processes, and quality management. IPC standards are widely recognized and utilized by electronics manufacturers, suppliers, and service providers worldwide to ensure consistency, reliability, and efficiency in the production of electronic products.",
    icon: CheckCircle,
  },
  {
    id: 4,
    name: "Environmental Standards",
    description:
      // "UL approved circuit boards with a variety of final finishes that meet the requirements of RoHS, REACH and Conflict Metals regulations.",
      "UL approved circuit boards with various final finishes such as ENIG, immersion silver, and OSP meet RoHS, REACH, and Conflict Minerals regulations by using compliant materials, lead-free processes, and ethically sourced components, ensuring both safety and environmental responsibility in electronic manufacturing.",
    icon: Recycle,
  },
];

// const certificationLogos = [
//   { name: "UL Logo", src: "/certificates/ul_logo.png?height=60&width=60" },
//   { name: "ITAR Logo", src: "/certificates/itar_logo.png?height=60&width=60" },
//   { name: "IPC Logo", src: "/certificates/ipc_logo.png?height=60&width=60" },
//   { name: "WEEE Logo", src: "/certificates/weee_logo.png?height=60&width=60" },
//   { name: "RoHS Logo", src: "/certificates/rohs_logo.png?height=60&width=60" },
//   { name: "ISO 9001 Logo", src: "/certificates/iso9001-logo.png?height=60&width=60" },
// ]

const certificationLogos = [
  { name: "UL ", src: "/certificates/ul_logo.png?height=60&width=60" },
  { name: "ISO 13485", src: "/certificates/iso 13485.png" },
  { name: "IPC ", src: "/certificates/ipc_logo.png?height=60&width=60" },
  { name: "AS 9100", src: "/certificates/as 9100.jpg" },
  { name: "RoHS ", src: "/certificates/rohs_logo.png?height=60&width=60" },
  {
    name: "ISO 9001 ",
    src: "/certificates/iso9001-logo.png?height=60&width=60",
  },
  { name: "ITAR ", src: "/certificates/itar_logo.png?height=60&width=60" },
];
export default function Component() {
  const [selectedCertification, setSelectedCertification] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    // Simulate loading a certification on window load
    const randomIndex = Math.floor(Math.random() * certifications.length);
    setSelectedCertification(certifications[randomIndex]);
    setIsDialogOpen(false);
  }, []);

  return (
    <PublicLayout>
      <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
        <section className="relative h-[300px] md:h-[500px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          {/* Background Image */}
          <Image
             src="/industry-standards.png"
            alt="PCB Manufacturing"
            fill
            className="object-cover"
            priority
            quality={100}
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-80" />

          {/* Content */}
          <motion.header
            className="container relative z-10 text-primary-foreground px-4 py-4 md:py-8"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col items-center justify-center text-center px-4 md:px-6">
              <h1 className="text-xl md:text-5xl font-bold mt-10 md:mt-10 mb-2">
                Industry Standards & Certifications
              </h1>
              <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed mt-2">
                We collaborate with industry leaders to deliver cutting-edge PCB
                solutions and drive innovation in electronics manufacturing.
              </p>
            </div>
          </motion.header>
        </section>

        {/* BREADCRUMB - OUTSIDE HERO SECTION & INSIDE CONTAINER */}

        <nav className="w-full bg-white py-3">
          <div className="container md:px-8 text-gray-700 mt-1 md:mt-5">
            <ol className="flex items-center space-x-1 md:space-x-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
              <li className="flex items-center shrink-0">
                <a
                  href="/"
                  className="inline-flex items-center text-sm font-medium hover:text-primary"
                >
                  <Home className="w-4 h-4 mr-1 shrink-0" />
                  Home
                </a>
              </li>
              <li className="flex items-center shrink-0">
                <ChevronRight className="w-4 h-4 text-gray-500 mx-1" />
                <a
                  href="/capability"
                  className="text-sm font-medium hover:text-primary"
                >
                  Capabilities
                </a>
              </li>
              <li className="flex items-center shrink-0">
                <ChevronRight className="w-4 h-4 text-gray-500 mx-1" />
                <a
                  href="/capability/industry-standards"
                  className="text-sm font-medium hover:text-primary"
                >
                  Industry Standards & Certificates
                </a>
              </li>
            </ol>
          </div>
        </nav>

        <div className="container gap-4 sm:gap-6 py-8 sm:py-16 md:gap-8 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
            <p className="text-sm sm:text-lg text-muted-foreground">
              Network PCB strives to consistently produce high quality PCBs,
              thereby ensuring that we maintain a competitive position in the
              market. Our quality engineering ensures industry standard
              practices & checks throughout the entire manufacturing process -
              from design and purchasing to assembly and acceptance.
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
                  <h2 className="text-base sm:text-lg font-semibold">
                    {cert.name}
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  {cert.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 sm:mt-16 bg-gray-100 p-4 sm:p-8 rounded-lg">
            <h2 className="text-xl sm:text-2xl font-semibold text-center mb-4 sm:mb-6">
              Our Certifications
            </h2>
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
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 sm:mt-16 text-center">
            <Badge
              variant="outline"
              className="text-sm sm:text-lg py-1 sm:py-2 px-2 sm:px-4"
            >
              <Award className="inline-block mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              One-Stop PCB Solutions & Services
            </Badge>
            <p className="mt-2 sm:mt-4 text-sm sm:text-base text-muted-foreground">
              We offer comprehensive PCB solutions and services with our
              industry certified partners through various production
              capabilities & certifications.
            </p>
          </div>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-[90vw] max-w-md sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-lg sm:text-xl">
                {selectedCertification?.name}
              </DialogTitle>
              <DialogDescription className="text-sm sm:text-base">
                {selectedCertification?.description}
              </DialogDescription>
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
                For more information about this certification and how it
                benefits our customers, please contact our quality assurance
                team.
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </PublicLayout>
  );
}
