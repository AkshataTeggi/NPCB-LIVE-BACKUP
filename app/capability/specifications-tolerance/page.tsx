// "use client"
// import { useState } from "react"
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { motion } from "framer-motion"
// import { Card } from "@/components/ui/card"

// import Image from "next/image"
// import { ChevronRight, Home } from "lucide-react"
// import PublicLayout from "@/components/layout/PublicLayout"
// type Specification = {
//   name: string
//   standard: string
//   advanced: string
// }

// type Category = {
//   name: string
//   description: string
//   specifications: Specification[]
// }

// const categories: Category[] = [
//   {
//     name: "Board Characteristics",
//     description: "Specifications for various board characteristics",
//     specifications: [
//       { name: "Minimum Layer Count", standard: "01", advanced: "01" },
//       { name: "Maximum Layer Count", standard: "16", advanced: "32" },
//       { name: "Trace/Space", standard: "0.005″", advanced: "0.003″" },
//       { name: "Controlled Impedance", standard: "+/- 10%", advanced: "+/- 5%" },
//       { name: "Annular Ring", standard: "0.005″", advanced: "0.003″ Mechanical, 0.001″ Laser" },
//       { name: "Outer Layers Finished Copper", standard: "1 oz to 2 oz", advanced: "1 oz to 4 oz" },
//       { name: "Inner Layers Finished Copper", standard: "0.5 oz to 2 oz", advanced: "0.3 oz to 3 oz" },
//       { name: "Filled Vias", standard: "N/A", advanced: "Non-Conductive Fill or Conductive Fill" },
//       { name: "Smallest Mechanical Drill Diameter", standard: "0.006″", advanced: "0.004″" },
//       { name: "Smallest Laser Drill Diameter", standard: "0.004″", advanced: "N/A" },
//       { name: "Blind Vias", standard: "No", advanced: "Yes" },
//       { name: "Buried Vias", standard: "No", advanced: "Yes" },
//       { name: "Aspect Ratio", standard: "10:01", advanced: "15:01" },
//       { name: "Plated Hole to Copper", standard: "0.008″", advanced: "0.005″" },
//       { name: "Clearance – Copper to Edge of Board (Outer Layer)", standard: "0.010″", advanced: "0.005″" },
//       { name: "Clearance – Copper to Edge of Board (Inner Layer)", standard: "0.015″", advanced: "0.005″" },
//       { name: "Minimum Panel Size", standard: "9″ x 12″", advanced: "8″ x 8″" },
//       { name: "Maximum Panel Size", standard: "18″ x 24″", advanced: "24″ x 36″" },
//       { name: "Plated Slots", standard: "Routed", advanced: "Routed or Nibbled" },
//       { name: "Non-Plated Slots", standard: "Routed", advanced: "Routed or Nibbled" },
//       { name: "Plating in Holes", standard: "0.0008″", advanced: "0.0015″" },
//       { name: "Web Soldermask (DAM)", standard: "0.004″", advanced: "0.004″" },
//       { name: "Soldermask Clearance", standard: "0.003″", advanced: "0.001″" },
//       { name: "Silkscreen Width", standard: "0.005″", advanced: "0.003″" },
//     ],
//   },
//   {
//     name: "Trace / Space Characteristics",
//     description: "Specifications for trace and space characteristics",
//     specifications: [
//       { name: "Outer Layers (1 oz. Cu)", standard: "6/6", advanced: "4/4" },
//       { name: "Outer Layers (2 oz. Cu)", standard: "10/10", advanced: "8/8" },
//       { name: "Outer Layers (3 oz. Cu)", standard: "15/15", advanced: "12/12" },
//       { name: "Outer Layers (4 oz. Cu)", standard: "20/20", advanced: "20/20" },
//       { name: "Inner Layers (0.5 oz Cu)", standard: "5/5", advanced: "3/3" },
//       { name: "Inner Layers (1 oz. Cu)", standard: "6/6", advanced: "5/5" },
//       { name: "Inner Layers (2 oz. Cu)", standard: "10/10", advanced: "8/8" },
//     ],
//   },
//   {
//     name: "Drilling Characteristics",
//     description: "Specifications for drilling characteristics",
//     specifications: [
//       { name: "Min drilled diameter, final board thickness 0.031″ or lesser", standard: "0.006″", advanced: "0.004″" },
//       {
//         name: "Min drilled diameter, final board thickness between 0.031″ and 0.062″",
//         standard: "0.008″",
//         advanced: "0.005″",
//       },
//       {
//         name: "Min drilled diameter, final board thickness between 0.062″ and 0.093″",
//         standard: "0.010″",
//         advanced: "0.006″",
//       },
//       {
//         name: "Min drilled diameter, final board thickness between 0.093″ and 0.125″",
//         standard: "0.015″",
//         advanced: "0.008″",
//       },
//       {
//         name: "Min laser diameter, dielectric thickness less than or equal to 0.004″",
//         standard: "0.004″",
//         advanced: "0.003″",
//       },
//       { name: "Controlled depth blind vias", standard: "No", advanced: "Yes, max 0.75:1 aspect ratio" },
//       { name: "Pre-drilled core blind vias", standard: "No", advanced: "Yes" },
//       { name: "Sublamination blind vias", standard: "No", advanced: "Yes" },
//       { name: "Build-up technology", standard: "No", advanced: "Upto 4-N-4, Any layer" },
//       { name: "Buried vias", standard: "No", advanced: "Yes" },
//       { name: "Filled vias", standard: "Non-Conductive filling", advanced: "Non-Conductive or Conductive filling" },
//       { name: "Nibbling", standard: "No", advanced: "Yes" },
//       { name: "Largest hole", standard: "0.247″ plated, 0.250″ non-plated", advanced: "Design Specific" },
//       { name: "Slots", standard: "Plated or non-plated, routed", advanced: "Plated or non-plated, routed or nibbled" },
//       { name: "Plating in holes", standard: "0.0008″", advanced: "0.0015″" },
//       { name: "Plated hole to copper", standard: "0.008″", advanced: "0.005″" },
//     ],
//   },
//   {
//     name: "Soldermask Characteristics",
//     description: "Specifications for soldermask characteristics",
//     specifications: [
//       { name: "Colors", standard: "Green, Black, Blue, Red, White, Clear, Yellow", advanced: "Custom Coloring" },
//       { name: "Finish/Texture", standard: "Semi-gloss, Matte", advanced: "Semi-gloss, Matte" },
//       { name: "Tented Vias", standard: "Yes", advanced: "Yes" },
//       { name: "Soldermask Plugged Vias", standard: "Yes", advanced: "Yes" },
//       { name: "Soldermask Thickness over Copper", standard: '0.0007"', advanced: "1.0 to 1.2 mil (double coat)" },
//       { name: "Soldermask Web", standard: '0.005" (5 mil)', advanced: '0.003" (3 mil)' },
//       { name: "Soldermask Gap to Pad", standard: '0.004" (4 mil)', advanced: '0.002" (2 mil)' },
//       { name: "Copper Ring Under Mask-Defined Pad", standard: '0.003" (3 mil)', advanced: "0.001 (1 mil)" },
//       { name: "LPI Soldermask", standard: "Yes", advanced: "Yes" },
//       { name: "Dry Film Soldermask", standard: "No", advanced: "Yes" },
//     ],
//   },
//   {
//     name: "Controlled Impedance",
//     description: "Specifications for controlled impedance",
//     specifications: [
//       { name: "Layers", standard: "0 - 32 Layers", advanced: "0 - 32 Layers" },
//       { name: "Impedance Tolerance (Single-ended)", standard: "+/- 10%", advanced: "+/- 5%" },
//       { name: "Impedance Tolerance (Differential Pairs)", standard: "+/- 10%", advanced: "+/- 5%" },
//       { name: "Time-Domain Reflectometer (TDR) Testing", standard: "Yes", advanced: "Yes" },
//     ],
//   },
//   {
//     name: "Board Thickness",
//     description: "Specifications for board thickness",
//     specifications: [
//       { name: "1-Layer", standard: "Min 0.015″ | Max 0.200″", advanced: "Min 0.010″ | Max 0.250″" },
//       { name: "2-Layer", standard: "Min 0.015″ | Max 0.200″", advanced: "Min 0.010″ | Max 0.250″" },
//       { name: "4-Layer", standard: "Min 0.020″ | Max 0.200″", advanced: "Min 0.016″ | Max 0.250″" },
//       { name: "6-Layer", standard: "Min 0.031″ | Max 0.200″", advanced: "Min 0.025″ | Max 0.250″" },
//       { name: "8-Layer", standard: "Min 0.047″ | Max 0.200″", advanced: "Min 0.031″ | Max 0.250″" },
//       { name: "10-Layer", standard: "Min 0.062″ | Max 0.200″", advanced: "Min 0.040″ | Max 0.250″" },
//       { name: "12-Layer", standard: "Min 0.062″ | Max 0.200″", advanced: "Min 0.050″ | Max 0.250″" },
//       { name: "14-Layer", standard: "Min 0.075″ | Max 0.200″", advanced: "Min 0.062″ | Max 0.250″" },
//     ],
//   },
//   {
//     name: "Silkscreen",
//     description: "Specifications for silkscreen",
//     specifications: [
//       { name: "Colors", standard: "Green, Black, Blue, Red, White, Clear, Yellow", advanced: "Custom Colors" },
//       { name: "Minimum Legend Width", standard: '0.004" (4 mil)', advanced: '0.004" (4 mil)' },
//       { name: "Spacing between Silkscreen and Pad", standard: '0.005" (5 mil)', advanced: '0.004" (4 mil)' },
//     ],
//   },
// ]

