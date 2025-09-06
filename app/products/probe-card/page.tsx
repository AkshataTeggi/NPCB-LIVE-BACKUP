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

// export default function ProbeCardPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen pt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[45vh] md:h-[40vh] lg:h-[50vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold py-2 lg:mt-20 mt-20">
//                   PCB PROBE CARD
//                 </h1>
//                 <p className="text-sm sm:text-base md:text-xl max-w-md mx-auto">
//                   High-performance interface for semiconductor wafer testing
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex justify-center mt-4 sm:mt-6" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 md:-ml-96 md:mr-96">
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
//                         href="/products/probe-card"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         PCB Probe Card
//                       </Link>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         <div className="container py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 flex">
//           <Sidebar />
//           <div className="flex-1 ml-8">
//             <div className="mb-8 sm:mb-12">
//               <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">PCB PROBE CARD</h1>
//               <p className="text-sm sm:text-base md:text-lg">
//                 High-performance interface for semiconductor wafer testing
//               </p>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
//               <Card>
//                 <CardContent className="p-4 sm:p-6">
//                   <Image
//                     src="/product/probe-card.jpg?height=400&width=600"
//                     alt="PCB Probe Card"
//                     width={600}
//                     height={400}
//                     layout="responsive"
//                     className="rounded-lg shadow-lg"
//                   />
//                 </CardContent>
//               </Card>
//               <div className="space-y-6">
//                 <Card>
//                   <CardHeader>
//                     <CardTitle>Product Highlights</CardTitle>
//                     <CardDescription>Key features of our PCB Probe Card</CardDescription>
//                   </CardHeader>
//                   <CardContent className="p-4 sm:p-6">
//                     <ul className="space-y-2 sm:space-y-3">
//                       {[
//                         "Interface for Logic device FT testing",
//                         "Interface for Mixed Signal device FT testing",
//                         "Interface for RF IC FT testing",
//                         "Interface for other device FT testing",
//                         "High-performance electrical path",
//                         "Customizable for specific requirements",
//                         "Available in epoxy and blade types",
//                       ].map((feature, index) => (
//                         <li key={index} className="flex items-center">
//                           <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
//                           <span className="text-sm sm:text-base">{feature}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </CardContent>
//                 </Card>
//                 <Link href="/request" className="block">
//                   <Button className="w-full">Request a Quote</Button>
//                 </Link>
//               </div>
//             </div>

//             <Tabs defaultValue="overview" className="mt-12">
//               <TabsList className="grid w-full grid-cols-3">
//                               <TabsTrigger value="overview" className="text-xs sm:text-sm md:text-base lg:text-lg">
//                                 Overview
//                               </TabsTrigger>
//                               <TabsTrigger value="specifications" className="text-xs sm:text-sm md:text-base lg:text-lg">
//                                 Specifications
//                               </TabsTrigger>
//                               <TabsTrigger value="applications" className="text-xs sm:text-sm md:text-base lg:text-lg">
//                                 Applications
//                               </TabsTrigger>
//                             </TabsList>
//               <TabsContent value="overview" className="mt-6">
//                 <Card>
//                   <CardContent className="p-4 sm:p-6">
//                     <p className="text-sm sm:text-base md:text-lg leading-relaxed">
//                       Our PCB Probe Cards are designed to provide an electrical path between the test system and the
//                       circuits on the wafer, enabling testing and validation at the wafer level before dicing and
//                       packaging. We offer a range of high-performance probe cards to help lower production costs and
//                       improve productivity, including both standard and custom designs for special applications.
//                     </p>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="specifications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-4 sm:p-6 overflow-x-auto">
//                     <Table>
//                       <TableHeader>
//                         <TableRow>
//                           <TableHead className="text-xs sm:text-sm md:text-base">Parameter</TableHead>
//                           <TableHead className="text-xs sm:text-sm md:text-base">mm</TableHead>
//                           <TableHead className="text-xs sm:text-sm md:text-base">inches</TableHead>
//                         </TableRow>
//                       </TableHeader>
//                       <TableBody>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Layer Count</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">14 to 52</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">0.55 to 2.05</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Base Materials</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base" colSpan={2}>
//                             FR-4, FR-4 High Tg
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Thickness Range</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">4.8 to 6.5</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">0.19 to 0.26</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Conductor Width</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">≥ 0.075</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">≥ 0.003</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Conductor Space</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">0.1</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">0.004</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Hole Diameter</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">ø 0.30</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">ø 0.012</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Surface Treatment</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">1.3 μm</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">50 μm</TableCell>
//                         </TableRow>
//                       </TableBody>
//                     </Table>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="applications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-4 sm:p-6">
//                     <h3 className="text-xl sm:text-2xl font-semibold mb-4">Applications</h3>
//                     <ul className=" sm:grid-cols-2 gap-2 sm:gap-4 space-y-2 sm:space-y-2">
//                       {[
//                         "Multiple die testing",
//                         "Memory device testing",
//                         "Radio frequency testing",
//                         "Logic device testing",
//                         "High voltage device testing",
//                         "Mixed signal device testing",
//                       ].map((application, index) => (
//                         <li key={index} className="flex items-center">
//                           <ChevronRight className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
//                           <span className="text-sm sm:text-base">{application}</span>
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
//   CardHeader,
//   CardTitle,
//   CardDescription,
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

