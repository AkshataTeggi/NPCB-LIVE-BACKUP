// "use client"
// import PublicLayout from "@/components/layout/PublicLayout"
// import { motion } from "framer-motion"
// import { ChevronRight, Home } from "lucide-react"
// import Image from "next/image"

// export default function ProductionWalkthrough() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-16 sm:mt-18 md:mt-20 lg:mt-22 xl:mt-24 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[40vh] md:h-[40vh] lg:h-[40vh] xl:h-[60vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container text-primary-foreground py-4 sm:py-6 md:py-8 lg:py-10 xl:py-12 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-sm sm:text-xl md:text-xl lg:text-xl xl:text-4xl font-bold py-2 mt-20 sm:mt-10 md:mt-8 lg:mt-10 xl:mt-20 ">
//                   Production Walkthrough
//                 </h1>
//                 <p className="text-[10px] sm:text-lg md:text-lg lg:text-xl xl:text-xl max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl mx-auto xl:mt-5">
//                   We collaborate with industry leaders to deliver cutting-edge PCB solutions and drive innovation in
//                   electronics manufacturing.
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav className="flex mt-4 sm:mt-6 md:mt-8 lg:mt-10 xl:mt-12" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 sm:space-x-2 md:space-x-3 mt-0 sm:mt-0 md:mt-8 lg:mt-8 xl:mt-12 ml-8">
//                   <li className="inline-flex items-center">
//                     <a
//                       href="/"
//                       className="inline-flex items-center text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-medium text-white hover:text-gray-200"
//                     >
//                       <Home className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 mr-2" />
//                       Home
//                     </a>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white" />
//                       <span className="ml-1 text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-medium text-white md:ml-2">
//                         Manufacturing
//                       </span>
//                     </div>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white" />
//                       <span className="ml-1 text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-medium text-white md:ml-2">
//                         Production Walkthrough
//                       </span>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         {/* PCB Manufacturing Process - Single Box with Scrollbar and Card List Format */}
//         <section className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.3 }}
//             className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200"
//           >
//             {/* Header */}
//             <div className="p-6">
//               <h3 className="text-xl md:text-2xl font-bold">Complete PCB Production Walkthrough</h3>
//             </div>

//             {/* Scrollable Content */}
//             <div className="p-6">
//               <div className="space-y-12">
//                 {/* Phase 1: PCB Fabrication */}
//                 <div>
//                   <div className="flex items-center mb-6">
//                     <div className="flex items-center justify-center bg-gray-300 text-black rounded-full w-8 h-8 mr-3 flex-shrink-0">
//                       <span className="font-bold text-sm">1</span>
//                     </div>
//                     <h3 className="text-xl font-bold text-primary border-b-2 border-primary pb-1">
//                       PCB Fabrication (Creating the Bare Board)
//                     </h3>
//                   </div>

//                   <div className="bg-white border rounded-lg shadow-sm overflow-hidden mb-8">
//                     <div className="p-4">
//                       <h4 className="font-semibold text-primary text-lg">PCB Fabrication Process</h4>
//                     </div>
//                     <div className="p-6">
//                       <div className="space-y-6">
//                         {/* Step a */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2 ">
//                               a.
//                             </div>
//                             <h5 className="font-semibold text-primary ">Design and Preparation</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               <span className="font-medium">PCB Design:</span> Engineers use CAD software (e.g., KiCad,
//                               Altium Designer) to create the circuit layout and schematic.
//                             </li>
//                             <li>
//                               <span className="font-medium">Gerber File Creation:</span> The design is exported into
//                               Gerber files, which are standard for PCB fabrication.
//                             </li>
//                           </ul>
//                         </div>

//                         {/* Step b */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               b.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Material Selection</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               <span className="font-medium">Substrate:</span> Typically FR-4 (fiberglass-reinforced
//                               epoxy laminate) is used for rigidity and insulation.
//                             </li>
//                             <li>
//                               <span className="font-medium">Copper Cladding:</span> Thin layers of copper are laminated
//                               onto the substrate to form conductive pathways.
//                             </li>
//                           </ul>
//                         </div>

//                         {/* Step c */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               c.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Printing the Design</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               <span className="font-medium">Photoresist Application:</span> A light-sensitive material
//                               (photoresist) is applied to the copper layer.
//                             </li>
//                             <li>
//                               <span className="font-medium">Image Transfer:</span> The design is projected onto the
//                               photoresist using UV light, hardening areas corresponding to the circuit traces.
//                             </li>
//                             <li>
//                               <span className="font-medium">Etching:</span> Unhardened photoresist is washed away, and
//                               unwanted copper is chemically etched to leave the desired circuit pattern.
//                             </li>
//                           </ul>
//                         </div>

