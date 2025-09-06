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

// export default function HDIBoardsPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen pt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[50vh] md:h-[55vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-sm sm:text-3xl md:text-4xl lg:text-3xl font-bold py-2 lg:mt-24 mt-20 ">
//                   HIGH DENSITY INTERCONNECT (HDI) BOARDS
//                 </h1>
//                 <p className="text-sm sm:text-base md:text-xl max-w-md mx-auto">
//                   Advanced PCB technology for compact, high-performance electronics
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
//                         href="/products/hdi-boards"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         HDI Boards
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
//               <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">
//                 HIGH DENSITY INTERCONNECT (HDI) BOARDS
//               </h2>
//               <p className="text-sm sm:text-base md:text-lg">
//                 Advanced PCB technology for compact, high-performance electronics
//               </p>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
//               <Card>
//                 <CardContent className="p-4 sm:p-6">
//                   <Image
//                     src="/product/hdi-board.jpg"
//                     alt="HIGH DENSITY INTERCONNECT (HDI) BOARDS"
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
//                     <CardDescription>Key features of our HIGH DENSITY INTERCONNECT (HDI) BOARDS</CardDescription>
//                   </CardHeader>
//                   <CardContent className="p-4 sm:p-6">
//                     <ul className="space-y-2 sm:space-y-3">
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
//                   <CardContent className="p-4 sm:p-6">
//                     <p className="text-sm sm:text-base md:text-lg leading-relaxed">
//                       Our HIGH DENSITY INTERCONNECT (HDI) BOARDS are designed to provide high-performance interconnect
//                       solutions for complex systems. They are customizable to meet specific system requirements and
//                       offer features such as high-speed signal integrity, optimized power distribution, and EMI/EMC
//                       compliance.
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
//                   <CardContent className="p-4 sm:p-6">
//                     <h3 className="text-xl sm:text-2xl font-semibold mb-4">Applications</h3>
//                     <ul className="grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 space-y-2">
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

// export default function HDIBoardsPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen pt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[50vh] md:h-[55vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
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
//                 <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold py-2 mt-10 sm:mt-10 md:mt-20 lg:mt-20 xl:mt-[140px]">
//                   (HDI) HIGH DENSITY INTERCONNECT BOARDS
//                 </h1>
//                 <p className="text-sm sm:text-base md:text-xl max-w-md mx-auto">
//                   Advanced PCB technology for compact, high-performance
//                   electronics
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav
//                 className="relative z-10 flex justify-start  mt-4 sm:mt-20"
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
//                         href="/products/hdi-boards"
//                         className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         HDI Boards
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
//             <h2 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">
//               HIGH DENSITY INTERCONNECT (HDI) BOARDS
//             </h2>
//             <p className="text-sm sm:text-base mb-6">
//               Advanced PCB technology for compact, high-performance electronics
//             </p>