// export default function ProbeCardPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen pt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[45vh] md:h-[40vh] lg:h-[50vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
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
//               className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-4xl font-bold py-2 lg:mt-20 mt-28 md:mt-28 lg:mt-32">
//                   PCB PROBE CARD
//                 </h1>
//                 <p className="text-sm sm:text-base md:text-xl max-w-md mx-auto">
//                   High-performance interface for semiconductor wafer testing
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav
//                 className="relative z-10 flex justify-start mt-4 sm:mt-20"
//                 aria-label="Breadcrumb"
//               >
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 mb-2 -mt-5">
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
//                         href="/products/probe-card"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         PCB Probe Card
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
//           <div className="mt-8">
//             <h1 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">
//               PCB PROBE CARD
//             </h1>
//             <p className="text-sm sm:text-base mb-6">
//               High-performance interface for semiconductor wafer testing
//             </p>

//             <Card className="mb-6">
//               <CardContent className="p-4">
//                 <Image
//                   src="/product/probe-card.jpg"
//                   alt="PCB Probe Card"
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
//                 <CardDescription>
//                   Key features of our PCB Probe Card
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="p-4 pt-2">
//                 <ul className="space-y-2">
//                   {[
//                     "Interface for Logic device FT testing",
//                     "Interface for Mixed Signal device FT testing",
//                     "Interface for RF IC FT testing",
//                     "Interface for other device FT testing",
//                     "High-performance electrical path",
//                     "Customizable for specific requirements",
//                     "Available in epoxy and blade types",
//                   ].map((feature, index) => (
//                     <li key={index} className="flex items-start">
//                       <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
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
//                       We specialize in the design and manufacture of various
//                       types of Probe Cards. A probe card is an interface between
//                       an electronic test system and a semiconductor wafer.
//                       Typically the probe card is mechanically docked to a
//                       prober and electrically connected to a test device. Its
//                       primary purpose is to provide an electrical path between
//                       the test system and the circuits on the wafer, thereby
//                       permitting the testing and validation of the circuits at
//                       the wafer level, before they are diced and packaged. It
//                       consists, of a printed circuit board (PCB) and various
//                       form of contact elements, usually metallic, but possibly
//                       other materials as well.
//                     </p>
//                     <p className="leading-relaxed text-lg">
//                       Our extensive range of high-performance probe cards is
//                       designed & manufactured to help lower production costs &
//                       improve productivity. Our product range includes both
//                       standard probe cards for wafer test and probe cards for
//                       special applications where &quot;off the shelf&quot; probe
//                       cards might not suit the specific requirements. We offer
//                       epoxy and blade probe cards. Applications range from
//                       multiple die, memory, radio frequency to logic and high
//                       voltage probe cards.
//                     </p>
//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">Features</h3>
//                       <ul className="space-y-2">
//                         {[
//                           "Provide interface for Logic device FT testing",
//                           "Provide interface for Mixed Signal device FT testing",
//                           "Provide interface for RF IC FT testing",
//                           "Provide interface for other device FT testing",
//                         ].map((feature, idx) => (
//                           <li key={idx} className="flex items-start gap-2">
//                             <CheckCircle className="text-green-600 w-5 h-5 mt-1 shrink-0" />
//                             <span className="leading-snug">{feature}</span>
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
//                                 14 to 52
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.55 to 2.05
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Base Materials
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 FR-4, FR-4 High Tg
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 FR-4, FR-4 High Tg
//                               </td>
//                             </tr>

