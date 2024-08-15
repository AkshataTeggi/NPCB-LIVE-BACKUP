'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Cpu, Zap, Microscope, ArrowRight } from 'lucide-react'

export default function HomeServiceComponent() {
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
    { icon: Cpu, title: "PCB Design", description: "Expert design services for your specific needs." },
    { icon: Zap, title: "Rapid Prototyping", description: "Quick turnaround for prototype manufacturing." },
    { icon: Microscope, title: "Quality Assurance", description: "Rigorous testing to ensure top-notch quality." },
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
    <section id="services-section" className="py-24 lg:py-32 bg-gradient-to-br from-gray-50 to-white shadow-xl">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-custom-black">
            Our Services
          </h2>
          <p className="text-lg text-custom-black/70 max-w-2xl mx-auto">
            Comprehensive PCB solutions tailored to your needs
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Card className="bg-white shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group">
                <CardContent className="p-6 flex flex-col items-center text-center h-full">
                  <div className="mb-4 text-custom-green group-hover:scale-110 transition-transform duration-300">
                    <service.icon size={40} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-custom-green transition-colors duration-300">
                    {service.title}
                  </h3>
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
            Explore All Services
          </Button>
        </motion.div>
      </div>
    </section>
  )
}