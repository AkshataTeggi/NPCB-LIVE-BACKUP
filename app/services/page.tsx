"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { TruckIcon, CircuitBoardIcon, CpuIcon, FactoryIcon, ZapIcon, ChevronRight, Home, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: <TruckIcon className="h-12 w-12" />,
    title: "Quick Turn PCBs",
    description: "Integrated one-stop solution for PCB manufacturing from 01 to 36 layers. Accelerated production times to speed up market entry.",
    features: ["Fast turnaround times", "Prototype to production", "High-quality materials"],
    image: "/services/quick-turn-pcb.jpg"
  },
  {
    icon: <FactoryIcon className="h-12 w-12" />,
    title: "High Volume Production",
    description: "Turnkey electronic PCB manufacturing and assembly services with complete Supply Chain Management. We ensure your IP stays safe with mutual NDAs.",
    features: ["Scalable production", "Supply chain optimization", "IP protection"],
  image: "/services/prototype-pcb.jpg"
  },
  {
    icon: <CircuitBoardIcon className="h-12 w-12" />,
    title: "Multilayer PCBs",
    description: "Capacity to manufacture up to 36 layer PCBs from prototypes to mass production. High-quality Quick Turn PCBs at affordable prices.",
    features: ["Up to 36 layers", "Advanced materials", "Complex designs"],
    image: "/services/prototype-pcb.jpg"
  },
  {
    icon: <CpuIcon className="h-12 w-12" />,
    title: "PCB Assembly",
    description: "'One Stop Solution' for PCB fabrication and assembly services. Quick Turn prototype and Turnkey assembly with RoHS compliant lead-free assembly.",
    features: ["SMT and THT assembly", "RoHS compliant", "Turnkey solutions"],
     image: "/services/prototype-pcb.jpg"
  },
  {
    icon: <ZapIcon className="h-12 w-12" />,
    title: "Prototype PCBs",
    description: "Support for new product designs with shorter lead times. Full-spec, limited quantity prototype boards for testing before final production.",
    features: ["Rapid prototyping", "Design verification", "Flexible quantities"],
    image: "/services/prototype-pcb.jpg"
  },
]

export default function Component() {
  return ( <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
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
              Our Services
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
                      href="#"
                      className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                    >
                      Services
                    </a>
                  </div>
                </li>
               
              </ol>
            </nav>{" "}
          </motion.header>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 gap-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="flex flex-col lg:flex-row items-center gap-8 bg-white rounded-lg shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="lg:w-1/2 relative h-64 lg:h-auto">
                <Image
                  src={service.image}
                  alt={service.title}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <div className="lg:w-1/2 p-8">
                <div className="flex items-center mb-4">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-primary">{service.title}</h3>
                </div>
                <p className=" text-sm text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <ArrowRight className="h-4 w-4 mr-2 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="bg-primary text-white hover:bg-primary/90">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}