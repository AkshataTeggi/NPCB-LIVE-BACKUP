'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Cpu, Zap, Microscope, Truck, Clock, Shield, ArrowRight } from 'lucide-react'

export default function HomeService() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.querySelector('#services-section')
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  const services = [
    { icon: Cpu, title: "PCB Design", description: "Expert PCB design services tailored to your specific requirements." },
    { icon: Zap, title: "Prototype Manufacturing", description: "Rapid prototyping to bring your ideas to life quickly." },
    { icon: Microscope, title: "Quality Testing", description: "Rigorous quality control and testing procedures." },
    { icon: Truck, title: "Mass Production", description: "Efficient mass production capabilities for large-scale orders." },
    { icon: Clock, title: "Quick Turnaround", description: "Fast turnaround times to meet your project deadlines." },
    { icon: Shield, title: "Compliance & Certification", description: "Ensuring all PCBs meet industry standards and certifications." },
  ]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <section id="services-section" className="py-16 md:py-24 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-custom-black">
            Our Services
          </h2>
          <p className="text-xl text-custom-black/80 max-w-3xl mx-auto">
            Discover our comprehensive range of PCB manufacturing services designed to meet all your needs.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={service.title} variants={itemVariants} className="flex items-stretch">
              <Card className="bg-white shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group w-full border-l-4 border-custom-green">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center mb-4">
                    <div className="mr-4 text-custom-green group-hover:scale-110 transition-transform duration-300">
                      <service.icon size={32} />
                    </div>
                    <h3 className="text-xl font-semibold group-hover:text-custom-green transition-colors duration-300">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-custom-black/70 mb-4 flex-grow text-sm">{service.description}</p>
                  <Button 
                    variant="ghost" 
                    className="group-hover:text-custom-green transition-all duration-300 mt-auto p-0 h-auto"
                  >
                    <span className="text-sm font-medium">Learn More</span>
                    <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <Button className="bg-custom-green text-white hover:bg-custom-green/90 text-lg px-8 py-3">
            Request a Quote
          </Button>
        </motion.div>
      </div>
    </section>
  )
}