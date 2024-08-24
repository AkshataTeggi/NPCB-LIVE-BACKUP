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
          src="/product/probe-card-banner.jpg"
          alt="PCB Probe Card"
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
                PCB PROBE CARD
              </h1>
              <p className="text-sm md:text-md max-w-md mx-auto">
                High-performance interface for semiconductor wafer testing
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
                      PCB Probe Card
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
          <h1 className="text-4xl font-bold mb-4">PCB PROBE CARD</h1>
          <p className="text-lg mb-6">
            High-performance interface for semiconductor wafer testing
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <Card>
              <CardContent className="p-6">
                <img
                  src="/product/probe-card.jpg?height=400&width=600"
                  alt="PCB Probe Card"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </CardContent>
            </Card>
          </div>
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Product Highlights</CardTitle>
                <CardDescription>Key features of our PCB Probe Card</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {[
                    "Interface for Logic device FT testing",
                    "Interface for Mixed Signal device FT testing",
                    "Interface for RF IC FT testing",
                    "Interface for other device FT testing",
                    "High-performance electrical path",
                    "Customizable for specific requirements",
                    "Available in epoxy and blade types",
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
                  Our PCB Probe Cards are designed to provide an electrical path between the test system and the circuits on the wafer, enabling testing and validation at the wafer level before dicing and packaging. We offer a range of high-performance probe cards to help lower production costs and improve productivity, including both standard and custom designs for special applications.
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
                      <TableHead>mm</TableHead>
                      <TableHead>inches</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Layer Count</TableCell>
                      <TableCell>14 to 52</TableCell>
                      <TableCell>0.55 to 2.05</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Base Materials</TableCell>
                      <TableCell colSpan={2}>FR-4, FR-4 High Tg</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Thickness Range</TableCell>
                      <TableCell>4.8 to 6.5</TableCell>
                      <TableCell>0.19 to 0.26</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Conductor Width</TableCell>
                      <TableCell>≥ 0.075</TableCell>
                      <TableCell>≥ 0.003</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Conductor Space</TableCell>
                      <TableCell>0.1</TableCell>
                      <TableCell>0.004</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Hole Diameter</TableCell>
                      <TableCell>ø 0.30</TableCell>
                      <TableCell>ø 0.012</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Surface Treatment</TableCell>
                      <TableCell>1.3 μm</TableCell>
                      <TableCell>50 μm</TableCell>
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
                    "Multiple die testing",
                    "Memory device testing",
                    "Radio frequency testing",
                    "Logic device testing",
                    "High voltage device testing",
                    "Mixed signal device testing",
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