//                         {/* Step d */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               d.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Layer Alignment and Lamination</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               <span className="font-medium">Multilayer PCBs:</span> For multilayer boards, inner layers
//                               are aligned, bonded, and laminated under heat and pressure.
//                             </li>
//                           </ul>
//                         </div>

//                         {/* Step e */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               e.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Drilling</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>Precise holes are drilled for vias, through-hole components, and mounting.</li>
//                           </ul>
//                         </div>

//                         {/* Step f */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               f.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Plating</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               Holes are electroplated with copper to establish electrical connections between layers.
//                             </li>
//                           </ul>
//                         </div>

//                         {/* Step g */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               g.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Solder Mask Application</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               A solder mask is applied to protect the copper traces and define areas for soldering.
//                             </li>
//                           </ul>
//                         </div>

//                         {/* Step h */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               h.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Silkscreen Printing</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               Labels, logos, and component identifiers are printed on the board using silkscreening.
//                             </li>
//                           </ul>
//                         </div>

//                         {/* Step i */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               i.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Surface Finish</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               Surface finishes (e.g., HASL, ENIG) are applied to protect exposed copper and enhance
//                               solderability.
//                             </li>
//                           </ul>
//                         </div>

//                         {/* Step j */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               j.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Testing</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               The fabricated board undergoes electrical testing to check for shorts or open circuits.
//                             </li>
//                           </ul>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Phase 2: PCB Manufacturing */}
//                 <div>
//                   <div className="flex items-center mb-6">
//                     <div className="flex items-center justify-center bg-gray-300 text-black rounded-full w-8 h-8 mr-3 flex-shrink-0">
//                       <span className="font-bold text-sm">2</span>
//                     </div>
//                     <h3 className="text-xl font-bold text-primary border-b-2 border-primary pb-1">PCB Manufacturing</h3>
//                   </div>

//                   <div className="bg-white border rounded-lg shadow-sm overflow-hidden mb-8">
//                     <div className="p-4">
//                       <h4 className="font-semibold text-primary text-lg">Manufacturing Process</h4>
//                     </div>
//                     <div className="p-6">
//                       <div className="space-y-6">
//                         {/* Step a */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               a.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Panelization</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>Multiple PCB designs are arranged on a single panel for efficient manufacturing.</li>
//                           </ul>
//                         </div>

//                         {/* Step b */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               b.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Quality Control</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>Each panel is inspected for alignment, trace accuracy, and surface integrity.</li>
//                           </ul>
//                         </div>

//                         {/* Step c */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               c.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Environmental Safety</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               Waste materials like etching chemicals and unused copper are disposed of following
//                               environmental guidelines.
//                             </li>
//                           </ul>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Phase 3: PCB Assembly */}
//                 <div>
//                   <div className="flex items-center mb-6">
//                     <div className="flex items-center justify-center bg-gray-300 text-black  rounded-full w-8 h-8 mr-3 flex-shrink-0">
//                       <span className="font-bold text-sm">3</span>
//                     </div>
//                     <h3 className="text-xl font-bold text-primary border-b-2 border-primary pb-1">
//                       PCB Assembly (Adding Components)
//                     </h3>
//                   </div>

//                   <div className="bg-white border rounded-lg shadow-sm overflow-hidden mb-8">
//                     <div className="p-4">
//                       <h4 className="font-semibold text-primary text-lg">Assembly Process</h4>
//                     </div>
//                     <div className="p-6">
//                       <div className="space-y-6">
//                         {/* Step a */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               a.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Solder Paste Application</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>Solder paste is applied to pads using a stencil to facilitate component soldering.</li>
//                           </ul>
//                         </div>

//                         {/* Step b */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               b.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Pick-and-Place Assembly</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>Automated machines place surface-mount devices (SMDs) on the board with precision.</li>
//                           </ul>
//                         </div>

//                         {/* Step c */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               c.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Soldering</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               <span className="font-medium">Reflow Soldering:</span> The board passes through a reflow
//                               oven to melt the solder and secure components.
//                             </li>
//                             <li>
//                               <span className="font-medium">Wave Soldering:</span> For through-hole components, boards
//                               are passed over a wave of molten solder.
//                             </li>
//                           </ul>
//                         </div>

