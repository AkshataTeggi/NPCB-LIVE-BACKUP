'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Home, X } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { defaultConfig } from 'next/dist/server/config-shared'
import Image from "next/image";
const certificates = [
  { id: 1, name: 'ISO 9001:2015', description: 'Quality Management System' },
  { id: 2, name: 'ISO 14001:2015', description: 'Environmental Management System' },
  { id: 3, name: 'IATF 16949:2016', description: 'Automotive Quality Management System' },
  { id: 4, name: 'UL Certified', description: 'Underwriters Laboratories Certification' },
  { id: 5, name: 'IPC-A-600', description: 'Acceptability of Printed Boards' },
  { id: 6, name: 'RoHS Compliant', description: 'Restriction of Hazardous Substances' },
]

export  default  function Component() {
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    // Simulate loading a certificate on window load
    const randomIndex = Math.floor(Math.random() * certificates.length)
    setSelectedCertificate(certificates[randomIndex])
    setIsDialogOpen(true)
  }, [])

  const handleCertificateClick = (certificate:any) => {
    setSelectedCertificate(certificate)
    setIsDialogOpen(true)
  }

  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className=" relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image
          src="/about/banner.jpg"
          alt="PCB Manufacturing"
          layout="fill"
          objectFit="cover"
          quality={100}
        />
        <div className=" absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2">
              <h1 className="text-xl md:text-3xl font-bold py-2">
              Our Certifications
              </h1>
              <p className="text-sm md:text-md max-w-md mx-auto">
              We collaborate with industry leaders to deliver cutting-edge PCB
              solutions and drive innovation in electronics manufacturing.
              </p>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <a
                    href="/about"
                    className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Home
                  </a>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <a
                      href="/about"
                      className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                    >
                      About
                    </a>
                  </div>
                </li>
                <li aria-current="page">
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">
                      Certificates
                    </span>
                  </div>
                </li>
              </ol>
            </nav>{" "}
          </motion.header>
        </div>
      </section>

      <div className=" container  gap-4 sm:gap-6 py-16 md:gap-8">
      <div className="max-w-7xl mx-auto">
     
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              className="bg-card text-card-foreground rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCertificateClick(cert)}
            >
              <h2 className="text-sm md:text-lg font-semibold mb-2">{cert.name}</h2>
              <p className="text-muted-foreground">{cert.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedCertificate?.name}</DialogTitle>
            <DialogDescription>{selectedCertificate?.description}</DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <p>Certificate details would be displayed here.</p>
            <p>You can add more information or an image of the certificate in this space.</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>   </div>
  )
}