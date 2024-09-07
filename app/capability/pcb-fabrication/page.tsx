'use client'

import { motion } from "framer-motion"
import { ChevronRight, Home } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"

const fabricationCapabilities = [
  {
    category: "Blind and Buried Vias",
    capabilities: [
      { name: "Structure", production: "3+n+3 (9+N+9 MAX)", advanced: "10+N+10" },
      { name: "Layer Count", production: "2~42L", advanced: "50L" },
      { name: "Min. Board thickness", production: "0.005\" (+/-10%)", advanced: "0.005\" (+/-10%)" },
      { name: "Max. Board thickness", production: "0.250\" (+/-10%)", advanced: "0.280\" (+/-8%)" },
      { name: "BGA Pitch", production: "10mils (0.25mm)", advanced: "7mils (0.175mm)" },
      { name: "Min.BGA pad/space", production: "7mils/3mils", advanced: "5mils/2mils" },
    ]
  },
  {
    category: "Flex and Rigid-Flex PCBs",
    capabilities: [
      { name: "Max. Finish Board Size", production: "16\"X20\"", advanced: "18\"X26\"" },
      { name: "min. Finish Board Size", production: "0.2\"x0.2\"", advanced: "0.15\"*0.15\"" },
      { name: "Max. Board Thickness", production: "0.250\"(+/-10%)", advanced: "0.280\"(+/-8%)" },
      { name: "Min. Board Thickness", production: "0.016\"(+/-10%) For 4L", advanced: "0.016\"(+/-10%) For 4L" },
      { name: "Layer Count", production: "4~42L", advanced: "50L" },
      { name: "Layer to Layer Registration", production: "+/-4mils", advanced: "+/-3mils" },
    ]
  },
  {
    category: "Single and Double Sided Aluminium PCBs",
    capabilities: [
      { name: "Max. Finish Board Size", production: "19\"X24\"", advanced: "18\"X26\"" },
      { name: "min. Finish Board Size", production: "0.2\"x0.2\"", advanced: "0.15\"*0.15\"" },
      { name: "Max. Board Thickness", production: "0.260\"(+/-10%)", advanced: "0.280\"(+/-8%)" },
      { name: "Min. Board Thickness", production: "0.007\"(+/-10%) For 4L", advanced: "0.005\"(+/-10%) For 4L" },
      { name: "Layer Count", production: "50L", advanced: "60L" },
      { name: "Layer to Layer Registration", production: "+/-4mils", advanced: "+/-2mils" },
    ]
  }
]

export default function Component() {
  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image
          src="/placeholder.svg?height=300&width=1200"
          alt="PCB Fabrication"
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
                PCB Fabrication Capabilities
              </h1>
              <p className="text-sm md:text-md max-w-md mx-auto">
                Advanced PCB manufacturing capabilities for your complex designs
              </p>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <a
                    href="/"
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
                      href="/capabilities"
                      className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                    >
                      Capabilities
                    </a>
                  </div>
                </li>
                <li aria-current="page">
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">
                      PCB Fabrication
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <p className="text-lg text-muted-foreground">
            PCB fabrication capabilities have advanced over the years, enabling the production of smaller, more complex, and high-performance boards. These advancements include the ability to create boards with higher layer counts, finer trace widths and spacing, controlled impedance for signal integrity, and various surface finishes to meet specific application requirements.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">PCB Fabrication Capabilities</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue={fabricationCapabilities[0].category}>
                <TabsList className="grid w-full grid-cols-1 md:grid-cols-3">
                  {fabricationCapabilities.map((category, index) => (
                    <TabsTrigger key={index} value={category.category}>
                      {category.category}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {fabricationCapabilities.map((category, index) => (
                  <TabsContent key={index} value={category.category}>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[300px]">Capability</TableHead>
                          <TableHead>Production</TableHead>
                          <TableHead>Advanced</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {category.capabilities.map((capability, capIndex) => (
                          <TableRow key={capIndex}>
                            <TableCell className="font-medium">{capability.name}</TableCell>
                            <TableCell>{capability.production}</TableCell>
                            <TableCell>{capability.advanced}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}