// export default function Component() {
//   const [activeTab, setActiveTab] = useState(categories[0].name)

//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className=" relative h-[300px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
//           <div className=" absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container bg-primary text-primary-foreground py-8 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-2xl sm:text-3xl mt-16 md:text-4xl font-bold py-2">Specifications and Tolerance</h1>

//                 <p className="text-xs sm:text-sm md:text-base max-w-md mx-auto">
//                   Complete Range Of PCB Manufacturing & Assembly Services To Suit Your Requirements
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex mt-2 sm:mt-4" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 ml-20">
//                   <li className="inline-flex items-center">
//                     <a
//                       href="#"
//                       className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                     >
//                       <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
//                       Home
//                     </a>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       <a
//                         href="/capability"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Capabilites
//                       </a>
//                     </div>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       <a
//                         href="/capability/specifications-tolerance"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Our Capabilites
//                       </a>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>{" "}
//             </motion.header>
//           </div>
//         </section>
//         <div>
//           <div className="container mx-auto py-4">
//             <Tabs
//               orientation="vertical"
//               value={activeTab}
//               onValueChange={setActiveTab}
//               className="flex flex-col sm:flex-row"
//             >
//               <div className="flex flex-col sm:flex-row w-full ">
//                 <TabsList className="w-full sm:w-1/4 flex-row sm:flex-col flex-wrap sm:flex-nowrap overflow-x-auto sm:overflow-y-auto h-auto sm:h-[calc(100vh-120px)] py-2 sm:py-4 space-y-0 sm:space-y-2 space-x-2 sm:space-x-0 mb-4 sm:mb-0 sm:sticky sm:top-4 flex-shrink-0 sm:mr-4 ">
//                   {categories.map((category) => (
//                     <TabsTrigger
//                       key={category.name}
//                       value={category.name}
//                       className={`w-full text-left md:mt-[-250px]  justify-start px-4 py-2 ${
//                         [
//                           "Board Characteristics",
//                           "Trace / Space Characteristics",
//                           "Drilling Characteristics",
//                           "Soldermask Characteristics",
//                           "Controlled Impedance",
//                           "Board Thickness",
//                           "Silkscreen",
//                         ].includes(category.name)
//                           ? "mt-1"
//                           : "mt-2"
//                       }`}
//                     >
//                       {category.name}
//                     </TabsTrigger>
//                   ))}
//                 </TabsList>
//                 <Card className="w-full sm:w-3/4 pl-0 sm:pl-6">
//                   {categories.map((category) => (
//                     <TabsContent key={category.name} value={category.name} className="mt-0 pt-4">
//                       <h2 className="text-2xl font-semibold mb-4">{category.name}</h2>
//                       <p className="mb-4">{category.description}</p>
//                       <div className="overflow-x-auto">
//                         <Table className="w-full [&_tr:nth-child(even)]:bg-gray-50">
//                           <TableHeader>
//                             <TableRow>
//                               <TableHead className="w-auto">Specification</TableHead>
//                               <TableHead className="w-auto">Standard</TableHead>
//                               <TableHead className="w-auto">Advanced</TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody>
//                             {category.specifications.map((spec, index) => (
//                               <TableRow key={index} className="transition-colors hover:bg-gray-100">
//                                 <TableCell className="font-medium">{spec.name}</TableCell>
//                                 <TableCell>{spec.standard}</TableCell>
//                                 <TableCell>{spec.advanced}</TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </div>
//                     </TabsContent>
//                   ))}
//                 </Card>
//               </div>
//             </Tabs>
//           </div>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }

