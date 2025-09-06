// "use client"
// import PublicLayout from "@/components/layout/PublicLayout"
// import { Sidebar } from "@/components/Sidebar"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { motion } from "framer-motion"
// import { ChevronRight, CheckCircle, Home } from "lucide-react"
// import Image from "next/image"
// import Link from "next/link"

// export default function BibProductPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[250px] md:h-[350px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container bg-primary text-primary-foreground py-4 md:py-8 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-xl md:text-4xl font-bold py-2 mt-20 md:mt-20">BIB (BURN IN BOARD)</h1>
//                 <p className="text-[10px] md:text-xl max-w-md mx-auto">
//                   Advanced Printed Circuit Board for reliability testing of ASICs
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex mt-2 md:mt-4" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-0 ml-16 sm:mb-5 md:mt-5">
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
//                         href="/products/bib"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         BIB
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
//               <h1 className="text-3xl md:text-4xl font-bold mb-4">BIB (BURN IN BOARD)</h1>
//               <p className="text-base md:text-lg mb-6">
//                 Advanced Printed Circuit Board for reliability testing of ASICs
//               </p>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
//               <div>
//                 <Card>
//                   <CardContent className="p-6">
//                     <Image
//                       src="/product/bib.jpg"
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
//                   <CardContent>
//                     <ul className="space-y-2">
//                       {[
//                         "Withstands high temperatures during tests",
//                         "Compliant with high-temperature requirements",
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

//             <Tabs defaultValue="overview" className="mt-12">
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
//                   <CardContent className="p-6">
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
//                   <CardContent className="p-6 ">
//                     <div className="overflow-x-auto">
//                       <Table>
//                         <TableHeader>
//                           <TableRow>
//                             <TableHead className="w-1/3">Parameter</TableHead>
//                             <TableHead className="w-1/3">mm</TableHead>
//                             <TableHead className="w-1/3">inches</TableHead>
//                           </TableRow>
//                         </TableHeader>
//                         <TableBody>
//                           <TableRow>
//                             <TableCell>Layer Count</TableCell>
//                             <TableCell>02 to 14</TableCell>
//                             <TableCell>0.078 to 0.55</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell>Base Materials</TableCell>
//                             <TableCell colSpan={2}>FR-4 High Tg, Polyimide, Nelco</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell rowSpan={3}>Thickness Range</TableCell>
//                             <TableCell>1.57</TableCell>
//                             <TableCell>0.062&quot;</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell>2.36</TableCell>
//                             <TableCell>0.093&quot;</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell>3.2</TableCell>
//                             <TableCell>0.125&quot;</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell>Conductor Width</TableCell>
//                             <TableCell>0.08</TableCell>
//                             <TableCell>0.003&quot;</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell>Conductor Space</TableCell>
//                             <TableCell>0.08</TableCell>
//                             <TableCell>0.003&quot;</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell>Hole Diameter</TableCell>
//                             <TableCell>ø 0.15</TableCell>
//                             <TableCell>ø 0.006</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell>Surface Treatment</TableCell>
//                             <TableCell>1.3 μm</TableCell>
//                             <TableCell>50 μm</TableCell>
//                           </TableRow>
//                         </TableBody>
//                       </Table>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="services" className="mt-6">
//                 <Card>
//                   <CardContent className="p-6 ">
//                     <h3 className="text-2xl font-semibold mb-4">Our Services</h3>
//                     <ul className="space-y-3 md:space-y-2">
//                       {[
//                         "Design, layout, and testing for all types, sizes, and complexities",
//                         "Engineering support for designs of all complexities",
//                         "Prototype to Production quantities",
//                         "Mechanical design for custom heatsinks",
//                         "Vector development available",
//                       ].map((service, index) => (
//                         <li key={index} className="flex items-center">
//                           <ChevronRight className="h-5 w-5 text-blue-500 mr-2" />
//                           <span>{service}</span>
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

// "use client";
// import PublicLayout from "@/components/layout/PublicLayout";
// import { Sidebar } from "@/components/Sidebar";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { motion } from "framer-motion";
// import { ChevronRight, CheckCircle, Home } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// export default function BibProductPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[250px] md:h-[350px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image
//             src="/about/banner.jpg"
//             alt="PCB Manufacturing"
//             fill
//             className="object-cover"
//             priority
//             quality={100}
//           />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container bg-primary text-primary-foreground py-4 md:py-8 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-xl md:text-4xl font-bold py-2 mt-10 md:mt-20">
//                   BIB (BURN IN BOARD)
//                 </h1>
//                 <p className="text-[10px] md:text-xl max-w-md mx-auto">
//                   Advanced Printed Circuit Board for reliability testing of
//                   ASICs
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav
//                 className="relative z-10 flex mt-2 md:mt-4"
//                 aria-label="Breadcrumb"
//               >
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-0 ml-16 sm:mb-5 md:mt-5">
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
//                         href="/products/bib"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         BIB
//                       </Link>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         {/* Mobile layout - Sidebar hidden */}
//         <div className="lg:hidden container px-4 py-6">
//           <div>

