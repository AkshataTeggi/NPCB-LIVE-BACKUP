// 'use client'
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { motion } from "framer-motion"
// import { ChevronRight, CheckCircle, Home } from "lucide-react"
// import Image from "next/image"
// import Link from "next/link"

// export default function Component() {
//   return (
//     <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//       {/* Hero Section with Breadcrumb */}
//       <section className="relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//       <Image
//         src="/about/banner.jpg"
//         alt="PCB Manufacturing"
//         layout="fill"
//         objectFit="cover"
//         quality={100}
//       />
//         <div className="absolute inset-0 bg-primary opacity-70">
//           <motion.header
//             className="container bg-primary text-primary-foreground py-8 px-4"
//             initial={{ opacity: 0, y: -50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <div className="container mx-auto text-center py-2">
//               <h1 className="text-4xl md:text-3xl font-bold py-2">
//                 RF & MICROWAVE PCB BOARDS
//               </h1>
//               <p className="text-sm md:text-md max-w-md mx-auto">
//                 High-frequency circuit solutions for advanced communication systems
//               </p>
//             </div>
//              {/* Breadcrumb */}
//              <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb ">
//               <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-4">
//                 <li className="inline-flex items-center">
//                   <Link href="/" className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200">
//                     <Home className="w-4 h-4 mr-2" />
//                     Home
//                   </Link>
//                 </li>
//                 <li>
//                   <div className="flex items-center">
//                     <ChevronRight className="w-4 h-4 text-white" />
//                     <Link href="/products" className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2">
//                       Products
//                     </Link>
//                   </div>
//                 </li>
//                 <li>
//                   <div className="flex items-center">
//                     <ChevronRight className="w-4 h-4 text-white" />
//                     <span className="ml-1 text-sm font-medium text-gray-200 md:ml-2">
//                     RF & Microwave PCB Boards
//                     </span>
//                   </div>
//                 </li>
//               </ol>
//             </nav>
//           </motion.header>
//         </div>
//       </section>

//       <div className="container py-16 bg-gradient-to-br from-gray-50 to-gray-100">
//         <div>
//           <h1 className="text-4xl font-bold mb-4">RF & MICROWAVE PCB BOARDS</h1>
//           <p className="text-lg mb-6">
//             High-frequency circuit solutions for advanced communication systems
//           </p>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
//           <div>
//             <Card>
//               <CardContent className="p-6">
//                 <img
//                   src="/product/rf-microwave.jpeg?height=400&width=600"
//                   alt="RF & Microwave PCB Board"
//                   className="w-full h-auto rounded-lg shadow-lg"
//                 />
//               </CardContent>
//             </Card>
//           </div>
//           <div>
//             <Card>
//               <CardHeader>
//                 <CardTitle>Product Highlights</CardTitle>
//                 <CardDescription>Key features of our RF & Microwave PCB Boards</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ul className="space-y-2">
//                   {[
//                     "Optimized for high-frequency applications",
//                     "Low signal loss and high isolation",
//                     "Precise impedance control",
//                     "Advanced materials for superior performance",
//                     "Excellent thermal management",
//                     "Compatibility with various RF components",
//                     "Custom designs for specific frequency ranges",
//                   ].map((feature, index) => (
//                     <li key={index} className="flex items-center">
//                       <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </CardContent>
//             </Card>
//             <div className="mt-6">
//               <Link href="/request">
//                 <Button className="w-full">Request a Quote</Button>
//               </Link>
//             </div>
//           </div>
//         </div>

