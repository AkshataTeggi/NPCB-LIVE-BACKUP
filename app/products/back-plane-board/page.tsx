// "use client"
// import PublicLayout from "@/components/layout/PublicLayout"
// import { Sidebar } from "@/components/Sidebar"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { motion } from "framer-motion"
// import { ChevronRight, CheckCircle, Home } from "lucide-react"
// import Image from "next/image"
// import Link from "next/link"

// export default function BackPlaneBoardPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[30vh] md:h-[40vh] lg:h-[50vh] xl:h-[60vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//            <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 lg:py-10 xl:py-12 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold py-2 mt-20 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-24">
//                   BACK PLANE BOARDS
//                 </h1>
//                 <p className="text-xs sm:text-sm md:text-base lg:text-xl xl:text-xl max-w-md mx-auto">
//                   High-performance interconnect solutions for complex systems
//                 </p>
//               </div>

//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex mt-2 md:mt-4" aria-label="Breadcrumb ">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-4 md:mt-10 md:ml-5 ml-5">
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
//                     <div className="flex items-center">
//                       <ChevronRight className="w-4 h-4 text-white" />
//                       <Link
//                         href="/products/back-plane-board"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Back Plane Board
//                       </Link>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         <div className="container px-4 md:px-6 py-8 md:py-16 flex">
//           <Sidebar />
//           <div className="flex-1 ml-8">
//             <div>
//               <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-5 xl:mb-6">
//                 BACK PLANE BOARD
//               </h1>
//               <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl mb-4 sm:mb-5 md:mb-6 lg:mb-8 xl:mb-10">
//                 High-performance interconnect solutions for complex systems
//               </p>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12 items-start">
//               <div>
//                 <Card>
//                   <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
//                     <Image
//                       src="/product/back-plane-board.jpg"
//                       alt="BIB (BURN IN BOARD)"
//                       width={600}
//                       height={400}
//                       className="w-full h-auto rounded-lg shadow-lg"
//                     />
//                   </CardContent>
//                 </Card>
//               </div>
//               <div>
//                 <Card>
//                   <CardHeader>
//                     <CardTitle>Product Highlights</CardTitle>
//                     <CardDescription>Key features of our BIB</CardDescription>
//                   </CardHeader>
//                   <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
//                     <ul className="space-y-2">
//                       {[
//                         "Withstands high temperatures during tests",
//                         "Compliant with high-temperature requirements",
//                         "Customizable for various test conditions",
//                         "Quick turnaround for both Universal and Custom designs",
//                         "Customizable for various test conditions",
//                         "Quick turnaround for both Universal and Custom designs",
//                         "Peak temperature ranges from 125°C to 250°C",
//                       ].map((feature, index) => (
//                         <li key={index} className="flex items-center">
//                           <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
//                           <span>{feature}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </CardContent>
//                 </Card>
//                 <div className="mt-6">
//                   <Link href="/request">
//                     <Button className="w-full">Request a Quote</Button>
//                   </Link>
//                 </div>
//               </div>
//             </div>

//             <Tabs defaultValue="overview" className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-16">
//             <TabsList className="grid w-full grid-cols-3">
//                 <TabsTrigger value="overview" className="text-xs sm:text-sm md:text-base lg:text-lg">
//                   Overview
//                 </TabsTrigger>
//                 <TabsTrigger value="specifications" className="text-xs sm:text-sm md:text-base lg:text-lg">
//                   Specifications
//                 </TabsTrigger>
//                 <TabsTrigger value="applications" className="text-xs sm:text-sm md:text-base lg:text-lg">
//                   Applications
//                 </TabsTrigger>
//               </TabsList>
//               <TabsContent value="overview" className="mt-6">
//                 <Card>
//                   <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
//                     <p className="leading-relaxed text-lg">
//                       Our Burn-in Boards (BIB) are market-leading solutions for ASIC reliability testing. Designed to
//                       function as a jig in the Burn-in process, these boards accommodate tested ASICs and are engineered
//                       to withstand high temperatures during rigorous testing procedures. Our expert team ensures all
//                       components meet stringent high-temperature and oven ageing requirements, providing you with a
//                       reliable and efficient testing solution.
//                     </p>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="specifications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
//                     <div className="overflow-x-auto">
//                       <Table>
//                         <TableHeader>
//                           <TableRow>
//                             <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               Parameter
//                             </TableHead>
//                             <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               Specification
//                             </TableHead>
//                           </TableRow>
//                         </TableHeader>
//                         <TableBody>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               Layer Count
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               Up to 40+ layers
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               Base Materials
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               FR-4 High Tg, Polyimide, Nelco
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               Thickness Range
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               {/* 1.57mm - 3.2mm ("0.062 - 0.125") */}
//                               1.57mm - 3.2mm (&quot;0.062 - 0.125&quot;)

