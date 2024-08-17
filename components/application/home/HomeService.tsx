'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, Cpu, Shield, Target, Lightbulb, Mail, Phone, Layers, Cog, Zap, ArrowRight, CircuitBoard } from 'lucide-react'
import Link from 'next/link'

import backgroundImage from '@/public/home/sliders/1.jpg' // Replace with your actual background image path

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

   
  const services = [
    {
      icon: Layers,
      title: "Multiple Layer PCB Manufacturing",
      description: "Expertise in creating complex, multi-layer PCBs for advanced applications."
    },
    {
      icon: Cpu,
      title: "High Volume PCB Manufacturing",
      description: "Efficient production of large quantities of PCBs with consistent quality."
    },
    {
      icon: Cog,
      title: "PCB Fabrication & Assembly",
      description: "End-to-end service from PCB fabrication to complete assembly."
    },
    {
      icon: Zap,
      title: "PCB Prototype Fabrication",
      description: "Rapid prototyping services for quick iteration and testing."
    }
  ]

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring",
        stiffness: 100,
        damping: 10
      } 
    }
  }

  return (
    <div className="  bg-gradient-to-b from-white to-gray-50 relative">
       
  

        {/* Services Section */}
        <section className="w-full py-6 md:py-12 lg:py-16 bg-background relative overflow-hidden">
          {/* Background Graphics */}
     

          <div className="container px-4 md:px-6 relative z-10">
            {/* Title, Subtitle, and Button on the Same Row */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-10"> 
              <div>
              <h2 className="text-3xl md:text-4xl  mb-2 tracking-tight">
  Our Services
  </h2>
                <p className="mt-4 text-muted-foreground md:text-lg">
                  From prototyping to mass production, we offer comprehensive PCB manufacturing solutions tailored to your needs.
                </p>
              </div>
              <div>
                <Link
                  href="/all-services"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4"
                >
                  View All Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Service Cards */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}>
                  <div className="rounded-full bg-primary/10 p-3 mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </motion.div>
              ))}
            </div>
            </div>
        </section>
 
 
 
    </div>
  )
}