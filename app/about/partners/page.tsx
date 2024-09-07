"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  ChevronRight,
  Home,
  Globe,
  Layout,
  Package,
  Truck,
} from "lucide-react"
import Image from "next/image"

const partners: any[] = [
  {
    name: "Mouser Corporation",
    description: "Authorised Distributor of All the World Leaders in Electronic Components. Semiconductor & Components for Design Engineers.",
    logoUrl: "/partner/mouser.png?height=100&width=200",
    testimonial: {
      text: "Our partnership with this PCB manufacturer has been instrumental in delivering high-quality products to our clients. Their attention to detail and commitment to innovation align perfectly with our values.",
      author: "Jane Doe",
      position: "CTO, Mouser Corporation",
    },
  },
  {
    name: "Mouser Corporation",
    description: "Authorised Distributor of All the World Leaders in Electronic Components. Semiconductor & Components for Design Engineers.",
    logoUrl: "/partner/mouser.png?height=100&width=200",
    testimonial: {
      text: "Our partnership with this PCB manufacturer has been instrumental in delivering high-quality products to our clients. Their attention to detail and commitment to innovation align perfectly with our values.",
      author: "Jane Doe",
      position: "CTO, Mouser Corporation",
    },
  },
  {
    name: "Mouser Corporation",
    description: "Authorised Distributor of All the World Leaders in Electronic Components. Semiconductor & Components for Design Engineers.",
    logoUrl: "/partner/mouser.png?height=100&width=200",
    testimonial: {
      text: "Our partnership with this PCB manufacturer has been instrumental in delivering high-quality products to our clients. Their attention to detail and commitment to innovation align perfectly with our values.",
      author: "Jane Doe",
      position: "CTO, Mouser Corporation",
    },
  },
]

export default function Component() {
  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image
          src="/about/banner.jpg"
          alt="PCB Manufacturing"
          layout="fill"
          objectFit="cover"
          quality={100}
        />
        <div className="absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2">
              <h1 className="text-xl md:text-3xl font-bold py-2">
                Our Trusted Partners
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
                      href="/about"
                      className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                    >
                      About
                    </a>
                  </div>
                </li>
                <li aria-current="page">
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">
                      Partners
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <div className="container gap-4 sm:gap-6 py-16 md:gap-8">
        {/* FlashlineEMS Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <Card className="overflow-hidden">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">FlashlineEMS</h2>
                  <p className="text-lg font-semibold text-primary mb-2">
                    Premier PCB Fabrication and Prototype Services
                  </p>
                </div>
                <Button variant="outline" className="mt-4 md:mt-0">
                  <Globe className="mr-2 h-4 w-4" /> Global Customer Base
                </Button>
              </div>
              <p className="text-gray-600 mb-6">
                Flashline EMS is a premier producer and supplier of bespoke PCB fabrication and prototype services. With our diverse team of professionals and extensive experience, we provide comprehensive PCB assembly and layout services to a global customer base. Our full-service PCB fabrication guarantees everything from product layout to production, warehousing, and shipping, resulting in a high customer retention rate.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2 flex items-center">
                    <Layout className="mr-2 h-5 w-5 text-primary" />
                    Expert PCB Design
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Our expert CAM engineers deliver PCB and electromechanical designs that meet the toughest industry standards.
                  </p>
                 
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 flex items-center">
                    <Package className="mr-2 h-5 w-5 text-primary" />
                    Advanced Fabrication
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Up to 60 layer HDI board and expert in Rigid-flex PCBs. We handle both production and prototype orders offshore or within the USA.
                  </p>
                 
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 flex items-center">
                    <Truck className="mr-2 h-5 w-5 text-primary" />
                    Full-Service Solutions
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    From PCB assembly to warehousing and shipping, we offer end-to-end solutions with rigorous quality checks and quick turnaround times.
                  </p>
               
                </div>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2">Why Choose FlashlineEMS?</h4>
                <ul className="list-disc list-inside text-sm text-gray-600">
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

        {/* Existing Partner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <img
                      src={partner.logoUrl}
                      alt={`${partner.name} logo`}
                      className="w-24 h-auto"
                    />
                    <ChevronRight className="text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold mb-2">{partner.name}</h2>
                  <p className="text-sm text-gray-600 mb-4">
                    {partner.description}
                  </p>
                  <blockquote className="text-sm italic text-gray-700 border-l-4 border-primary pl-4 py-2 mb-4">
                    &quot;{partner.testimonial.text}&quot;
                  </blockquote>
                  <div className="text-right">
                    <p className="font-semibold text-sm">
                      {partner.testimonial.author}
                    </p>
                    <p className="text-xs text-gray-600">
                      {partner.testimonial.position}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}