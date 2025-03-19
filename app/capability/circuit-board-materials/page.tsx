

"use client"
import React from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { ChevronRight, Home } from "lucide-react"
import PublicLayout from "@/components/layout/PublicLayout"

type Specification = {
  name: string
  standard: string
  advanced: string
}

type Category = {
  name: string
  description: string
  specifications: Specification[]
}

const materials = [
  { type: "FR4/FR4 HIGH TG", partners: "ISOLA, TAIWAIN, VENTEC,", products: "IT180,185HR,370HR,VT42,VT47" },
  { type: "Special FR4", partners: "ISOLA", products: "IS410, FR408HR" },
  { type: "RF/ HIGH FREQUENCY MATERIAL", partners: "ROGER", products: "RO4003, RO4350, RO4360, RO4835" },
  {
    type: "PTFE/ HIGH FREQUENCY/ CERAMIC BASE",
    partners: "ROGER",
    products: "RO3003, RO3006, RO3010, RO3210, RO5880, RO6002, RO6006, RO3010, RO6035",
  },
  { type: "POLYIMIDE", partners: "ISOLA, ARLON", products: "G200, 85N" },
  { type: "NELCO", partners: "NELCO", products: "N4000, N4350, N5000" },
  { type: "BLACK FR4", partners: "VENTEC", products: "VT42-B" },
  { type: "MEGTRON", partners: "PANASONIC", products: "MEG6" },
  { type: "FLEX CORE", partners: "DUPOINT, APEXYL", products: "AP SERIES" },
  { type: "FLEX ADHESIVE", partners: "DUPOINT, APEXYL", products: "LF/FR SERIES" },
  { type: "FLEX COVERLAY", partners: "DUPOINT, APEXYL", products: "LF/FR SERIES" },
]

export default function Component() {
  return (<PublicLayout>
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[40vh] sm:h-[45vh] md:h-[50vh]  bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
        <div className="absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-4 sm:py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
              <div className="container mx-auto text-center py-2">
            <h1 className="text-xl md:text-3xl font-bold py-2 sm:mt-20 mt-16 ">
            Circuit Board Materials
            </h1>
            
            <p className="text-xs sm:text-sm md:text-base lg:text-lg max-w-md sm:max-w-lg md:max-w-2xl mx-auto">
            Explore our extensive range of high-quality circuit board materials designed for optimal performance
            across various applications and industries.
                </p>
          </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-2 sm:mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 sm:space-x-3 ml-10 mt-8 md:ml-[550px]">
                <li className="inline-flex items-center">
                  <a
                    href="/"
                    className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                  >
                    <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Home
                  </a>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    <a href="/capability" className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2">
                      Capabilities
                    </a>
                  </div>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    <a href="/capability/circuit-board-materials" className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2">
                      Circuit Board 
                    </a>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <div>
        <div className="container mx-auto py-4">
          <section className="py-6 sm:py-12" id="circuitBoardMaterials">
            <div className="container mx-auto px-4">
              <p className="text-xs sm:text-sm mb-4 sm:mb-8 text-justify">
                <strong>
                  Material selection and integration is an essential facet of Printed Circuit Board fabrication. With
                  our extensive expertise with standard & advanced material types and related combinations, we offer a
                  cost-effective solution for almost any design requirement. From high signal integrity to superior
                  dimensional stability, trust Network PCB to make the optimal recommendation for every packaging
                  requirement.
                </strong>
              </p>
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <Table className="w-full">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-1/3 text-xs sm:text-sm">Material Type</TableHead>
                      <TableHead className="w-1/3 text-xs sm:text-sm">Partners</TableHead>
                      <TableHead className="w-1/3 text-xs sm:text-sm">Typical Products</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {materials.map((material, index) => (
                      <TableRow key={index}>
                        <TableCell className="text-xs sm:text-sm">{material.type}</TableCell>
                        <TableCell className="text-xs sm:text-sm">{material.partners}</TableCell>
                        <TableCell className="text-xs sm:text-sm">{material.products}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div></PublicLayout>
  )
}

