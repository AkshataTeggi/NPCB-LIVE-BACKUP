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

// export default function BackPlaneBoardPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[30vh] md:h-[40vh] lg:h-[50vh] xl:h-[60vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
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
//               className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 lg:py-10 xl:py-12 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold py-2 sm:mt-24 md:mt-32 xl:mt-40 ">
//                   BACK PLANE BOARDS
//                 </h1>
//                 <p className="text-xs sm:text-sm md:text-base lg:text-xl xl:text-xl max-w-md mx-auto">
//                   High-performance interconnect solutions for complex systems
//                 </p>
//               </div>

//               {/* Breadcrumb */}
//               <nav
//                 className="relative z-10 flex justify-start mt-2 md:mt-20"
//                 aria-label="Breadcrumb"
//               >
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 mb-2">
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

//         {/* Mobile layout - Sidebar hidden */}
//         <div className="lg:hidden container px-4 py-6">
//           <div className="mt-8">
//             <h1 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">
//               BACK PLANE BOARD
//             </h1>
//             <p className="text-sm sm:text-base mb-6">
//               High-performance interconnect solutions for complex systems
//             </p>

//             <Card className="mb-6">
//               <CardContent className="p-4">
//                 <Image
//                   src="/product/back-plane-board.jpg"
//                   alt="Back Plane Board"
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
//                   Key features of our Back Plane Board
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="p-4 pt-2">
//                 <ul className="space-y-2">
//                   {[
//                     "Withstands high temperatures during tests",
//                     "Compliant with high-temperature requirements",
//                     "Customizable for various test conditions",
//                     "Quick turnaround for both Universal and Custom designs",
//                     "Customizable for various test conditions",
//                     "Quick turnaround for both Universal and Custom designs",
//                     "Peak temperature ranges from 125°C to 250°C",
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
//                     <p className="leading-relaxed text-lg">
//                       We specialize in producing larger format printed circuit
//                       boards that are used as backbones for connecting several
//                       PCBs together to ultimately form a computer bus.
//                       Typically, they do not contain active components; rather,
//                       they serve as a connection centre between active duty
//                       PCBs. Our back plane PCBs often incorporate a wide variety
//                       of features including blind / buried vias, high-speed /
//                       high-signal integrity materials, back drilling, and
//                       controlled impedance.
//                     </p>
//                     <p className="leading-relaxed text-lg">
//                       Backplane PCBs form the backbone of a system such as
//                       control panels for various industrial, computing, &
//                       military use. They provide greater reliability in
//                       connecting multiple PCBs due to their static nature, as
//                       opposed to cables that need to be flexed every time a card
//                       is removed, thereby reducing the life of that
//                       component/connection.
//                       </p>
//                       <p className="leading-relaxed text-lg">
//                        We provide services from quick turn
//                       prototype through mass PCB production in Backplane board,
//                       meeting the customer lead- time to market requirements. We
//                       thrive in a high mix, quick turn environment.
//                     </p>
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
//                                 Standard
//                               </th>
//                               <th className="border border-gray-300 px-4 py-2 text-center">
//                                 High
//                               </th>
//                               <th className="border border-gray-300 px-4 py-2 text-center">
//                                 Advanced
//                               </th>
//                             </tr>
//                           </thead>
//                           <tbody className="text-center">
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Layer Count(Max.Layers)
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 16
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 40
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 60+
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 PCB Size(Max.)
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 1100 mm x 500 mm
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 1200 mm x 550 mm
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 1200 mm x 630 mm
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Thickness (Max.)
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 8 mm
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 10 mm
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 15 mm+
//                               </td>
//                             </tr>

