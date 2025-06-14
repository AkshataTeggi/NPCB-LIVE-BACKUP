

"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import {
  TruckIcon,
  CircuitBoardIcon,
  CpuIcon,
  FactoryIcon,
  ChevronRight,
  Home,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import PublicLayout from "@/components/layout/PublicLayout"

const services = [
  {
    icon: <TruckIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
    title: "Quick Turn PCBs",
    description:
      "Integrated one-stop solution for PCB manufacturing from 01 to 36 layers. Accelerated production times to speed up market entry.",
    image: "/services/quick-turn-pcb.jpg",
    href: "/services/quick-turn-pcbs",
    featured: true,
  },
  {
    icon: <FactoryIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
    title: "High Volume Production",
    description: "Turnkey electronic PCB manufacturing and assembly services with complete Supply Chain Management.",
    image: "/services/highvolume-production.jpg",
    href: "../services/high-volume-production",
  },
  {
    icon: <CircuitBoardIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
    title: "Multilayer PCBs",
    description: "Capacity to manufacture up to 36 layer PCBs from prototypes to mass production.",
    image: "/services/Multi-layer-PCB.jpg",
    href: "../services/multilayer-pcbs",
  },
  {
    icon: <CpuIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
    title: "PCB Assembly",
    description: "'One Stop Solution' for PCB fabrication and assembly services.",
    image: "/services/pcb-assembly.webp",
    href: "../services/pcb-assembly",
  },
]

const whyChooseUs = [
  {
    icon: <CheckCircle2 className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />,
    title: "Quality Assurance",
    description: "ISO 9001:2015 certified with rigorous quality control processes.",
  },
  {
    icon: <Clock className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />,
    title: "Fast Turnaround",
    description: "Industry-leading production times without compromising quality.",
  },
  {
    icon: <Award className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />,
    title: "Expert Team",
    description: "Highly skilled engineers and technicians with years of experience.",
  },
  {
    icon: <Zap className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />,
    title: "Cutting-Edge Technology",
    description: "State-of-the-art equipment for precise and efficient manufacturing.",
  },
]

export default function Component() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-16 sm:pt-20">
        {/* Hero Section with Breadcrumb */}
          <section className="relative h-[250px] md:h-[350px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
                          <Image src="/about/banner.jpg" alt="PCB Manufacturing" fill className="object-cover" priority quality={100} />
                          <div className="absolute inset-0 bg-primary opacity-70">
                            <motion.header
                              className="container bg-primary text-primary-foreground py-4 md:py-8 px-4"
                              initial={{ opacity: 0, y: -50 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5 }}
                            >
                              <div className="container mx-auto text-center py-2">
                                <h1 className="text-xl md:text-4xl font-bold py-2 mt-10 md:mt-20"> Our Services</h1>
                                <p className="text-[10px] md:text-xl max-w-md mx-auto">
                                     We collaborate with industry leaders to deliver cutting-edge PCB solutions and drive innovation in electronics manufacturing.
                       
                                </p>
                              </div>
                              {/* Breadcrumb */}
                              <nav className="relative z-10 flex mt-2 md:mt-4 -ml-8" aria-label="Breadcrumb">
                                <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-0 ml-16 sm:mb-5 md:mt-5">
                                  <li className="inline-flex items-center">
                                    <Link
                                      href="/"
                                      className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
                                    >
                                      <Home className="w-4 h-4 mr-2" />
                                      Home
                                    </Link>
                                  </li>
                                  <li>
                                    <div className="flex items-center">
                                      <ChevronRight className="w-4 h-4 text-white" />
                                      <Link
                                         href="/services"
                                        className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                                      >
                                       services
                                      </Link>
                                    </div>
                                  </li>
                                  <li>
                                    <div className="flex items-center">
                                      <ChevronRight className="w-4 h-4 text-white" />
                                      <Link
                                        href="/services"
                                        className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                                      >
                                        Our Services
                                      </Link>
                                    </div>
                                  </li>
                                </ol>
                              </nav>
                            </motion.header>
                          </div>
                        </section>

        {/* Service Offerings Introduction */}
        <section className="container mx-auto px-4 pt-8 sm:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
              Comprehensive PCB Solutions
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-3xl mx-auto">
             
              Equipped with cutting-edge facilities and a highly skilled team, we provide top-tier PCB
assembly and production solutions customized to your exact requirements. Whether it’s a
prototype or high-volume order, we guarantee precision, reliability, and on-time delivery at every
stage.

            </p>
          </motion.div>
        </section>

        <section className="container mx-auto px-4 py-4 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className={`relative overflow-hidden rounded-lg shadow-lg ${
                  service.featured
                    ? "sm:col-span-2 lg:col-span-3 h-[300px] sm:h-[350px] md:h-[400px]"
                    : "h-[250px] sm:h-[300px]"
                }`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Link href={service.href}>
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    layout="fill"
                    objectFit="cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 sm:p-6 text-white transition-all duration-300 hover:from-black/90">
                    <div className="flex items-center mb-2">
                      <div className={`bg-primary p-2 sm:p-3 rounded-full mr-3 ${service.featured ? "sm:p-4" : ""}`}>
                        {service.icon}
                      </div>
                      <h3
                        className={`font-semibold ${
                          service.featured ? "text-lg sm:text-xl md:text-2xl" : "text-base sm:text-lg md:text-xl"
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <p
                      className={`mb-4 opacity-80 ${service.featured ? "text-sm sm:text-base" : "text-xs sm:text-sm"}`}
                    >
                      {service.description}
                    </p>
                    <Button variant="secondary" className="self-start text-sm sm:text-base font-semibold text-white">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                    </Button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="container mx-auto px-4 py-12 sm:py-16">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {whyChooseUs.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center text-center p-6 rounded-lg shadow-md"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </div>
    </PublicLayout>
  )
}

