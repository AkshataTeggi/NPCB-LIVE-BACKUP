import { useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { CircuitBoard, Cog, Shield, ArrowRight } from 'lucide-react'
import { motion, useAnimation } from 'framer-motion'

export default function HomeAboutComponent() {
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

    const section = document.querySelector('#welcome-section')
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [controls])

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }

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

  const features = [
    { title: "Advanced Technology", icon: CircuitBoard },
    { title: "Quality Assurance", icon: Shield },
    { title: "Custom Solutions", icon: Cog }
  ]

  return (
    <section id="welcome-section" className="py-16 md:py-24 lg:py-16 bg-gray-50 text-gray-800 relative overflow-hidden shadow-sm">
      {/* PCB Infographics */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="pcb-grid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(0,128,0,0.1)" strokeWidth="1"/>
          </pattern>
          <pattern id="pcb-circles" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="50" cy="50" r="2" fill="rgba(0,128,0,0.2)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pcb-grid)" />
        <rect width="100%" height="100%" fill="url(#pcb-circles)" />
        <path d="M 0 50 Q 25 0, 50 50 T 100 50" stroke="rgba(0,128,0,0.2)" strokeWidth="2" fill="none" />
        <path d="M 0 70 H 100 M 20 0 V 100 M 80 0 V 100" stroke="rgba(0,128,0,0.1)" strokeWidth="1" fill="none" />
      </svg>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="flex flex-col items-center justify-center gap-12" // Changed to flex-col
        >
          <motion.div variants={itemVariants} className="md:w-1/2 text-center"> {/* Centered text */}
            <h2 className="text-3xl md:text-4xl font-light mb-4 tracking-tight">
              Your Trusted PCB Partner
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              We deliver high-quality network PCB manufacturing solutions, combining cutting-edge technology with expert craftsmanship.
            </p>
            <Button 
              className="bg-custom-green text-white hover:bg-custom-green/90 px-6 py-2 rounded-full text-sm transition-colors duration-300 inline-flex items-center"
            >
              Discover Our Capabilities
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="md:w-1/2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6"> {/* Adjusted grid for responsiveness */}
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white p-4 rounded-full inline-block mb-2 shadow-sm">
                    <feature.icon className="h-6 w-6 text-custom-green" />
                  </div>
                  <h3 className="text-sm font-medium">{feature.title}</h3>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}