//                         {/* Step d */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               d.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Inspection</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>
//                               <span className="font-medium">Automated Optical Inspection (AOI):</span> Cameras verify
//                               the correct placement and soldering of components.
//                             </li>
//                             <li>
//                               <span className="font-medium">X-Ray Inspection:</span> Used for multilayer or densely
//                               populated PCBs to detect hidden defects.
//                             </li>
//                           </ul>
//                         </div>

//                         {/* Step e */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               e.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Manual Assembly</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>For specialized components or low-volume boards, components may be added manually.</li>
//                           </ul>
//                         </div>

//                         {/* Step f */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               f.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Functional Testing</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>The assembled board is powered and tested to ensure it functions as intended.</li>
//                           </ul>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Phase 4: Final Steps */}
//                 <div>
//                   <div className="flex items-center mb-6">
//                     <div className="flex items-center justify-center bg-gray-300 text-black  rounded-full w-8 h-8 mr-3 flex-shrink-0">
//                       <span className="font-bold text-sm">4</span>
//                     </div>
//                     <h3 className="text-xl font-bold text-primary border-b-2 border-primary pb-1">Final Steps</h3>
//                   </div>

//                   <div className="bg-white border rounded-lg shadow-sm overflow-hidden mb-8">
//                     <div className="p-4">
//                       <h4 className="font-semibold text-primary text-lg">Completion Process</h4>
//                     </div>
//                     <div className="p-6">
//                       <div className="space-y-6">
//                         {/* Step a */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               a.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Cleaning</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>Any residual flux or contaminants are cleaned to ensure optimal performance.</li>
//                           </ul>
//                         </div>

//                         {/* Step b */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               b.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Packaging</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>Boards are carefully packaged to prevent damage during transport and storage.</li>
//                           </ul>
//                         </div>

//                         {/* Step c */}
//                         <div>
//                           <div className="flex items-center mb-2">
//                             <div className="w-6 h-6 rounded-full  text-black flex items-center justify-center text-xl mr-2">
//                               c.
//                             </div>
//                             <h5 className="font-semibold text-primary text-base">Shipping</h5>
//                           </div>
//                           <ul className="list-disc pl-12 space-y-2 text-sm text-gray-700">
//                             <li>The final product is sent to the customer or integrated into a larger system.</li>
//                           </ul>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </section>
//       </div>
//     </PublicLayout>
//   )
// }