"use client";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";

type Specification = {
  name: string;
  standard: string;
  advanced: string;
};

type Category = {
  name: string;
  description: string;
  specifications: Specification[];
};

const categories: Category[] = [
  {
    name: "Board Characteristics",
    description: "Specifications for various board characteristics",
    specifications: [
      { name: "Minimum Layer Count", standard: "01", advanced: "01" },
      { name: "Maximum Layer Count", standard: "16", advanced: "32" },
      { name: "Trace/Space", standard: "0.005″", advanced: "0.003″" },
      { name: "Controlled Impedance", standard: "+/- 10%", advanced: "+/- 5%" },
      {
        name: "Annular Ring",
        standard: "0.005″",
        advanced: "0.003″ Mechanical, 0.001″ Laser",
      },
      {
        name: "Outer Layers Finished Copper",
        standard: "1 oz to 2 oz",
        advanced: "1 oz to 4 oz",
      },
      {
        name: "Inner Layers Finished Copper",
        standard: "0.5 oz to 2 oz",
        advanced: "0.3 oz to 3 oz",
      },
      {
        name: "Filled Vias",
        standard: "N/A",
        advanced: "Non-Conductive Fill or Conductive Fill",
      },
      {
        name: "Smallest Mechanical Drill Diameter",
        standard: "0.006″",
        advanced: "0.004″",
      },
      {
        name: "Smallest Laser Drill Diameter",
        standard: "0.004″",
        advanced: "N/A",
      },
      { name: "Blind Vias", standard: "No", advanced: "Yes" },
      { name: "Buried Vias", standard: "No", advanced: "Yes" },
      { name: "Aspect Ratio", standard: "10:01", advanced: "15:01" },
      { name: "Plated Hole to Copper", standard: "0.008″", advanced: "0.005″" },
      {
        name: "Clearance – Copper to Edge of Board (Outer Layer)",
        standard: "0.010″",
        advanced: "0.005″",
      },
      {
        name: "Clearance – Copper to Edge of Board (Inner Layer)",
        standard: "0.015″",
        advanced: "0.005″",
      },
      { name: "Minimum Panel Size", standard: "9″ x 12″", advanced: "8″ x 8″" },
      {
        name: "Maximum Panel Size",
        standard: "18″ x 24″",
        advanced: "24″ x 36″",
      },
      {
        name: "Plated Slots",
        standard: "Routed",
        advanced: "Routed or Nibbled",
      },
      {
        name: "Non-Plated Slots",
        standard: "Routed",
        advanced: "Routed or Nibbled",
      },
      { name: "Plating in Holes", standard: "0.0008″", advanced: "0.0015″" },
      { name: "Web Soldermask (DAM)", standard: "0.004″", advanced: "0.004″" },
      { name: "Soldermask Clearance", standard: "0.003″", advanced: "0.001″" },
      { name: "Silkscreen Width", standard: "0.005″", advanced: "0.003″" },
    ],
  },
  {
    name: "Trace / Space Characteristics",
    description: "Specifications for trace and space characteristics",
    specifications: [
      { name: "Outer Layers (1 oz. Cu)", standard: "6/6", advanced: "4/4" },
      { name: "Outer Layers (2 oz. Cu)", standard: "10/10", advanced: "8/8" },
      { name: "Outer Layers (3 oz. Cu)", standard: "15/15", advanced: "12/12" },
      { name: "Outer Layers (4 oz. Cu)", standard: "20/20", advanced: "20/20" },
      { name: "Inner Layers (0.5 oz Cu)", standard: "5/5", advanced: "3/3" },
      { name: "Inner Layers (1 oz. Cu)", standard: "6/6", advanced: "5/5" },
      { name: "Inner Layers (2 oz. Cu)", standard: "10/10", advanced: "8/8" },
    ],
  },
  {
    name: "Drilling Characteristics",
    description: "Specifications for drilling characteristics",
    specifications: [
      {
        name: "Min drilled diameter, final board thickness 0.031″ or lesser",
        standard: "0.006″",
        advanced: "0.004″",
      },
      {
        name: "Min drilled diameter, final board thickness between 0.031″ and 0.062″",
        standard: "0.008″",
        advanced: "0.005″",
      },
      {
        name: "Min drilled diameter, final board thickness between 0.062″ and 0.093″",
        standard: "0.010″",
        advanced: "0.006″",
      },
      {
        name: "Min drilled diameter, final board thickness between 0.093″ and 0.125″",
        standard: "0.015″",
        advanced: "0.008″",
      },
      {
        name: "Min laser diameter, dielectric thickness less than or equal to 0.004″",
        standard: "0.004″",
        advanced: "0.003″",
      },
      {
        name: "Controlled depth blind vias",
        standard: "No",
        advanced: "Yes, max 0.75:1 aspect ratio",
      },
      { name: "Pre-drilled core blind vias", standard: "No", advanced: "Yes" },
      { name: "Sublamination blind vias", standard: "No", advanced: "Yes" },
      {
        name: "Build-up technology",
        standard: "No",
        advanced: "Upto 4-N-4, Any layer",
      },
      { name: "Buried vias", standard: "No", advanced: "Yes" },
      {
        name: "Filled vias",
        standard: "Non-Conductive filling",
        advanced: "Non-Conductive or Conductive filling",
      },
      { name: "Nibbling", standard: "No", advanced: "Yes" },
      {
        name: "Largest hole",
        standard: "0.247″ plated, 0.250″ non-plated",
        advanced: "Design Specific",
      },
      {
        name: "Slots",
        standard: "Plated or non-plated, routed",
        advanced: "Plated or non-plated, routed or nibbled",
      },
      { name: "Plating in holes", standard: "0.0008″", advanced: "0.0015″" },
      { name: "Plated hole to copper", standard: "0.008″", advanced: "0.005″" },
    ],
  },
  {
    name: "Soldermask Characteristics",
    description: "Specifications for soldermask characteristics",
    specifications: [
      {
        name: "Colors",
        standard: "Green, Black, Blue, Red, White, Clear, Yellow",
        advanced: "Custom Coloring",
      },
      {
        name: "Finish/Texture",
        standard: "Semi-gloss, Matte",
        advanced: "Semi-gloss, Matte",
      },
      { name: "Tented Vias", standard: "Yes", advanced: "Yes" },
      { name: "Soldermask Plugged Vias", standard: "Yes", advanced: "Yes" },
      {
        name: "Soldermask Thickness over Copper",
        standard: '0.0007"',
        advanced: "1.0 to 1.2 mil (double coat)",
      },
      {
        name: "Soldermask Web",
        standard: '0.005" (5 mil)',
        advanced: '0.003" (3 mil)',
      },
      {
        name: "Soldermask Gap to Pad",
        standard: '0.004" (4 mil)',
        advanced: '0.002" (2 mil)',
      },
      {
        name: "Copper Ring Under Mask-Defined Pad",
        standard: '0.003" (3 mil)',
        advanced: "0.001 (1 mil)",
      },
      { name: "LPI Soldermask", standard: "Yes", advanced: "Yes" },
      { name: "Dry Film Soldermask", standard: "No", advanced: "Yes" },
    ],
  },
  {
    name: "Controlled Impedance",
    description: "Specifications for controlled impedance",
    specifications: [
      { name: "Layers", standard: "0 - 32 Layers", advanced: "0 - 32 Layers" },
      {
        name: "Impedance Tolerance (Single-ended)",
        standard: "+/- 10%",
        advanced: "+/- 5%",
      },
      {
        name: "Impedance Tolerance (Differential Pairs)",
        standard: "+/- 10%",
        advanced: "+/- 5%",
      },
      {
        name: "Time-Domain Reflectometer (TDR) Testing",
        standard: "Yes",
        advanced: "Yes",
      },
    ],
  },
  {
    name: "Board Thickness",
    description: "Specifications for board thickness",
    specifications: [
      {
        name: "1-Layer",
        standard: "Min 0.015″ | Max 0.200″",
        advanced: "Min 0.010″ | Max 0.250″",
      },
      {
        name: "2-Layer",
        standard: "Min 0.015″ | Max 0.200″",
        advanced: "Min 0.010″ | Max 0.250″",
      },
      {
        name: "4-Layer",
        standard: "Min 0.020″ | Max 0.200″",
        advanced: "Min 0.016″ | Max 0.250″",
      },
      {
        name: "6-Layer",
        standard: "Min 0.031″ | Max 0.200″",
        advanced: "Min 0.025″ | Max 0.250″",
      },
      {
        name: "8-Layer",
        standard: "Min 0.047″ | Max 0.200″",
        advanced: "Min 0.031″ | Max 0.250″",
      },
      {
        name: "10-Layer",
        standard: "Min 0.062″ | Max 0.200″",
        advanced: "Min 0.040″ | Max 0.250″",
      },
      {
        name: "12-Layer",
        standard: "Min 0.062″ | Max 0.200″",
        advanced: "Min 0.050″ | Max 0.250″",
      },
      {
        name: "14-Layer",
        standard: "Min 0.075″ | Max 0.200″",
        advanced: "Min 0.062″ | Max 0.250″",
      },
    ],
  },
  {
    name: "Silkscreen",
    description: "Specifications for silkscreen",
    specifications: [
      {
        name: "Colors",
        standard: "Green, Black, Blue, Red, White, Clear, Yellow",
        advanced: "Custom Colors",
      },
      {
        name: "Minimum Legend Width",
        standard: '0.004" (4 mil)',
        advanced: '0.004" (4 mil)',
      },
      {
        name: "Spacing between Silkscreen and Pad",
        standard: '0.005" (5 mil)',
        advanced: '0.004" (4 mil)',
      },
    ],
  },
];

