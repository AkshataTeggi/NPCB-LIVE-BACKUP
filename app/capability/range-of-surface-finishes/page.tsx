// 'use client'
// import React, { useState } from 'react'
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
 
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { motion } from 'framer-motion'
// import { Card } from '@/components/ui/card'

 
 

// import Image from "next/image";
// import {
//   ChevronRight,
//   Home,
// } from "lucide-react";
// type Specification = {
//   name: string;
//   standard: string;
//   advanced: string;
// }

// type Category = {
//   name: string;
//   description: string;
//   specifications: Specification[];
// }
// const surfaceFinishes = [
//     { type: "Hot Air Solder Level (HASL – Lead)", standard: "Yes", advanced: "Yes" },
//     { type: "Hot Air Solder Level (HASL – Lead-Free)", standard: "Yes", advanced: "Yes" },
//     { type: "Electroless Nickel Immersion Gold (ENIG)", standard: "Yes", advanced: "Yes" },
//     { type: "Immersion Silver", standard: "Yes", advanced: "Yes" },
//     { type: "Hard Gold Fingers with ENIG", standard: "Yes", advanced: "Yes" },
//     { type: "Hard Gold Fingers with HASL", standard: "Yes", advanced: "Yes" },
//     { type: "Electrolytic Hard Gold", standard: "Yes", advanced: "Yes" },
//     { type: "Electrolytic Soft Gold", standard: "Yes", advanced: "Yes" },
//     { type: "Electroless Nickel Electroless Palladium Immersion Gold (ENEPIG)", standard: "No", advanced: "Yes" },
//     { type: "Organic Surface Protectant (OSP)", standard: "Yes", advanced: "Yes" },
//     { type: "Bare Copper", standard: "Yes", advanced: "Yes" },
//     { type: "Electroless Palladium Immersion Gold (EPIG)", standard: "No", advanced: "Yes" },
//     { type: "Tin Nickel", standard: "No", advanced: "Yes" },
//     { type: "White Tin", standard: "Yes", advanced: "Yes" },
//     { type: "Carbon Ink", standard: "No", advanced: "Yes" },
//   ];

// export default function Component() {
 

//   return (
//     <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//     {/* Hero Section with Breadcrumb */}
//     <section className=" relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//       <Image
//         src="/about/banner.jpg"
//         alt="PCB Manufacturing"
//         layout="fill"
//         objectFit="cover"
//         quality={100}
//       />
//       <div className=" absolute inset-0 bg-primary opacity-70">
//         <motion.header
//           className="container bg-primary text-primary-foreground py-8 px-4"
//           initial={{ opacity: 0, y: -50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           <div className="container mx-auto text-center py-2">
//             <h1 className="text-4xl md:text-3xl font-bold py-2">
//             Range of Surface Finishe
//             </h1>
            
//             <p className="text-sm md:text-md max-w-md mx-auto">
           
//             </p>
//           </div>
//           {/* Breadcrumb */}
//           <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb">
//             <ol className="inline-flex items-center space-x-1 md:space-x-3">
//               <li className="inline-flex items-center">
//                 <a
//                   href="/about"
//                   className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
//                 >
//                   <Home className="w-4 h-4 mr-2" />
//                   Home
//                 </a>
//               </li>
//               <li>
//                 <div className="flex items-center">
//                   <ChevronRight className="w-4 h-4 text-white" />
//                   <a
//                     href="#"
//                     className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                   >
//              Range of Surface Finishe
//                   </a>
//                 </div>
//               </li>
//             </ol>
//           </nav>{" "}
//         </motion.header>
//       </div>
//     </section>
 

//       <div className="bg-gradient-to-br from-gray-50 to-gray-100">
    
//     <div className="container mx-auto py-4">
//     <section className="py-12" id="rangeOfSurfaceFinishes">
//           <div className="container mx-auto px-4">
            
