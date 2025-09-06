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

// export default function RFMicrowavePCBBoardsPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[40vh] md:h-[50vh] lg:h-[60vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />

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
//                     <div className="flex items-center">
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

//         <div className="container px-4 py-8 sm:py-12 md:py-16 lg:py-20 flex">
//           <Sidebar />
//           <div className="flex-1 ml-8">
//             <div>
//               <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-5">
//                 RF & MICROWAVE PCB BOARDS
//               </h1>
//               <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-4 sm:mb-5 md:mb-6 lg:mb-8">
//                 High-frequency circuit solutions for advanced communication systems
//               </p>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-10 items-start">
//               <div>
//                 <Card>
//                   <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
//                     <Image
//                       src="/product/rf-microwave.jpg"
//                       height="400"
//                       width="600"
//                       alt="RF & MICROWAVE PCB BOARDS"
//                       className="w-full h-auto rounded-lg shadow-lg"
//                     />
//                   </CardContent>
//                 </Card>
//               </div>
//               <div>
//                 <Card>
//                   <CardHeader>
//                     <CardTitle>Product Highlights</CardTitle>
//                     <CardDescription>Key features of our RF & Microwave PCB Boards</CardDescription>
//                   </CardHeader>
//                   <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
//                     <ul className="space-y-1 sm:space-y-2 md:space-y-3">
//                       {[
//                         "High-frequency performance",
//                         "Low signal loss",
//                         "Controlled impedance",
//                         "Excellent thermal management",
//                         "Customizable for specific RF/microwave applications",
//                         "Compatible with various RF components",
//                         "Advanced materials for optimal performance",
//                       ].map((feature, index) => (
//                         <li key={index} className="flex items-center">
//                           <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-green-500 mr-2" />
//                           <span className="text-xs sm:text-sm md:text-base lg:text-lg">{feature}</span>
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

//             <Tabs defaultValue="overview" className="mt-8 sm:mt-10 md:mt-12 lg:mt-16">
//               <TabsList className="grid w-full grid-cols-3">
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
//                   <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
//                     <p className="leading-relaxed text-lg">
//                       Our RF & Microwave PCB Boards are designed for high-frequency applications, offering superior
//                       performance in advanced communication systems. These boards are engineered to minimize signal
//                       loss, control impedance, and manage thermal issues effectively. With our expertise in
//                       high-frequency circuit design and manufacturing, we provide customized solutions that meet the
//                       exacting demands of RF and microwave applications across various industries.
//                     </p>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="specifications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
//                     <div className="overflow-x-auto">
//                       <Table>
//                         <TableHeader>
//                           <TableRow>
//                             <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg">Parameter</TableHead>
//                             <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg">Specification</TableHead>
//                           </TableRow>
//                         </TableHeader>
//                         <TableBody>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
//                               Frequency Range
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">Up to 77 GHz</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
//                               Substrate Materials
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
//                               Rogers, Taconic, Arlon, PTFE, and more
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
//                               Dielectric Constant (Dk)
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">2.2 to 10.2</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
//                               Loss Tangent (Df)
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
//                               As low as 0.0009
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
//                               Copper Thickness
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">0.5 oz to 2 oz</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
//                               Minimum Line Width/Spacing
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">3 mil / 3 mil</TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">
//                               Impedance Control
//                             </TableCell>
//                             <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg">±5% to ±10%</TableCell>
//                           </TableRow>
//                         </TableBody>
//                       </Table>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="applications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6">
//                     <h3 className="text-2xl font-semibold mb-4">Key Applications</h3>
//                     <ul className="space-y-1 sm:space-y-2 md:space-y-3">
//                       {[
//                         "5G and 6G communication systems",
//                         "Satellite communications",
//                         "Radar systems",
//                         "Wireless networking equipment",
//                         "IoT devices with RF capabilities",
//                         "Aerospace and defense electronics",
//                         "Medical imaging and diagnostic equipment",
//                         "Automotive radar and communication systems",
//                         "Test and measurement equipment",
//                       ].map((application, index) => (
//                         <li key={index} className="flex items-center">
//                           <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 text-blue-500 mr-2" />
//                           <span className="text-xs sm:text-sm md:text-base lg:text-lg">{application}</span>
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

// export default function RFMicrowavePCBBoardsPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[40vh] md:h-[50vh] lg:h-[60vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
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
//               className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 lg:py-10 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold py-2 mt-20 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-[120px]">
//                   RF (Radio Frequency) & Microwave PCB
//                 </h1>
//                 <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl max-w-md mx-auto lg:mt-2">
//                   High-frequency circuit solutions for advanced communication
//                   systems
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav
//                 className="relative z-10 flex justify-start mt-2 md:mt-20"
//                 aria-label="Breadcrumb"
//               >
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3">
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
//                         href="/products/rf-microwave-pcb-boards"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         RF (Radio Frequency) & Microwave PCB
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
//               {" "}
//               RF (Radio Frequency) & Microwave PCB
//             </h1>
//             <p className="text-sm sm:text-base mb-6">
//               High-frequency circuit solutions for advanced communication
//               systems
//             </p>

//             <Card className="mb-6">
//               <CardContent className="p-4">
//                 <Image
//                   src="/product/rf-microwave.jpg"
//                   alt="RF & MICROWAVE PCB BOARDS"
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
//                   Key features of our RF & Microwave PCB Boards
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="p-4 pt-2">
//                 <ul className="space-y-2">
//                   {[
//                     "High-frequency performance",
//                     "Low signal loss",
//                     "Controlled impedance",
//                     "Excellent thermal management",
//                     "Customizable for specific RF/microwave applications",
//                     "Compatible with various RF components",
//                     "Advanced materials for optimal performance",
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
//                     <p className="text-lg leading-relaxed">
//                       RF (Radio Frequency) and Microwave PCBs are specially
//                       designed to operate at high frequencies, typically ranging
//                       from 100 MHz to 30 GHz and beyond. These boards are
//                       critical in applications such as wireless communication
//                       systems, radar, aerospace, satellite, and medical devices,
//                       where signal integrity, low loss, and minimal interference
//                       are essential.
//                     </p>
//                     <p className="text-lg leading-relaxed">
//                       They are built using specialized high-frequency laminates
//                       like PTFE (Teflon), Rogers, Isola, or Taconic, which offer
//                       low dielectric loss and consistent electrical performance.
//                       The design and fabrication of RF/microwave PCBs require
//                       tight control over trace dimensions, impedance, and
//                       material properties to ensure stable and reliable signal
//                       transmission.
//                     </p>
//                     <p className="text-lg leading-relaxed">
//                       At Network PCB, we support complex RF designs, including
//                       multi-layer, hybrid stack-ups, and mixed-material builds,
//                       tailored to meet stringent electrical and mechanical
//                       requirements.
//                     </p>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2 mt-5">
//                         Features
//                       </h3>
//                       <ul className="space-y-2">
//                         {[
//                           " Close etch tolerances on critical RF features ",
//                           "Back drill for precision stub removal ",
//                           "Conductive, nonconductive, and partial hole fill options ",
//                           "Surface finishes include ENIG, ENEPIG, Hard and soft wire bondable gold, Immersion Silver ",
//                           "Assembly & Testing capabilities for the boards that includes 6 Network analyzers with combined frequency sweep coverage of 50 MHz to 40 GHz & custom anechoic boxes for antenna measurements",
//                         ].map((feature, idx) => (
//                           <li key={idx} className="flex items-start gap-2">
//                             <CheckCircle className="text-green-600 w-5 h-5 mt-1 shrink-0" />
//                             <span className="leading-snug">{feature}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2 mt-5">
//                         Standards
//                       </h3>
//                       <p>
//                         Our extensive experience with a wide range of laminates
//                         and material systems, coupled with out state-of-art
//                         manufacturing capabilities enable us to produce PCBs
//                         that meet the requirements of MIL-PRF-31032, AS 9100,
//                         ITAR, IPC 6012, IPC6018 & NADCAP.
//                       </p>
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-semibold mb-2 mt-5">
//                         Materials
//                       </h3>
//                       <p>
//                         RF materials are usually some combination of PTFE,
//                         ceramics, hydrocarbon and various forms of glass
//                         reinforcements. Typical materials included PTFE with
//                         micro glass fiber or woven glass, ceramic-filled PTFE,
//                         FR4, etc.
//                       </p>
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
//                           <TableHeader>
//                             <TableRow className="bg-gray-100">
//                               <TableHead className="border border-gray-300 text-center">
//                                 Parameter
//                               </TableHead>
//                               <TableHead className="border border-gray-300 text-center">
//                                 Specification
//                               </TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody className="text-center">
//                             <TableRow>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Frequency Range
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Up to 77 GHz
//                               </TableCell>
//                             </TableRow>
//                             <TableRow>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Substrate Materials
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Rogers, Taconic, Arlon, PTFE, and more
//                               </TableCell>
//                             </TableRow>
//                             <TableRow>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Dielectric Constant (Dk)
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 2.2 to 10.2
//                               </TableCell>
//                             </TableRow>
//                             <TableRow>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Loss Tangent (Df)
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 As low as 0.0009
//                               </TableCell>
//                             </TableRow>
//                             <TableRow>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Copper Thickness
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 0.5 oz to 2 oz
//                               </TableCell>
//                             </TableRow>
//                             <TableRow>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Minimum Line Width/Spacing
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 3 mil / 3 mil
//                               </TableCell>
//                             </TableRow>
//                             <TableRow>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Impedance Control
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 ±5% to ±10%
//                               </TableCell>
//                             </TableRow>
//                           </TableBody>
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
//                       Key Applications
//                     </h3>
//                     <ul className="space-y-2">
//                       {[
//                         "5G and 6G communication systems",
//                         "Satellite communications",
//                         "Radar systems",
//                         "Wireless networking equipment",
//                         "IoT devices with RF capabilities",
//                         "Aerospace and defense electronics",
//                         "Medical imaging and diagnostic equipment",
//                         "Automotive radar and communication systems",
//                         "Test and measurement equipment",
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
//         <div className="hidden lg:flex container px-4 py-8 md:py-16">
//           <Sidebar />
//           <div className="flex-1 ml-8">
//             <div>
//               <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 lg:mb-5">
//                 RF (Radio Frequency) & Microwave PCB
//               </h1>
//               <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8">
//                 High-frequency circuit solutions for advanced communication
//                 systems
//               </p>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
//               <div>
//                 <Card>
//                   <CardContent className="p-6">
//                     <Image
//                       src="/product/rf-microwave.jpg"
//                       height={400}
//                       width={600}
//                       alt="RF & MICROWAVE PCB BOARDS"
//                       className="w-full h-auto rounded-lg shadow-lg"
//                     />
//                   </CardContent>
//                 </Card>
//               </div>
//               <div>
//                 <Card>
//                   <CardHeader>
//                     <CardTitle>Product Highlights</CardTitle>
//                     <CardDescription>
//                       Key features of our RF & Microwave PCB Boards
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <ul className="space-y-3">
//                       {[
//                         "High-frequency performance",
//                         "Low signal loss",
//                         "Controlled impedance",
//                         "Excellent thermal management",
//                         "Customizable for specific RF/microwave applications",
//                         "Compatible with various RF components",
//                         "Advanced materials for optimal performance",
//                       ].map((feature, index) => (
//                         <li key={index} className="flex items-center">
//                           <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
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
//                     <p className="text-lg leading-relaxed">
//                       RF (Radio Frequency) and Microwave PCBs are specially
//                       designed to operate at high frequencies, typically ranging
//                       from 100 MHz to 30 GHz and beyond. These boards are
//                       critical in applications such as wireless communication
//                       systems, radar, aerospace, satellite, and medical devices,
//                       where signal integrity, low loss, and minimal interference
//                       are essential.
//                     </p>
//                     <p className="text-lg leading-relaxed">
//                       They are built using specialized high-frequency laminates
//                       like PTFE (Teflon), Rogers, Isola, or Taconic, which offer
//                       low dielectric loss and consistent electrical performance.
//                       The design and fabrication of RF/microwave PCBs require
//                       tight control over trace dimensions, impedance, and
//                       material properties to ensure stable and reliable signal
//                       transmission.
//                     </p>
//                     <p className="text-lg leading-relaxed">
//                       At Network PCB, we support complex RF designs, including
//                       multi-layer, hybrid stack-ups, and mixed-material builds,
//                       tailored to meet stringent electrical and mechanical
//                       requirements.
//                     </p>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2 mt-5">
//                         Features
//                       </h3>
//                       <ul className="space-y-2">
//                         {[
//                           " Close etch tolerances on critical RF features ",
//                           "Back drill for precision stub removal ",
//                           "Conductive, nonconductive, and partial hole fill options ",
//                           "Surface finishes include ENIG, ENEPIG, Hard and soft wire bondable gold, Immersion Silver ",
//                           "Assembly & Testing capabilities for the boards that includes 6 Network analyzers with combined frequency sweep coverage of 50 MHz to 40 GHz & custom anechoic boxes for antenna measurements",
//                         ].map((feature, idx) => (
//                           <li key={idx} className="flex items-start gap-2">
//                             <CheckCircle className="text-green-600 w-5 h-5 mt-1 shrink-0" />
//                             <span className="leading-snug">{feature}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2 mt-5">
//                         Standards
//                       </h3>
//                       <p>
//                         Our extensive experience with a wide range of laminates
//                         and material systems, coupled with out state-of-art
//                         manufacturing capabilities enable us to produce PCBs
//                         that meet the requirements of MIL-PRF-31032, AS 9100,
//                         ITAR, IPC 6012, IPC6018 & NADCAP.
//                       </p>
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-semibold mb-2 mt-5">
//                         Materials
//                       </h3>
//                       <p>
//                         RF materials are usually some combination of PTFE,
//                         ceramics, hydrocarbon and various forms of glass
//                         reinforcements. Typical materials included PTFE with
//                         micro glass fiber or woven glass, ceramic-filled PTFE,
//                         FR4, etc.
//                       </p>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="specifications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-6">
//                     <div className="overflow-x-auto">
//                       <Table className="w-full border border-gray-300">
//                         <TableHeader>
//                           <TableRow className="bg-gray-100">
//                             <TableHead className="border border-gray-300 text-center">
//                               Parameter
//                             </TableHead>
//                             <TableHead className="border border-gray-300 text-center">
//                               Specification
//                             </TableHead>
//                           </TableRow>
//                         </TableHeader>
//                         <TableBody className="text-center">
//                           <TableRow>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Frequency Range
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Up to 77 GHz
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Substrate Materials
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Rogers, Taconic, Arlon, PTFE, and more
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Dielectric Constant (Dk)
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               2.2 to 10.2
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Loss Tangent (Df)
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               As low as 0.0009
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Copper Thickness
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               0.5 oz to 2 oz
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Minimum Line Width/Spacing
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               3 mil / 3 mil
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Impedance Control
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               ±5% to ±10%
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
//                   <CardContent className="p-6">
//                     <h3 className="text-2xl font-semibold mb-4">
//                       Key Applications
//                     </h3>
//                     <ul className="space-y-3">
//                       {[
//                         "5G and 6G communication systems",
//                         "Satellite communications",
//                         "Radar systems",
//                         "Wireless networking equipment",
//                         "IoT devices with RF capabilities",
//                         "Aerospace and defense electronics",
//                         "Medical imaging and diagnostic equipment",
//                         "Automotive radar and communication systems",
//                         "Test and measurement equipment",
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

