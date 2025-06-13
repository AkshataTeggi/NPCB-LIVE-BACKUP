

// "use client"
// import { useEffect } from 'react'
// import { motion, useAnimation } from 'framer-motion'
// import { useInView } from 'react-intersection-observer'
// import { Card, CardContent } from "@/components/ui/card"
// import Image from 'next/image'
// import PublicLayout from '@/components/layout/PublicLayout'

// export default function CertificationsPage() {
//   const controls = useAnimation()
//   const [ref, inView] = useInView()

//   useEffect(() => {
//     if (inView) {
//       controls.start("visible")
//     }
//   }, [controls, inView])

//   const fadeIn = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6 }
//     }
//   }

//   const certifications = [
//     {
//       name: 'ISO 9001:2015',
//       description: 'Global standard for quality management systems, focusing on consistent product quality.',
//       image: '/certificates/iso9001-logo.png' // Image for ISO 9001 certification
//     },

//     {
//       name: 'ISO 13485',
//       description: 'It is a standard that specifies quality management systems (QMS) for medical devices.',
//       image: '/certificates/iso 13485.png' // Image for ISO 13485 certification
//     },
//     {
//       name: 'AS 9100',
//       description: 'AS 9100 - RVSGlobe Quality Certification Pvt. LtdAS9100 is a quality management system (QMS) standard for the aerospace industry.',
//       image: '/certificates/as 9100.jpg'
//     },
//     {
//       name: 'UL Certified',
//       description: 'Certification from Underwriters Laboratories for product safety and reliability.',
//       image: '/certificates/ul_logo.png' // Image for UL certification
//     },
//     {
//       name: 'IPC-A-600',
//       description: 'IPC Certification demonstrates adherence to standards for printed circuit board (PCB) manufacturing.',
//       image: '/certificates/ipc_logo.png' // Image for IPC certification
//     },
//     {
//       name: 'RoHS Compliant',
//       description: 'Restriction of Hazardous Substances, ensuring products are free of hazardous materials.',
//       image: '/certificates/rohs_logo.png' // Image for RoHS certification
//     }


//   ]


//       return (<PublicLayout>
//         <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">

//           {/* Hero Section with Breadcrumb */}
//           <section className=" relative h-[350px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//             <Image
//               src="/about/banner.jpg"
//               alt="Certifications"
//               layout="fill"
//               objectFit="cover"
//               quality={100}
//             />
//             <div className=" absolute inset-0 bg-primary opacity-70">
//               <motion.header
//                 className="container bg-primary text-primary-foreground py-6 px-4"
//                 initial={{ opacity: 0, y: -50 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <div className="container mx-auto text-center py-2">
//                   <h1 className="text-xl md:text-3xl font-bold py-2 mt-28">
//                     Our Certifications
//                   </h1>
//                   <p className="text-sm md:text-md max-w-md mx-auto">
//                     Learn more about the industry certifications that ensure our products meet the highest standards.
//                   </p>
//                 </div>

//               </motion.header>
//             </div>
//           </section>

//           <div className="container mx-auto py-8 px-4 md:px-6">
//             {/* Certifications Content */}
//             <motion.section
//               ref={ref}
//               animate={controls}
//               variants={fadeIn}
//               className="mb-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-center"
//             >
//               {certifications.map((cert, index) => (
//                 <Card key={index} className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
//                   <CardContent className="p-4 flex flex-col items-center">
//                     {/* Certification Image */}
//                     <div className="w-full h-24 mb-4 flex justify-center items-center">
//                       <Image
//                         src={cert.image} // Image for each certification
//                         alt={cert.name}
//                         width={96} // Set width
//                         height={96} // Set height
//                         objectFit="contain" // Ensures the image fits without distortion
//                       />
//                     </div>
//                     <h3 className="text-xl font-bold text-primary mb-3">{cert.name}</h3>
//                     <p className="text-sm text-gray-700 text-center">{cert.description}</p>
//                   </CardContent>
//                 </Card>
//               ))}
//             </motion.section>


