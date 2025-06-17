// "use client"

// import { motion } from "framer-motion"
// import Link from "next/link"
// import { RulerIcon, LayersIcon, PaintbrushIcon, AwardIcon, ChevronRight, Home, ArrowRight } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import PublicLayout from "@/components/layout/PublicLayout"
// import Image from "next/image"

// const capabilities = [
//   {
//     icon: <RulerIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
//     title: "Specifications and Tolerances",
//     description:
//       "Our advanced manufacturing processes allow for tight tolerances and high precision in PCB production.",
//     href: "/capability/specifications-tolerance",
//   },
//   {
//     icon: <LayersIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
//     title: "Circuit Board Materials",
//     description: "We offer a wide range of high-quality materials suitable for various applications and environments.",
//     href: "/capability/circuit-board-materials",
//   },
//   {
//     icon: <PaintbrushIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
//     title: "Surface Finishes",
//     description: "Multiple surface finish options to meet your specific requirements for solderability and protection.",
//     href: "/capability/range-of-surface-finishes",
//   },
//   {
//     icon: <AwardIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
//     title: "Industry Standards",
//     description:
//       "Our manufacturing processes adhere to the highest industry standards ensuring quality and reliability.",
//     href: "/capability/industry-standards",
//   },
// ]

// export default function Component() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-16 sm:pt-20">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[350px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//         <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />

//           <div className="absolute inset-0 bg-primary/70">
//             <motion.header
//               className="container text-primary-foreground py-4 sm:py-8 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="text-center">
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mt-20 sm:mt-20">
//                   PCB Manufacturing Capabilities
//                 </h1>
//                 <p className="text-sm sm:text-base md:text-lg max-w-md mx-auto">
//                   Discover our advanced PCB manufacturing capabilities and industry-leading standards.
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav className="flex mt-4 sm:mt-6" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 ml-16">
//                   <li className="inline-flex items-center">
//                     <a
//                       href="/"
//                       className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                     >
//                       <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
//                       Home
//                     </a>
//                   </li>
//                   <li className="inline-flex items-center">
//                     <a
//                       href="/capability"
//                       className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                     >
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                      Capabilities
//                     </a>
//                   </li>
//                   <li className="inline-flex items-center">
//                     <a
//                       href="/capabilities"
//                       className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                     >
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       PCB Manufacturing Capabilities
//                     </a>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         {/* Capabilities Introduction */}
//         <section className="container mx-auto px-4 pt-8 sm:pt-12">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="text-center mb-8 sm:mb-12"
//           >
//             <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">Our PCB Manufacturing Expertise</h2>
//             <p className="text-sm sm:text-base text-gray-600 max-w-3xl mx-auto">
//               We pride ourselves on our cutting-edge capabilities in PCB manufacturing. From precise specifications to
//               diverse material options and industry-standard compliance, we ensure top-quality PCBs for every
//               application.
//             </p>
//           </motion.div>
//         </section>

//         {/* Capabilities Grid */}
//         <section className="container mx-auto px-4 py-8 sm:py-12">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
//             {capabilities.map((capability, index) => (
//               <motion.div
//                 key={index}
//                 className="bg-white rounded-lg shadow-lg p-6"
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 whileHover={{ scale: 1.02 }}
//               >
//                 <div className="flex items-center mb-4">
//                   <div className="bg-primary p-2 sm:p-3 rounded-full mr-3 text-white">{capability.icon}</div>
//                   <h3 className="font-semibold text-lg sm:text-xl">{capability.title}</h3>
//                 </div>
//                 <p className="text-sm sm:text-base mb-4 text-gray-600">{capability.description}</p>
//                 <Button variant="outline" className="mt-2 text-sm sm:text-base font-semibold" asChild>
//                   <Link href={capability.href}>
//                     Learn More
//                     <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
//                   </Link>
//                 </Button>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//       </div>
//     </PublicLayout>
//   )
// }

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Ruler,
  Layers,
  Paintbrush,
  Award,
  ChevronRight,
  Home,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import PublicLayout from "@/components/layout/PublicLayout";
import Image from "next/image";

