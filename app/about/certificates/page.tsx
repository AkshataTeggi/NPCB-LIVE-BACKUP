'use client';
import React, { useState } from 'react'
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { motion } from 'framer-motion';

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
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)

  const openModal = (cert: Certificate) => {
    setSelectedCert(cert)
  }

  const closeModal = () => {
    setSelectedCert(null)
  }

  return (
    <div className=" mt-[88px] to-secondary/10">
    <div className="  bg-background">
    <motion.header 
      className="bg-primary text-primary-foreground py-12 px-4"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-4xl font-bold mb-4">
        Our Certifications
        </h1>
        <p className="text-lg md:text-md  mx-auto">
        We maintain the highest standards in quality, environmental responsibility, and industry-specific certifications.
        </p>
      </div>
    </motion.header>
    </div>
      <div className=" container grid grid-cols-3 gap-4 sm:gap-6 my-8 md:gap-8">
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