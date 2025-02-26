
// "use client"
// import PublicLayout from "@/components/layout/PublicLayout"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { motion } from "framer-motion"
// import { ChevronRight, CheckCircle, Home } from "lucide-react"
// import Image from "next/image"
// import Link from "next/link"
// export default function Component() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[40vh] md:h-[50vh] lg:h-[60vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image
//             src="/product/bib.jpg"
//             alt="BIB (BURN IN BOARD)"
//             width={600}
//             height={400}
//             className="w-full h-auto rounded-lg shadow-lg"
//           />

//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 lg:py-10 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-sm sm:text-2xl md:text-3xl lg:text-3xl xl:text-5xl font-bold py-2 mt-24 sm:mt-20 md:mt-24">
//                   RF & MICROWAVE PCB BOARDS
//                 </h1>
//                 <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl max-w-md mx-auto lg:mt-2">
//                   High-frequency circuit solutions for advanced communication systems
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex mt-2 md:mt-4" aria-label="Breadcrumb ">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-3 ml-2 md:mt-10 ">
//                   <li className="inline-flex items-center">
//                     <Link
//                       href="/"
//                       className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
//                     >
//                       <Home className="w-4 h-4 mr-2" />
//                       Home
//                     </Link>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-4 h-4 text-white" />
//                       <Link
//                         href="/products"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Products
//                       </Link>
//                     </div>
//                   </li>
//                   <li>
//                   <div className="flex items-center">
//                       <ChevronRight className="w-4 h-4 text-white" />
//                       <Link
//                         href="/products/rf-microwave-pcb-boards"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         RF & Microwave PCB
//                       </Link>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         <div className="container px-4 py-8 sm:py-12 md:py-16 lg:py-20">
//           <div>
//             <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-5">
//               RF & MICROWAVE PCB BOARDS
//             </h1>
//             <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-4 sm:mb-5 md:mb-6 lg:mb-8">
//               High-frequency circuit solutions for advanced communication systems
//             </p>
//           </div>
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-10 items-start">
//             <div>
//               <Card>
//                 <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
//                   <Image
//                     src="/product/bib.jpg"
//                     height="400"
//                     width="600"
//                     alt="BIB (BURN IN BOARD)"
//                     className="w-full h-auto rounded-lg shadow-lg"
//                   />
//                 </CardContent>
//               </Card>
//             </div>
//             <div>
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Product Highlights</CardTitle>
//                   <CardDescription>Key features of our BIB</CardDescription>
//                 </CardHeader>
//                 <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
//                   <ul className="space-y-1 sm:space-y-2 md:space-y-3">
//                     {[
//                       "Withstands high temperatures during tests",
//                       "Compliant with high-temperature requirements",
//                       "Customizable for various test conditions",
//                       "Quick turnaround for both Universal and Custom designs",
//                       "Customizable for various test conditions",
//                       "Quick turnaround for both Universal and Custom designs",
//                       "Peak temperature ranges from 125°C to 250°C",
//                     ].map((feature, index) => (
//                       <li key={index} className="flex items-center">
//                         <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-green-500 mr-2" />
//                         <span className="text-xs sm:text-sm md:text-base lg:text-lg">{feature}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </CardContent>
//               </Card>
//               <div className="mt-6">
//                 <Link href="/request">
//                   <Button className="w-full">Request a Quote</Button>
//                 </Link>
//               </div>
//             </div>
//           </div>

