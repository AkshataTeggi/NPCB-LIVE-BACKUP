'use client'

import { motion } from "framer-motion"
import Image from "next/image"
import { TruckIcon, CircuitBoardIcon, CpuIcon, FactoryIcon, ZapIcon, ChevronRight, Home, ArrowRight, Award, CheckCircle2, Clock, Zap, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  {
    icon: <TruckIcon className="h-8 w-8" />,
    title: "Quick Turn PCBs",
    description: "Integrated one-stop solution for PCB manufacturing from 01 to 36 layers. Accelerated production times to speed up market entry.",
    image: "/services/quick-turn-pcb.jpg",
    href:"/services/quick-turn-pcbs",
    featured: true
  },
  {
    icon: <FactoryIcon className="h-6 w-6" />,
    title: "High Volume Production",
    description: "Turnkey electronic PCB manufacturing and assembly services with complete Supply Chain Management.",
    image: "/services/high-volume-production.jpg",
    href:"../services/high-volume-production",
  },
  {
    icon: <CircuitBoardIcon className="h-6 w-6" />,
    title: "Multilayer PCBs",
    description: "Capacity to manufacture up to 36 layer PCBs from prototypes to mass production.",
    image: "/services/multilayer-pcb.jpg",
    href:"../services/multilayer-pcbs",
  },
  {
    icon: <CpuIcon className="h-6 w-6" />,
    title: "PCB Assembly",
    description: "'One Stop Solution' for PCB fabrication and assembly services.",
    image: "/services/pcb-assembly.jpg",
    href:"../services/pcb-assembly"
  }
]
const whyChooseUs = [
  {
    icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
    title: "Quality Assurance",
    description: "ISO 9001:2015 certified with rigorous quality control processes."
    
  },
  {
    icon: <Clock className="h-8 w-8 text-primary" />,
    title: "Fast Turnaround",
    description: "Industry-leading production times without compromising quality."
  },
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    title: "Expert Team",
    description: "Highly skilled engineers and technicians with years of experience."
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: "Cutting-Edge Technology",
    description: "State-of-the-art equipment for precise and efficient manufacturing."
  }
]
const keyFeatures = [
  "Prototype to High-Volume Production",
  "Flexible Manufacturing Capabilities",
  "Advanced PCB Technologies",
  "Comprehensive Testing and Quality Control",
  "Global Logistics and Support",
  "Comprehensive Testing and Quality Control",
]
export default function Component() {
  return (
    <div className="min-h-screen  mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image
          src="/about/banner.jpg"
          alt="PCB Manufacturing"
          layout="fill"
          objectFit="cover"
          quality={100}
        />
        <div className="absolute inset-0 bg-primary/70">
          <motion.header
            className="container text-primary-foreground py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center">
            <h1 className="text-xl md:text-3xl font-bold py-2">Our Services</h1>
            <p className="text-sm md:text-md max-w-md mx-auto">
                We collaborate with industry leaders to deliver cutting-edge PCB
                solutions and drive innovation in electronics manufacturing.
              </p>
            </div>
            {/* Breadcrumb */}
            <nav className="flex mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <a href="/" className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200">
                    <Home className="w-4 h-4 mr-2" />
                    Home
                  </a>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <span className="ml-1 text-sm font-medium text-white md:ml-2">Services</span>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      {/* Service Offerings Introduction */}
      <section className="container mx-auto px-4 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-lg md:text-2xl font-bold mb-4">Comprehensive PCB Manufacturing Solutions</h2>
          <p className="text-sm text-gray-600 max-w-3xl mx-auto">
            Our state-of-the-art facilities and expert team deliver high-quality PCB manufacturing services tailored to your specific needs. From prototypes to high-volume production, we ensure precision, reliability, and timely delivery for all your PCB projects.
          </p>
        </motion.div>
       
      </section>
      <section className="container mx-auto px-4 py-0">
      
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className={`relative overflow-hidden rounded-lg shadow-lg ${
                service.featured ? 'lg:col-span-3 h-[400px]' : 'h-[300px]'
              }`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            
            >
              <Link   href={service.href} >
              <Image
                src={service.image}
                alt={service.title}
                layout="fill"
                objectFit="cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 text-white transition-all duration-300 hover:from-black/90">
                <div className="flex items-center mb-2">
                  <div className={`bg-primary p-2 rounded-full mr-3 ${service.featured ? 'p-3' : ''}`}>
                    {service.icon}
                  </div>
                  <h3 className={`font-semibold ${service.featured ? 'text-sm md:text-lg' : 'text-sm md:text-lg'}`}>{service.title}</h3>
                </div>
                <p className={`mb-4 opacity-80 ${service.featured ? 'text-base' : 'text-sm'}`}>{service.description}</p>
                <Button variant="secondary" className="self-start font-semibold text-white">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div></Link>
            </motion.div>
          ))}
        </div>
      </section>
      
{/* Why Choose Us Section */}
<section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >       
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-md"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
      {/* Services Grid */}
    </div>
  )
}