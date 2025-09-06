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

// export default function FlexBoardsPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-16">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[35vh] sm:h-[30vh] md:h-[45vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//            <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mt-20">FLEX PCB BOARDS</h1>
//                 <p className="text-xs sm:text-sm md:text-lg max-w-md mx-auto">
//                   Flexible circuit solutions for innovative electronic designs
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex mt-2 sm:mt-3 md:mt-4" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-0 ml-5 md:mt-10 ">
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
//                         href="/products/flex-boards"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Flex PCB Boards
//                       </Link>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         <div className="container py-8 sm:py-12 md:py-16 flex">
//           <Sidebar />
//           <div className="flex-1 ml-8">
//             <div>
//               <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">FLEX PCB BOARDS</h1>
//               <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6">
//                 Flexible circuit solutions for innovative electronic designs
//               </p>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-start">
//               <div>
//                 <Card>
//                   <CardContent className="p-4 sm:p-5 md:p-6 ">
//                     <Image
//                       src="/product/flex-board.png"
//                       height="400"
//                       width="600"
//                       alt="FLEX PCB BOARDS"
//                       className="w-full h-auto rounded-lg shadow-lg"
//                     />
//                   </CardContent>
//                 </Card>
//               </div>
//               <div>
//                 <Card className="">
//                   <CardHeader>
//                     <CardTitle>Product Highlights</CardTitle>
//                     <CardDescription>Key features of our FLEX PCB BOARDS</CardDescription>
//                   </CardHeader>
//                   <CardContent className="p-4 sm:p-5 md:p-6">
//                     <ul className="space-y-1 sm:space-y-2">
//                       {[
//                         "Higher circuitry density per unit area",
//                         "Finer lines and spaces (≤ 3 mil)",
//                         "Smaller vias and capture pads",
//                         "High-speed signal integrity",
//                         "Reduced board size and weight",
//                         "Improved electrical performance",
//                         "Enhanced thermal management",
//                       ].map((feature, index) => (
//                         <li key={index} className="flex items-center">
//                           <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-2" />
//                           <span className="text-xs sm:text-sm md:text-base">{feature}</span>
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

//             <Tabs defaultValue="overview" className="mt-8 sm:mt-10 md:mt-12">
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
//                   <CardContent className="p-4 sm:p-5 md:p-6 ">
//                     <p className="text-sm md:text-lg leading-relaxed">
//                       Our FLEX PCB BOARDS are designed to provide high-performance interconnect solutions for complex
//                       systems. They are customizable to meet specific system requirements and offer features such as
//                       high-speed signal integrity, optimized power distribution, and EMI/EMC compliance.
//                     </p>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="specifications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-4 sm:p-5 md:p-6 ">
//                     <Table>
//                       <TableHeader>
//                         <TableRow>
//                           <TableHead className="text-xs sm:text-sm md:text-base">Parameter</TableHead>
//                           <TableHead className="text-xs sm:text-sm md:text-base">Specification</TableHead>
//                         </TableRow>
//                       </TableHeader>
//                       <TableBody>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Layer Count</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Up to 42+ layers</TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Base Materials</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">
//                             Various, including high Tg materials
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Thickness Range</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">
//                             Variable, depending on layer count and materials
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Conductor Width/Spacing</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">
//                             Customizable to meet design requirements
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Surface Finish</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base">Various options available</TableCell>
//                         </TableRow>
//                       </TableBody>
//                     </Table>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//               <TabsContent value="applications" className="mt-6">
//                 <Card>
//                   <CardContent className="p-4 sm:p-5 md:p-6 ">
//                     <h3 className="text-2xl font-semibold mb-4">Applications</h3>
//                     <ul className="space-y-1 sm:space-y-2">
//                       {[
//                         "Smartphones and tablets",
//                         "Wearable technology",
//                         "High-performance computing",
//                         "Aerospace and defense electronics",
//                         "Medical devices",
//                         "Automotive electronics",
//                         "Internet of Things (IoT) devices",
//                       ].map((application, index) => (
//                         <li key={index} className="flex items-center">
//                           <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 mr-2" />
//                           <span className="text-xs sm:text-sm md:text-base">{application}</span>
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