//           </div>

//           <div className="mt-8">
//             <h1 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">
//               BIB (BURN IN BOARD)
//             </h1>
//             <p className="text-sm sm:text-base mb-6">
//               Advanced Printed Circuit Board for reliability testing of ASICs
//             </p>

//             <Card className="mb-6">
//               <CardContent className="p-4">
//                 <Image
//                   src="/product/bib.jpg"
//                   alt="BIB (BURN IN BOARD)"
//                   width={600}
//                   height={400}
//                   className="w-full h-auto rounded-lg shadow-lg"
//                 />
//               </CardContent>
//             </Card>

//             <Card className="mb-6">
//               <CardHeader className="p-4 pb-2">
//                 <CardTitle className="text-lg sm:text-xl">
//                   Product Highlights
//                 </CardTitle>
//                 <CardDescription>Key features of our BIB</CardDescription>
//               </CardHeader>
//               <CardContent className="p-4 pt-2">
//                 <ul className="space-y-2">
//                   {[
//                     "Withstands high temperatures during tests",
//                     "Compliant with high-temperature requirements",
//                     "Customizable for various test conditions",
//                     "Quick turnaround for both Universal and Custom designs",
//                     "Peak temperature ranges from 125°C to 250°C",
//                   ].map((feature, index) => (
//                     <li key={index} className="flex items-start">
//                       <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-2 mt-0.5" />
//                       <span className="text-sm sm:text-base">{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </CardContent>
//             </Card>

//             <div className="mb-8">
//               <Link href="/request">
//                 <Button className="w-full py-2 sm:py-3 text-sm sm:text-base">
//                   Request a Quote
//                 </Button>
//               </Link>
//             </div>

