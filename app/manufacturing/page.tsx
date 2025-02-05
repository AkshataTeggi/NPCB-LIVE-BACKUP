


"use client"
import React from "react"
import { Home, ChevronRight } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"
import PCBProcess from "@/components/manufacturing-process/PCBProcess"
import PublicLayout from "@/components/layout/PublicLayout"

export default function Component() {
  return (<PublicLayout>
    <div>
      <div className="min-h-screen mt-20 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
        <section className="relative h-[30vh] sm:h-[35vh] md:h-[40vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
          <div className="absolute inset-0 bg-primary/70">
            <motion.header
              className="container text-primary-foreground py-4 sm:py-6 md:py-8 px-4"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mt-10 sm:mt-10 md:mt-20">
                  Production Walkthrough
                </h1>
                <p className="text-sm md:text-md max-w-md mx-auto">
                  We collaborate with industry leaders to deliver cutting-edge PCB
                  solutions and drive innovation in electronics manufacturing.
                </p>
              </div>
              {/* Breadcrumb */}
              <nav className="flex mt-4 sm:mt-6 md:mt-8" aria-label="Breadcrumb">
                <ol className="inline-flex items-center space-x-1 md:space-x-3 ml-10 mt-10">
                  <li className="inline-flex items-center">
                    <a
                      href="#"
                      className="inline-flex items-center text-xs sm:text-sm md:text-base font-medium text-white hover:text-gray-200"
                    >
                      <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                      Home
                    </a>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      <span className="ml-1 text-xs sm:text-sm md:text-base font-medium text-white md:ml-2">
                        Manufacturing
                      </span>
                    </div>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      <span className="ml-1 text-xs sm:text-sm md:text-base font-medium text-white md:ml-2">
                        Production Walkthrough
                      </span>
                    </div>
                  </li>
                </ol>
              </nav>
            </motion.header>
          </div>
        </section>
        <PCBProcess />
      </div>
    </div></PublicLayout>
  )
}

