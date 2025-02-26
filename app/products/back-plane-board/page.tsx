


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
//         <section className="relative h-[40vh] sm:h-[30vh] md:h-[40vh] lg:h-[50vh] xl:h-[60vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image
//             src="/product/bib.jpg"
//             alt="BIB (BURN IN BOARD)"
//             width={600}
//             height={400}
//             className="w-full h-auto rounded-lg shadow-lg"
//           />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 lg:py-10 xl:py-12 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold py-2 mt-20 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-24">
//                   BACK PLANE BOARD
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
//                   <div className="flex items-center">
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

//         <div className="container py-6 sm:py-8 md:py-12 lg:py-16 xl:py-20">
//           <div>
//             <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-5 xl:mb-6">
//               BACK PLANE BOARD
//             </h1>
//             <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl mb-4 sm:mb-5 md:mb-6 lg:mb-8 xl:mb-10">
//               High-performance interconnect solutions for complex systems
//             </p>
//           </div>
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12 items-start">
//             <div>
//               <Card>
//                 <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
//                   <Image
//                     src="/product/bib.jpg"
//                     alt="BIB (BURN IN BOARD)"
//                     width={600}
//                     height={400}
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
//                 <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
//                   <ul className="space-y-2">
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
//                         <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
//                         <span>{feature}</span>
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

//           <Tabs defaultValue="overview" className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-16">
//             <TabsList className="grid w-full grid-cols-3">
//               <TabsTrigger value="overview" className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                 Overview
//               </TabsTrigger>
//               <TabsTrigger value="specifications" className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                 Specifications
//               </TabsTrigger>
//               <TabsTrigger value="applications" className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                 Applications
//               </TabsTrigger>
//             </TabsList>
//             <TabsContent value="overview" className="mt-6">
//               <Card>
//                 <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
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
//                 <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
//                   <div className="overflow-x-auto">
//                     <Table>
//                       <TableHeader>
//                         <TableRow>
//                           <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             Parameter
//                           </TableHead>
//                           <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             Specification
//                           </TableHead>
//                         </TableRow>
//                       </TableHeader>
//                       <TableBody>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             Layer Count
//                           </TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             Up to 40+ layers
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             Base Materials
//                           </TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             FR-4 High Tg, Polyimide, Nelco
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl" rowSpan={3}>
//                             Thickness Range
//                           </TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">1.57</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             0.062&quot;
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">2.36</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             0.093&quot;
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">3.2</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             0.125&quot;
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             Conductor Width
//                           </TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">0.08</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             0.003&quot;
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             Conductor Space
//                           </TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">0.08</TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             0.003&quot;
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             Hole Diameter
//                           </TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             ø 0.15
//                           </TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             ø 0.006
//                           </TableCell>
//                         </TableRow>
//                         <TableRow>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             Surface Treatment
//                           </TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
//                             1.3 μm
//                           </TableCell>
//                           <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">50 μm</TableCell>
//                         </TableRow>
//                       </TableBody>
//                     </Table>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             <TabsContent value="applications" className="mt-6">
//               <Card>
//                 <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
//                   <h3 className="text-2xl font-semibold mb-4">Key Applications</h3>
//                   <ul className="space-y-1 sm:space-y-2 md:space-y-3 lg:space-y-4">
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
//                         <span className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">{application}</span>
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

export default function BackPlaneBoardPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
        <section className="relative h-[40vh] sm:h-[30vh] md:h-[40vh] lg:h-[50vh] xl:h-[60vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          <Image
            src="/product/bib.jpg"
            alt="BIB (BURN IN BOARD)"
            width={600}
            height={400}
            className="w-full h-auto rounded-lg shadow-lg"
          />
          <div className="absolute inset-0 bg-primary opacity-70">
            <motion.header
              className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 lg:py-10 xl:py-12 px-4"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="container mx-auto text-center py-2">
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold py-2 mt-20 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-24">
                  BACK PLANE BOARD
                </h1>
                <p className="text-xs sm:text-sm md:text-base lg:text-xl xl:text-xl max-w-md mx-auto">
                  High-performance interconnect solutions for complex systems
                </p>
              </div>
              {/* Breadcrumb */}
              <nav className="relative z-10 flex mt-2 md:mt-4" aria-label="Breadcrumb ">
                <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-4 md:mt-10 md:ml-5 ml-5">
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

        <div className="container py-6 sm:py-8 md:py-12 lg:py-16 xl:py-20 flex">
          <Sidebar />
          <div className="flex-1 ml-8">
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-5 xl:mb-6">
                BACK PLANE BOARD
              </h1>
              <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl mb-4 sm:mb-5 md:mb-6 lg:mb-8 xl:mb-10">
                High-performance interconnect solutions for complex systems
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12 items-start">
              <div>
                <Card>
                  <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
                    <Image
                      src="/product/bib.jpg"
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
                  <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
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

            <Tabs defaultValue="overview" className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 xl:mt-16">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview" className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="specifications" className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                  Specifications
                </TabsTrigger>
                <TabsTrigger value="applications" className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                  Applications
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-6">
                <Card>
                  <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
                    <p className="leading-relaxed text-lg">
                      Our Burn-in Boards (BIB) are market-leading solutions for ASIC reliability testing. Designed to
                      function as a jig in the Burn-in process, these boards accommodate tested ASICs and are engineered
                      to withstand high temperatures during rigorous testing procedures. Our expert team ensures all
                      components meet stringent high-temperature and oven ageing requirements, providing you with a
                      reliable and efficient testing solution.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="specifications" className="mt-6">
                <Card>
                  <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              Parameter
                            </TableHead>
                            <TableHead className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              Specification
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              Layer Count
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              Up to 40+ layers
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              Base Materials
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              FR-4 High Tg, Polyimide, Nelco
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              Thickness Range
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              {/* 1.57mm - 3.2mm ("0.062 - 0.125") */}
                              1.57mm - 3.2mm (&quot;0.062 - 0.125&quot;)

                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              Conductor Width
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              {/* 0.08mm ("0.003") */}
                              0.08mm (&quot;0.003&quot;)
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              Conductor Space
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              {/* 0.08mm ("0.003") */}
                              0.08mm (&quot;0.003&quot;)
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              Hole Diameter
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              {/* ø 0.15mm ("ø 0.006") */}
                              ø 0.15mm (&quot;ø 0.006&quot;)
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              Surface Treatment
                            </TableCell>
                            <TableCell className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                              1.3 μm - 50 μm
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
                  <CardContent className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8">
                    <h3 className="text-2xl font-semibold mb-4">Key Applications</h3>
                    <ul className="space-y-1 sm:space-y-2 md:space-y-3 lg:space-y-4">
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
                          <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 text-blue-500 mr-2" />
                          <span className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">{application}</span>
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

