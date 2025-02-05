


"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ChevronRight, Home } from "lucide-react"
import Link from "next/link"
import PublicLayout from "@/components/layout/PublicLayout"

// Product data
const products = [
  {
    id: 1,
    name: "BIB (BURN IN BOARD)",
    category: "Burn In Boards",
    image: "/product/bib.jpg?height=200&width=300",
    link: "/products/bib",
  },
  {
    id: 2,
    name: "Probe Card",
    category: "Probe Card",
    image: "/product/probe-card.jpg?height=200&width=300",
    link: "/products/probe-card",
  },
  {
    id: 3,
    name: "Back Plane Board",
    category: "Back Plane Board",
    image: "/product/back-plane-board.jpg?height=200&width=300",
    link: "/products/back-plane-board",
  },
  {
    id: 4,
    name: "HDI Board ",
    category: "HDI Boards",
    image: "/product/hdi-board.jpg?height=200&width=300",
    link: "/products/hdi-boards",
  },
  {
    id: 5,
    name: "Flex PCB",
    category: "Flex PCB Boards",
    image: "/product/flex-board.png?height=200&width=300",
    link: "/products/flex-boards",
  },
  {
    id: 6,
    name: "RF & Microwave PCB",
    category: "RF & Microwave PCB Boards",
    image: "/product/rf-microwave.jpeg?height=200&width=300",
    link: "/products/rf-microwave-pcb-boards",
  },
]

export default function Component() {
  return (
    <div className="min-h-screen mt-16 bg-gradient-to-r from-green-50 to-yellow-50">
  return (<PublicLayout>
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[30vh] sm:h-[35vh] md:h-[40vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
        <div className="absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2 mt-8">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 md:mt-14">Our Products</h1>
              <p className="text-xs sm:text-sm md:text-base max-w-md mx-auto">
                Explore our cutting-edge PCB products for various applications in electronics manufacturing
              </p>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-2 sm:mt-3 md:mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-10">
                <li className="inline-flex items-center">
                  <a
                    href="#"
                    className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                  >
                    <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Home
                  </a>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    <a href="#" className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2">
                      Products
                    </a>
                  </div>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    <a href="#" className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2">
                      our products
                    </a>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8 sm:py-12 md:py-16 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mt-4 sm:mt-6 md:mt-8">
          {products.map((product) => (
            <Link href={product.link} key={product.id}>
              <div className="bg-card text-card-foreground rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-40 sm:h-44 md:h-48">
                  <Image src={product.image || "/placeholder.svg"} alt={product.name} layout="fill" objectFit="cover" />
                </div>
                <div className="p-3 sm:p-4">
                  <h2 className="font-semibold text-sm sm:text-base md:text-lg mb-1 sm:mb-2">{product.name}</h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">{product.category}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div></PublicLayout>
    </div>
  )
}

