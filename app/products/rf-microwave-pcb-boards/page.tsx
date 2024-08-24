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
          src="/product/rf-microwave-banner.jpg"
          alt="RF & Microwave PCB Boards"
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
                RF & MICROWAVE PCB BOARDS
              </h1>
              <p className="text-sm md:text-md max-w-md mx-auto">
                High-frequency circuit solutions for advanced communication systems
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
                      RF & Microwave PCB Boards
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
          <h1 className="text-4xl font-bold mb-4">RF & MICROWAVE PCB BOARDS</h1>
          <p className="text-lg mb-6">
            High-frequency circuit solutions for advanced communication systems
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <Card>
              <CardContent className="p-6">
                <img
                  src="/product/rf-microwave-pcb.jpg?height=400&width=600"
                  alt="RF & Microwave PCB Board"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </CardContent>
            </Card>
          </div>
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Product Highlights</CardTitle>
                <CardDescription>Key features of our RF & Microwave PCB Boards</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {[
                    "Optimized for high-frequency applications",
                    "Low signal loss and high isolation",
                    "Precise impedance control",
                    "Advanced materials for superior performance",
                    "Excellent thermal management",
                    "Compatibility with various RF components",
                    "Custom designs for specific frequency ranges",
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
                  RF & Microwave PCB Boards are specialized printed circuit boards designed to handle high-frequency signals with minimal loss and interference. These boards are crucial components in advanced communication systems, radar equipment, and other high-frequency applications. Our RF & Microwave PCBs are engineered using premium materials and advanced manufacturing techniques to ensure optimal performance in demanding high-frequency environments.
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
                      <TableCell>Frequency Range</TableCell>
                      <TableCell>Up to 77 GHz</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Substrate Materials</TableCell>
                      <TableCell>Rogers, Taconic, Arlon, PTFE, Ceramic</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Dielectric Constant (Dk)</TableCell>
                      <TableCell>2.2 to 10.2</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Dissipation Factor (Df)</TableCell>
                      <TableCell>As low as 0.0009</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Copper Thickness</TableCell>
                      <TableCell>0.5oz to 2oz (18μm to 70μm)</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Minimum Line Width/Spacing</TableCell>
                      <TableCell>3/3 mil (75/75 μm)</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Impedance Control</TableCell>
                      <TableCell>±5% or better</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Surface Finish</TableCell>
                      <TableCell>ENIG, Immersion Tin, Hard Gold</TableCell>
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
                    "5G and wireless communication systems",
                    "Satellite communications",
                    "Radar systems",
                    "Aerospace and defense electronics",
                    "Medical imaging equipment",
                    "Test and measurement instruments",
                    "IoT devices with RF capabilities",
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