//           <Tabs defaultValue="overview" className="mt-8 sm:mt-10 md:mt-12 lg:mt-16">
//             <TabsList className="grid w-full grid-cols-3">
//               <TabsTrigger value="overview" className="text-xs sm:text-sm md:text-base lg:text-lg">
//                 Overview
//               </TabsTrigger>
//               <TabsTrigger value="specifications" className="text-xs sm:text-sm md:text-base lg:text-lg">
//                 Specifications
//               </TabsTrigger>
//               <TabsTrigger value="applications" className="text-xs sm:text-sm md:text-base lg:text-lg">
//                 Applications
//               </TabsTrigger>
//             </TabsList>
//             <TabsContent value="overview" className="mt-6">
//               <Card>
//                 <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
//                   <p className="leading-relaxed text-lg">
//                     Our Burn-in Boards (BIB) are market-leading solutions for ASIC reliability testing. Designed to
//                     function as a jig in the Burn-in process, these boards accommodate tested ASICs and are engineered
//                     to withstand high temperatures during rigorous testing procedures. Our expert team ensures all
//                     components meet stringent high-temperature and oven ageing requirements, providing you with a
//                     reliable and efficient testing solution.
//                   </p>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             <TabsContent value="specifications" className="mt-6">
//               <Card>
//                 <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
//                   <div className="overflow-x-auto">
//                     <Table>
//                       <TableHeader>
//                         <TableRow>
//                           <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg">Parameter</TableHead>
//                           <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg">Specification</TableHead>
//                         </TableRow>
//                       </TableHeader>
//                       <TableBody>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">Layer Count</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">Up to 40+ layers</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">Base Materials</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
//                             FR-4 High Tg, Polyimide, Nelco
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg" rowSpan={3}>
//                             Thickness Range
//                           </TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">1.57</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">0.062&quot;</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">2.36</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">0.093&quot;</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">3.2</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">0.125&quot;</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">Conductor Width</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">0.08</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">0.003&quot;</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">Conductor Space</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">0.08</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">0.003&quot;</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">Hole Diameter</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">ø 0.15</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">ø 0.006</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
//                             Surface Treatment
//                           </TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">1.3 μm</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">50 μm</TableCell>
//                         </TableRow>
//                       </TableBody>
//                     </Table>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             <TabsContent value="applications" className="mt-6">
//               <Card>
//                 <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
//                   <h3 className="text-2xl font-semibold mb-4">Key Applications</h3>
//                   <ul className="space-y-1 sm:space-y-2 md:space-y-3">
//                     {[
//                       "Telecommunications equipment",
//                       "High-performance computing systems",
//                       "Industrial control systems",
//                       "Aerospace and defense electronics",
//                       "Medical imaging devices",
//                       "Data center infrastructure",
//                       "Automotive electronics",
//                     ].map((application, index) => (
//                       <li key={index} className="flex items-center">
//                         <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 text-blue-500 mr-2" />
//                         <span className="text-xs sm:text-sm md:text-base lg:text-lg">{application}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//           </Tabs>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }










