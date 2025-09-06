
"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight, Home, Globe, Layout, Package, Truck } from "lucide-react"
import Image from "next/image"
import PublicLayout from "@/components/layout/PublicLayout"

export default function Component() {
  return (
    <PublicLayout>
      <div className="min-h-screen mt-12 sm:mt-16 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
     


          <section className="relative h-[300px] md:h-[450px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
                                  {/* Background Image */}
                                  <Image
                                   src="/about/about-partners.jpeg"
                                    alt="PCB Manufacturing"
                                    fill
                                    className="object-cover"
                                    priority
                                    quality={100}
                                  />
                        
                                  {/* Overlay */}
                                   <div className="absolute inset-0 bg-black bg-opacity-70" />
                        
                                  {/* Content */}
                                  <motion.header
                                    className="container relative z-10 text-primary-foreground px-4 py-4 md:py-8"
                                    initial={{ opacity: 0, y: -50 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                  >
                                    <div className="flex flex-col items-center justify-center text-center px-4 md:px-6">
                                      <h1 className="text-2xl md:text-5xl font-bold mt-10 md:mt-10 mb-2">
                                          Our Trusted Partners
                                      </h1>
                                      <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed mt-2">
                                        We collaborate with industry leaders to deliver cutting-edge PCB solutions and drive innovation in
                  electronics manufacturing.
                                      </p>
                                    </div>
                                  </motion.header>
                                </section>
                        
                                {/* BREADCRUMB - OUTSIDE HERO SECTION & INSIDE CONTAINER */}
                                <nav className="w-full bg-white py-3">
                                  <div className="container  md:px-8 text-gray-700 mt-1 md:mt-5">
                                    <ol className="inline-flex items-center space-x-1 md:space-x-3">
                                      <li className="inline-flex items-center">
                                        <a
                                          href="/"
                                          className="inline-flex items-center text-sm font-medium hover:text-primary"
                                        >
                                          <Home className="w-4 h-4 mr-1" />
                                          Home
                                        </a>
                                      </li>
                                      <li>
                                        <div className="flex items-center">
                                          <ChevronRight className="w-4 h-4 text-gray-500" />
                                          <a
                                             href="/about"
                                            className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                                          >
                                              About
                                          </a>
                                        </div>
                                      </li>
                                      <li>
                                        <div className="flex items-center">
                                          <ChevronRight className="w-4 h-4 text-gray-500" />
                                          <a
                                          href="/about/partners"
                                            className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                                          >
                                           Our Partners
                                          </a>
                                        </div>
                                      </li>
                                    </ol>
                                  </div>
                                </nav>

        <div className="container gap-4 sm:gap-6 py-8 sm:py-16 md:gap-8 px-4 sm:px-6">
          {/* FlashlineEMS Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 sm:mb-16"
          >
            <Card className="overflow-hidden">
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <Image
                      src="/partner/logo-flashline.png?height=100&width=300"
                      alt="FlashlineEMS Logo"
                      width={150}
                      height={60}
                      className="rounded-full"
                    />
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-primary mb-2">
                        Premier PCB Fabrication and Prototype Services
                      </p>
                    </div>
                  </div>
                  {/* <Button
                    variant="outline"
                    className="mt-4 sm:mt-0 text-xs sm:text-sm cursor-default bg-gray-200 hover:border-gray-200"
                  >
                    <Globe className="mr-2 h-3 w-3 sm:h-4 sm:w-4 " /> Global Customer Base
                  </Button> */}
                </div>
                <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
                  Flashline EMS is a premier producer and supplier of bespoke PCB fabrication and prototype services.
                  With a diverse team of professionals and extensive experience, we provide comprehensive PCB assembly
                  and layout services to a global customer base. Our full-service PCB fabrication encompasses everything
                  from product layout to production, warehousing, and shipping, resulting in a high customer retention
                  rate.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 flex items-center">
                      <Layout className="mr-2 h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                      Expert PCB Design
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 mb-4">
                      Flashline EMS is a one-stop solution for all electronic product development and manufacturing
                      needs. Our engineers deliver PCB and electromechanical designs that meet the most stringent
                      industry standards.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 flex items-center">
                      <Package className="mr-2 h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                      Advanced Fabrication
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 mb-4">
                      We specialize in up to 60-layer HDI boards and Rigid-flex PCBs. Whether for production or
                      prototype orders, we manage projects efficiently both offshore and within the USA.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 flex items-center">
                      <Truck className="mr-2 h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                      Full-Service Solutions
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 mb-4">
                      From PCB assembly to warehousing and shipping, we offer end-to-end solutions backed by rigorous
                      quality checks and quick turnaround times.
                    </p>
                  </div>
                </div>
                <div className="bg-gray-100 p-4 sm:p-6 rounded-lg">
                  <h4 className="text-lg sm:text-xl font-semibold mb-2">Why Choose FlashlineEMS?</h4>
                  <ul className="list-disc list-inside text-sm sm:text-base text-gray-600">
                    <li>Diverse team of professionals with extensive experience</li>
                    <li>Comprehensive PCB assembly and layout services</li>
                    <li>Guaranteed full-service PCB fabrication</li>
                    <li>High customer retention rate</li>
                    <li>Advanced PCB fabrication processes</li>
                    <li>Global customer base</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </PublicLayout>
  )
}