export default function SpecificationsAndTolerance() {
  const [activeTab, setActiveTab] = useState(categories[0].name);

  return (
    <PublicLayout>
      <div className="min-h-screen pt-16 sm:pt-18 md:pt-20 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
           <section className="relative h-[250px] md:h-[450px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          {/* Background Image */}
          <Image
             src="/tolerance.avif"
            alt="PCB Manufacturing"
            fill
            className="object-cover"
            priority
            quality={100}
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-80" />

          {/* Content */}
          <motion.header
            className="container relative z-10 text-primary-foreground px-4 py-4 md:py-8"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col items-center justify-center text-center px-4 md:px-6">
              <h1 className="text-xl md:text-5xl font-bold mt-10 md:mt-10 mb-2">
                Specifications and Tolerance
              </h1>
              <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed">
               Complete range of PCB manufacturing & assembly services with precise specifications and tolerances to suit your requirements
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
                          href="/capability"
                          className="text-sm font-medium hover:text-primary"
                        >
                          Capabilities
                        </a>
                      </li>
                      <li className="flex items-center shrink-0">
                        <ChevronRight className="w-4 h-4 text-gray-500 mx-1" />
                        <a
                         href="/capability/specifications-tolerance"
                          className="text-sm font-medium hover:text-primary"
                        >
                          Specifications & Tolerance
                        </a>
                      </li>
                    </ol>
                  </div>
                </nav>

        <div className="container mx-auto px-4 py-6 sm:py-8 md:py-10">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8">
              {/* Mobile dropdown for categories */}
              <div className="lg:hidden w-full mb-4">
                <select
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={activeTab}
                  onChange={(e) => setActiveTab(e.target.value)}
                >
                  {categories.map((category) => (
                    <option key={category.name} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Desktop sidebar */}
              <div className="hidden lg:block lg:w-1/4">
                <TabsList className="flex flex-col h-auto space-y-2 bg-muted/50 p-1 rounded-lg">
                  {categories.map((category) => (
                    <TabsTrigger
                      key={category.name}
                      value={category.name}
                      className="justify-start px-4 py-3 text-left data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                    >
                      {category.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {/* Content area */}
              <div className="w-full lg:w-3/4">
                <Card className="border rounded-lg shadow-sm">
                  {categories.map((category) => (
                    <TabsContent
                      key={category.name}
                      value={category.name}
                      className="p-4 sm:p-6 mt-0"
                    >
                      <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 md:mb-4 text-primary">
                        {category.name}
                      </h2>
                      <p className="text-xs sm:text-sm md:text-base mb-4 sm:mb-6 text-gray-600">
                        {category.description}
                      </p>
                      <div className="overflow-x-auto -mx-4 sm:-mx-6 px-4 sm:px-6">
                        <Table className="w-full border-collapse">
                          <TableHeader className="bg-gray-50">
                            <TableRow>
                              <TableHead className="w-1/2 text-xs sm:text-sm md:text-base">
                                Specification
                              </TableHead>
                              <TableHead className="w-1/4 text-xs sm:text-sm md:text-base">
                                Standard
                              </TableHead>
                              <TableHead className="w-1/4 text-xs sm:text-sm md:text-base">
                                Advanced
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {category.specifications.map((spec, index) => (
                              <TableRow
                                key={index}
                                className={`text-xs sm:text-sm md:text-base ${
                                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                } hover:bg-gray-100 transition-colors`}
                              >
                                <TableCell className="font-medium">
                                  {spec.name}
                                </TableCell>
                                <TableCell>{spec.standard}</TableCell>
                                <TableCell>{spec.advanced}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </TabsContent>
                  ))}
                </Card>
              </div>
            </div>
          </Tabs>
        </div>
      </div>
    </PublicLayout>
  );
}