//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Thickness Range
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 4.8 to 6.5
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.19 to 0.26
//                               </td>
//                             </tr>

//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Conductor Width
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.075
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.003
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Conductor Space
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.1
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.004
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Hole Diameter
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 ø 0.30
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 ø 0.012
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
//                         "Multiple die testing",
//                         "Memory device testing",
//                         "Radio frequency testing",
//                         "Logic device testing",
//                         "High voltage device testing",
//                         "Mixed signal device testing",
//                       ].map((application, index) => (
//                         <li key={index} className="flex items-start">
//                           <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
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
//         <div className="hidden lg:flex container py-8 md:py-16 px-4 sm:px-6 lg:px-8">
//           <Sidebar />
//           <div className="flex-1 ml-8">
//             <div className="mb-8 sm:mb-12">
//               <h1 className="text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">
//                 PCB PROBE CARD
//               </h1>
//               <p className="text-base md:text-lg">
//                 High-performance interface for semiconductor wafer testing
//               </p>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
//               <Card>
//                 <CardContent className="p-6">
//                   <Image
//                     src="/product/probe-card.jpg"
//                     alt="PCB Probe Card"
//                     width={600}
//                     height={400}
//                     className="w-full h-auto rounded-lg shadow-lg"
//                   />
//                 </CardContent>
//               </Card>
//               <div className="space-y-6">
//                 <Card>
//                   <CardHeader>
//                     <CardTitle>Product Highlights</CardTitle>
//                     <CardDescription>
//                       Key features of our PCB Probe Card
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <ul className="space-y-3">
//                       {[
//                         "Interface for Logic device FT testing",
//                         "Interface for Mixed Signal device FT testing",
//                         "Interface for RF IC FT testing",
//                         "Interface for other device FT testing",
//                         "High-performance electrical path",
//                         "Customizable for specific requirements",
//                         "Available in epoxy and blade types",
//                       ].map((feature, index) => (
//                         <li key={index} className="flex items-center">
//                           <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
//                           <span>{feature}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </CardContent>
//                 </Card>
//                 <Link href="/request" className="block">
//                   <Button className="w-full">Request a Quote</Button>
//                 </Link>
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
//                       We specialize in the design and manufacture of various
//                       types of Probe Cards. A probe card is an interface between
//                       an electronic test system and a semiconductor wafer.
//                       Typically the probe card is mechanically docked to a
//                       prober and electrically connected to a test device. Its
//                       primary purpose is to provide an electrical path between
//                       the test system and the circuits on the wafer, thereby
//                       permitting the testing and validation of the circuits at
//                       the wafer level, before they are diced and packaged. It
//                       consists, of a printed circuit board (PCB) and various
//                       form of contact elements, usually metallic, but possibly
//                       other materials as well.
//                     </p>
//                     <p className="leading-relaxed text-lg">
//                       Our extensive range of high-performance probe cards is
//                       designed & manufactured to help lower production costs &
//                       improve productivity. Our product range includes both
//                       standard probe cards for wafer test and probe cards for
//                       special applications where &quot;off the shelf&quot; probe
//                       cards might not suit the specific requirements. We offer
//                       epoxy and blade probe cards. Applications range from
//                       multiple die, memory, radio frequency to logic and high
//                       voltage probe cards.
//                     </p>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">Features</h3>
//                       <ul className="space-y-2">
//                         {[
//                           "Provide interface for Logic device FT testing",
//                           "Provide interface for Mixed Signal device FT testing",
//                           "Provide interface for RF IC FT testing",
//                           "Provide interface for other device FT testing",
//                         ].map((feature, idx) => (
//                           <li key={idx} className="flex items-start gap-2">
//                             <CheckCircle className="text-green-600 w-5 h-5 mt-1 shrink-0" />
//                             <span className="leading-snug">{feature}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="specifications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-6">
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
//                               14 to 52
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.55 to 2.05
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Base Materials
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               FR-4, FR-4 High Tg
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               FR-4, FR-4 High Tg
//                             </td>
//                           </tr>