// export default function FlexBoardsPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-16">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[35vh] sm:h-[30vh] md:h-[45vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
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
//                 <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold py-2 mt-20 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-[100px]">
//                   {" "}
//                   Flex, Rigid, & Rigid Flex PCB Boards
//                 </h1>
//                 <p className="text-xs sm:text-sm md:text-lg max-w-md mx-auto">
//                   Flexible circuit solutions for innovative electronic designs
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav
//                 className="relative z-10 flex justify-start mt-2 sm:mt-3 md:mt-16"
//                 aria-label="Breadcrumb"
//               >
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 -mt-5">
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
//                         href="/products/flex-boards"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Flex, Rigid, & Rigid Flex PCB Boards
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
//               Flex, Rigid, & Rigid Flex PCB Boards
//             </h1>
//             <p className="text-sm sm:text-base mb-6">
//               Flexible circuit solutions for innovative electronic designs
//             </p>

//             <Card className="mb-6">
//               <CardContent className="p-4">
//                 <Image
//                   src="/product/flex-board.png"
//                   alt="FLEX PCB BOARDS"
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
//                   Key features of our FLEX PCB BOARDS
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="p-4 pt-2">
//                 <ul className="space-y-2">
//                   {[
//                     "Higher circuitry density per unit area",
//                     "Finer lines and spaces (≤ 3 mil)",
//                     "Smaller vias and capture pads",
//                     "High-speed signal integrity",
//                     "Reduced board size and weight",
//                     "Improved electrical performance",
//                     "Enhanced thermal management",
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
//                   <CardContent className="p-6 space-y-6">
//                     <p className="text-lg leading-relaxed">
//                       From single-sided flex circuit boards to multi-layer PCBs,
//                       we have the capability to assemble & produce a wide range
//                       of flexible PCB designs to the highest standards. Our
//                       assembly process uses the highest quality PCB components
//                       available on the market, ensuring your flexible PCBs are
//                       reliable and cost effective. We offer a range of custom
//                       assembly options to make sure our finished flexible
//                       printed circuit boards meet your specifications and
//                       requirements. Our quick turn prototyping services will
//                       ensure your design iterations are performed rapidly. In
//                       addition to flexible PCB assembly, we can also design
//                       custom PCBs to your specifications and manufacture both
//                       small lots and large orders of flexible and rigid flex
//                       printed circuit boards. Designers benefit from design
//                       freedom, as they will have the opportunity to reduce the
//                       weight, enhance reliability & achieve reduction in space.
//                     </p>
//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">
//                         <span className="text-primary mr-2">◆</span>Flex PCBs
//                         (Flexible PCBs)
//                       </h3>
//                       <p>
//                         Made of flexible plastic substrates (like polyimide),
//                         flex PCBs can bend and twist without damage. They&#39;re
//                         ideal for compact, dynamic applications like wearables,
//                         medical devices, and mobile electronics, where
//                         space-saving and movement are essential.
//                       </p>
//                     </div>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">
//                         <span className="text-primary mr-2">◆</span>Rigid PCBs
//                       </h3>
//                       <p>
//                         The most common type, made from solid materials like
//                         FR4, rigid PCBs retain a fixed shape and are used in
//                         devices where flexibility isn&#39;t required. Found in
//                         computers, TVs, and industrial control systems, they
//                         offer mechanical stability and cost-efficiency.
//                       </p>
//                     </div>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">
//                         <span className="text-primary mr-2">◆</span>
//                         Rigid-Flex PCBs
//                       </h3>
//                       <p>
//                         Combining the best of both worlds, rigid-flex PCBs have
//                         both rigid and flexible layers laminated together. They
//                         allow complex 3D configurations and reduce connectors
//                         and wiring, improving reliability. Common in military,
//                         aerospace, medical, and high-end consumer electronics.
//                       </p>
//                     </div>

//                     <div className="space-y-6">
//                       <div>
//                         <h3 className="font-semibold text-lg">
//                           ◆ Product Variants
//                         </h3>

//                         <ul className="list-disc list-inside space-y-2 ml-5 mt-5">
//                           <li>
//                             <strong>Rigid PCBs</strong>
//                             <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
//                               <li>
//                                 Single-Sided Rigid PCB – Copper layer on one
//                                 side; low-cost, basic applications.
//                               </li>
//                               <li>
//                                 Double-Sided Rigid PCB – Copper on both sides
//                                 with plated through-holes; very common.
//                               </li>
//                               <li>
//                                 Multi-Layer Rigid PCB – 4+ layers for
//                                 high-density, complex systems like servers,
//                                 industrial, and telecom.
//                               </li>
//                             </ul>
//                           </li>