//             <Card className="mb-6">
//               <CardContent className="p-4">
//                 <Image
//                   src="/product/hdi-board.jpg"
//                   alt="HIGH DENSITY INTERCONNECT (HDI) BOARDS"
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
//                   Key features of our HDI Boards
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
//                   <CardContent className="p-6 space-y-4">
//                    <p className="text-lg leading-relaxed">
//                       HDI (High-Density Interconnect) boards are advanced
//                       printed circuit boards characterized by high wiring
//                       density, smaller vias, finer lines and spaces, and higher
//                       pad density compared to traditional PCBs. They often
//                       feature microvias, blind and buried vias, and via-in-pad
//                       technology, allowing for more compact and lightweight
//                       designs without sacrificing performance.
//                     </p>
//                     <p className="text-lg leading-relaxed">
//                       HDI boards are ideal for applications requiring
//                       miniaturization, high-speed signal transmission, and
//                       improved electrical performance, such as in smartphones,
//                       medical devices, automotive electronics, aerospace, and
//                       advanced computing systems. Their multilayer construction
//                       supports increased functionality in smaller form factors,
//                       making them essential in today’s complex electronic
//                       designs.
//                     </p>
//                     <p className="text-lg leading-relaxed">
//                       We offer High-Density Interconnect (HDI) printed circuit
//                       boards with a higher wiring density per unit area than a
//                       conventional PCB. They have much finer lines and spaces,
//                       smaller vias and capture pads, and higher connection pad
//                       density than employed in conventional PCB technology. Our
//                       HDI PCBs are made through Microvia, buried vias and
//                       sequential lamination with insulation materials and also
//                       employ conductor wiring for a higher density of routing.
//                     </p>
//                     <p className="text-lg leading-relaxed">
//                       Our HDI PCB with a reduced footprint, enhance the
//                       electrical performance of the application device. HDI PCB
//                       is the best alternative to high layer-count and expensive
//                       standard laminate or sequentially laminated boards. Our
//                       expertise in incorporating blind and buried vias help to
//                       save PCB real estate by allowing features and lines to be
//                       designed above or below them without making a connection.
//                       Multiple via processes, including via in pad and blind via
//                       technology, allow designers more PCB real estate to place
//                       components. Decreased PCB component size and pitch allow
//                       for more I/O in smaller geometries. This means the faster
//                       transmission of signals and a significant reduction in
//                       signal loss and crossing delays.
//                     </p>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">
//                         Product Variants
//                       </h3>
//                       <ul className="space-y-2">
//                         {[
//                           "Through vias from surface to surface",
//                           "Buried vias and through vias ",
//                           "Two or more HDI layer with through vias",
//                           "Passive substrate with no electrical connection",
//                           "Coreless construction using layer pairs ",
//                           "Alternate constructions of coreless constructions using layer pairs",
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
//                           "High level of Reliability",
//                           "With increase of the wiring density, PCB layer count and footprint is reduced",
//                           "Increase in design efficiency, resulting in better signal integrity",
//                           "Enhanced thermal properties",
//                           "Supports the use of advanced packaging technology",
//                           "Minimal radio frequency interference, electromagnetic interference and electrostatic discharge",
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
//                         <Table className="w-full border border-gray-300 border-collapse">
//                           <thead>
//                             <tr className="bg-gray-100">
//                               <th className="border border-gray-300 px-4 py-2 text-center">
//                                 Parameter
//                               </th>
//                               <th className="border border-gray-300 px-4 py-2 text-center">
//                                 Typical Value
//                               </th>

//                               <th className="border border-gray-300 px-4 py-2 text-center">
//                                 Advanced Production
//                               </th>
//                             </tr>
//                           </thead>
//                           <tbody className="text-center">
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Layer Count
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 4 - 16 Layers
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 4 - 20 Layers
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 PCB Thickness
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.6 - 1.0 mm
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.6 - 3.0 mm
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Build up Technology
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 i+N+i (i ≥ 2) HDI PCB
//                               </td>

//                               <td className="border border-gray-300 px-4 py-2">
//                                 Any Layer Microvias Copper filled
//                               </td>
//                             </tr>

