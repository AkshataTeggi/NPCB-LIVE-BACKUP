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
//     <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white text-sm">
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
//                 BACK PLANE BOARD
//               </h1>
//               <p className="text-sm md:text-md max-w-md mx-auto">
//                 High-performance interconnect solutions for complex systems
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
//                       Back Plane Board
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
//           <h1 className="text-4xl font-bold mb-4">BACK PLANE BOARD</h1>
//           <p className="text-sm mb-6">
//             High-performance interconnect solutions for complex systems
//           </p>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
//           <div>
//             <Card>
//               <CardContent className="p-6">
//                 <img
//                           src="/product/back-plane-board.jpg?height=400&width=600"
//                   alt="Back Plane Board"
//                   className="w-full h-auto rounded-lg shadow-lg"
//                 />
//               </CardContent>
//             </Card>
//           </div>
//           <div>
//             <Card>
//               <CardHeader>
//                 <CardTitle>Product Highlights</CardTitle>
//                 <CardDescription>Key features of our Back Plane Board</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ul className="space-y-2">
//                   {[
//                     "High-speed signal integrity",
//                     "Multi-layer design for complex routing",
//                     "Customizable for specific system requirements",
//                     "Supports various connector types",
//                     "Optimized power distribution",
//                     "EMI/EMC compliant design",
//                     "Thermal management considerations",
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
//                   Our Back Plane Boards are designed to provide robust and reliable interconnections in complex electronic systems. These boards serve as the backbone of many high-performance computing and telecommunications equipment, offering superior signal integrity and power distribution. With our advanced manufacturing techniques and high-quality materials, we ensure that our Back Plane Boards meet the demanding requirements of modern electronic systems.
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
//                       <TableCell>Layer Count</TableCell>
//                       <TableCell>Up to 40+ layers</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Board Thickness</TableCell>
//                       <TableCell>Up to 7mm</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Copper Weight</TableCell>
//                       <TableCell>Up to 6oz (210μm)</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Minimum Line Width/Spacing</TableCell>
//                       <TableCell>3mil/3mil (0.076mm/0.076mm)</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Aspect Ratio</TableCell>
//                       <TableCell>Up to 18:1</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Surface Finish</TableCell>
//                       <TableCell>ENIG, Immersion Tin, Hard Gold</TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell>Impedance Control</TableCell>
//                       <TableCell>±10% or better</TableCell>
//                     </TableRow>
//                   </TableBody>
//                 </Table>
//               </CardContent>
//             </Card>
//           </TabsContent>
//           <TabsContent value="applications" className="mt-6">
//             <Card>
//               <CardContent className="p-6">
//                 <h3 className="text-lg font-semibold mb-4">Applications</h3>
//                 <ul className="space-y-2">
//                   {[
//                     "Telecommunications equipment",
//                     "High-performance computing systems",
//                     "Industrial control systems",
//                     "Aerospace and defense electronics",
//                     "Medical imaging devices",
//                     "Data center infrastructure",
//                     "Automotive electronics",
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




















import { motion } from "framer-motion"
import { Home } from "lucide-react"
import Link from "next/link"
import { Tabs, TabsList, TabsTrigger } from "@radix-ui/react-tabs"
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from "@radix-ui/react-table"
import { CheckCircle } from "lucide-react"

function CardContent({ children }) {
  return <div className="bg-white shadow-md rounded-lg">{children}</div>
}

export default function Home() {
  return (
    <div>
      <section className="relative h-[30vh] sm:h-[35vh] md:h-[40vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <motion.header
          className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 px-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="container mx-auto text-center py-2">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2">BACK PLANE BOARD</h1>
            <p className="text-xs sm:text-sm md:text-base max-w-md mx-auto">
              High-performance interconnect solutions for complex systems
            </p>
          </div>
          {/* Breadcrumb */}
          <nav className="relative z-10 flex mt-2 sm:mt-3 md:mt-4" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li className="inline-flex items-center">
                <Link
                  href="/"
                  className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                >
                  <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center">
                <span className="inline-flex items-center text-xs sm:text-sm font-medium text-gray-400">/</span>
              </li>
              <li className="inline-flex items-center">
                <Link
                  href="/backplane"
                  className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                >
                  Backplane Board
                </Link>
              </li>
            </ol>
          </nav>
        </motion.header>
      </section>

      <div className="container py-8 sm:py-12 md:py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">BACK PLANE BOARD</h1>
          <p className="text-xs sm:text-sm md:text-base mb-4 sm:mb-5 md:mb-6">
            High-performance interconnect solutions for complex systems
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-start">
          <CardContent>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 md:mb-4">Features</h2>
            <ul className="space-y-1 sm:space-y-2">
              {[
                "High-speed signal integrity",
                "Multi-layer design for complex routing",
                "Customizable for specific system requirements",
                "Supports various connector types",
                "Optimized power distribution",
                "EMI/EMC compliant design",
                "Thermal management considerations",
              ].map((feature, index) => (
                <li key={index} className="flex items-center">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-2" />
                  <span className="text-xs sm:text-sm md:text-base">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardContent>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 md:mb-4">Specifications</h2>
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
                  <TableCell className="text-xs sm:text-sm md:text-base">Up to 40+ layers</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="text-xs sm:text-sm md:text-base">Signal Integrity</TableCell>
                  <TableCell className="text-xs sm:text-sm md:text-base">High-speed, controlled impedance</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="text-xs sm:text-sm md:text-base">Connectors</TableCell>
                  <TableCell className="text-xs sm:text-sm md:text-base">Customizable</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="text-xs sm:text-sm md:text-base">Power Distribution</TableCell>
                  <TableCell className="text-xs sm:text-sm md:text-base">Optimized for low noise</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </div>

        {/* Update Tabs for better mobile view */}
        <Tabs defaultValue="overview" className="mt-8 sm:mt-10 md:mt-12">
          <TabsList className="grid grid-cols-3 w-full">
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
          <Tabs.Content value="overview">
            <p className="text-xs sm:text-sm md:text-base">Overview content here</p>
          </Tabs.Content>
          <Tabs.Content value="specifications">
            <p className="text-xs sm:text-sm md:text-base">Specifications content here</p>
          </Tabs.Content>
          <Tabs.Content value="applications">
            <p className="text-xs sm:text-sm md:text-base">Applications content here</p>
          </Tabs.Content>
        </Tabs>
      </div>
    </div>
  )
}