//                           <li>
//                             <strong>Flex PCBs</strong>
//                             <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
//                               <li>
//                                 Single-Sided Flex – Lightweight, bendable; used
//                                 in printers, antennas, etc.
//                               </li>
//                               <li>
//                                 Double-Sided Flex – Adds routing flexibility;
//                                 better for compact, layered designs.
//                               </li>
//                               <li>
//                                 Multi-Layer Flex – For EMI shielding, controlled
//                                 impedance, or more complex layouts.
//                               </li>
//                               <li>
//                                 ZIF Flex – Tailored for Zero Insertion Force
//                                 connectors, great for easy plugin-out devices.
//                               </li>
//                               <li>
//                                 Sculptured Flex – Tapered or shaped copper
//                                 traces, often with exposed fingers for
//                                 connections.
//                               </li>
//                               <li>
//                                 HDI Flex – High-density interconnects for
//                                 fine-pitch or high-speed circuitry.
//                               </li>
//                             </ul>
//                           </li>

//                           <li>
//                             <strong>Rigid-Flex PCBs</strong>
//                             <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
//                               <li>
//                                 Standard Rigid-Flex – Combines rigid and
//                                 flexible layers into one integrated unit.
//                               </li>
//                               <li>
//                                 Multi-Layer Rigid-Flex – Several rigid and
//                                 flexible sections; used in aerospace, medical
//                                 devices, and compact electronics requiring
//                                 durability and reliability.
//                               </li>
//                             </ul>
//                           </li>
//                         </ul>
//                       </div>

//                       <div>
//                         <h3 className="font-semibold text-lg space-y-4">
//                           ◆ Features
//                         </h3>
//                         <p className="mt-5 ml-5">
//                           <strong>
//                             Flexible, Rigid, and Rigid-Flex PCBs:Durable
//                             Solutions for Advanced Designs
//                           </strong>
//                         </p>
//                         <p className="mt-2 ml-10">
//                           ● Flexible PCBs offer unmatched design versatility.
//                           Their ability to bend, fold, and wrap around edges and
//                           contours makes them ideal for compact, lightweight
//                           devices requiring interconnections across all three
//                           axes. Thanks to their slim and lightweight
//                           construction, they enable significant reductions in
//                           both size and weight — a crucial advantage in modern
//                           electronics like wearables, aerospace, and medical
//                           devices.
//                         </p>
//                         <p className="mt-2 ml-10">
//                           ● Flex circuits also excel in environments subject to
//                           shock and vibration. Their inherent flexibility helps
//                           absorb mechanical stress, protecting solder joints and
//                           improving overall reliability. Many flex designs meet
//                           or exceed performance standards of up to 200,000 bend
//                           cycles, ensuring longevity even in dynamic
//                           applications.
//                         </p>
//                         <p className="mt-2 ml-10">
//                           ● Rigid PCBs, on the other hand, provide a stable and
//                           cost-effective platform for high-density and
//                           multi-layer designs. They are widely used in
//                           everything from consumer electronics to automotive and
//                           industrial control systems where structural integrity
//                           is key.
//                         </p>
//                         <p className="mt-2 ml-10">
//                           ● Rigid-Flex PCBs combine the best of both worlds —
//                           the durability of rigid boards and the adaptability of
//                           flex circuits. These hybrid solutions simplify complex
//                           assemblies, reduce interconnects, and improve signal
//                           integrity, making them ideal for mission-critical
//                           applications where space, weight, and reliability are
//                           top priorities.
//                         </p>
//                       </div>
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
//                                 Layer Count
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Up to 42+ layers
//                               </TableCell>
//                             </TableRow>
//                             <TableRow>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Base Materials
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Various, including high Tg materials
//                               </TableCell>
//                             </TableRow>
//                             <TableRow>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Thickness Range
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Variable, depending on layer count and materials
//                               </TableCell>
//                             </TableRow>
//                             <TableRow>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Conductor Width/Spacing
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Customizable to meet design requirements
//                               </TableCell>
//                             </TableRow>
//                             <TableRow>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Surface Finish
//                               </TableCell>
//                               <TableCell className="border border-gray-300 px-4 py-2">
//                                 Various options available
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
//                       Applications
//                     </h3>
//                     <ul className="space-y-2">
//                       {[
//                         "Smartphones and tablets",
//                         "Wearable technology",
//                         "High-performance computing",
//                         "Aerospace and defense electronics",
//                         "Medical devices",
//                         "Automotive electronics",
//                         "Internet of Things (IoT) devices",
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
//         <div className="hidden lg:flex container py-8 md:py-16 px-4">
//           <Sidebar />
//           <div className="flex-1 ml-8">
//             <div>
//               <h1 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">
//                 Flex, Rigid, & Rigid Flex PCB Boards{" "}
//               </h1>
//               <p className="text-base md:text-lg mb-6">
//                 Flexible circuit solutions for innovative electronic designs
//               </p>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
//               <div>
//                 <Card>
//                   <CardContent className="p-6">
//                     <Image
//                       src="/product/flex-board.png"
//                       height={400}
//                       width={600}
//                       alt="FLEX PCB BOARDS"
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
//                       Key features of our FLEX PCB BOARDS
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <ul className="space-y-3">
//                       {[
//                         "Higher circuitry density per unit area",
//                         "Finer lines and spaces (≤ 3 mil)",
//                         "Smaller vias and capture pads",
//                         "High-speed signal integrity",
//                         "Reduced board size and weight",
//                         "Improved electrical performance",
//                         "Enhanced thermal management",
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
//                   <CardContent className="p-6 space-y-6">
//                     <p className="text-lg leading-relaxed">
//                       From single-sided flex circuit boards to multi-layer PCBs,
//                       we have the capability to assemble & produce a wide range
//                       of flexible PCB designs to the highest standards. Our
//                       assembly process uses the highest quality PCB components
//                       available on the market, ensuring your flexible PCBs are
//                       reliable and cost effective. We offer a range of custom
//                       assembly options to make sure our finished flexible
//                       printed circuit boards meet your specifications and
//                       requirements. Our quick turn prototyping services will
//                       ensure your design iterations are performed rapidly. In
//                       addition to flexible PCB assembly, we can also design
//                       custom PCBs to your specifications and manufacture both
//                       small lots and large orders of flexible and rigid flex
//                       printed circuit boards. Designers benefit from design
//                       freedom, as they will have the opportunity to reduce the
//                       weight, enhance reliability & achieve reduction in space.
//                     </p>
//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">
//                         <span className="text-primary mr-2">◆</span>Flex PCBs
//                         (Flexible PCBs)
//                       </h3>
//                       <p>
//                         Made of flexible plastic substrates (like polyimide),
//                         flex PCBs can bend and twist without damage. They&#39;re
//                         ideal for compact, dynamic applications like wearables,
//                         medical devices, and mobile electronics, where
//                         space-saving and movement are essential.
//                       </p>
//                     </div>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">
//                         <span className="text-primary mr-2">◆</span>Rigid PCBs
//                       </h3>
//                       <p>
//                         The most common type, made from solid materials like
//                         FR4, rigid PCBs retain a fixed shape and are used in
//                         devices where flexibility isn&#39;t required. Found in
//                         computers, TVs, and industrial control systems, they
//                         offer mechanical stability and cost-efficiency.
//                       </p>
//                     </div>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">
//                         <span className="text-primary mr-2">◆</span>
//                         Rigid-Flex PCBs
//                       </h3>
//                       <p>
//                         Combining the best of both worlds, rigid-flex PCBs have
//                         both rigid and flexible layers laminated together. They
//                         allow complex 3D configurations and reduce connectors
//                         and wiring, improving reliability. Common in military,
//                         aerospace, medical, and high-end consumer electronics.
//                       </p>
//                     </div>