//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Thickness Range
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               4.8 to 6.5
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.19 to 0.26
//                             </td>
//                           </tr>

//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Conductor Width
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.075
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.003
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Conductor Space
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.1
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.004
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Hole Diameter
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               ø 0.30
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               ø 0.012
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
//                   <CardContent className="p-6">
//                     <h3 className="text-2xl font-semibold mb-4">
//                       Applications
//                     </h3>
//                     <ul className="space-y-3">
//                       {[
//                         "Multiple die testing",
//                         "Memory device testing",
//                         "Radio frequency testing",
//                         "Logic device testing",
//                         "High voltage device testing",
//                         "Mixed signal device testing",
//                       ].map((application, index) => (
//                         <li key={index} className="flex items-center">
//                           <ChevronRight className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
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
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { ChevronRight, CheckCircle, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProbeCardPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen pt-16 bg-gradient-to-b from-gray-50 to-white">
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
                PCB PROBE CARD
              </h1>
              <p className="text-sm sm:text-base md:text-xl  text-center md:mt-4 leading-relaxed mt-2">
                High-performance interface for semiconductor wafer testing
              </p>
            </div>
          </motion.header>
        </section>

        {/* BREADCRUMB - OUTSIDE HERO SECTION & INSIDE CONTAINER */}
        <nav className="w-full bg-white py-3">
          <div className="container  md:px-8 text-gray-700 mt-1 md:mt-5">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li className="inline-flex items-center">
                <a
                  href="/"
                  className="inline-flex items-center text-sm font-medium hover:text-primary"
                >
                  <Home className="w-4 h-4 mr-1" />
                  Home
                </a>
              </li>
              <li>
                <div className="flex items-center">
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                  <a
                    href="/products"
                    className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                  >
                    Products
                  </a>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                  <a
                    href="/products/probe-card"
                    className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                  >
                    PCB PROBE CARD
                  </a>
                </div>
              </li>
            </ol>
          </div>
        </nav>

        {/* Mobile layout - Now with visible sidebar */}
        <div className="lg:hidden">
          <div className="container px-4 py-6">
            {/* Mobile Sidebar - Now clearly visible */}
            <div className="mb-8">
              <Sidebar />
            </div>

            {/* Main Content */}
            <div>
              <h1 className="text-sm sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-4">
                PCB PROBE CARD
              </h1>
              <p className="text-sm sm:text-base mb-6">
                High-performance interface for semiconductor wafer testing
              </p>

              <Card className="mb-6">
                <CardContent className="p-4">
                  <Image
                    src="/product/probe-card.jpg"
                    alt="PCB Probe Card"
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
                  <CardDescription>
                    Key features of our PCB Probe Card
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-2">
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
                        We specialize in the design and manufacture of various
                        types of Probe Cards. A probe card is an interface
                        between an electronic test system and a semiconductor
                        wafer. Typically the probe card is mechanically docked
                        to a prober and electrically connected to a test device.
                        Its primary purpose is to provide an electrical path
                        between the test system and the circuits on the wafer,
                        thereby permitting the testing and validation of the
                        circuits at the wafer level, before they are diced and
                        packaged. It consists, of a printed circuit board (PCB)
                        and various form of contact elements, usually metallic,
                        but possibly other materials as well.
                      </p>
                      <p className="leading-relaxed text-sm sm:text-base md:text-lg">
                        Our extensive range of high-performance probe cards is
                        designed & manufactured to help lower production costs &
                        improve productivity. Our product range includes both
                        standard probe cards for wafer test and probe cards for
                        special applications where &quot;off the shelf&quot;
                        probe cards might not suit the specific requirements. We
                        offer epoxy and blade probe cards. Applications range
                        from multiple die, memory, radio frequency to logic and
                        high voltage probe cards.
                      </p>
                      <div>
                        <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-2">
                          Features
                        </h3>
                        <ul className="space-y-2">
                          {[
                            "Provide interface for Logic device FT testing",
                            "Provide interface for Mixed Signal device FT testing",
                            "Provide interface for RF IC FT testing",
                            "Provide interface for other device FT testing",
                          ].map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle className="text-green-600 w-5 h-5 mt-1 flex-shrink-0" />
                              <span className="leading-snug text-sm sm:text-base">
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
                                  14 to 52
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  0.55 to 2.05
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Base Materials
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  FR-4, FR-4 High Tg
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  FR-4, FR-4 High Tg
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Thickness Range
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  4.8 to 6.5
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  0.19 to 0.26
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Conductor Width
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  0.075
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  0.003
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Conductor Space
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  0.1
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  0.004
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Hole Diameter
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  ø 0.30
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  ø 0.012
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Surface Treatment
                                  <p>
                                    (Hard Gold and Electroless Gold Plating)
                                  </p>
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
                          "Multiple die testing",
                          "Memory device testing",
                          "Radio frequency testing",
                          "Logic device testing",
                          "High voltage device testing",
                          "Mixed signal device testing",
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
        </div>

        {/* Desktop layout - Keep as is */}
        <div className="hidden lg:flex container py-8 md:py-16 px-4 sm:px-6 lg:px-8">
          <Sidebar />
          <div className="flex-1 ml-8">
            <div className="mb-8 sm:mb-12">
              <h1 className="text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">
                PCB PROBE CARD
              </h1>
              <p className="text-base md:text-lg">
                High-performance interface for semiconductor wafer testing
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <Card>
                <CardContent className="p-6">
                  <Image
                    src="/product/probe-card.jpg"
                    alt="PCB Probe Card"
                    width={600}
                    height={400}
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                </CardContent>
              </Card>
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Product Highlights</CardTitle>
                    <CardDescription>
                      Key features of our PCB Probe Card
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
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
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <Link href="/request" className="block">
                  <Button className="w-full">Request a Quote</Button>
                </Link>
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
                      We specialize in the design and manufacture of various
                      types of Probe Cards. A probe card is an interface between
                      an electronic test system and a semiconductor wafer.
                      Typically the probe card is mechanically docked to a
                      prober and electrically connected to a test device. Its
                      primary purpose is to provide an electrical path between
                      the test system and the circuits on the wafer, thereby
                      permitting the testing and validation of the circuits at
                      the wafer level, before they are diced and packaged. It
                      consists, of a printed circuit board (PCB) and various
                      form of contact elements, usually metallic, but possibly
                      other materials as well.
                    </p>
                    <p className="leading-relaxed text-lg">
                      Our extensive range of high-performance probe cards is
                      designed & manufactured to help lower production costs &
                      improve productivity. Our product range includes both
                      standard probe cards for wafer test and probe cards for
                      special applications where &quot;off the shelf&quot; probe
                      cards might not suit the specific requirements. We offer
                      epoxy and blade probe cards. Applications range from
                      multiple die, memory, radio frequency to logic and high
                      voltage probe cards.
                    </p>

                    <div>
                      <h3 className="text-xl font-semibold mb-2">Features</h3>
                      <ul className="space-y-2">
                        {[
                          "Provide interface for Logic device FT testing",
                          "Provide interface for Mixed Signal device FT testing",
                          "Provide interface for RF IC FT testing",
                          "Provide interface for other device FT testing",
                        ].map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="text-green-600 w-5 h-5 mt-1 shrink-0" />
                            <span className="leading-snug">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="specifications" className="mt-6">
                <Card>
                  <CardContent className="p-6">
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
                              14 to 52
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.55 to 2.05
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Base Materials
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              FR-4, FR-4 High Tg
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              FR-4, FR-4 High Tg
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Thickness Range
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              4.8 to 6.5
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.19 to 0.26
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Conductor Width
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.075
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.003
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Conductor Space
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.1
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.004
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Hole Diameter
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              ø 0.30
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              ø 0.012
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
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-semibold mb-4">
                      Applications
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Multiple die testing",
                        "Memory device testing",
                        "Radio frequency testing",
                        "Logic device testing",
                        "High voltage device testing",
                        "Mixed signal device testing",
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
