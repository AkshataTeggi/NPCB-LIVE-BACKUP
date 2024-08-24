'use client'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import { ChevronRight, CheckCircle, Home } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Component() {
  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image
          src="/product/hdi-banner.jpg"
          alt="High Density Interconnect (HDI) Boards"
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
                HIGH DENSITY INTERCONNECT (HDI) BOARDS
              </h1>
              <p className="text-sm md:text-md max-w-md mx-auto">
                Advanced PCB technology for compact, high-performance electronics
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
                      href="#"
                      className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                    >
                      Products
                    </a>
                  </div>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <a
                      href="#"
                      className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                    >
                      HDI Boards
                    </a>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <div className="container py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div>
          <h1 className="text-4xl font-bold mb-4">HIGH DENSITY INTERCONNECT (HDI) BOARDS</h1>
          <p className="text-lg mb-6">
            Advanced PCB technology for compact, high-performance electronics
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <Card>
              <CardContent className="p-6">
                <img
                  src="/product/hdi-board.jpg?height=400&width=600"
                  alt="High Density Interconnect (HDI) Board"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </CardContent>
            </Card>
          </div>
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Product Highlights</CardTitle>
                <CardDescription>Key features of our HDI Boards</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {[
                    "Higher circuitry density per unit area",
                    "Finer lines and spaces (≤ 3 mil)",
                    "Smaller vias and capture pads",
                    "High-speed signal integrity",
                    "Reduced board size and weight",
                    "Improved electrical performance",
                    "Enhanced thermal management",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <div className="mt-6">
              <Link href="/request">
                <Button className="w-full">Request a Quote</Button>
              </Link>
            </div>
          </div>
        </div>

        <Tabs defaultValue="overview" className="mt-12">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <p className="text-lg leading-relaxed">
                  High Density Interconnect (HDI) boards represent the cutting edge of PCB technology. These boards utilize advanced manufacturing techniques to create denser, more compact circuits with improved performance. HDI technology allows for smaller vias, finer lines and spaces, and more layers in a thinner overall board profile. This results in superior electrical performance, reduced signal loss, and improved thermal management, making HDI boards ideal for modern, high-performance electronic devices where space is at a premium.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="specifications" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Parameter</TableHead>
                      <TableHead>Specification</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Layer Count</TableCell>
                      <TableCell>Up to 42+ layers</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Line Width/Spacing</TableCell>
                      <TableCell>Down to 2/2 mil (50/50 μm)</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Minimum Via Diameter</TableCell>
                      <TableCell>3 mil (75 μm)</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Aspect Ratio</TableCell>
                      <TableCell>Up to 16:1</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Board Thickness</TableCell>
                      <TableCell>0.4mm to 3.2mm</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Surface Finish</TableCell>
                      <TableCell>ENIG, Immersion Tin, OSP, Hard Gold</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Copper Weight</TableCell>
                      <TableCell>0.5oz to 2oz (18μm to 70μm)</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="applications" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-4">Applications</h3>
                <ul className="space-y-2">
                  {[
                    "Smartphones and tablets",
                    "Wearable technology",
                    "High-performance computing",
                    "Aerospace and defense electronics",
                    "Medical devices",
                    "Automotive electronics",
                    "Internet of Things (IoT) devices",
                  ].map((application, index) => (
                    <li key={index} className="flex items-center">
                      <ChevronRight className="h-5 w-5 text-blue-500 mr-2" />
                      <span>{application}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}