//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Outer Layer Line Width/Space
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.006 / 0.006
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.005 / 0.005
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 0.004 / 0.004
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Press-fit Hole Size Tolerance
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 +/-2 mil
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 +/-2 mil
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 +2/-1 mil
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Through Hole Aspect Ratio
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 14:01
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 17:01
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 20:01
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Drill Registration
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 +/-5 mil
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 +/-4 mil
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 +/-3 mil
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Buried Vias
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 YES
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 YES
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 YES
//                               </td>
//                             </tr>
//                             <tr>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Blind Vias
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Layers n to n-1
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Layers n to n-2
//                               </td>
//                               <td className="border border-gray-300 px-4 py-2">
//                                 Layers n to n-3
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
//                       Key Applications
//                     </h3>
//                     <ul className="space-y-2">
//                       {[
//                         "Telecommunications equipment",
//                         "High-performance computing systems",
//                         "Industrial control systems",
//                         "Aerospace and defense electronics",
//                         "Medical imaging devices",
//                         "Data center infrastructure",
//                         "Automotive electronics",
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
//         <div className="hidden lg:flex container px-4 md:px-6 py-8 md:py-16">
//           <Sidebar />
//           <div className="flex-1 ml-8">
//             <div>
//               <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 lg:mb-5">
//                 BACK PLANE BOARD
//               </h1>
//               <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 lg:mb-10">
//                 High-performance interconnect solutions for complex systems
//               </p>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
//               <div>
//                 <Card>
//                   <CardContent className="p-6">
//                     <Image
//                       src="/product/back-plane-board.jpg"
//                       alt="Back Plane Board"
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
//                     <CardDescription>
//                       Key features of our Back Plane Board
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <ul className="space-y-3">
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
//                     <p className="leading-relaxed text-lg">
//                       We specialize in producing larger format printed circuit
//                       boards that are used as backbones for connecting several
//                       PCBs together to ultimately form a computer bus.
//                       Typically, they do not contain active components; rather,
//                       they serve as a connection centre between active duty
//                       PCBs. Our back plane PCBs often incorporate a wide variety
//                       of features including blind / buried vias, high-speed /
//                       high-signal integrity materials, back drilling, and
//                       controlled impedance.
//                     </p>
//                     <p className="leading-relaxed text-lg">
//                       Backplane PCBs form the backbone of a system such as
//                       control panels for various industrial, computing, &
//                       military use. They provide greater reliability in
//                       connecting multiple PCBs due to their static nature, as
//                       opposed to cables that need to be flexed every time a card
//                       is removed, thereby reducing the life of that
//                       component/connection.
//                       </p>
//                       <p className="leading-relaxed text-lg">
//                        We provide services from quick turn
//                       prototype through mass PCB production in Backplane board,
//                       meeting the customer lead- time to market requirements. We
//                       thrive in a high mix, quick turn environment.
//                     </p>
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
//                               Standard
//                             </th>
//                             <th className="border border-gray-300 px-4 py-2 text-center">
//                               High
//                             </th>
//                             <th className="border border-gray-300 px-4 py-2 text-center">
//                               Advanced
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody className="text-center">
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Layer Count(Max.Layers)
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               16
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               40
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               60+
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               PCB Size(Max.)
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               1100 mm x 500 mm
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               1200 mm x 550 mm
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               1200 mm x 630 mm
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Thickness (Max.)
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               8 mm
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               10 mm
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               15 mm+
//                             </td>
//                           </tr>

//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Outer Layer Line Width/Space
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.006 / 0.006
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.005 / 0.005
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               0.004 / 0.004
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Press-fit Hole Size Tolerance
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               +/-2 mil
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               +/-2 mil
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               +2/-1 mil
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Through Hole Aspect Ratio
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               14:01
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               17:01
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               20:01
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Drill Registration
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               +/-5 mil
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               +/-4 mil
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               +/-3 mil
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Buried Vias
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               YES
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               YES
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               YES
//                             </td>
//                           </tr>
//                           <tr>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Blind Vias
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Layers n to n-1
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Layers n to n-2
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2">
//                               Layers n to n-3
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
//                       Key Applications
//                     </h3>
//                     <ul className="space-y-3">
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

export default function BackPlaneBoardPage() {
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
                BACK PLANE BOARDS
              </h1>
              <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed mt-2">
                High-performance interconnect solutions for complex systems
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
                                          href="/products/back-plane-board"
                                          className="text-sm font-medium hover:text-primary"
                                        >
                                           BACK PLANE BOARDS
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
                  <CardTitle className="text-sm sm:text-lg md:text-xl">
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
                        We specialize in producing larger format printed circuit
                        boards that are used as backbones for connecting several
                        PCBs together to ultimately form a computer bus.
                        Typically, they do not contain active components;
                        rather, they serve as a connection centre between active
                        duty PCBs. Our back plane PCBs often incorporate a wide
                        variety of features including blind / buried vias,
                        high-speed / high-signal integrity materials, back
                        drilling, and controlled impedance.
                      </p>
                      <p className="leading-relaxed text-sm sm:text-base md:text-lg">
                        Backplane PCBs form the backbone of a system such as
                        control panels for various industrial, computing, &
                        military use. They provide greater reliability in
                        connecting multiple PCBs due to their static nature, as
                        opposed to cables that need to be flexed every time a
                        card is removed, thereby reducing the life of that
                        component/connection.
                      </p>
                      <p className="leading-relaxed text-sm sm:text-base md:text-lg">
                        We provide services from quick turn prototype through
                        mass PCB production in Backplane board, meeting the
                        customer lead- time to market requirements. We thrive in
                        a high mix, quick turn environment.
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
                      <h3 className="text-sm sm:text-lg md:text-xl font-semibold mb-3">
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
                  <CardContent className="p-6 space-y-4">
                    <p className="leading-relaxed text-lg">
                      We specialize in producing larger format printed circuit
                      boards that are used as backbones for connecting several
                      PCBs together to ultimately form a computer bus.
                      Typically, they do not contain active components; rather,
                      they serve as a connection centre between active duty
                      PCBs. Our back plane PCBs often incorporate a wide variety
                      of features including blind / buried vias, high-speed /
                      high-signal integrity materials, back drilling, and
                      controlled impedance.
                    </p>
                    <p className="leading-relaxed text-lg">
                      Backplane PCBs form the backbone of a system such as
                      control panels for various industrial, computing, &
                      military use. They provide greater reliability in
                      connecting multiple PCBs due to their static nature, as
                      opposed to cables that need to be flexed every time a card
                      is removed, thereby reducing the life of that
                      component/connection.
                    </p>
                    <p className="leading-relaxed text-lg">
                      We provide services from quick turn prototype through mass
                      PCB production in Backplane board, meeting the customer
                      lead- time to market requirements. We thrive in a high
                      mix, quick turn environment.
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
