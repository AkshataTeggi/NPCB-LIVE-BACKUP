'use client'

import { useEffect, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Card, CardContent } from "@/components/ui/card"
import { ChevronRight, Home } from 'lucide-react'
import Image from 'next/image'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
interface Certificate {
  name: string;
  no: string;
  logoUrl: string;
 
  fullSizeUrl: string;
}

const certificates: Certificate[] = [
  {
    name: "ISO 9001:2015",
    no: "IAS090593162",   
    logoUrl: "/image/certi/iso9001.png?height=120&width=120",
    fullSizeUrl: "/image/certi/iso9001.png?height=600&width=400"
  },
   
  {
    name: "ITAR # M41205",
    no: "ITAR # M41205",
    logoUrl: "/image/certi/itar.png?height=100&width=100",
    fullSizeUrl: "/image/certi/itar.png?height=600&width=400"
  },
  {
    name: "ISO 9001:2015",
    no: "IAS090593162",   
    logoUrl: "/image/certi/iso9001.png?height=120&width=120",
    fullSizeUrl: "/image/certi/iso9001.png?height=600&width=400"
  },
   
  {
    name: "ITAR # M41205",
    no: "ITAR # M41205",
    logoUrl: "/image/certi/itar.png?height=100&width=100",
    fullSizeUrl: "/image/certi/itar.png?height=600&width=400"
  },

  {
    name: "ISO 9001:2015",
    no: "IAS090593162",   
    logoUrl: "/image/certi/iso9001.png?height=120&width=120",
    fullSizeUrl: "/image/certi/iso9001.png?height=600&width=400"
  },
   
  {
    name: "ITAR # M41205",
    no: "ITAR # M41205",
    logoUrl: "/image/certi/itar.png?height=100&width=100",
    fullSizeUrl: "/image/certi/itar.png?height=600&width=400"
  },
  
]


export default function Component() {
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
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)

  const openModal = (cert: Certificate) => {
    setSelectedCert(cert)
  }

  const closeModal = () => {
    setSelectedCert(null)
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
          <h1 className="text-4xl md:text-3xl font-bold py-2">
          Certifications
          </h1>
          <p className="text-sm md:text-md max-w-md mx-auto">
          Industry-Standard Compliance - Demonstrating Our Commitment to Quality and Compliance
          </p>
        </div>
 
     
      {/* Breadcrumb */}
      <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-3">
          <li className="inline-flex items-center">
            <a href="/about" className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200">
              <Home className="w-4 h-4 mr-2" />
              Home
            </a>
          </li>
          <li>
            <div className="flex items-center">
              <ChevronRight className="w-4 h-4 text-white" />
              <a href="/about" className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2">About</a>
            </div>
          </li>
           <li aria-current="page">
            <div className="flex items-center">
              <ChevronRight className="w-4 h-4 text-white" />
              <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">Certificates</span>
            </div>
          </li>  
        </ol>
      </nav>     </motion.header>
      </div>
    </section>

    <div className=" container grid grid-cols-3 gap-4 sm:gap-6 py-16 md:gap-8">
        {certificates.map((cert, index) => (
          <Card 
            key={index} 
            className="hover:shadow-lg transition-shadow duration-300 cursor-pointer" 
            onClick={() => openModal(cert)}
          >
            <CardContent className="p-2 sm:p-4">
              <div className="flex items-center justify-center mb-2">
                <img 
                  src={cert.logoUrl} 
                  alt={`${cert.name} logo`} 
                  className="w-20 h-20 sm:w-20 sm:h-20 object-contain" 
                />
              </div>
       
              <p className="text-3xs sm:text-2xs text-gray-600 text-center">{cert.name}</p>
              <h2 className="text-2xs sm:text-xs font-semibold text-center mb-1">{cert.no}</h2>
             
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={selectedCert !== null} onOpenChange={closeModal}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedCert?.name}</DialogTitle>
            <DialogDescription>{selectedCert?.no}</DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <img 
              src={selectedCert?.fullSizeUrl} 
              alt={`${selectedCert?.name} certificate`} 
              className="w-full h-auto"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>  
  )
}