//                     <div className="space-y-6">
//                       <div>
//                         <h3 className="font-semibold text-lg">
//                           ◆ Product Variants
//                         </h3>

//                         <ul className="list-disc list-inside space-y-2 ml-5 mt-5">
//                           <li>
//                             <strong>Rigid PCBs</strong>
//                             <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
//                               <li>
//                                 Single-Sided Rigid PCB – Copper layer on one
//                                 side; low-cost, basic applications.
//                               </li>
//                               <li>
//                                 Double-Sided Rigid PCB – Copper on both sides
//                                 with plated through-holes; very common.
//                               </li>
//                               <li>
//                                 Multi-Layer Rigid PCB – 4+ layers for
//                                 high-density, complex systems like servers,
//                                 industrial, and telecom.
//                               </li>
//                             </ul>
//                           </li>

//                           <li>
//                             <strong>Flex PCBs</strong>
//                             <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
//                               <li>
//                                 Single-Sided Flex – Lightweight, bendable; used
//                                 in printers, antennas, etc.
//                               </li>
//                               <li>
//                                 Double-Sided Flex – Adds routing flexibility;
//                                 better for compact, layered designs.
//                               </li>
//                               <li>
//                                 Multi-Layer Flex – For EMI shielding, controlled
//                                 impedance, or more complex layouts.
//                               </li>
//                               <li>
//                                 ZIF Flex – Tailored for Zero Insertion Force
//                                 connectors, great for easy plugin-out devices.
//                               </li>
//                               <li>
//                                 Sculptured Flex – Tapered or shaped copper
//                                 traces, often with exposed fingers for
//                                 connections.
//                               </li>
//                               <li>
//                                 HDI Flex – High-density interconnects for
//                                 fine-pitch or high-speed circuitry.
//                               </li>
//                             </ul>
//                           </li>