//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Min. Laser Drill Diameter
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 4 mil
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 3 mil
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Laser Technology
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 CO2 Laser Drilling
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 CO2 Laser Drilling
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Materials
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 FR4
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 FR4(HF)
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Glass Transition(TG)
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 140°C / 150°C / 170°C
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 140°C / 150°C / 170°C
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Copper Plating Holes
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 12 μm / 18 μm
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 12 μm / 18 μm
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Inner Layer Registration
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 +/-3 mil
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 +/-2 mil
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Min.Line/Spacing
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 3/3 mil
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 2.5/2.5 mil(BGA area)
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Min.Annular Ring
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 2.5 mil
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 2.5 mil
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Smallest Drill
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.20 mm
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.15 mm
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
//         <div className="hidden lg:flex container py-8 md:py-16 px-4 sm:px-6 lg:px-8">
//           <Sidebar />
//           <div className="flex-1 ml-8">
//             <div className="mb-8 sm:mb-12">
//               <h2 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">
//                 HIGH DENSITY INTERCONNECT (HDI) BOARDS
//               </h2>
//               <p className="text-base md:text-lg">
//                 Advanced PCB technology for compact, high-performance
//                 electronics
//               </p>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
//               <Card>
//                 <CardContent className="p-6">
//                   <Image
//                     src="/product/hdi-board.jpg"
//                     alt="HIGH DENSITY INTERCONNECT (HDI) BOARDS"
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
//                       Key features of our HDI Boards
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
//                     <p className="text-lg leading-relaxed">
//                       HDI (High-Density Interconnect) boards are advanced
//                       printed circuit boards characterized by high wiring
//                       density, smaller vias, finer lines and spaces, and higher
//                       pad density compared to traditional PCBs. They often
//                       feature microvias, blind and buried vias, and via-in-pad
//                       technology, allowing for more compact and lightweight
//                       designs without sacrificing performance.
//                     </p>
//                     <p className="text-lg leading-relaxed">
//                       HDI boards are ideal for applications requiring
//                       miniaturization, high-speed signal transmission, and
//                       improved electrical performance, such as in smartphones,
//                       medical devices, automotive electronics, aerospace, and
//                       advanced computing systems. Their multilayer construction
//                       supports increased functionality in smaller form factors,
//                       making them essential in today’s complex electronic
//                       designs.
//                     </p>
//                     <p className="text-lg leading-relaxed">
//                       We offer High-Density Interconnect (HDI) printed circuit
//                       boards with a higher wiring density per unit area than a
//                       conventional PCB. They have much finer lines and spaces,
//                       smaller vias and capture pads, and higher connection pad
//                       density than employed in conventional PCB technology. Our
//                       HDI PCBs are made through Microvia, buried vias and
//                       sequential lamination with insulation materials and also
//                       employ conductor wiring for a higher density of routing.
//                     </p>
//                     <p className="text-lg leading-relaxed">
//                       Our HDI PCB with a reduced footprint, enhance the
//                       electrical performance of the application device. HDI PCB
//                       is the best alternative to high layer-count and expensive
//                       standard laminate or sequentially laminated boards. Our
//                       expertise in incorporating blind and buried vias help to
//                       save PCB real estate by allowing features and lines to be
//                       designed above or below them without making a connection.
//                       Multiple via processes, including via in pad and blind via
//                       technology, allow designers more PCB real estate to place
//                       components. Decreased PCB component size and pitch allow
//                       for more I/O in smaller geometries. This means the faster
//                       transmission of signals and a significant reduction in
//                       signal loss and crossing delays.
//                     </p>

//                     <div>
//                       <h3 className="text-xl font-semibold mb-2">
//                         Product Variants
//                       </h3>
//                       <ul className="space-y-2">
//                         {[
//                           "Through vias from surface to surface",
//                           "Buried vias and through vias ",
//                           "Two or more HDI layer with through vias",
//                           "Passive substrate with no electrical connection",
//                           "Coreless construction using layer pairs ",
//                           "Alternate constructions of coreless constructions using layer pairs",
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
//                           "High level of Reliability",
//                           "With increase of the wiring density, PCB layer count and footprint is reduced",
//                           "Increase in design efficiency, resulting in better signal integrity",
//                           "Enhanced thermal properties",
//                           "Supports the use of advanced packaging technology",
//                           "Minimal radio frequency interference, electromagnetic interference and electrostatic discharge",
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
//                   <CardContent className="p-6">
//                     <div className="overflow-x-auto">
//                       <Table className="w-full border border-gray-300 border-collapse">
//                         <thead>
//                           <tr className="bg-gray-100">
//                             <th className="border border-gray-300 px-4 py-2 text-center">
//                               Parameter
//                             </th>
//                             <th className="border border-gray-300 px-4 py-2 text-center">
//                               Typical Value
//                             </th>

