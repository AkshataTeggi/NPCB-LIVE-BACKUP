
"use client"
import PublicLayout from "@/components/layout/PublicLayout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import { ChevronRight, CheckCircle, Home } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Component() {
  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-green-50 to-yellow-50">
  return (<PublicLayout>
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[35vh] sm:h-[50vh] md:h-[35vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
        <div className="absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mt-20">
                HIGH DENSITY INTERCONNECT (HDI) BOARDS
              </h1>
              <p className="text-xs sm:text-sm md:text-base max-w-md mx-auto">
                Advanced PCB technology for compact, high-performance electronics
              </p>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-2 sm:mt-3 md:mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center text-xs md:space-x-3 ml-10">
                <li className="inline-flex items-center sm:ml-10">
                  <Link
                    href="#"
                    className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Home
                  </Link>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <Link href="#" className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2">
                      Products
                    </Link>
                  </div>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <span className="ml-1 text-sm font-medium text-gray-200 md:ml-2">
                      HDI BOARDS
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <div className="container py-8 sm:py-12 md:py-16 bg-gradient-to-b from-green-50 to-yellow-50">
        <div className="items-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">
            HIGH DENSITY INTERCONNECT (HDI) BOARDS
          </h1>
          <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6">
            Advanced PCB technology for compact, high-performance electronics
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-start">
          <div>
            <Card>
              <CardContent className="p-4 sm:p-5 md:p-6 bg-gradient-to-b from-green-50 to-yellow-50">
                <img
                  src="/product/probe-card.jpg?height=400&width=600"
                  alt="HIGH DENSITY INTERCONNECT (HDI) BOARDS"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </CardContent>
            </Card>
          </div>
          <div>
            <Card className="bg-gradient-to-b from-green-50 to-yellow-50">
              <CardHeader>
                <CardTitle>Product Highlights</CardTitle>
                <CardDescription>Key features of our HIGH DENSITY INTERCONNECT (HDI) BOARDS</CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-5 md:p-6 bg-gradient-to-b from-green-50 to-yellow-50">
                <ul className="space-y-1 sm:space-y-2">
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
                      <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-2" />
                      <span className="text-xs sm:text-sm md:text-base">{feature}</span>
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

        <Tabs defaultValue="overview" className="mt-8 sm:mt-10 md:mt-12">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview" className="text-xs sm:text-sm md:text-base">
              Overview
            </TabsTrigger>
            <TabsTrigger value="specifications" className="text-xs sm:text-sm md:text-base">
              Specifications
            </TabsTrigger>
            <TabsTrigger value="applications" className="text-xs sm:text-sm md:text-base">
              Applications
            </TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="mt-6">
            <Card>
              <CardContent className="p-4 sm:p-5 md:p-6 bg-gradient-to-b from-green-50 to-yellow-50">
                <p className="text-sm md:text-lg leading-relaxed">
                  Our HIGH DENSITY INTERCONNECT (HDI) BOARDS are designed to provide high-performance interconnect
                  solutions for complex systems. They are customizable to meet specific system requirements and offer
                  features such as high-speed signal integrity, optimized power distribution, and EMI/EMC compliance.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="specifications" className="mt-6 ">
            <Card>
              <CardContent className="p-4 sm:p-5 md:p-6 bg-gradient-to-b from-green-50 to-yellow-50">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-xs sm:text-sm md:text-base">Parameter</TableHead>
                      <TableHead className="text-xs sm:text-sm md:text-base">Specification</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-xs sm:text-sm md:text-base">Layer Count</TableCell>
                      <TableCell className="text-xs sm:text-sm md:text-base">Up to 42+ layers</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="text-xs sm:text-sm md:text-base">Base Materials</TableCell>
                      <TableCell className="text-xs sm:text-sm md:text-base">
                        Various, including high Tg materials
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="text-xs sm:text-sm md:text-base">Thickness Range</TableCell>
                      <TableCell className="text-xs sm:text-sm md:text-base">
                        Variable, depending on layer count and materials
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="text-xs sm:text-sm md:text-base">Conductor Width/Spacing</TableCell>
                      <TableCell className="text-xs sm:text-sm md:text-base">
                        Customizable to meet design requirements
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="text-xs sm:text-sm md:text-base">Surface Finish</TableCell>
                      <TableCell className="text-xs sm:text-sm md:text-base">Various options available</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="applications" className="mt-6">
            <Card>
              <CardContent className="p-4 sm:p-5 md:p-6 bg-gradient-to-b from-green-50 to-yellow-50">
                <h3 className="text-2xl font-semibold mb-4">Applications</h3>
                <ul className="space-y-1 sm:space-y-2">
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
                      <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 mr-2" />
                      <span className="text-xs sm:text-sm md:text-base">{application}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div></PublicLayout>
    </div>
  )
}