//             <Tabs defaultValue="overview">
//               <TabsList className="grid w-full grid-cols-3">
//                 <TabsTrigger value="overview" className="text-xs sm:text-sm">
//                   Overview
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="specifications"
//                   className="text-xs sm:text-sm"
//                 >
//                   Specifications
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="applications"
//                   className="text-xs sm:text-sm"
//                 >
//                   Applications
//                 </TabsTrigger>
//               </TabsList>
//               <TabsContent value="overview" className="mt-4">
//                 <Card>
//                   <CardContent className="p-6 space-y-4">
//                      <p className="leading-relaxed text-lg">
//                       Our Printed Circuit Board Fabrication abilities include a
//                       wide diversity of Densities, Layer Counts, Materials,
//                       Processes and Finishes. We are renowned for the quick
//                       turnarounds – 2 Layer PCB projects as fast as the same day
//                       or Multi-Layer PCB projects as fast as 24 hours. We are
//                       market leaders in the design and manufacture of Burn-in
//                       Boards (BIB). Burn in Board is a printed circuit board
//                       that functions as a jig in the Burn-in process. The
//                       Burn-in Board is used as part of the ASIC reliability
//                       testing process during which the printed circuit board
//                       components are stressed to detect failures. Burn in Boards
//                       consist of sockets to accommodate the tested ASICs and are
//                       designed to withstand high temperatures during tests. Our
//                       experts ensure that all active/passive components and
//                       connectors comply with the high-temperature requirements,
//                       and all materials and components meet the high-temperature
//                       and the oven ageing requirements.
//                     </p>
//                     <p className="leading-relaxed text-lg">
//                       Starting from material selection to component selection,
//                       based on the test nature, we carefully choose everything
//                       to meet the required specifications. We provide boards for
//                       all system types, with solutions available for various
//                       test conditions including HTOL, LTOL, PTC, HAST and 85/85.
//                       Each burn-in board is designed by engineers specializing
//                       in burn-in board design and can be tailored to meet the
//                       customer’s application requirements and specifications.
//                     </p>
//                     <p className="leading-relaxed text-lg">
//                       We provide quick turnaround time for both Universal board
//                       designs and Custom printed circuit board designs. Skilled
//                       in managing all sizes, versatile complexities, BGA, LGA,
//                       QFP, DIP, custom-sockets and multiple layers for both
//                       prototype and production quantity. We do burn-in board
//                       manufacturing for various peak temperature ranges from 125
//                       Deg C to 250 Deg C using High Tg FR4 or Special Polyimide
//                       materials based on the applicable test temperatures.
//                     </p>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">Services</h3>
//                       <ul className="space-y-2">
//                         {[
//                           "Design, layout, and testing for all types, sizes, and complexities",
//                           "Engineering support for designs of all complexities",
//                           "Prototype to Production quantities",
//                           "Mechanical design for custom heatsinks",
//                           "Vector development available",
//                         ].map((service, idx) => (
//                           <li key={idx} className="flex items-start gap-2">
//                             <CheckCircle className="text-green-600 w-5 h-5 mt-1" />
//                             <span>{service}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">Features</h3>
//                       <ul className="space-y-2">
//                         {[
//                           "Dedicated and Universal board designs",
//                           "Expertise across Product Development (Design, Fabrication, Assembly and Testing)",
//                           "200°C maximum service temperature",
//                           "Gold-plated connectors and socket lands",
//                           "Range of burn-in board styles available",
//                           "BGA, LGA, PGA, QFP, TSOP, micro-BGA, SOJ, PLCC, DIP, or custom-designed sockets",
//                           "-55°C to +150°C temperature range (up to 250°C with special board materials)",
//                           "Tin-lead or tin-silver wave soldering",
//                           "Loader/unloader compatibility",
//                         ].map((feature, idx) => (
//                           <li key={idx} className="flex items-start gap-2">
//                             <CheckCircle className="text-green-600 w-5 h-5 mt-1" />
//                             <span>{feature}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="specifications" className="mt-4">
//                 <Card>
//                   <CardContent className="p-4">
//                     <div className="overflow-x-auto -mx-4">
//                       <div className="inline-block min-w-full align-middle px-4">
//                         <Table className="w-full border border-gray-300">
//                           <thead>
//                             <tr className="bg-gray-100">
//                               <th
//                                 className="border border-gray-300 text-left px-4 py-2 text-center"
//                                 rowSpan={2}
//                               >
//                                 Parameter
//                               </th>
//                               <th
//                                 className="border border-gray-300 text-center px-4 py-2"
//                                 colSpan={2}
//                               >
//                                 Units
//                               </th>
//                             </tr>
//                             <tr className="bg-gray-100">
//                               <th className="border border-gray-300 text-left px-4 py-2 text-center">
//                                 mm
//                               </th>
//                               <th className="border border-gray-300 text-left px-4 py-2 text-center">
//                                 inches
//                               </th>
//                             </tr>
//                           </thead>
//                           <tbody className="text-center">
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Layer Count
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 02 to 14
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.078 to 0.55
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Base Materials
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 FR-4 High Tg, Polyimide, Nelco
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 FR-4 High Tg, Polyimide, Nelco
//                               </td>
//                             </tr>

//                             <tr>
//                               <td
//                                 className="border border-gray-300 px-4 py-2"
//                                 rowSpan={3}
//                               >
//                                 Thickness Range
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 1.57
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.062&quot;
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 2.36
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.093&quot;
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 3.2
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.125&quot;
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Conductor Width
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.08
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.003&quot;
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Conductor Space
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.08
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.003&quot;
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Hole Diameter
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 ø 0.15
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 ø 0.006
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Surface Treatment
//                                 <p>(Hard Gold and Electroless Gold Plating)</p>
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 1.3 μm
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 50 μm
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Etc
//                               </td>
//                               <td
//                                 className="border border-gray-300 px-4 py-2"
//                                 colSpan={2}
//                               >
//                                 HPL
//                               </td>
//                             </tr>
//                           </tbody>
//                         </Table>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="applications" className="mt-4">
//                 <Card>
//                   <CardContent className="p-4">
//                     <h3 className="text-lg sm:text-xl font-semibold mb-3">
//                       Applications
//                     </h3>
//                     <ul className="space-y-2">
//                       {[
//                         "Semiconductor reliability testing",
//                         "ASIC burn-in procedures",
//                         "High-temperature component validation",
//                         "Quality assurance in electronics manufacturing",
//                         "Thermal stress testing for integrated circuits",
//                       ].map((application, index) => (
//                         <li key={index} className="flex items-start">
//                           <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 mt-0.5" />
//                           <span className="text-sm sm:text-base">
//                             {application}
//                           </span>
//                         </li>
//                       ))}
//                     </ul>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//             </Tabs>
//           </div>
//         </div>