//                             <th className="border border-gray-300 px-4 py-2 text-center">
//                               Advanced Production
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody className="text-center">
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Layer Count
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               4 - 16 Layers
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               4 - 20 Layers
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               PCB Thickness
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.6 - 1.0 mm
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.6 - 3.0 mm
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Build up Technology
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               i+N+i (i ≥ 2) HDI PCB
//                             </td>

//                             <td className="border border-gray-300 px-4 py-2">
//                               Any Layer Microvias Copper filled
//                             </td>
//                           </tr>

//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Min. Laser Drill Diameter
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               4 mil
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               3 mil
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Laser Technology
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               CO2 Laser Drilling
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               CO2 Laser Drilling
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Materials
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               FR4
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               FR4(HF)
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Glass Transition(TG)
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               140°C / 150°C / 170°C
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               140°C / 150°C / 170°C
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Copper Plating Holes
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               12 μm / 18 μm
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               12 μm / 18 μm
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Inner Layer Registration
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               +/-3 mil
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               +/-2 mil
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Min.Line/Spacing
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               3/3 mil
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               2.5/2.5 mil(BGA area)
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Min.Annular Ring
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               2.5 mil
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               2.5 mil
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Smallest Drill
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.20 mm
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.15 mm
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
import { Table } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { ChevronRight, CheckCircle, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HDIBoardsPage() {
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
                (HDI) HIGH DENSITY INTERCONNECT BOARDS
              </h1>
              <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed mt-2">
                Advanced PCB technology for compact, high-performance
                electronics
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
                  href="/products/hdi-boards"
                  className="text-sm font-medium hover:text-primary"
                >
                  (HDI) HIGH DENSITY INTERCONNECT BOARDS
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
              <h2 className="text-sm sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-4">
                HIGH DENSITY INTERCONNECT (HDI) BOARDS
              </h2>
              <p className="text-sm sm:text-base mb-6">
                Advanced PCB technology for compact, high-performance
                electronics
              </p>

              <Card className="mb-6">
                <CardContent className="p-4">
                  <Image
                    src="/product/hdi-board.jpg"
                    alt="HIGH DENSITY INTERCONNECT (HDI) BOARDS"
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
                    Key features of our HDI Boards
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
                    <CardContent className="p-6 space-y-4">
                      <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                        HDI (High-Density Interconnect) boards are advanced
                        printed circuit boards characterized by high wiring
                        density, smaller vias, finer lines and spaces, and
                        higher pad density compared to traditional PCBs. They
                        often feature microvias, blind and buried vias, and
                        via-in-pad technology, allowing for more compact and
                        lightweight designs without sacrificing performance.
                      </p>
                      <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                        HDI boards are ideal for applications requiring
                        miniaturization, high-speed signal transmission, and
                        improved electrical performance, such as in smartphones,
                        medical devices, automotive electronics, aerospace, and
                        advanced computing systems. Their multilayer
                        construction supports increased functionality in smaller
                        form factors, making them essential in today&rsquo;s
                        complex electronic designs.
                      </p>
                      <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                        We offer High-Density Interconnect (HDI) printed circuit
                        boards with a higher wiring density per unit area than a
                        conventional PCB. They have much finer lines and spaces,
                        smaller vias and capture pads, and higher connection pad
                        density than employed in conventional PCB technology.
                        Our HDI PCBs are made through Microvia, buried vias and
                        sequential lamination with insulation materials and also
                        employ conductor wiring for a higher density of routing.
                      </p>
                      <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                        Our HDI PCB with a reduced footprint, enhance the
                        electrical performance of the application device. HDI
                        PCB is the best alternative to high layer-count and
                        expensive standard laminate or sequentially laminated
                        boards. Our expertise in incorporating blind and buried
                        vias help to save PCB real estate by allowing features
                        and lines to be designed above or below them without
                        making a connection. Multiple via processes, including
                        via in pad and blind via technology, allow designers
                        more PCB real estate to place components. Decreased PCB
                        component size and pitch allow for more I/O in smaller
                        geometries. This means the faster transmission of
                        signals and a significant reduction in signal loss and
                        crossing delays.
                      </p>

                      <div>
                        <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-2">
                          Product Variants
                        </h3>
                        <ul className="space-y-2">
                          {[
                            "Through vias from surface to surface",
                            "Buried vias and through vias ",
                            "Two or more HDI layer with through vias",
                            "Passive substrate with no electrical connection",
                            "Coreless construction using layer pairs ",
                            "Alternate constructions of coreless constructions using layer pairs",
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
                            "High level of Reliability",
                            "With increase of the wiring density, PCB layer count and footprint is reduced",
                            "Increase in design efficiency, resulting in better signal integrity",
                            "Enhanced thermal properties",
                            "Supports the use of advanced packaging technology",
                            "Minimal radio frequency interference, electromagnetic interference and electrostatic discharge",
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
                          <Table className="w-full border border-gray-300 border-collapse">
                            <thead>
                              <tr className="bg-gray-100">
                                <th className="border border-gray-300 px-4 py-2 text-center">
                                  Parameter
                                </th>
                                <th className="border border-gray-300 px-4 py-2 text-center">
                                  Typical Value
                                </th>
                                <th className="border border-gray-300 px-4 py-2 text-center">
                                  Advanced Production
                                </th>
                              </tr>
                            </thead>
                            <tbody className="text-center">
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Layer Count
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  4 - 16 Layers
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  4 - 20 Layers
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  PCB Thickness
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  0.6 - 1.0 mm
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  0.6 - 3.0 mm
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Build up Technology
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  i+N+i (i ≥ 2) HDI PCB
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  Any Layer Microvias Copper filled
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Min. Laser Drill Diameter
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  4 mil
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  3 mil
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Laser Technology
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  CO2 Laser Drilling
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  CO2 Laser Drilling
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Materials
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  FR4
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  FR4(HF)
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Glass Transition(TG)
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  140°C / 150°C / 170°C
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  140°C / 150°C / 170°C
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Copper Plating Holes
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  12 μm / 18 μm
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  12 μm / 18 μm
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Inner Layer Registration
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  +/-3 mil
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  +/-2 mil
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Min.Line/Spacing
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  3/3 mil
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  2.5/2.5 mil(BGA area)
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Min.Annular Ring
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  2.5 mil
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  2.5 mil
                                </td>
                              </tr>
                              <tr>
                                <td className="border border-gray-300 px-4 py-2">
                                  Smallest Drill
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  0.20 mm
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                  0.15 mm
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
        <div className="hidden lg:flex container py-8 md:py-16 px-4 sm:px-6 lg:px-8">
          <Sidebar />
          <div className="flex-1 ml-8">
            <div className="mb-8 sm:mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">
                HIGH DENSITY INTERCONNECT (HDI) BOARDS
              </h2>
              <p className="text-base md:text-lg">
                Advanced PCB technology for compact, high-performance
                electronics
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <Card>
                <CardContent className="p-6">
                  <Image
                    src="/product/hdi-board.jpg"
                    alt="HIGH DENSITY INTERCONNECT (HDI) BOARDS"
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
                      Key features of our HDI Boards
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
                    <p className="text-lg leading-relaxed">
                      HDI (High-Density Interconnect) boards are advanced
                      printed circuit boards characterized by high wiring
                      density, smaller vias, finer lines and spaces, and higher
                      pad density compared to traditional PCBs. They often
                      feature microvias, blind and buried vias, and via-in-pad
                      technology, allowing for more compact and lightweight
                      designs without sacrificing performance.
                    </p>
                    <p className="text-lg leading-relaxed">
                      HDI boards are ideal for applications requiring
                      miniaturization, high-speed signal transmission, and
                      improved electrical performance, such as in smartphones,
                      medical devices, automotive electronics, aerospace, and
                      advanced computing systems. Their multilayer construction
                      supports increased functionality in smaller form factors,
                      making them essential in today&rsquo;s complex electronic
                      designs.
                    </p>

                    <p className="text-lg leading-relaxed">
                      We offer High-Density Interconnect (HDI) printed circuit
                      boards with a higher wiring density per unit area than a
                      conventional PCB. They have much finer lines and spaces,
                      smaller vias and capture pads, and higher connection pad
                      density than employed in conventional PCB technology. Our
                      HDI PCBs are made through Microvia, buried vias and
                      sequential lamination with insulation materials and also
                      employ conductor wiring for a higher density of routing.
                    </p>
                    <p className="text-lg leading-relaxed">
                      Our HDI PCB with a reduced footprint, enhance the
                      electrical performance of the application device. HDI PCB
                      is the best alternative to high layer-count and expensive
                      standard laminate or sequentially laminated boards. Our
                      expertise in incorporating blind and buried vias help to
                      save PCB real estate by allowing features and lines to be
                      designed above or below them without making a connection.
                      Multiple via processes, including via in pad and blind via
                      technology, allow designers more PCB real estate to place
                      components. Decreased PCB component size and pitch allow
                      for more I/O in smaller geometries. This means the faster
                      transmission of signals and a significant reduction in
                      signal loss and crossing delays.
                    </p>

                    <div>
                      <h3 className="text-xl font-semibold mb-2">
                        Product Variants
                      </h3>
                      <ul className="space-y-2">
                        {[
                          "Through vias from surface to surface",
                          "Buried vias and through vias ",
                          "Two or more HDI layer with through vias",
                          "Passive substrate with no electrical connection",
                          "Coreless construction using layer pairs ",
                          "Alternate constructions of coreless constructions using layer pairs",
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
                          "High level of Reliability",
                          "With increase of the wiring density, PCB layer count and footprint is reduced",
                          "Increase in design efficiency, resulting in better signal integrity",
                          "Enhanced thermal properties",
                          "Supports the use of advanced packaging technology",
                          "Minimal radio frequency interference, electromagnetic interference and electrostatic discharge",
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
                  <CardContent className="p-6">
                    <div className="overflow-x-auto">
                      <Table className="w-full border border-gray-300 border-collapse">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 px-4 py-2 text-center">
                              Parameter
                            </th>
                            <th className="border border-gray-300 px-4 py-2 text-center">
                              Typical Value
                            </th>
                            <th className="border border-gray-300 px-4 py-2 text-center">
                              Advanced Production
                            </th>
                          </tr>
                        </thead>
                        <tbody className="text-center">
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Layer Count
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              4 - 16 Layers
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              4 - 20 Layers
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              PCB Thickness
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.6 - 1.0 mm
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.6 - 3.0 mm
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Build up Technology
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              i+N+i (i ≥ 2) HDI PCB
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              Any Layer Microvias Copper filled
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Min. Laser Drill Diameter
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              4 mil
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              3 mil
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Laser Technology
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              CO2 Laser Drilling
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              CO2 Laser Drilling
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Materials
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              FR4
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              FR4(HF)
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Glass Transition(TG)
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              140°C / 150°C / 170°C
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              140°C / 150°C / 170°C
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Copper Plating Holes
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              12 μm / 18 μm
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              12 μm / 18 μm
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Inner Layer Registration
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              +/-3 mil
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              +/-2 mil
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Min.Line/Spacing
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              3/3 mil
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              2.5/2.5 mil(BGA area)
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Min.Annular Ring
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              2.5 mil
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              2.5 mil
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 px-4 py-2">
                              Smallest Drill
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.20 mm
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              0.15 mm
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