//                           <li>
//                             <strong>Rigid-Flex PCBs</strong>
//                             <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
//                               <li>
//                                 Standard Rigid-Flex – Combines rigid and
//                                 flexible layers into one integrated unit.
//                               </li>
//                               <li>
//                                 Multi-Layer Rigid-Flex – Several rigid and
//                                 flexible sections; used in aerospace, medical
//                                 devices, and compact electronics requiring
//                                 durability and reliability.
//                               </li>
//                             </ul>
//                           </li>
//                         </ul>
//                       </div>

//                       <div>
//                         <h3 className="font-semibold text-lg space-y-4">
//                           ◆ Features
//                         </h3>
//                         <p className="mt-5 ml-5">
//                           <strong>
//                             Flexible, Rigid, and Rigid-Flex PCBs:Durable
//                             Solutions for Advanced Designs
//                           </strong>
//                         </p>
//                         <p className="mt-2 ml-10">
//                           ● Flexible PCBs offer unmatched design versatility.
//                           Their ability to bend, fold, and wrap around edges and
//                           contours makes them ideal for compact, lightweight
//                           devices requiring interconnections across all three
//                           axes. Thanks to their slim and lightweight
//                           construction, they enable significant reductions in
//                           both size and weight — a crucial advantage in modern
//                           electronics like wearables, aerospace, and medical
//                           devices.
//                         </p>
//                         <p className="mt-2 ml-10">
//                           ● Flex circuits also excel in environments subject to
//                           shock and vibration. Their inherent flexibility helps
//                           absorb mechanical stress, protecting solder joints and
//                           improving overall reliability. Many flex designs meet
//                           or exceed performance standards of up to 200,000 bend
//                           cycles, ensuring longevity even in dynamic
//                           applications.
//                         </p>
//                         <p className="mt-2 ml-10">
//                           ● Rigid PCBs, on the other hand, provide a stable and
//                           cost-effective platform for high-density and
//                           multi-layer designs. They are widely used in
//                           everything from consumer electronics to automotive and
//                           industrial control systems where structural integrity
//                           is key.
//                         </p>
//                         <p className="mt-2 ml-10">
//                           ● Rigid-Flex PCBs combine the best of both worlds —
//                           the durability of rigid boards and the adaptability of
//                           flex circuits. These hybrid solutions simplify complex
//                           assemblies, reduce interconnects, and improve signal
//                           integrity, making them ideal for mission-critical
//                           applications where space, weight, and reliability are
//                           top priorities.
//                         </p>
//                       </div>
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
//                               Layer Count
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Up to 42+ layers
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Base Materials
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Various, including high Tg materials
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Thickness Range
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Variable, depending on layer count and materials
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Conductor Width/Spacing
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Customizable to meet design requirements
//                             </TableCell>
//                           </TableRow>
//                           <TableRow>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Surface Finish
//                             </TableCell>
//                             <TableCell className="border border-gray-300 px-4 py-2">
//                               Various options available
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
//                       Applications
//                     </h3>
//                     <ul className="space-y-3">
//                       {[
//                         "Smartphones and tablets",
//                         "Wearable technology",
//                         "High-performance computing",
//                         "Aerospace and defense electronics",
//                         "Medical devices",
//                         "Automotive electronics",
//                         "Internet of Things (IoT) devices",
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