//         <Tabs defaultValue="overview" className="mt-12">
//           <TabsList>
//             <TabsTrigger value="overview">Overview</TabsTrigger>
//             <TabsTrigger value="specifications">Specifications</TabsTrigger>
//             <TabsTrigger value="applications">Applications</TabsTrigger>
//           </TabsList>
//           <TabsContent value="overview" className="mt-6">
//             <Card>
//               <CardContent className="p-6">
//                 <p className="text-lg leading-relaxed">
//                   RF & Microwave PCB Boards are specialized printed circuit boards designed to handle high-frequency 
//                   signals with minimal loss and interference. These boards are crucial components in advanced communication 
//                   systems, radar equipment, and other high-frequency applications. Our RF & Microwave PCBs are engineered using 
//                   premium materials and advanced manufacturing techniques to ensure optimal performance in demanding high-frequency environments.
//                 </p>
//               </CardContent>
//             </Card>
//           </TabsContent>
//           <TabsContent value="specifications" className="mt-6">
//             <Card>
//               <CardContent className="p-6">
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Parameter</TableHead>
//                       <TableHead>Specification</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     <TableRow>
//                       <TableCell>Frequency Range</TableCell>
//                       <TableCell>Up to 77 GHz</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Substrate Materials</TableCell>
//                       <TableCell>Rogers, Taconic, Arlon, PTFE, Ceramic</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Dielectric Constant (Dk)</TableCell>
//                       <TableCell>2.2 to 10.2</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Dissipation Factor (Df)</TableCell>
//                       <TableCell>As low as 0.0009</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Copper Thickness</TableCell>
//                       <TableCell>0.5oz to 2oz (18μm to 70μm)</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Minimum Line Width/Spacing</TableCell>
//                       <TableCell>3/3 mil (75/75 μm)</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Impedance Control</TableCell>
//                       <TableCell>±5% or better</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Surface Finish</TableCell>
//                       <TableCell>ENIG, Immersion Tin, Hard Gold</TableCell>
//                     </TableRow>
//                   </TableBody>
//                 </Table>
//               </CardContent>
//             </Card>
//           </TabsContent>
//           <TabsContent value="applications" className="mt-6">
//             <Card>
//               <CardContent className="p-6">
//                 <h3 className="text-2xl font-semibold mb-4">Applications</h3>
//                 <ul className="space-y-2">
//                   {[
//                     "5G and wireless communication systems",
//                     "Satellite communications",
//                     "Radar systems",
//                     "Aerospace and defense electronics",
//                     "Medical imaging equipment",
//                     "Test and measurement instruments",
//                     "IoT devices with RF capabilities",
//                   ].map((application, index) => (
//                     <li key={index} className="flex items-center">
//                       <ChevronRight className="h-5 w-5 text-blue-500 mr-2" />
//                       <span>{application}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>
//       </div>
//     </div>
//   )
// }



















"use client"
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
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[25vh] sm:h-[30vh] md:h-[400px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
        <div className="absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mt-24">RF & MICROWAVE PCB BOARDS</h1>
              <p className="text-xs sm:text-sm md:text-base max-w-md mx-auto">
                High-frequency circuit solutions for advanced communication systems
              </p>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-2 sm:mt-3 md:mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-0 md:space-x-3 ml-8 mt-10">
                <li className="inline-flex items-center">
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
                    <span className="ml-1 text-sm font-medium text-gray-200 md:ml-2">RF & MICROWAVE </span>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <div className="container py-8 sm:py-12 md:py-16 bg-gradient-to-b from-green-50 to-yellow-50">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">RF & MICROWAVE PCB BOARDS</h1>
          <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6">
            High-frequency circuit solutions for advanced communication systems
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-start">
          <div>
            <Card>
              <CardContent className="p-4 sm:p-5 md:p-6 bg-gradient-to-b from-green-50 to-yellow-50">
                <img
                  src="/product/probe-card.jpg?height=400&width=600"
                  alt="RF & MICROWAVE PCB BOARDS"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </CardContent>
            </Card>
          </div>
          <div>
            <Card className="bg-gradient-to-b from-green-50 to-yellow-50">
              <CardHeader>
                <CardTitle>Product Highlights</CardTitle>
                <CardDescription>Key features of our RF & MICROWAVE PCB BOARDS</CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-5 md:p-6">
                <ul className="space-y-1 sm:space-y-2">
                  {[
                    "Optimized for high-frequency applications",
                    "Low signal loss and high isolation",
                    "Precise impedance control",
                    "Advanced materials for superior performance",
                    "Excellent thermal management",
                    "Compatibility with various RF components",
                    "Custom designs for specific frequency ranges",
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
                  Our RF & MICROWAVE PCB BOARDS are designed to provide high-performance interconnect solutions for
                  complex systems. They are customizable to meet specific system requirements and offer features such as
                  high-speed signal integrity, optimized power distribution, and EMI/EMC compliance.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="specifications" className="mt-6">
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
                    "5G and wireless communication systems",
                    "Satellite communications",
                    "Radar systems",
                    "Aerospace and defense electronics",
                    "Medical imaging equipment",
                    "Test and measurement instruments",
                    "IoT devices with RF capabilities",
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
    </div>
  )
}

