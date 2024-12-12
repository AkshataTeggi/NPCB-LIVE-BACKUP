'use client'

import { motion } from "framer-motion"
import Image from "next/image"
import { ChevronRight, Home } from "lucide-react"
import Link from "next/link"

// Product data
const products = [
  { id: 1, name: "BIB (BURN IN BOARD)", category: "Burn In Boards", image: "/product/bib.jpg?height=200&width=300", link: '/products/bib' },
  { id: 2, name: "Probe Card", category: "Probe Card", image: "/product/probe-card.jpg?height=200&width=300", link: '/products/probe-card' },
  { id: 3, name: "Back Plane Board", category: "Back Plane Board", image: "/product/back-plane-board.jpg?height=200&width=300", link: '/products/back-plane-board' },
  { id: 4, name: "HDI Board ", category: "HDI Boards", image: "/product/hdi-board.jpg?height=200&width=300", link: '/products/hdi-boards' },
  { id: 5, name: "Flex PCB", category: "Flex PCB Boards", image: "/product/flex-board.png?height=200&width=300", link: '/products/flex-boards' },
  { id: 6, name: "RF & Microwave PCB", category: "RF & Microwave PCB Boards", image: "/product/rf-microwave.jpeg?height=200&width=300", link: '/products/rf-microwave-pcb-boards' },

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
              <h1 className="text-4xl md:text-3xl font-bold py-2">
                Our Products
              </h1>
              <p className="text-sm md:text-md max-w-md mx-auto">
                Explore our cutting-edge PCB products for various applications in electronics manufacturing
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
            </nav>
          </motion.header>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mt-8">
          {products.map((product) => (
            <Link href={product.link} key={product.id}>
              <div className="bg-card text-card-foreground rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h2 className="font-semibold text-lg mb-2">{product.name}</h2>
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}