"use client"
import PublicLayout from "@/components/layout/PublicLayout"
import { Sidebar } from "@/components/Sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import { ChevronRight, CheckCircle, Home } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function RFMicrowavePCBBoardsPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
        <section className="relative h-[40vh] sm:h-[40vh] md:h-[50vh] lg:h-[60vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          <Image
            src="/product/bib.jpg"
            alt="RF & MICROWAVE PCB BOARDS"
            width={600}
            height={400}
            className="w-full h-auto rounded-lg shadow-lg"
          />

          <div className="absolute inset-0 bg-primary opacity-70">
            <motion.header
              className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 lg:py-10 px-4"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="container mx-auto text-center py-2">
                <h1 className="text-sm sm:text-2xl md:text-3xl lg:text-3xl xl:text-5xl font-bold py-2 mt-24 sm:mt-20 md:mt-24">
                  RF & MICROWAVE PCB BOARDS
                </h1>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl max-w-md mx-auto lg:mt-2">
                  High-frequency circuit solutions for advanced communication systems
                </p>
              </div>
              {/* Breadcrumb */}
              <nav className="relative z-10 flex mt-2 md:mt-4" aria-label="Breadcrumb ">
                <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-3 ml-2 md:mt-10 ">
                  <li className="inline-flex items-center">
                    <Link
                      href="/"
                      className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
                    >
                      <Home className="w-4 h-4 mr-2" />
                      Home
                    </Link>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <ChevronRight className="w-4 h-4 text-white" />
                      <Link
                        href="/products"
                        className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                      >
                        Products
                      </Link>
                    </div>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <ChevronRight className="w-4 h-4 text-white" />
                      <Link
                        href="/products/rf-microwave-pcb-boards"
                        className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                      >
                        RF & Microwave PCB
                      </Link>
                    </div>
                  </li>
                </ol>
              </nav>
            </motion.header>
          </div>
        </section>

        <div className="container px-4 py-8 sm:py-12 md:py-16 lg:py-20 flex">
          <Sidebar />
          <div className="flex-1 ml-8">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-5">
                RF & MICROWAVE PCB BOARDS
              </h1>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-4 sm:mb-5 md:mb-6 lg:mb-8">
                High-frequency circuit solutions for advanced communication systems
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-10 items-start">
              <div>
                <Card>
                  <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                    <Image
                      src="/product/bib.jpg"
                      height="400"
                      width="600"
                      alt="RF & MICROWAVE PCB BOARDS"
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
                  <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                    <ul className="space-y-1 sm:space-y-2 md:space-y-3">
                      {[
                        "High-frequency performance",
                        "Low signal loss",
                        "Controlled impedance",
                        "Excellent thermal management",
                        "Customizable for specific RF/microwave applications",
                        "Compatible with various RF components",
                        "Advanced materials for optimal performance",
                      ].map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-green-500 mr-2" />
                          <span className="text-xs sm:text-sm md:text-base lg:text-lg">{feature}</span>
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

            <Tabs defaultValue="overview" className="mt-8 sm:mt-10 md:mt-12 lg:mt-16">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview" className="text-xs sm:text-sm md:text-base lg:text-lg">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="specifications" className="text-xs sm:text-sm md:text-base lg:text-lg">
                  Specifications
                </TabsTrigger>
                <TabsTrigger value="applications" className="text-xs sm:text-sm md:text-base lg:text-lg">
                  Applications
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-6">
                <Card>
                  <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                    <p className="leading-relaxed text-lg">
                      Our RF & Microwave PCB Boards are designed for high-frequency applications, offering superior
                      performance in advanced communication systems. These boards are engineered to minimize signal
                      loss, control impedance, and manage thermal issues effectively. With our expertise in
                      high-frequency circuit design and manufacturing, we provide customized solutions that meet the
                      exacting demands of RF and microwave applications across various industries.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="specifications" className="mt-6">
                <Card>
                  <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg">Parameter</TableHead>
                            <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg">Specification</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
                              Frequency Range
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">Up to 77 GHz</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
                              Substrate Materials
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
                              Rogers, Taconic, Arlon, PTFE, and more
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
                              Dielectric Constant (Dk)
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">2.2 to 10.2</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
                              Loss Tangent (Df)
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
                              As low as 0.0009
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
                              Copper Thickness
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">0.5 oz to 2 oz</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
                              Minimum Line Width/Spacing
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">3 mil / 3 mil</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
                              Impedance Control
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">±5% to ±10%</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="applications" className="mt-6">
                <Card>
                  <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
                    <h3 className="text-2xl font-semibold mb-4">Key Applications</h3>
                    <ul className="space-y-1 sm:space-y-2 md:space-y-3">
                      {[
                        "5G and 6G communication systems",
                        "Satellite communications",
                        "Radar systems",
                        "Wireless networking equipment",
                        "IoT devices with RF capabilities",
                        "Aerospace and defense electronics",
                        "Medical imaging and diagnostic equipment",
                        "Automotive radar and communication systems",
                        "Test and measurement equipment",
                      ].map((application, index) => (
                        <li key={index} className="flex items-center">
                          <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 text-blue-500 mr-2" />
                          <span className="text-xs sm:text-sm md:text-base lg:text-lg">{application}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}

