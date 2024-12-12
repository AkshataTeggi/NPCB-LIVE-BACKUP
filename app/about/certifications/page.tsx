

"use client"
import { useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Card, CardContent } from "@/components/ui/card"
import Image from 'next/image'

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
      transition: { duration: 0.6 } 
    }
  }

  const certifications = [
    { 
      name: 'ITAR', 
      description: 'International Traffic in Arms Regulations compliance ensures secure handling of defense-related items and services.',
      image: '/certificates/itar_logo.png'
    },
    { 
      name: 'IPC', 
      description: 'IPC Certification demonstrates adherence to standards for printed circuit board (PCB) manufacturing.',
      image: '/certificates/ipc_logo.png' // Image for IPC certification
    },
    { 
      name: 'ISO 9001', 
      description: 'Global standard for quality management systems, focusing on consistent product quality.',
      image: '/certificates/iso9001-logo.png' // Image for ISO 9001 certification
    },
    { 
      name: 'ISO 13485', 
      description: 'Certification for quality management systems specific to medical device manufacturing.',
      image: '/image/certi/iso13.png' // Image for ISO 13485 certification
    },
    { 
      name: 'AS9100', 
      description: 'Standard for quality management systems in the aerospace industry.',
      image: '/image/certi/as9.jpg' // Image for AS9100 certification
    },
    { 
      name: 'UL', 
      description: 'Certification from Underwriters Laboratories for product safety and reliability.',
      image: '/certificates/ul_logo.png' // Image for UL certification
    },
    { 
      name: 'RoHS', 
      description: 'Restriction of Hazardous Substances, ensuring products are free of hazardous materials.',
      image: '/certificates/rohs_logo.png' // Image for RoHS certification
    }
  ]

  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className=" relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image
          src="/about/banner.jpg"
          alt="Certifications"
          layout="fill"
          objectFit="cover"
          quality={100}
        />
        <div className=" absolute inset-0 bg-primary opacity-70">
          <motion.header 
            className="container bg-primary text-primary-foreground py-6 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2">
              <h1 className="text-xl md:text-3xl font-bold py-2">
                Our Certifications
              </h1>
              <p className="text-sm md:text-md max-w-md mx-auto">
                Learn more about the industry certifications that ensure our products meet the highest standards.
              </p>
            </div>

          </motion.header>
        </div>
      </section>

      <div className="container mx-auto py-8 px-4 md:px-6">
        {/* Certifications Content */}
        <motion.section
          ref={ref}
          animate={controls}
          variants={fadeIn}
          className="mb-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-center"
        >
          {certifications.map((cert, index) => (
            <Card key={index} className="bg-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <CardContent className="p-4 flex flex-col items-center">
                {/* Certification Image */}
                <div className="w-full h-24 mb-4 flex justify-center items-center">
                  <Image
                    src={cert.image} // Image for each certification
                    alt={cert.name}
                    width={96} // Set width
                    height={96} // Set height
                    objectFit="contain" // Ensures the image fits without distortion
                  />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{cert.name}</h3>
                <p className="text-sm text-gray-700 text-center">{cert.description}</p>
              </CardContent>
            </Card>
          ))}
        </motion.section>

       
      </div>
    </div>
  )
}