//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               Conductor Width
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               {/* 0.08mm ("0.003") */}
//                               0.08mm (&quot;0.003&quot;)
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               Conductor Space
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               {/* 0.08mm ("0.003") */}
//                               0.08mm (&quot;0.003&quot;)
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               Hole Diameter
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               {/* ø 0.15mm ("ø 0.006") */}
//                               ø 0.15mm (&quot;ø 0.006&quot;)
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               Surface Treatment
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                               1.3 μm - 50 μm
//                             </TableCell>
//                           </TableRow>
//                         </TableBody>
//                       </Table>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="applications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
//                     <h3 className="text-2xl font-semibold mb-4">Key Applications</h3>
//                     <ul className="space-y-1 sm:space-y-2 md:space-y-3 lg:space-y-4">
//                       {[
//                         "Telecommunications equipment",
//                         "High-performance computing systems",
//                         "Industrial control systems",
//                         "Aerospace and defense electronics",
//                         "Medical imaging devices",
//                         "Data center infrastructure",
//                         "Automotive electronics",
//                       ].map((application, index) => (
//                         <li key={index} className="flex items-center">
//                           <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 text-blue-500 mr-2" />
//                           <span className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">{application}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//             </Tabs>
//           </div>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }

"use client";
import PublicLayout from "@/components/layout/PublicLayout";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { ChevronRight, CheckCircle, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BackPlaneBoardPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
        <section className="relative h-[40vh] sm:h-[30vh] md:h-[40vh] lg:h-[50vh] xl:h-[60vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          <Image
            src="/about/banner.jpg"
            alt="PCB Manufacturing"
            fill
            className="object-cover"
            priority
            quality={100}
          />
          <div className="absolute inset-0 bg-primary opacity-70">
            <motion.header
              className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 lg:py-10 xl:py-12 px-4"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="container mx-auto text-center py-2">
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold py-2 sm:mt-24 md:mt-32 xl:mt-40 ">
                  BACK PLANE BOARDS
                </h1>
                <p className="text-xs sm:text-sm md:text-base lg:text-xl xl:text-xl max-w-md mx-auto">
                  High-performance interconnect solutions for complex systems
                </p>
              </div>

              {/* Breadcrumb */}
              <nav
                className="relative z-10 flex justify-start mt-2 md:mt-20"
                aria-label="Breadcrumb"
              >
                <ol className="inline-flex items-center space-x-1 md:space-x-3 mb-2">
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
                        href="/products/back-plane-board"
                        className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                      >
                        Back Plane Board
                      </Link>
                    </div>
                  </li>
                </ol>
              </nav>
            </motion.header>
          </div>
        </section>

        {/* Mobile layout - Sidebar hidden */}
        <div className="lg:hidden container px-4 py-6">
          <div className="mt-8">
            <h1 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">
              BACK PLANE BOARD
            </h1>
            <p className="text-sm sm:text-base mb-6">
              High-performance interconnect solutions for complex systems
            </p>

            <Card className="mb-6">
              <CardContent className="p-4">
                <Image
                  src="/product/back-plane-board.jpg"
                  alt="Back Plane Board"
                  width={600}
                  height={400}
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-lg sm:text-xl">
                  Product Highlights
                </CardTitle>
                <CardDescription>
                  Key features of our Back Plane Board
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <ul className="space-y-2">
                  {[
                    "Withstands high temperatures during tests",
                    "Compliant with high-temperature requirements",
                    "Customizable for various test conditions",
                    "Quick turnaround for both Universal and Custom designs",
                    "Customizable for various test conditions",
                    "Quick turnaround for both Universal and Custom designs",
                    "Peak temperature ranges from 125°C to 250°C",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm sm:text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="mb-8">
              <Link href="/request">
                <Button className="w-full py-2 sm:py-3 text-sm sm:text-base">
                  Request a Quote
                </Button>
              </Link>
            </div>

            <Tabs defaultValue="overview">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview" className="text-xs sm:text-sm">
                  Overview
                </TabsTrigger>
                <TabsTrigger
                  value="specifications"
                  className="text-xs sm:text-sm"
                >
                  Specifications
                </TabsTrigger>
                <TabsTrigger
                  value="applications"
                  className="text-xs sm:text-sm"
                >
                  Applications
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-4">
                <Card>
                  <CardContent className="p-4">
                    <p className="leading-relaxed text-sm sm:text-base">
                      Backplane boards are large, multilayer printed circuit
                      boards designed to connect multiple PCBs within a system.
                      They act as the central hub or backbone, enabling
                      high-speed communication between various components like
                      processors, memory, or I/O modules. Unlike typical PCBs,
                      backplanes usually don’t contain active components;
                      instead, they provide structured, high-density
                      interconnections with features like controlled impedance,
                      blind/buried vias, and back drilling. Commonly used in
                      servers, telecommunications, industrial control systems,
                      and military electronics, backplane boards offer enhanced
                      reliability, especially in environments requiring frequent
                      card insertion and removal.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="specifications" className="mt-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="overflow-x-auto -mx-4">
                      <div className="inline-block min-w-full align-middle px-4">
                        <Table className="w-full border border-gray-300 border-collapse">
                          <thead>
                            <tr className="bg-gray-100">
                              <th className="border border-gray-300 px-4 py-2 text-center">
                                Parameter
                              </th>
                              <th className="border border-gray-300 px-4 py-2 text-center">
                                Standard
                              </th>
                              <th className="border border-gray-300 px-4 py-2 text-center">
                                High
                              </th>
                              <th className="border border-gray-300 px-4 py-2 text-center">
                                Advanced
                              </th>
                            </tr>
                          </thead>
                          <tbody className="text-center">
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Layer Count(Max.Layers)
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                16
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                40
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                60+
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                PCB Size(Max.)
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                1100 mm x 500 mm
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                1200 mm x 550 mm
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                1200 mm x 630 mm
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Thickness (Max.)
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                8 mm
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                10 mm
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                15 mm+
                              </td>
                            </tr>

                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Outer Layer Line Width/Space
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                0.006 / 0.006
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                0.005 / 0.005
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                0.004 / 0.004
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Press-fit Hole Size Tolerance
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                +/-2 mil
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                +/-2 mil
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                +2/-1 mil
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Through Hole Aspect Ratio
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                14:01
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                17:01
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                20:01
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Drill Registration
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                +/-5 mil
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                +/-4 mil
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                +/-3 mil
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Buried Vias
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                YES
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                YES
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                YES
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Blind Vias
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                Layers n to n-1
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                Layers n to n-2
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                Layers n to n-3
                              </td>
                            </tr>
                          </tbody>
                        </Table>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="applications" className="mt-4">
                <Card>
                  <CardContent className="p-4">
                    <h3 className="text-lg sm:text-xl font-semibold mb-3">
                      Key Applications
                    </h3>
                    <ul className="space-y-2">
                      {[
                        "Telecommunications equipment",
                        "High-performance computing systems",
                        "Industrial control systems",
                        "Aerospace and defense electronics",
                        "Medical imaging devices",
                        "Data center infrastructure",
                        "Automotive electronics",
                      ].map((application, index) => (
                        <li key={index} className="flex items-start">
                          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm sm:text-base">
                            {application}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Desktop layout - Keep as is */}
        <div className="hidden lg:flex container px-4 md:px-6 py-8 md:py-16">
          <Sidebar />
          <div className="flex-1 ml-8">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 lg:mb-5">
                BACK PLANE BOARD
              </h1>
              <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 lg:mb-10">
                High-performance interconnect solutions for complex systems
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div>
                <Card>
                  <CardContent className="p-6">
                    <Image
                      src="/product/back-plane-board.jpg"
                      alt="Back Plane Board"
                      width={600}
                      height={400}
                      className="w-full h-auto rounded-lg shadow-lg"
                    />
                  </CardContent>
                </Card>
              </div>
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Product Highlights</CardTitle>
                    <CardDescription>
                      Key features of our Back Plane Board
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {[
                        "Withstands high temperatures during tests",
                        "Compliant with high-temperature requirements",
                        "Customizable for various test conditions",
                        "Quick turnaround for both Universal and Custom designs",
                        "Customizable for various test conditions",
                        "Quick turnaround for both Universal and Custom designs",
                        "Peak temperature ranges from 125°C to 250°C",
                      ].map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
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
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger
                  value="overview"
                  className="text-xs sm:text-sm md:text-base lg:text-lg"
                >
                  Overview
                </TabsTrigger>
                <TabsTrigger
                  value="specifications"
                  className="text-xs sm:text-sm md:text-base lg:text-lg"
                >
                  Specifications
                </TabsTrigger>
                <TabsTrigger
                  value="applications"
                  className="text-xs sm:text-sm md:text-base lg:text-lg"
                >
                  Applications
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <p className="leading-relaxed text-lg">
                      Backplane boards are large, multilayer printed circuit
                      boards designed to connect multiple PCBs within a system.
                      They act as the central hub or backbone, enabling
                      high-speed communication between various components like
                      processors, memory, or I/O modules. Unlike typical PCBs,
                      backplanes usually don’t contain active components;
                      instead, they provide structured, high-density
                      interconnections with features like controlled impedance,
                      blind/buried vias, and back drilling. Commonly used in
                      servers, telecommunications, industrial control systems,
                      and military electronics, backplane boards offer enhanced
                      reliability, especially in environments requiring frequent
                      card insertion and removal.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="specifications" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="overflow-x-auto">
                      <Table className="w-full border border-gray-300 border-collapse">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 px-4 py-2 text-center">
                              Parameter
                            </th>
                            <th className="border border-gray-300 px-4 py-2 text-center">
                              Standard
                            </th>
                            <th className="border border-gray-300 px-4 py-2 text-center">
                              High
                            </th>
                            <th className="border border-gray-300 px-4 py-2 text-center">
                              Advanced
                            </th>
                          </tr>
                        </thead>
                        <tbody className="text-center">
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Layer Count(Max.Layers)
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              16
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              40
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              60+
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              PCB Size(Max.)
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              1100 mm x 500 mm
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              1200 mm x 550 mm
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              1200 mm x 630 mm
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Thickness (Max.)
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              8 mm
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              10 mm
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              15 mm+
                            </td>
                          </tr>

                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Outer Layer Line Width/Space
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.006 / 0.006
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.005 / 0.005
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.004 / 0.004
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Press-fit Hole Size Tolerance
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              +/-2 mil
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              +/-2 mil
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              +2/-1 mil
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Through Hole Aspect Ratio
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              14:01
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              17:01
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              20:01
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Drill Registration
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              +/-5 mil
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              +/-4 mil
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              +/-3 mil
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Buried Vias
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              YES
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              YES
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              YES
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Blind Vias
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              Layers n to n-1
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              Layers n to n-2
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              Layers n to n-3
                            </td>
                          </tr>
                        </tbody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="applications" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-semibold mb-4">
                      Key Applications
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Telecommunications equipment",
                        "High-performance computing systems",
                        "Industrial control systems",
                        "Aerospace and defense electronics",
                        "Medical imaging devices",
                        "Data center infrastructure",
                        "Automotive electronics",
                      ].map((application, index) => (
                        <li key={index} className="flex items-center">
                          <ChevronRight className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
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
      </div>
    </PublicLayout>
  );
}