//             <p className="text-sm mb-8">
//               <strong>
//                 The choice of the surface finish is an essential step in the
//                 design & fabrication of the Printed Circuit Boards. Surface
//                 Finishing ensures the connectivity between the PCB and component
//                 devices, apart from protecting the exposed copper circuitry from
//                 the effects of oxidation before the commencement of assembly
//                 process. This also provides a good underpinning of the connection
//                 to the electronic device. Through this process, we ensure that the
//                 solder joint is reliable & ready for long-term performance.
//               </strong>
//             </p>
//             <div className="overflow-x-auto">
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead className="w-1/2">Surface Finish</TableHead>
//                     <TableHead className="w-1/4">Standard</TableHead>
//                     <TableHead className="w-1/4">Advanced</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {surfaceFinishes.map((finish, index) => (
//                     <TableRow key={index}>
//                       <TableCell>{finish.type}</TableCell>
//                       <TableCell>{finish.standard}</TableCell>
//                       <TableCell>{finish.advanced}</TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </div>
//           </div>
//         </section></div>
//     </div> </div>
//   )
// }











"use client"
import React from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { ChevronRight, Home } from "lucide-react"

type Specification = {
  name: string
  standard: string
  advanced: string
}

type Category = {
  name: string
  description: string
  specifications: Specification[]
}

const surfaceFinishes = [
  { type: "Hot Air Solder Level (HASL – Lead)", standard: "Yes", advanced: "Yes" },
  { type: "Hot Air Solder Level (HASL – Lead-Free)", standard: "Yes", advanced: "Yes" },
  { type: "Electroless Nickel Immersion Gold (ENIG)", standard: "Yes", advanced: "Yes" },
  { type: "Immersion Silver", standard: "Yes", advanced: "Yes" },
  { type: "Hard Gold Fingers with ENIG", standard: "Yes", advanced: "Yes" },
  { type: "Hard Gold Fingers with HASL", standard: "Yes", advanced: "Yes" },
  { type: "Electrolytic Hard Gold", standard: "Yes", advanced: "Yes" },
  { type: "Electrolytic Soft Gold", standard: "Yes", advanced: "Yes" },
  { type: "Electroless Nickel Electroless Palladium Immersion Gold (ENEPIG)", standard: "No", advanced: "Yes" },
  { type: "Organic Surface Protectant (OSP)", standard: "Yes", advanced: "Yes" },
  { type: "Bare Copper", standard: "Yes", advanced: "Yes" },
  { type: "Electroless Palladium Immersion Gold (EPIG)", standard: "No", advanced: "Yes" },
  { type: "Tin Nickel", standard: "No", advanced: "Yes" },
  { type: "White Tin", standard: "Yes", advanced: "Yes" },
  { type: "Carbon Ink", standard: "No", advanced: "Yes" },
]

export default function Component() {
  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[400px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
        <div className="absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-4 sm:py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2">
              <h1 className="text-2xl mt-24 sm:text-4xl md:text-3xl font-bold py-2">Range of Surface Finishes</h1>
              <p className="text-xs sm:text-sm md:text-md max-w-md mx-auto"></p>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-2 sm:mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 sm:space-x-3 ml-14 mt-10">
                <li className="inline-flex items-center">
                  <a
                    href="#"
                    className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                  >
                    <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Home
                  </a>
                </li>
                <li>
                <div className="flex items-center">
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    <a href="#" className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 sm:ml-2">
                      Range of Surface Finishes
                    </a>
                  </div>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    <a href="#" className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 sm:ml-2">
                      Range of Surface Finishes
                    </a>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <div className="bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto py-4">
          <section className="py-6 sm:py-12" id="rangeOfSurfaceFinishes">
            <div className="container mx-auto px-4">
              <p className="text-xs sm:text-sm mb-4 sm:mb-8">
                <strong>
                  The choice of the surface finish is an essential step in the design & fabrication of the Printed
                  Circuit Boards. Surface Finishing ensures the connectivity between the PCB and component devices,
                  apart from protecting the exposed copper circuitry from the effects of oxidation before the
                  commencement of assembly process. This also provides a good underpinning of the connection to the
                  electronic device. Through this process, we ensure that the solder joint is reliable & ready for
                  long-term performance.
                </strong>
              </p>
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <Table className="w-full">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-1/2 text-xs sm:text-sm">Surface Finish</TableHead>
                      <TableHead className="w-1/4 text-xs sm:text-sm">Standard</TableHead>
                      <TableHead className="w-1/4 text-xs sm:text-sm">Advanced</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {surfaceFinishes.map((finish, index) => (
                      <TableRow key={index}>
                        <TableCell className="text-xs sm:text-sm">{finish.type}</TableCell>
                        <TableCell className="text-xs sm:text-sm">{finish.standard}</TableCell>
                        <TableCell className="text-xs sm:text-sm">{finish.advanced}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