//         {/* Desktop layout - Keep as is */}
//         <div className="hidden lg:flex container px-4 md:px-6 py-8 md:py-16">
//           <Sidebar />
//           <div className="flex-1 ml-8">
//             <div>
//               <h1 className="text-3xl md:text-4xl font-bold mb-4">
//                 BIB (BURN IN BOARD)
//               </h1>
//               <p className="text-base md:text-lg mb-6">
//                 Advanced Printed Circuit Board for reliability testing of ASICs
//               </p>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
//               <div>
//                 <Card>
//                   <CardContent className="p-6">
//                     <Image
//                       src="/product/bib.jpg"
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
//                   <CardContent>
//                     <ul className="space-y-2">
//                       {[
//                         "Withstands high temperatures during tests",
//                         "Compliant with high-temperature requirements",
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

//             <Tabs defaultValue="overview" className="mt-12">
//               <TabsList className="grid w-full grid-cols-3">
//                 <TabsTrigger
//                   value="overview"
//                   className="text-xs sm:text-sm md:text-base lg:text-lg"
//                 >
//                   Overview
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="specifications"
//                   className="text-xs sm:text-sm md:text-base lg:text-lg"
//                 >
//                   Specifications
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="applications"
//                   className="text-xs sm:text-sm md:text-base lg:text-lg"
//                 >
//                   Applications
//                 </TabsTrigger>
//               </TabsList>
//               <TabsContent value="overview" className="mt-6">
//                 <Card>
//                   <CardContent className="p-6 space-y-4">
//                     <p className="leading-relaxed text-lg">
//                       Our Printed Circuit Board Fabrication abilities include a
//                       wide diversity of Densities, Layer Counts, Materials,
//                       Processes and Finishes. We are renowned for the quick
//                       turnarounds – 2 Layer PCB projects as fast as the same day
//                       or Multi-Layer PCB projects as fast as 24 hours. We are
//                       market leaders in the design and manufacture of Burn-in
//                       Boards (BIB). Burn in Board is a printed circuit board
//                       that functions as a jig in the Burn-in process. The
//                       Burn-in Board is used as part of the ASIC reliability
//                       testing process during which the printed circuit board
//                       components are stressed to detect failures. Burn in Boards
//                       consist of sockets to accommodate the tested ASICs and are
//                       designed to withstand high temperatures during tests. Our
//                       experts ensure that all active/passive components and
//                       connectors comply with the high-temperature requirements,
//                       and all materials and components meet the high-temperature
//                       and the oven ageing requirements.
//                     </p>
//                     <p className="leading-relaxed text-lg">
//                       Starting from material selection to component selection,
//                       based on the test nature, we carefully choose everything
//                       to meet the required specifications. We provide boards for
//                       all system types, with solutions available for various
//                       test conditions including HTOL, LTOL, PTC, HAST and 85/85.
//                       Each burn-in board is designed by engineers specializing
//                       in burn-in board design and can be tailored to meet the
//                       customer’s application requirements and specifications.
//                     </p>
//                     <p className="leading-relaxed text-lg">
//                       We provide quick turnaround time for both Universal board
//                       designs and Custom printed circuit board designs. Skilled
//                       in managing all sizes, versatile complexities, BGA, LGA,
//                       QFP, DIP, custom-sockets and multiple layers for both
//                       prototype and production quantity. We do burn-in board
//                       manufacturing for various peak temperature ranges from 125
//                       Deg C to 250 Deg C using High Tg FR4 or Special Polyimide
//                       materials based on the applicable test temperatures.
//                     </p>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">Services</h3>
//                       <ul className="space-y-2">
//                         {[
//                           "Design, layout, and testing for all types, sizes, and complexities",
//                           "Engineering support for designs of all complexities",
//                           "Prototype to Production quantities",
//                           "Mechanical design for custom heatsinks",
//                           "Vector development available",
//                         ].map((service, idx) => (
//                           <li key={idx} className="flex items-start gap-2">
//                             <CheckCircle className="text-green-600 w-5 h-5 mt-1" />
//                             <span>{service}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">Features</h3>
//                       <ul className="space-y-2">
//                         {[
//                           "Dedicated and Universal board designs",
//                           "Expertise across Product Development (Design, Fabrication, Assembly and Testing)",
//                           "200°C maximum service temperature",
//                           "Gold-plated connectors and socket lands",
//                           "Range of burn-in board styles available",
//                           "BGA, LGA, PGA, QFP, TSOP, micro-BGA, SOJ, PLCC, DIP, or custom-designed sockets",
//                           "-55°C to +150°C temperature range (up to 250°C with special board materials)",
//                           "Tin-lead or tin-silver wave soldering",
//                           "Loader/unloader compatibility",
//                         ].map((feature, idx) => (
//                           <li key={idx} className="flex items-start gap-2">
//                             <CheckCircle className="text-green-600 w-5 h-5 mt-1" />
//                             <span>{feature}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="specifications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-6 ">
//                     <div className="overflow-x-auto">
//                       <Table className="w-full border border-gray-300">
//                         <thead>
//                           <tr className="bg-gray-100">
//                             <th
//                               className="border border-gray-300 text-left px-4 py-2 text-center"
//                               rowSpan={2}
//                             >
//                               Parameter
//                             </th>
//                             <th
//                               className="border border-gray-300 text-center px-4 py-2"
//                               colSpan={2}
//                             >
//                               Units
//                             </th>
//                           </tr>
//                           <tr className="bg-gray-100">
//                             <th className="border border-gray-300 text-left px-4 py-2 text-center">
//                               mm
//                             </th>
//                             <th className="border border-gray-300 text-left px-4 py-2 text-center">
//                               inches
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody className="text-center">
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Layer Count
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               02 to 14
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.078 to 0.55
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Base Materials
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               FR-4 High Tg, Polyimide, Nelco
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               FR-4 High Tg, Polyimide, Nelco
//                             </td>
//                           </tr>