const capabilities = [
  {
    icon: <Ruler className="h-6 w-6 sm:h-8 sm:w-8" />,
    title: "Specifications and Tolerances",
    description:
      "Our advanced manufacturing processes allow for tight tolerances and high precision in PCB production.",
    href: "/capability/specifications-tolerance",
  },
  {
    icon: <Layers className="h-6 w-6 sm:h-8 sm:w-8" />,
    title: "Circuit Board Materials",
    description:
      "We offer a wide range of high-quality materials suitable for various applications and environments.",
    href: "/capability/circuit-board-materials",
  },
  {
    icon: <Paintbrush className="h-6 w-6 sm:h-8 sm:w-8" />,
    title: "Surface Finishes",
    description:
      "Multiple surface finish options to meet your specific requirements for solderability and protection.",
    href: "/capability/range-of-surface-finishes",
  },
  {
    icon: <Award className="h-6 w-6 sm:h-8 sm:w-8" />,
    title: "Industry Standards",
    description:
      "Our manufacturing processes adhere to the highest industry standards ensuring quality and reliability.",
    href: "/capability/industry-standards",
  },
];

export default function PCBManufacturingCapabilities() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-16 sm:pt-18 md:pt-20">
        {/* Hero Section with Breadcrumb */}
           <section className="relative h-[250px] md:h-[450px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
                                  <Image
                                   src="/about/banner.jpg"
                                    alt="PCB Manufacturing"
                                    fill
                                    className="object-cover"
                                    priority
                                    quality={100}
                                  />
                                  <div className="absolute inset-0 bg-primary opacity-70">
                                    <motion.header
                                      className="container bg-primary text-primary-foreground py-4 md:py-8 px-4"
                                      initial={{ opacity: 0, y: -50 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ duration: 0.5 }}
                                    >
                                        <div className="flex-1 flex flex-col justify-center items-center text-center py-4 px-4 md:px-6">
                                        <h1 className="text-xl md:text-4xl font-bold py-2 mt-10 md:mt-20">
                                     PCB Manufacturing Capabilities
                                        </h1>
                                        <p className="text-sm sm:text-base md:text-lg max-w-3xl text-center md:mt-4 leading-relaxed ">
                                       Discover our advanced PCB manufacturing capabilities and industry-leading standards that ensure quality, precision, and reliability in every project. </p>
                                      </div>
                                      {/* Breadcrumb */}
                                      <nav
                                        className="relative z-10 flex mt-2 md:mt-4 -ml-[40px]"
                                        aria-label="Breadcrumb"
                                      >
                                        <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-0 ml-16 sm:mb-5 md:mt-5">
                                          <li className="inline-flex items-center">
                                            <Link
                                              href="/"
                                              className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
                                            >
                                              <Home className="w-4 h-4 mr-1" />
                                              Home
                                            </Link>
                                          </li>
                                          <li>
                                            <div className="flex items-center">
                                              <ChevronRight className="w-4 h-4 text-white" />
                                              <Link
                                                href="/capability"
                                                className="text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                                              >
                                              Capabilities
                                              </Link>
                                            </div>
                                          </li>
                                          <li>
                                            <div className="flex items-center">
                                              <ChevronRight className="w-4 h-4 text-white" />
                                              <Link
                                                  href="/capability/manufacturing"
                                                className="text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                                              >
                                                Manufacturing Capabilities
                                              </Link>
                                            </div>
                                          </li>
                                        </ol>
                                      </nav>
                                    </motion.header>
                                  </div>
                                </section>

        {/* Capabilities Introduction */}
        <section className="container mx-auto px-4 pt-8 sm:pt-10 md:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8 sm:mb-10 md:mb-12"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-5">
              Our PCB Manufacturing Expertise
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-600 max-w-3xl mx-auto">
              Our Printed Circuit Board services follow all relevant
              certifications, industry standards, and customer-specific
              requirements. We are equipped to service a wide variety of board
              types, including those with tight tolerances and unique
              specifications. Let’s connect to discuss your project needs.
            </p>
          </motion.div>
        </section>

        {/* Capabilities Grid */}
        <section className="container mx-auto px-4 py-6 sm:py-8 md:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {capabilities.map((capability, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-4 sm:p-5 md:p-6"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="bg-primary p-2 rounded-full mr-3 text-white flex-shrink-0">
                    {capability.icon}
                  </div>
                  <h3 className="font-semibold text-base sm:text-lg md:text-xl">
                    {capability.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm md:text-base mb-4 text-gray-600">
                  {capability.description}
                </p>
                <Button
                  variant="outline"
                  className="mt-2 text-xs sm:text-sm md:text-base font-medium"
                  asChild
                >
                  <Link href={capability.href}>
                    Learn More
                    <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