//           </div>
//         </div></PublicLayout>
//   )
// }











"use client"

import { useEffect } from "react"
import { motion, useAnimation } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import PublicLayout from "@/components/layout/PublicLayout"
import { Home, ChevronRight } from "lucide-react"

export default function CertificationsPage() {
  const controls = useAnimation()
  const [ref, inView] = useInView()

  useEffect(() => {
    if (inView) {
      controls.start("visible")
    }
  }, [controls, inView])

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const certifications = [
    {
      name: "ISO 9001:2015",
      description: "Global standard for quality management systems, focusing on consistent product quality.",
      image: "/certificates/iso9001-logo.png",
    },
    {
      name: "ISO 13485",
      description: "It is a standard that specifies quality management systems (QMS) for medical devices.",
      image: "/certificates/iso 13485.png",
    },
    {
      name: "AS 9100",
      description:
        "AS 9100 - RVSGlobe Quality Certification Pvt. LtdAS9100 is a quality management system (QMS) standard for the aerospace industry.",
      image: "/certificates/as 9100.jpg",
    },
    {
      name: "UL Certified",
      description: "Certification from Underwriters Laboratories for product safety and reliability.",
      image: "/certificates/ul_logo.png",
    },
    {
      name: "IPC-A-600",
      description:
        "IPC Certification demonstrates adherence to standards for printed circuit board (PCB) manufacturing.",
      image: "/certificates/ipc_logo.png",
    },
    {
      name: "RoHS Compliant",
      description: "Restriction of Hazardous Substances, ensuring products are free of hazardous materials.",
      image: "/certificates/rohs_logo.png",
    },
    {
      name: "ITAR",
      description: "The International Traffic in Arms Regulations (ITAR) is the United States regulation that controls the manufacture, sale, and distribution of defense .",
      image: "/certificates/itar_logo.png",
    },
  ]

  return (
    <PublicLayout>
      <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
        <section className="relative h-[40vh] sm:h-[350px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          <Image src="/about/banner.jpg" alt="Certifications Banner" layout="fill" objectFit="cover" quality={100} />
          <div className="absolute inset-0 bg-primary opacity-70">
            <motion.header
              className="container bg-primary text-primary-foreground py-6 px-4"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="container mx-auto text-center py-2">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mt-20 sm:mt-20">Our Certifications</h1>
                <p className="text-sm sm:text-base md:text-lg max-w-md mx-auto">
                  Learn more about the industry certifications that ensure our products meet the highest standards.
                </p>
              </div>

              {/* Breadcrumb */}
              <nav className="relative z-10 flex justify-start px-2 sm:px-4 pb-2 sm:pb-4 mt-9" aria-label="Breadcrumb">
                <ol className="inline-flex items-center space-x-1 md:space-x-3 md:ml-10 ml-16">
                  <li className="inline-flex items-center">
                    <a
                      href="/"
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
                        className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                      >
                        About
                      </a>
                    </div>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      <a
                        href="/about/certifications"
                        className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                      >
                        Our Certifications
                      </a>
                    </div>
                  </li>
                </ol>
              </nav>
            </motion.header>
          </div>
        </section>

        <div className="container mx-auto py-8 px-4 md:px-6">
          {/* Certifications Content */}
          <motion.section
            ref={ref}
            animate={controls}
            variants={fadeIn}
            className="mb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {certifications.map((cert, index) => (
              <Card
                key={index}
                className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <CardContent className="p-4 sm:p-6 flex flex-col items-center">
                  {/* Certification Image */}
                  <div className="w-full h-24 mb-4 flex justify-center items-center">
                    <Image
                      src={cert.image || "/placeholder.svg"}
                      alt={`${cert.name} Certification Logo`}
                      width={96}
                      height={96}
                      objectFit="contain"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-primary mb-2 sm:mb-3 text-center">{cert.name}</h3>
                  <p className="text-sm sm:text-base text-gray-700 text-center">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </motion.section>
        </div>
      </div>
    </PublicLayout>
  )
}