//                           <tr>
//                             <td
//                               className="border border-gray-300 px-4 py-2"
//                               rowSpan={3}
//                             >
//                               Thickness Range
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               1.57
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.062&quot;
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               2.36
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.093&quot;
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               3.2
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.125&quot;
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Conductor Width
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.08
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.003&quot;
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Conductor Space
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.08
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.003&quot;
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Hole Diameter
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               ø 0.15
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               ø 0.006
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Surface Treatment
//                               <p>(Hard Gold and Electroless Gold Plating)</p>
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               1.3 μm
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               50 μm
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Etc
//                             </td>
//                             <td
//                               className="border border-gray-300 px-4 py-2"
//                               colSpan={2}
//                             >
//                               HPL
//                             </td>
//                           </tr>
//                         </tbody>
//                       </Table>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="applications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-6 ">
//                     <h3 className="text-2xl font-semibold mb-4">
//                       Applications
//                     </h3>
//                     <ul className="space-y-3 md:space-y-2">
//                       {[
//                         "Semiconductor reliability testing",
//                         "ASIC burn-in procedures",
//                         "High-temperature component validation",
//                         "Quality assurance in electronics manufacturing",
//                         "Thermal stress testing for integrated circuits",
//                       ].map((application, index) => (
//                         <li key={index} className="flex items-center">
//                           <ChevronRight className="h-5 w-5 text-primary mr-2" />
//                           <span>{application}</span>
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
//   );
// }