"use client";
import PublicLayout from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProductionWalkthrough() {
  return (
    <PublicLayout>
      <div className="min-h-screen pt-16 sm:pt-18 md:pt-20 lg:pt-22 xl:pt-24 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
  <section className="relative h-[300px] md:h-[500px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
                  {/* Background Image */}
                  <Image
                    src="/manufacturing/productionwalkthrough.jpeg"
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
                       Production Walkthrough
                      </h1>
                      <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed mt-2">
                        We collaborate with industry leaders to deliver cutting-edge PCB solutions and drive innovation in electronics manufacturing.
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
                                  <Home className="w-4 h-4 mr-1" />
                                  Home
                                </a>
                                              </li>
                                              <li className="flex items-center shrink-0">
                                                <ChevronRight className="w-4 h-4 text-gray-500 mx-1" />
                                                <a
                                                    href="/manufacturing"
                                                  className="text-sm font-medium hover:text-primary"
                                                >
                                                  Manufacturing
                                                </a>
                                              </li>
                                              <li className="flex items-center shrink-0">
                                                <ChevronRight className="w-4 h-4 text-gray-500 mx-1" />
                                                <a
                                                   href="/manufacturing/walkthrough"
                                                  className="text-sm font-medium hover:text-primary"
                                                >
                                                 Production Walkthrough
                                                </a>
                                              </li>
                                            </ol>
                                          </div>
                                        </nav>

        {/* PCB Manufacturing Process - Single Box with Scrollbar and Card List Format */}
        <section className="container mx-auto py-8 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200"
          >
            {/* Header */}
            <div className="p-4 sm:p-5 md:p-6">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold">
                Complete PCB Production Walkthrough
              </h3>
            </div>

            {/* Scrollable Content */}
            <div className="p-4 sm:p-5 md:p-6">
              <div className="space-y-8 sm:space-y-10 md:space-y-12">
                {/* Phase 1: PCB Fabrication */}
                <div>
                  <div className="flex items-center mb-4 sm:mb-5 md:mb-6">
                    <div className="flex items-center justify-center bg-gray-300 text-black rounded-full w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 mr-2 sm:mr-3 flex-shrink-0">
                      <span className="font-bold text-xs sm:text-sm">1</span>
                    </div>
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-primary border-b-2 border-primary pb-1">
                      PCB Fabrication (Creating the Bare Board)
                    </h3>
                  </div>

                  <div className="bg-white border rounded-lg shadow-sm overflow-hidden mb-6 sm:mb-7 md:mb-8">
                    <div className="p-3 sm:p-4">
                      <h4 className="font-semibold text-primary text-base sm:text-lg">
                        PCB Fabrication Process
                      </h4>
                    </div>
                    <div className="p-3 sm:p-4 md:p-6">
                      <div className="space-y-4 sm:space-y-5 md:space-y-6">
                        {/* Step a */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              1.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Design and Preparation
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              <span className="font-medium">PCB Design:</span>{" "}
                              Engineers use CAD software (e.g., KiCad, Altium
                              Designer) to create the circuit layout and
                              schematic.
                            </li>
                            <li>
                              <span className="font-medium">
                                Gerber File Creation:
                              </span>{" "}
                              The design is exported into Gerber files, which
                              are standard for PCB fabrication.
                            </li>
                          </ul>
                        </div>

                        {/* Step b */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              2.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Material Selection
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              <span className="font-medium">Substrate:</span>{" "}
                              Typically FR-4 (fiberglass-reinforced epoxy
                              laminate) is used for rigidity and insulation.
                            </li>
                            <li>
                              <span className="font-medium">
                                Copper Cladding:
                              </span>{" "}
                              Thin layers of copper are laminated onto the
                              substrate to form conductive pathways.
                            </li>
                          </ul>
                        </div>

                        {/* Step c */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              3.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Printing the Design
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              <span className="font-medium">
                                Photoresist Application:
                              </span>{" "}
                              A light-sensitive material (photoresist) is
                              applied to the copper layer.
                            </li>
                            <li>
                              <span className="font-medium">
                                Image Transfer:
                              </span>{" "}
                              The design is projected onto the photoresist using
                              UV light, hardening areas corresponding to the
                              circuit traces.
                            </li>
                            <li>
                              <span className="font-medium">Etching:</span>{" "}
                              Unhardened photoresist is washed away, and
                              unwanted copper is chemically etched to leave the
                              desired circuit pattern.
                            </li>
                          </ul>
                        </div>

                        {/* Step d */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              4.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Layer Alignment and Lamination
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              <span className="font-medium">
                                Multilayer PCBs:
                              </span>{" "}
                              For multilayer boards, inner layers are aligned,
                              bonded, and laminated under heat and pressure.
                            </li>
                          </ul>
                        </div>

                        {/* Step e */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              5.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Drilling
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              Precise holes are drilled for vias, through-hole
                              components, and mounting.
                            </li>
                          </ul>
                        </div>

                        {/* Step f */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              6.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Plating
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              Holes are electroplated with copper to establish
                              electrical connections between layers.
                            </li>
                          </ul>
                        </div>

                        {/* Step g */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              7.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Solder Mask Application
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              A solder mask is applied to protect the copper
                              traces and define areas for soldering.
                            </li>
                          </ul>
                        </div>

                        {/* Step h */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              8.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Silkscreen Printing
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              Labels, logos, and component identifiers are
                              printed on the board using silkscreening.
                            </li>
                          </ul>
                        </div>

                        {/* Step i */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              9.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Surface Finish
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              Surface finishes (e.g., HASL, ENIG) are applied to
                              protect exposed copper and enhance solderability.
                            </li>
                          </ul>
                        </div>

                        {/* Step j */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              10.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Testing
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              The fabricated board undergoes electrical testing
                              to check for shorts or open circuits.
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phase 2: PCB Manufacturing */}
                <div>
                  <div className="flex items-center mb-4 sm:mb-5 md:mb-6">
                    <div className="flex items-center justify-center bg-gray-300 text-black rounded-full w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 mr-2 sm:mr-3 flex-shrink-0">
                      <span className="font-bold text-xs sm:text-sm">2</span>
                    </div>
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-primary border-b-2 border-primary pb-1">
                      PCB Manufacturing
                    </h3>
                  </div>

                  <div className="bg-white border rounded-lg shadow-sm overflow-hidden mb-6 sm:mb-7 md:mb-8">
                    <div className="p-3 sm:p-4">
                      <h4 className="font-semibold text-primary text-base sm:text-lg">
                        Manufacturing Process
                      </h4>
                    </div>
                    <div className="p-3 sm:p-4 md:p-6">
                      <div className="space-y-4 sm:space-y-5 md:space-y-6">
                        {/* Step a */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              1.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Panelization
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              Multiple PCB designs are arranged on a single
                              panel for efficient manufacturing.
                            </li>
                          </ul>
                        </div>

                        {/* Step b */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              2.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Quality Control
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              Each panel is inspected for alignment, trace
                              accuracy, and surface integrity.
                            </li>
                          </ul>
                        </div>

                        {/* Step c */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              3.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Environmental Safety
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              Waste materials like etching chemicals and unused
                              copper are disposed of following environmental
                              guidelines.
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phase 3: PCB Assembly */}
                <div>
                  <div className="flex items-center mb-4 sm:mb-5 md:mb-6">
                    <div className="flex items-center justify-center bg-gray-300 text-black rounded-full w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 mr-2 sm:mr-3 flex-shrink-0">
                      <span className="font-bold text-xs sm:text-sm">3</span>
                    </div>
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-primary border-b-2 border-primary pb-1">
                      PCB Assembly (Adding Components)
                    </h3>
                  </div>

                  <div className="bg-white border rounded-lg shadow-sm overflow-hidden mb-6 sm:mb-7 md:mb-8">
                    <div className="p-3 sm:p-4">
                      <h4 className="font-semibold text-primary text-base sm:text-lg">
                        Assembly Process
                      </h4>
                    </div>
                    <div className="p-3 sm:p-4 md:p-6">
                      <div className="space-y-4 sm:space-y-5 md:space-y-6">
                        {/* Step a */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              1.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Solder Paste Application
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              Solder paste is applied to pads using a stencil to
                              facilitate component soldering.
                            </li>
                          </ul>
                        </div>

                        {/* Step b */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              2.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Pick-and-Place Assembly
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              Automated machines place surface-mount devices
                              (SMDs) on the board with precision.
                            </li>
                          </ul>
                        </div>

                        {/* Step c */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              3.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Soldering
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              <span className="font-medium">
                                Reflow Soldering:
                              </span>{" "}
                              The board passes through a reflow oven to melt the
                              solder and secure components.
                            </li>
                            <li>
                              <span className="font-medium">
                                Wave Soldering:
                              </span>{" "}
                              For through-hole components, boards are passed
                              over a wave of molten solder.
                            </li>
                          </ul>
                        </div>

                        {/* Step d */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              4.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Inspection
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              <span className="font-medium">
                                Automated Optical Inspection (AOI):
                              </span>{" "}
                              Cameras verify the correct placement and soldering
                              of components.
                            </li>
                            <li>
                              <span className="font-medium">
                                X-Ray Inspection:
                              </span>{" "}
                              Used for multilayer or densely populated PCBs to
                              detect hidden defects.
                            </li>
                          </ul>
                        </div>

                        {/* Step e */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              5.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Manual Assembly
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              For specialized components or low-volume boards,
                              components may be added manually.
                            </li>
                          </ul>
                        </div>

                        {/* Step f */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              6.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Functional Testing
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              The assembled board is powered and tested to
                              ensure it functions as intended.
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phase 4: Final Steps */}
                <div>
                  <div className="flex items-center mb-4 sm:mb-5 md:mb-6">
                    <div className="flex items-center justify-center bg-gray-300 text-black rounded-full w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 mr-2 sm:mr-3 flex-shrink-0">
                      <span className="font-bold text-xs sm:text-sm">4</span>
                    </div>
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-primary border-b-2 border-primary pb-1">
                      Final Steps
                    </h3>
                  </div>

                  <div className="bg-white border rounded-lg shadow-sm overflow-hidden mb-6 sm:mb-7 md:mb-8">
                    <div className="p-3 sm:p-4">
                      <h4 className="font-semibold text-primary text-base sm:text-lg">
                        Completion Process
                      </h4>
                    </div>
                    <div className="p-3 sm:p-4 md:p-6">
                      <div className="space-y-4 sm:space-y-5 md:space-y-6">
                        {/* Step a */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              1.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Cleaning
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              Any residual flux or contaminants are cleaned to
                              ensure optimal performance.
                            </li>
                          </ul>
                        </div>

                        {/* Step b */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              2.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Packaging
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              Boards are carefully packaged to prevent damage
                              during transport and storage.
                            </li>
                          </ul>
                        </div>

                        {/* Step c */}
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 text-black flex items-center justify-center text-base sm:text-lg mr-2 flex-shrink-0">
                              3.
                            </div>
                            <h5 className="font-semibold text-primary text-sm sm:text-base">
                              Shipping
                            </h5>
                          </div>
                          <ul className="list-disc pl-8 sm:pl-10 md:pl-12 space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                            <li>
                              The final product is sent to the customer or
                              integrated into a larger system.
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </PublicLayout>
  );
}