export default function RFMicrowavePCBBoardsPage() {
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
          <div className="absolute inset-0 bg-black opacity-60" />

          {/* Content */}
          <motion.header
            className="container relative z-10 text-primary-foreground px-4 py-4 md:py-8"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col items-center justify-center text-center px-4 md:px-6">
              <h1 className="text-xl md:text-4xl font-bold mt-10 md:mt-10 mb-2">
                RF (Radio Frequency) & Microwave PCB
              </h1>
              <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed mt-2">
                High-frequency circuit solutions for advanced communication
                systems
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
                  href="/products/rf-microwave-pcb-boards"
                  className="text-sm font-medium hover:text-primary"
                >
                  RF (Radio Frequency) & Microwave PCB
                </a>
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
                RF (Radio Frequency) & Microwave PCB
              </h1>
              <p className="text-sm sm:text-base mb-6">
                High-frequency circuit solutions for advanced communication
                systems
              </p>

              <Card className="mb-6">
                <CardContent className="p-4">
                  <Image
                    src="/product/rf-microwave.png"
                    alt="RF & MICROWAVE PCB BOARDS"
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
                    Key features of our RF & Microwave PCB Boards
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-2">
                  <ul className="space-y-2">
                    {[
                      "High-frequency performance",
                      "Low signal loss",
                      "Controlled impedance",
                      "Excellent thermal management",
                      "Customizable for specific RF/microwave applications",
                      "Compatible with various RF components",
                      "Advanced materials for optimal performance",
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
                      <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                        RF (Radio Frequency) and Microwave PCBs are specially
                        designed to operate at high frequencies, typically
                        ranging from 100 MHz to 30 GHz and beyond. These boards
                        are critical in applications such as wireless
                        communication systems, radar, aerospace, satellite, and
                        medical devices, where signal integrity, low loss, and
                        minimal interference are essential.
                      </p>
                      <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                        They are built using specialized high-frequency
                        laminates like PTFE (Teflon), Rogers, Isola, or Taconic,
                        which offer low dielectric loss and consistent
                        electrical performance. The design and fabrication of
                        RF/microwave PCBs require tight control over trace
                        dimensions, impedance, and material properties to ensure
                        stable and reliable signal transmission.
                      </p>
                      <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                        At Network PCB, we support complex RF designs, including
                        multi-layer, hybrid stack-ups, and mixed-material
                        builds, tailored to meet stringent electrical and
                        mechanical requirements.
                      </p>

                      <div>
                        <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-2 mt-5">
                          Features
                        </h3>
                        <ul className="space-y-2">
                          {[
                            " Close etch tolerances on critical RF features ",
                            "Back drill for precision stub removal ",
                            "Conductive, nonconductive, and partial hole fill options ",
                            "Surface finishes include ENIG, ENEPIG, Hard and soft wire bondable gold, Immersion Silver ",
                            "Assembly & Testing capabilities for the boards that includes 6 Network analyzers with combined frequency sweep coverage of 50 MHz to 40 GHz & custom anechoic boxes for antenna measurements",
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

                      <div>
                        <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-2 mt-5">
                          Standards
                        </h3>
                        <p className="text-sm sm:text-base">
                          Our extensive experience with a wide range of
                          laminates and material systems, coupled with out
                          state-of-art manufacturing capabilities enable us to
                          produce PCBs that meet the requirements of
                          MIL-PRF-31032, AS 9100, ITAR, IPC 6012, IPC6018 &
                          NADCAP.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-2 mt-5">
                          Materials
                        </h3>
                        <p className="text-sm sm:text-base">
                          RF materials are usually some combination of PTFE,
                          ceramics, hydrocarbon and various forms of glass
                          reinforcements. Typical materials included PTFE with
                          micro glass fiber or woven glass, ceramic-filled PTFE,
                          FR4, etc.
                        </p>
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
                            <TableHeader>
                              <TableRow className="bg-gray-100">
                                <TableHead className="border border-gray-300 text-center">
                                  Parameter
                                </TableHead>
                                <TableHead className="border border-gray-300 text-center">
                                  Specification
                                </TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody className="text-center">
                              <TableRow>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Frequency Range
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Up to 77 GHz
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Substrate Materials
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Rogers, Taconic, Arlon, PTFE, and more
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Dielectric Constant (Dk)
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  2.2 to 10.2
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Loss Tangent (Df)
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  As low as 0.0009
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Copper Thickness
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  0.5 oz to 2 oz
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Minimum Line Width/Spacing
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  3 mil / 3 mil
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Impedance Control
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  ±5% to ±10%
                                </TableCell>
                              </TableRow>
                            </TableBody>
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
                        Key Applications
                      </h3>
                      <ul className="space-y-2">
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
        <div className="hidden lg:flex container px-4 py-8 md:py-16">
          <Sidebar />
          <div className="flex-1 ml-8">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 lg:mb-5">
                RF (Radio Frequency) & Microwave PCB
              </h1>
              <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8">
                High-frequency circuit solutions for advanced communication
                systems
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div>
                <Card>
                  <CardContent className="p-6">
                    <Image
                      src="/product/rf-microwave.png"
                      height={400}
                      width={600}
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
                    <CardDescription>
                      Key features of our RF & Microwave PCB Boards
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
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
                  <CardContent className="p-6 space-y-4">
                    <p className="text-lg leading-relaxed">
                      RF (Radio Frequency) and Microwave PCBs are specially
                      designed to operate at high frequencies, typically ranging
                      from 100 MHz to 30 GHz and beyond. These boards are
                      critical in applications such as wireless communication
                      systems, radar, aerospace, satellite, and medical devices,
                      where signal integrity, low loss, and minimal interference
                      are essential.
                    </p>
                    <p className="text-lg leading-relaxed">
                      They are built using specialized high-frequency laminates
                      like PTFE (Teflon), Rogers, Isola, or Taconic, which offer
                      low dielectric loss and consistent electrical performance.
                      The design and fabrication of RF/microwave PCBs require
                      tight control over trace dimensions, impedance, and
                      material properties to ensure stable and reliable signal
                      transmission.
                    </p>
                    <p className="text-lg leading-relaxed">
                      At Network PCB, we support complex RF designs, including
                      multi-layer, hybrid stack-ups, and mixed-material builds,
                      tailored to meet stringent electrical and mechanical
                      requirements.
                    </p>

                    <div>
                      <h3 className="text-xl font-semibold mb-2 mt-5">
                        Features
                      </h3>
                      <ul className="space-y-2">
                        {[
                          " Close etch tolerances on critical RF features ",
                          "Back drill for precision stub removal ",
                          "Conductive, nonconductive, and partial hole fill options ",
                          "Surface finishes include ENIG, ENEPIG, Hard and soft wire bondable gold, Immersion Silver ",
                          "Assembly & Testing capabilities for the boards that includes 6 Network analyzers with combined frequency sweep coverage of 50 MHz to 40 GHz & custom anechoic boxes for antenna measurements",
                        ].map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="text-green-600 w-5 h-5 mt-1 flex-shrink-0" />
                            <span className="leading-snug">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold mb-2 mt-5">
                        Standards
                      </h3>
                      <p>
                        Our extensive experience with a wide range of laminates
                        and material systems, coupled with out state-of-art
                        manufacturing capabilities enable us to produce PCBs
                        that meet the requirements of MIL-PRF-31032, AS 9100,
                        ITAR, IPC 6012, IPC6018 & NADCAP.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 mt-5">
                        Materials
                      </h3>
                      <p>
                        RF materials are usually some combination of PTFE,
                        ceramics, hydrocarbon and various forms of glass
                        reinforcements. Typical materials included PTFE with
                        micro glass fiber or woven glass, ceramic-filled PTFE,
                        FR4, etc.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="specifications" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="overflow-x-auto">
                      <Table className="w-full border border-gray-300">
                        <TableHeader>
                          <TableRow className="bg-gray-100">
                            <TableHead className="border border-gray-300 text-center">
                              Parameter
                            </TableHead>
                            <TableHead className="border border-gray-300 text-center">
                              Specification
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody className="text-center">
                          <TableRow>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Frequency Range
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Up to 77 GHz
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Substrate Materials
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Rogers, Taconic, Arlon, PTFE, and more
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Dielectric Constant (Dk)
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              2.2 to 10.2
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Loss Tangent (Df)
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              As low as 0.0009
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Copper Thickness
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              0.5 oz to 2 oz
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Minimum Line Width/Spacing
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              3 mil / 3 mil
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Impedance Control
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              ±5% to ±10%
                            </TableCell>
                          </TableRow>
                        </TableBody>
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
