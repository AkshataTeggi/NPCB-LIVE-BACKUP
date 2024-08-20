'use client'

import { motion } from 'framer-motion'
import { TruckIcon, CircuitBoardIcon, CpuIcon, FactoryIcon, ZapIcon } from "lucide-react"

const services = [
  {
    icon: <TruckIcon className="h-8 w-8" />,
    title: "Quick Turn PCBs",
    description: "Integrated one-stop solution for PCB manufacturing from 01 to 36 layers. Accelerated production times to speed up market entry.",
  },
  {
    icon: <FactoryIcon className="h-8 w-8" />,
    title: "High Volume Production",
    description: "Turnkey electronic PCB manufacturing and assembly services with complete Supply Chain Management. We ensure your IP stays safe with mutual NDAs.",
  },
  {
    icon: <CircuitBoardIcon className="h-8 w-8" />,
    title: "Multilayer PCBs",
    description: "Capacity to manufacture up to 36 layer PCBs from prototypes to mass production. High-quality Quick Turn PCBs at affordable prices.",
  },
  {
    icon: <CpuIcon className="h-8 w-8" />,
    title: "PCB Assembly",
    description: "'One Stop Solution' for PCB fabrication and assembly services. Quick Turn prototype and Turnkey assembly with RoHS compliant lead-free assembly.",
  },
  {
    icon: <ZapIcon className="h-8 w-8" />,
    title: "Prototype PCBs",
    description: "Support for new product designs with shorter lead times. Full-spec, limited quantity prototype boards for testing before final production.",
  },
]

export default function Component() {
  return (   
    <div className="min-h-screen mt-[88px] to-secondary/10">
        {/* Services Section */}
        <div className="bg-primary text-white py-12 relative overflow-hidden">
    <div className="container mx-auto px-4 relative z-10 text-center"> {/* Centered text */}
    <h2 className="text-2xl md:text-3xl  mt-2 tracking-tight uppercase">
    Our Services
    </h2>
    <div className="text-center mx-auto w-2/3 mt-4">
    <p className="text-sm text-gray-200 ">
    Printed Circuit Board Manufacturing & Assembly Servies.<br/> From prototype to production, we offer comprehensive PCB solutions tailored to your needs.
    </p> </div>
    </div></div>
      <section className="container mx-auto px-4 py-2">
        <motion.h1 
          className="text-3xl md:text-3xl font-bold text-center mb-8"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
   
 
        </motion.h1>
        <motion.p 
          className=" text-center mb-16 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
         
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-lg bg-gray-100 p-6 hover:bg-gray-300 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
            
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-400 group-hover:text-white transition-colors duration-300 mt-6">{service.description}</p>
              <div className="absolute top-0 right-0 p-4">
                <motion.div
                  className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {service.icon}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}