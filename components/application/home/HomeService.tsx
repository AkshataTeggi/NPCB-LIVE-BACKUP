'use client'

import { useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Layers, Cpu, Cog, Zap, ArrowRight, Microscope, Truck, Clock, Shield } from 'lucide-react'
import Link from 'next/link'

export default function ServicesPage() {
  const controls = useAnimation()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start("visible")
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.querySelector("#services-section")
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [controls])

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  }

  const serviceCategories = [
    {
      title: "Manufacturing",
      icon: Cpu,
      services: [
        { name: "Multiple Layer PCB", description: "Complex, multi-layer PCBs for advanced applications" },
        { name: "High Volume Production", description: "Efficient large-scale PCB manufacturing" },
        { name: "Prototype Fabrication", description: "Rapid prototyping for quick iteration and testing" },
      ]
    },
    {
      title: "Assembly",
      icon: Cog,
      services: [
        { name: "PCB Assembly", description: "Complete assembly services for your PCBs" },
        { name: "Component Sourcing", description: "Procurement of high-quality components" },
        { name: "Quality Control", description: "Rigorous testing and quality assurance" },
      ]
    },
    {
      title: "Design Support",
      icon: Layers,
      services: [
        { name: "PCB Design Review", description: "Expert review and optimization of your designs" },
        { name: "DFM Analysis", description: "Design for manufacturability analysis" },
        { name: "Technical Consultation", description: "Expert advice on PCB design and manufacturing" },
      ]
    },
    {
      title: "Additional Services",
      icon: Zap,
      services: [
        { name: "Rush Orders", description: "Expedited manufacturing for urgent needs" },
        { name: "Custom Finishes", description: "Various surface finish options available" },
        { name: "Logistics Support", description: "Shipping and handling of your completed PCBs" },
      ]
    },
  ]

  return (
    <section id="services-section" className="py-16 lg:py-24 bg-gradient-to-r from-green-200 to-yellow-200 text-gray-800 relative overflow-hidden">
      {/* Animated PCB Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pcb-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
            <pattern id="pcb-circles" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="1.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pcb-grid)" />
          <rect width="100%" height="100%" fill="url(#pcb-circles)" />
          <path
            d="M 0 40 Q 20 0, 40 40 T 80 40"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          >
            <animate
              attributeName="d"
              dur="10s"
              repeatCount="indefinite"
              values="
                M 0 40 Q 20 0, 40 40 T 80 40;
                M 0 40 Q 20 80, 40 40 T 80 40;
                M 0 40 Q 20 0, 40 40 T 80 40
              "
            />
          </path>
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="flex flex-col items-center justify-center gap-12"
        >
          {/* Title and Description */}
          <motion.div variants={itemVariants} className="text-center max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-bold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
          Our Comprehensive PCB Services
            </h2>
            <p className="text-muted-foreground mb-4 max-w-4xl mx-auto text-sm leading-relaxed">
            From design to delivery, we offer a full spectrum of PCB services tailored to meet your specific needs. Our expertise ensures high-quality, reliable circuit boards for every application.
            </p>
            <Link href="/services" passHref>
              <Button className="inline-flex items-center">
                Our Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>

          {/* Service Categories */}
          <motion.div variants={itemVariants} className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 w-full">
            {serviceCategories.map((category, index) => (
              <div key={index} className="bg-gradient-to-r from-green-100 to-yellow-100 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <category.icon className="h-8 w-8 text-green-600 mr-3" />
                    <h3 className="text-xl font-semibold">{category.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {category.services.map((service, serviceIndex) => (
                      <li key={serviceIndex} className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium">{service.name}</p>
                          <p className="text-sm text-gray-600">{service.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}