export default function FlexBoardsPage() {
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
                                      <h1 className="text-xl md:text-5xl font-bold mt-10 md:mt-10 mb-2">
                                      Flex, Rigid, & Rigid Flex PCB Boards
                                      </h1>
                                      <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed mt-2">
                                       Flexible circuit solutions for innovative electronic designs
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
                                                   href="/products/flex-boards"
                                                  className="text-sm font-medium hover:text-primary"
                                                >
                                                    Flex, Rigid, & Rigid Flex PCB Boards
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
                Flex, Rigid, & Rigid Flex PCB Boards
              </h1>
              <p className="text-sm sm:text-base mb-6">
                Flexible circuit solutions for innovative electronic designs
              </p>

              <Card className="mb-6">
                <CardContent className="p-4">
                  <Image
                    src="/product/flex-board.png"
                    alt="FLEX PCB BOARDS"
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
                    Key features of our FLEX PCB BOARDS
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-2">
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
                    <CardContent className="p-6 space-y-6">
                      <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                        From single-sided flex circuit boards to multi-layer
                        PCBs, we have the capability to assemble & produce a
                        wide range of flexible PCB designs to the highest
                        standards. Our assembly process uses the highest quality
                        PCB components available on the market, ensuring your
                        flexible PCBs are reliable and cost effective. We offer
                        a range of custom assembly options to make sure our
                        finished flexible printed circuit boards meet your
                        specifications and requirements. Our quick turn
                        prototyping services will ensure your design iterations
                        are performed rapidly. In addition to flexible PCB
                        assembly, we can also design custom PCBs to your
                        specifications and manufacture both small lots and large
                        orders of flexible and rigid flex printed circuit
                        boards. Designers benefit from design freedom, as they
                        will have the opportunity to reduce the weight, enhance
                        reliability & achieve reduction in space.
                      </p>
                      <div>
                        <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-2">
                          <span className="text-primary mr-2">◆</span>Flex PCBs
                          (Flexible PCBs)
                        </h3>
                        <p className="text-sm sm:text-base">
                          Made of flexible plastic substrates (like polyimide),
                          flex PCBs can bend and twist without damage
                          They&rsquo;re ideal for compact, dynamic applications
                          like wearables, medical devices, and mobile
                          electronics, where space-saving and movement are
                          essential.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-2">
                          <span className="text-primary mr-2">◆</span>Rigid PCBs
                        </h3>
                        <p className="text-sm sm:text-base">
                          The most common type, made from solid materials like
                          FR4, rigid PCBs retain a fixed shape and are used in
                          devices where flexibility isn&rsquo;t required. Found
                          in computers, TVs, and industrial control systems,
                          they offer mechanical stability and cost-efficiency.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-2">
                          <span className="text-primary mr-2">◆</span>Rigid-Flex
                          PCBs
                        </h3>
                        <p className="text-sm sm:text-base">
                          Combining the best of both worlds, rigid-flex PCBs
                          have both rigid and flexible layers laminated
                          together. They allow complex 3D configurations and
                          reduce connectors and wiring, improving reliability.
                          Common in military, aerospace, medical, and high-end
                          consumer electronics.
                        </p>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <h3 className="text-sm sm:text-lg md:text-xl font-semibold">
                            ◆ Product Variants
                          </h3>

                          <ul className="list-disc list-inside space-y-2 ml-5 mt-5">
                            <li className="text-sm sm:text-base">
                              <strong>Rigid PCBs</strong>
                              <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
                                <li className="text-sm sm:text-base">
                                  Single-Sided Rigid PCB – Copper layer on one
                                  side; low-cost, basic applications.
                                </li>
                                <li className="text-sm sm:text-base">
                                  Double-Sided Rigid PCB – Copper on both sides
                                  with plated through-holes; very common.
                                </li>
                                <li className="text-sm sm:text-base">
                                  Multi-Layer Rigid PCB – 4+ layers for
                                  high-density, complex systems like servers,
                                  industrial, and telecom.
                                </li>
                              </ul>
                            </li>

                            <li className="text-sm sm:text-base">
                              <strong>Flex PCBs</strong>
                              <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
                                <li className="text-sm sm:text-base">
                                  Single-Sided Flex – Lightweight, bendable;
                                  used in printers, antennas, etc.
                                </li>
                                <li className="text-sm sm:text-base">
                                  Double-Sided Flex – Adds routing flexibility;
                                  better for compact, layered designs.
                                </li>
                                <li className="text-sm sm:text-base">
                                  Multi-Layer Flex – For EMI shielding,
                                  controlled impedance, or more complex layouts.
                                </li>
                                <li className="text-sm sm:text-base">
                                  ZIF Flex – Tailored for Zero Insertion Force
                                  connectors, great for easy plugin-out devices.
                                </li>
                                <li className="text-sm sm:text-base">
                                  Sculptured Flex – Tapered or shaped copper
                                  traces, often with exposed fingers for
                                  connections.
                                </li>
                                <li className="text-sm sm:text-base">
                                  HDI Flex – High-density interconnects for
                                  fine-pitch or high-speed circuitry.
                                </li>
                              </ul>
                            </li>

                            <li className="text-sm sm:text-base">
                              <strong>Rigid-Flex PCBs</strong>
                              <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
                                <li className="text-sm sm:text-base">
                                  Standard Rigid-Flex – Combines rigid and
                                  flexible layers into one integrated unit.
                                </li>
                                <li className="text-sm sm:text-base">
                                  Multi-Layer Rigid-Flex – Several rigid and
                                  flexible sections; used in aerospace, medical
                                  devices, and compact electronics requiring
                                  durability and reliability.
                                </li>
                              </ul>
                            </li>
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-sm sm:text-lg md:text-xl font-semibold space-y-4">
                            ◆ Features
                          </h3>
                          <p className="mt-5 ml-5 text-sm sm:text-base">
                            <strong>
                              Flexible, Rigid, and Rigid-Flex PCBs:Durable
                              Solutions for Advanced Designs
                            </strong>
                          </p>
                          <p className="mt-2 ml-10 text-sm sm:text-base">
                            ● Flexible PCBs offer unmatched design versatility.
                            Their ability to bend, fold, and wrap around edges
                            and contours makes them ideal for compact,
                            lightweight devices requiring interconnections
                            across all three axes. Thanks to their slim and
                            lightweight construction, they enable significant
                            reductions in both size and weight — a crucial
                            advantage in modern electronics like wearables,
                            aerospace, and medical devices.
                          </p>
                          <p className="mt-2 ml-10 text-sm sm:text-base">
                            ● Flex circuits also excel in environments subject
                            to shock and vibration. Their inherent flexibility
                            helps absorb mechanical stress, protecting solder
                            joints and improving overall reliability. Many flex
                            designs meet or exceed performance standards of up
                            to 200,000 bend cycles, ensuring longevity even in
                            dynamic applications.
                          </p>
                          <p className="mt-2 ml-10 text-sm sm:text-base">
                            ● Rigid PCBs, on the other hand, provide a stable
                            and cost-effective platform for high-density and
                            multi-layer designs. They are widely used in
                            everything from consumer electronics to automotive
                            and industrial control systems where structural
                            integrity is key.
                          </p>
                          <p className="mt-2 ml-10 text-sm sm:text-base">
                            ● Rigid-Flex PCBs combine the best of both worlds —
                            the durability of rigid boards and the adaptability
                            of flex circuits. These hybrid solutions simplify
                            complex assemblies, reduce interconnects, and
                            improve signal integrity, making them ideal for
                            mission-critical applications where space, weight,
                            and reliability are top priorities.
                          </p>
                        </div>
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
                                  Layer Count
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Up to 42+ layers
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Base Materials
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Various, including high Tg materials
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Thickness Range
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Variable, depending on layer count and
                                  materials
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Conductor Width/Spacing
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Customizable to meet design requirements
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Surface Finish
                                </TableCell>
                                <TableCell className="border border-gray-300 px-4 py-2">
                                  Various options available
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
                        Applications
                      </h3>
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
        <div className="hidden lg:flex container py-8 md:py-16 px-4">
          <Sidebar />
          <div className="flex-1 ml-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">
                Flex, Rigid, & Rigid Flex PCB Boards
              </h1>
              <p className="text-base md:text-lg mb-6">
                Flexible circuit solutions for innovative electronic designs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <Card>
                  <CardContent className="p-6">
                    <Image
                      src="/product/flex-board.png"
                      height={400}
                      width={600}
                      alt="FLEX PCB BOARDS"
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
                      Key features of our FLEX PCB BOARDS
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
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
                  <CardContent className="p-6 space-y-6">
                    <p className="text-lg leading-relaxed">
                      From single-sided flex circuit boards to multi-layer PCBs,
                      we have the capability to assemble & produce a wide range
                      of flexible PCB designs to the highest standards. Our
                      assembly process uses the highest quality PCB components
                      available on the market, ensuring your flexible PCBs are
                      reliable and cost effective. We offer a range of custom
                      assembly options to make sure our finished flexible
                      printed circuit boards meet your specifications and
                      requirements. Our quick turn prototyping services will
                      ensure your design iterations are performed rapidly. In
                      addition to flexible PCB assembly, we can also design
                      custom PCBs to your specifications and manufacture both
                      small lots and large orders of flexible and rigid flex
                      printed circuit boards. Designers benefit from design
                      freedom, as they will have the opportunity to reduce the
                      weight, enhance reliability & achieve reduction in space.
                    </p>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">
                        <span className="text-primary mr-2">◆</span>Flex PCBs
                        (Flexible PCBs)
                      </h3>
                      <p>
                        Made of flexible plastic substrates (like polyimide),
                        flex PCBs can bend and twist without damage.
                        They&rsquo;re ideal for compact, dynamic applications
                        like wearables, medical devices, and mobile electronics,
                        where space-saving and movement are essential.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold mb-2">
                        <span className="text-primary mr-2">◆</span>Rigid PCBs
                      </h3>
                      <p>
                        The most common type, made from solid materials like
                        FR4, rigid PCBs retain a fixed shape and are used in
                        devices where flexibility isn&rsquo;t required. Found in
                        computers, TVs, and industrial control systems, they
                        offer mechanical stability and cost-efficiency.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold mb-2">
                        <span className="text-primary mr-2">◆</span>Rigid-Flex
                        PCBs
                      </h3>
                      <p>
                        Combining the best of both worlds, rigid-flex PCBs have
                        both rigid and flexible layers laminated together. They
                        allow complex 3D configurations and reduce connectors
                        and wiring, improving reliability. Common in military,
                        aerospace, medical, and high-end consumer electronics.
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-lg">
                          ◆ Product Variants
                        </h3>

                        <ul className="list-disc list-inside space-y-2 ml-5 mt-5">
                          <li>
                            <strong>Rigid PCBs</strong>
                            <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
                              <li>
                                Single-Sided Rigid PCB – Copper layer on one
                                side; low-cost, basic applications.
                              </li>
                              <li>
                                Double-Sided Rigid PCB – Copper on both sides
                                with plated through-holes; very common.
                              </li>
                              <li>
                                Multi-Layer Rigid PCB – 4+ layers for
                                high-density, complex systems like servers,
                                industrial, and telecom.
                              </li>
                            </ul>
                          </li>

                          <li>
                            <strong>Flex PCBs</strong>
                            <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
                              <li>
                                Single-Sided Flex – Lightweight, bendable; used
                                in printers, antennas, etc.
                              </li>
                              <li>
                                Double-Sided Flex – Adds routing flexibility;
                                better for compact, layered designs.
                              </li>
                              <li>
                                Multi-Layer Flex – For EMI shielding, controlled
                                impedance, or more complex layouts.
                              </li>
                              <li>
                                ZIF Flex – Tailored for Zero Insertion Force
                                connectors, great for easy plugin-out devices.
                              </li>
                              <li>
                                Sculptured Flex – Tapered or shaped copper
                                traces, often with exposed fingers for
                                connections.
                              </li>
                              <li>
                                HDI Flex – High-density interconnects for
                                fine-pitch or high-speed circuitry.
                              </li>
                            </ul>
                          </li>

                          <li>
                            <strong>Rigid-Flex PCBs</strong>
                            <ul className="list-[circle] ml-6 space-y-1 ml-[86px]">
                              <li>
                                Standard Rigid-Flex – Combines rigid and
                                flexible layers into one integrated unit.
                              </li>
                              <li>
                                Multi-Layer Rigid-Flex – Several rigid and
                                flexible sections; used in aerospace, medical
                                devices, and compact electronics requiring
                                durability and reliability.
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-semibold text-lg space-y-4">
                          ◆ Features
                        </h3>
                        <p className="mt-5 ml-5">
                          <strong>
                            Flexible, Rigid, and Rigid-Flex PCBs:Durable
                            Solutions for Advanced Designs
                          </strong>
                        </p>
                        <p className="mt-2 ml-10">
                          ● Flexible PCBs offer unmatched design versatility.
                          Their ability to bend, fold, and wrap around edges and
                          contours makes them ideal for compact, lightweight
                          devices requiring interconnections across all three
                          axes. Thanks to their slim and lightweight
                          construction, they enable significant reductions in
                          both size and weight — a crucial advantage in modern
                          electronics like wearables, aerospace, and medical
                          devices.
                        </p>
                        <p className="mt-2 ml-10">
                          ● Flex circuits also excel in environments subject to
                          shock and vibration. Their inherent flexibility helps
                          absorb mechanical stress, protecting solder joints and
                          improving overall reliability. Many flex designs meet
                          or exceed performance standards of up to 200,000 bend
                          cycles, ensuring longevity even in dynamic
                          applications.
                        </p>
                        <p className="mt-2 ml-10">
                          ● Rigid PCBs, on the other hand, provide a stable and
                          cost-effective platform for high-density and
                          multi-layer designs. They are widely used in
                          everything from consumer electronics to automotive and
                          industrial control systems where structural integrity
                          is key.
                        </p>
                        <p className="mt-2 ml-10">
                          ● Rigid-Flex PCBs combine the best of both worlds —
                          the durability of rigid boards and the adaptability of
                          flex circuits. These hybrid solutions simplify complex
                          assemblies, reduce interconnects, and improve signal
                          integrity, making them ideal for mission-critical
                          applications where space, weight, and reliability are
                          top priorities.
                        </p>
                      </div>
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
                              Layer Count
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Up to 42+ layers
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Base Materials
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Various, including high Tg materials
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Thickness Range
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Variable, depending on layer count and materials
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Conductor Width/Spacing
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Customizable to meet design requirements
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Surface Finish
                            </TableCell>
                            <TableCell className="border border-gray-300 px-4 py-2">
                              Various options available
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
                      Applications
                    </h3>
                    <ul className="space-y-3">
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