"use client";
import PublicLayout from "@/components/layout/PublicLayout";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { ChevronRight, CheckCircle, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BibProductPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
        

         <section className="relative h-[300px] md:h-[450px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
                          {/* Background Image */}
                          <Image
                            src="/about/banner.jpg"
                            alt="PCB Manufacturing"
                            fill
                            className="object-cover"
                            priority
                            quality={100}
                          />
                
                          {/* Overlay */}
                           <div className="absolute inset-0 bg-black bg-opacity-60" />
                
                          {/* Content */}
                          <motion.header
                            className="container relative z-10 text-primary-foreground px-4 py-4 md:py-8"
                            initial={{ opacity: 0, y: -50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                          >
                            <div className="flex flex-col items-center justify-center text-center px-4 md:px-6">
                              <h1 className="text-2xl md:text-5xl font-bold mt-10 md:mt-10 mb-2">
                                BIB (BURN IN BOARD)
                              </h1>
                              <p className="text-sm sm:text-lg md:text-xl max-w-3xl text-center md:mt-4 mt-2">
                               Advanced Printed Circuit Board for reliability testing of ASICs
                              </p>
                            </div>
                          </motion.header>
                        </section>
                
                        {/* BREADCRUMB - OUTSIDE HERO SECTION & INSIDE CONTAINER */}
                     

                         <nav className="w-full bg-white py-3">
                                  <div className="container md:px-8 text-gray-700 mt-1 md:mt-5">
                                    <ol className="flex items-center space-x-1 md:space-x-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
                                      <li className="flex items-center shrink-0">
                                        <a
                                          href="/"
                                          className="inline-flex items-center text-sm font-medium hover:text-primary"
                                        >
                                          <Home className="w-4 h-4 mr-1 shrink-0" />
                                          Home
                                        </a>
                                      </li>
                                      <li className="flex items-center shrink-0">
                                        <ChevronRight className="w-4 h-4 text-gray-500 mx-1" />
                                        <a
                                          href="/products"
                                          className="text-sm font-medium hover:text-primary"
                                        >
                                         Products
                                        </a>
                                      </li>
                                      <li className="flex items-center shrink-0">
                                        <ChevronRight className="w-4 h-4 text-gray-500 mx-1" />
                                        <a
                                             href="/products/bib"
                                          className="text-sm font-medium hover:text-primary"
                                        >
                                           BIB (BURN IN BOARD)
                                        </a>
                                      </li>
                                    </ol>
                                  </div>
                                </nav>
                

        {/* Mobile layout - Sidebar hidden */}
        <div className="lg:hidden container px-4 py-6">
          <div className="mb-8">
            <Sidebar />
          </div>

          <div className="mt-8">
            <h1 className="text-sm sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-4">
              BIB (BURN IN BOARD)
            </h1>
            <p className="text-sm sm:text-base mb-6">
              Advanced Printed Circuit Board for reliability testing of ASICs
            </p>

            <Card className="mb-6">
              <CardContent className="p-4">
                <Image
                  src="/product/Burn-in-board.png"
                  alt="BIB (BURN IN BOARD)"
                  width={600}
                  height={400}
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm sm:text-lg md:text-xl">
                  Product Highlights
                </CardTitle>
                <CardDescription>Key features of our BIB</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <ul className="space-y-2">
                  {[
                    "Withstands high temperatures during tests",
                    "Compliant with high-temperature requirements",
                    "Customizable for various test conditions",
                    "Quick turnaround for both Universal and Custom designs",
                    "Peak temperature ranges from 125°C to 250°C",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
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
                <TabsTrigger value="overview" className="text-sm">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="specifications" className="text-sm">
                  Specifications
                </TabsTrigger>
                <TabsTrigger value="applications" className="text-sm">
                  Applications
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-4">
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <p className="leading-relaxed text-sm sm:text-base md:text-lg">
                      Our Printed Circuit Board Fabrication abilities include a
                      wide diversity of Densities, Layer Counts, Materials,
                      Processes and Finishes. We are renowned for the quick
                      turnarounds – 2 Layer PCB projects as fast as the same day
                      or Multi-Layer PCB projects as fast as 24 hours. We are
                      market leaders in the design and manufacture of Burn-in
                      Boards (BIB). Burn in Board is a printed circuit board
                      that functions as a jig in the Burn-in process. The
                      Burn-in Board is used as part of the ASIC reliability
                      testing process during which the printed circuit board
                      components are stressed to detect failures. Burn in Boards
                      consist of sockets to accommodate the tested ASICs and are
                      designed to withstand high temperatures during tests. Our
                      experts ensure that all active/passive components and
                      connectors comply with the high-temperature requirements,
                      and all materials and components meet the high-temperature
                      and the oven ageing requirements.
                    </p>
                    <p className="leading-relaxed text-sm sm:text-base md:text-lg">
                      Starting from material selection to component selection,
                      based on the test nature, we carefully choose everything
                      to meet the required specifications. We provide boards for
                      all system types, with solutions available for various
                      test conditions including HTOL, LTOL, PTC, HAST and 85/85.
                      Each burn-in board is designed by engineers specializing
                      in burn-in board design and can be tailored to meet the
                      customers application requirements and specifications.
                    </p>
                    <p className="leading-relaxed text-sm sm:text-base md:text-lg">
                      We provide quick turnaround time for both Universal board
                      designs and Custom printed circuit board designs. Skilled
                      in managing all sizes, versatile complexities, BGA, LGA,
                      QFP, DIP, custom-sockets and multiple layers for both
                      prototype and production quantity. We do burn-in board
                      manufacturing for various peak temperature ranges from 125
                      Deg C to 250 Deg C using High Tg FR4 or Special Polyimide
                      materials based on the applicable test temperatures.
                    </p>

                    <div>
                      <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-2">
                        Services
                      </h3>
                      <ul className="space-y-2">
                        {[
                          "Design, layout, and testing for all types, sizes, and complexities",
                          "Engineering support for designs of all complexities",
                          "Prototype to Production quantities",
                          "Mechanical design for custom heatsinks",
                          "Vector development available",
                        ].map((service, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="text-green-600 w-5 h-5 mt-1 flex-shrink-0" />
                            <span className="text-sm sm:text-base">
                              {service}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-2">
                        Features
                      </h3>
                      <ul className="space-y-2">
                        {[
                          "Dedicated and Universal board designs",
                          "Expertise across Product Development (Design, Fabrication, Assembly and Testing)",
                          "200°C maximum service temperature",
                          "Gold-plated connectors and socket lands",
                          "Range of burn-in board styles available",
                          "BGA, LGA, PGA, QFP, TSOP, micro-BGA, SOJ, PLCC, DIP, or custom-designed sockets",
                          "-55°C to +150°C temperature range (up to 250°C with special board materials)",
                          "Tin-lead or tin-silver wave soldering",
                          "Loader/unloader compatibility",
                        ].map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="text-green-600 w-5 h-5 mt-1 flex-shrink-0" />
                            <span className="text-sm sm:text-base">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="specifications" className="mt-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="overflow-x-auto -mx-4">
                      <div className="inline-block min-w-full align-middle px-4">
                        <Table className="w-full border border-gray-300">
                          <thead>
                            <tr className="bg-gray-100">
                              <th
                                className="border border-gray-300 text-left px-4 py-2 text-center"
                                rowSpan={2}
                              >
                                Parameter
                              </th>
                              <th
                                className="border border-gray-300 text-center px-4 py-2"
                                colSpan={2}
                              >
                                Units
                              </th>
                            </tr>
                            <tr className="bg-gray-100">
                              <th className="border border-gray-300 text-left px-4 py-2 text-center">
                                mm
                              </th>
                              <th className="border border-gray-300 text-left px-4 py-2 text-center">
                                inches
                              </th>
                            </tr>
                          </thead>
                          <tbody className="text-center">
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Layer Count
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                02 to 14
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                0.078 to 0.55
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Base Materials
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                FR-4 High Tg, Polyimide, Nelco
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                FR-4 High Tg, Polyimide, Nelco
                              </td>
                            </tr>

                            <tr>
                              <td
                                className="border border-gray-300 px-4 py-2"
                                rowSpan={3}
                              >
                                Thickness Range
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                1.57
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                0.062&quot;
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                2.36
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                0.093&quot;
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                3.2
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                0.125&quot;
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Conductor Width
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                0.08
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                0.003&quot;
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Conductor Space
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                0.08
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                0.003&quot;
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Hole Diameter
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                ø 0.15
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                ø 0.006
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Surface Treatment
                                <p>(Hard Gold and Electroless Gold Plating)</p>
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                1.3 μm
                              </td>
                              <td className="border border-gray-300 px-4 py-2">
                                50 μm
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-300 px-4 py-2">
                                Etc
                              </td>
                              <td
                                className="border border-gray-300 px-4 py-2"
                                colSpan={2}
                              >
                                HPL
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
                    <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-3">
                      Applications
                    </h3>
                    <ul className="space-y-2">
                      {[
                        "Semiconductor reliability testing",
                        "ASIC burn-in procedures",
                        "High-temperature component validation",
                        "Quality assurance in electronics manufacturing",
                        "Thermal stress testing for integrated circuits",
                      ].map((application, index) => (
                        <li key={index} className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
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
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                BIB (BURN IN BOARD)
              </h1>
              <p className="text-base md:text-lg mb-6">
                Advanced Printed Circuit Board for reliability testing of ASICs
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div>
                <Card>
                  <CardContent className="p-6">
                    <Image
                     src="/product/Burn-in-board.png"
                      alt="BIB (BURN IN BOARD)"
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
                    <CardDescription>Key features of our BIB</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {[
                        "Withstands high temperatures during tests",
                        "Compliant with high-temperature requirements",
                        "Customizable for various test conditions",
                        "Quick turnaround for both Universal and Custom designs",
                        "Peak temperature ranges from 125°C to 250°C",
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
                  <CardContent className="p-6 space-y-4">
                    <p className="leading-relaxed text-lg">
                      Our Printed Circuit Board Fabrication abilities include a
                      wide diversity of Densities, Layer Counts, Materials,
                      Processes and Finishes. We are renowned for the quick
                      turnarounds – 2 Layer PCB projects as fast as the same day
                      or Multi-Layer PCB projects as fast as 24 hours. We are
                      market leaders in the design and manufacture of Burn-in
                      Boards (BIB). Burn in Board is a printed circuit board
                      that functions as a jig in the Burn-in process. The
                      Burn-in Board is used as part of the ASIC reliability
                      testing process during which the printed circuit board
                      components are stressed to detect failures. Burn in Boards
                      consist of sockets to accommodate the tested ASICs and are
                      designed to withstand high temperatures during tests. Our
                      experts ensure that all active/passive components and
                      connectors comply with the high-temperature requirements,
                      and all materials and components meet the high-temperature
                      and the oven ageing requirements.
                    </p>
                    <p className="leading-relaxed text-lg">
                      Starting from material selection to component selection,
                      based on the test nature, we carefully choose everything
                      to meet the required specifications. We provide boards for
                      all system types, with solutions available for various
                      test conditions including HTOL, LTOL, PTC, HAST and 85/85.
                      Each burn-in board is designed by engineers specializing
                      in burn-in board design and can be tailored to meet the
                      customers application requirements and specifications.
                    </p>
                    <p className="leading-relaxed text-lg">
                      We provide quick turnaround time for both Universal board
                      designs and Custom printed circuit board designs. Skilled
                      in managing all sizes, versatile complexities, BGA, LGA,
                      QFP, DIP, custom-sockets and multiple layers for both
                      prototype and production quantity. We do burn-in board
                      manufacturing for various peak temperature ranges from 125
                      Deg C to 250 Deg C using High Tg FR4 or Special Polyimide
                      materials based on the applicable test temperatures.
                    </p>

                    <div>
                      <h3 className="text-xl font-semibold mb-2">Services</h3>
                      <ul className="space-y-2">
                        {[
                          "Design, layout, and testing for all types, sizes, and complexities",
                          "Engineering support for designs of all complexities",
                          "Prototype to Production quantities",
                          "Mechanical design for custom heatsinks",
                          "Vector development available",
                        ].map((service, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="text-green-600 w-5 h-5 mt-1" />
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold mb-2">Features</h3>
                      <ul className="space-y-2">
                        {[
                          "Dedicated and Universal board designs",
                          "Expertise across Product Development (Design, Fabrication, Assembly and Testing)",
                          "200°C maximum service temperature",
                          "Gold-plated connectors and socket lands",
                          "Range of burn-in board styles available",
                          "BGA, LGA, PGA, QFP, TSOP, micro-BGA, SOJ, PLCC, DIP, or custom-designed sockets",
                          "-55°C to +150°C temperature range (up to 250°C with special board materials)",
                          "Tin-lead or tin-silver wave soldering",
                          "Loader/unloader compatibility",
                        ].map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="text-green-600 w-5 h-5 mt-1" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="specifications" className="mt-6">
                <Card>
                  <CardContent className="p-6 ">
                    <div className="overflow-x-auto">
                      <Table className="w-full border border-gray-300">
                        <thead>
                          <tr className="bg-gray-100">
                            <th
                              className="border border-gray-300 text-left px-4 py-2 text-center"
                              rowSpan={2}
                            >
                              Parameter
                            </th>
                            <th
                              className="border border-gray-300 text-center px-4 py-2"
                              colSpan={2}
                            >
                              Units
                            </th>
                          </tr>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 text-left px-4 py-2 text-center">
                              mm
                            </th>
                            <th className="border border-gray-300 text-left px-4 py-2 text-center">
                              inches
                            </th>
                          </tr>
                        </thead>
                        <tbody className="text-center">
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Layer Count
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              02 to 14
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.078 to 0.55
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Base Materials
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              FR-4 High Tg, Polyimide, Nelco
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              FR-4 High Tg, Polyimide, Nelco
                            </td>
                          </tr>

                          <tr>
                            <td
                              className="border border-gray-300 px-4 py-2"
                              rowSpan={3}
                            >
                              Thickness Range
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              1.57
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.062&quot;
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              2.36
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.093&quot;
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              3.2
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.125&quot;
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Conductor Width
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.08
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.003&quot;
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Conductor Space
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.08
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.003&quot;
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Hole Diameter
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              ø 0.15
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              ø 0.006
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Surface Treatment
                              <p>(Hard Gold and Electroless Gold Plating)</p>
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              1.3 μm
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              50 μm
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Etc
                            </td>
                            <td
                              className="border border-gray-300 px-4 py-2"
                              colSpan={2}
                            >
                              HPL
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
                  <CardContent className="p-6 ">
                    <h3 className="text-2xl font-semibold mb-4">
                      Applications
                    </h3>
                    <ul className="space-y-3 md:space-y-2">
                      {[
                        "Semiconductor reliability testing",
                        "ASIC burn-in procedures",
                        "High-temperature component validation",
                        "Quality assurance in electronics manufacturing",
                        "Thermal stress testing for integrated circuits",
                      ].map((application, index) => (
                        <li key={index} className="flex items-center">
                          <ChevronRight className="h-5 w-5 text-primary mr-2" />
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
