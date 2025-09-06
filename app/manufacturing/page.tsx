// "use client"

// import { motion } from "framer-motion"
// import Image from "next/image"
// import {
//   RulerIcon,
//   FileLineChartIcon as FlowChartIcon,
//   FileTextIcon,
//   ChevronRight,
//   Home,
//   ArrowRight,
// } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import PublicLayout from "@/components/layout/PublicLayout"

// const manufacturingProcesses = [
//   {
//     icon: <FlowChartIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
//     title: "Production Walkthrough",
//     description:
//       "Step-by-step guide through our PCB manufacturing process, from order placement to final quality control.",
//     image: "/about/banner.jpg",
//     href: "/manufacturing/walkthrough",
//   },

//   {
//     icon: <FileTextIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
//     title: "PCB Design Guidelines",
//     description:
//       "Comprehensive guidelines and best practices for designing PCBs that are optimized for manufacturability and performance.",
//     image: "/about/pcb-design.png",
//     href: "/manufacturing/pcb-design-guideline",
//   },
//   {
//     icon: <RulerIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
//     title: "Design Limits",
//     description:
//       "Understand our manufacturing capabilities and design constraints to optimize your PCB designs for production.",
//     image: "/about/design-limit.png",
//     href: "/manufacturing/design-limit",
//   },

// ]

// export default function Component() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-16 sm:pt-20">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[400px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image
//             src="/about/manufacturing.jpg"
//             alt="PCB Manufacturing"
//             layout="fill"
//             objectFit="cover"
//             quality={100}
//           />
//           <div className="absolute inset-0 bg-primary/70">
//             <motion.header
//               className="container text-primary-foreground py-4 sm:py-8 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="text-center">
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mt-20 sm:mt-20">PCB Manufacturing</h1>
//                 <p className="text-sm sm:text-base md:text-lg max-w-md mx-auto">
//                   Cutting-edge technology and expertise for high-quality, reliable PCB production.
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
//                       href="/manufacturing"
//                       className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                     >
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       Manufacturing
//                     </a>
//                   </li>
//                   <li className="inline-flex items-center">
//                     <a
//                       href="/manufacturing"
//                       className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                     >
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       PCB Manufacturing
//                     </a>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         {/* Manufacturing Capabilities Introduction */}
//         <section className="container mx-auto px-4 pt-8 sm:pt-12">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="text-center mb-8 sm:mb-12"
//           >
//             <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
//               Advanced PCB Manufacturing Capabilities
//             </h2>
//             <p className="text-sm sm:text-base text-gray-600 max-w-3xl mx-auto">
//               Our state-of-the-art facilities and expert team deliver high-quality PCB manufacturing services tailored
//               to your specific needs. From prototypes to high-volume production, we ensure precision, reliability, and
//               timely delivery for all your PCB projects.
//             </p>
//           </motion.div>
//         </section>

//         {/* Manufacturing Resources */}
//         <section className="container mx-auto px-4 py-8 sm:py-12 -mt-10 mb-10">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="text-center mb-8 sm:mb-12"
//           ></motion.div>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
//             {manufacturingProcesses.map((process, index) => (
//               <motion.div
//                 key={index}
//                 className="relative overflow-hidden rounded-lg shadow-lg h-[300px] sm:h-[350px] bg-primary opacity-70"
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 whileHover={{ scale: 1.02 }}
//               >
//                 <Image src={process.image || "/placeholder.svg"} alt={process.title} layout="fill" objectFit="cover" />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 sm:p-6 text-white transition-all duration-300 hover:from-black/90">
//                   <div className="flex items-center mb-2">
//                     <div className="bg-primary p-2 sm:p-3 rounded-full mr-3">{process.icon}</div>
//                     <h3 className="font-semibold text-lg sm:text-xl">{process.title}</h3>
//                   </div>
//                   <p className="text-sm sm:text-base mb-4 opacity-80">{process.description}</p>
//                   <Button
//                     variant="secondary"
//                     className="self-start text-sm sm:text-base font-semibold text-white"
//                     asChild
//                   >
//                     <a href={process.href}>
//                       Learn More
//                       <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
//                     </a>
//                   </Button>
//                 </div>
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
import Image from "next/image";
import {
  RulerIcon,
  FileLineChartIcon as FlowChartIcon,
  FileTextIcon,
  ChevronRight,
  Home,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import PublicLayout from "@/components/layout/PublicLayout";
import Link from "next/link";

const manufacturingProcesses = [
  {
    icon: <FlowChartIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
    title: "Production Walkthrough",
    description:
      "Step-by-step guide through our PCB manufacturing process, from order placement to final quality control.",
    image: "/about/banner.jpg",
    href: "/manufacturing/walkthrough",
  },
  {
    icon: <FileTextIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
    title: "PCB Design Guidelines",
    description:
      "Comprehensive guidelines and best practices for designing PCBs that are optimized for manufacturability and performance.",
    image: "/about/pcb-design.png",
    href: "/manufacturing/pcb-design-guideline",
  },
  {
    icon: <RulerIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
    title: "Design Limits",
    description:
      "Understand our manufacturing capabilities and design constraints to optimize your PCB designs for production.",
    image: "/about/design-limit.png",
    href: "/manufacturing/design-limit",
  },
];

export default function ManufacturingPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-16 sm:pt-20">
        {/* Hero Section with Breadcrumb */}
        <section className="relative h-[250px] md:h-[450px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          {/* Background Image */}
          <Image
            src="/manufacturing/pcbmanufacturing.avif"
            alt="PCB Manufacturing"
            fill
            className="object-cover"
            priority
            quality={100}
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-70" />

          {/* Content */}
          <motion.header
            className="container relative z-10 text-primary-foreground px-4 py-4 md:py-8"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col items-center justify-center text-center px-4 md:px-6">
              <h1 className="text-2xl md:text-5xl font-bold mt-10 md:mt-10 mb-2">
                PCB Manufacturing
              </h1>
              <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed mt-2">
                Precision-driven PCB solutions designed to meet the highest quality standards in modern electronics manufacturing.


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
                  href="/manufacturing"
                  className="text-sm font-medium hover:text-primary"
                >
                  PCB Manufacturing
                </a>
              </li>
            </ol>
          </div>
        </nav>

        {/* Manufacturing Capabilities Introduction */}
        <section className="container mx-auto px-4 pt-8 sm:pt-12 md:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-6">
              Advanced PCB Manufacturing Capabilities
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
              Our state-of-the-art facilities and expert team deliver
              high-quality PCB manufacturing services tailored to your specific
              needs. From prototypes to high-volume production, we ensure
              precision, reliability, and timely delivery for all your PCB
              projects.
            </p>
          </motion.div>
        </section>

        {/* Manufacturing Resources */}
        <section className="container mx-auto px-4 py-6 sm:py-8 md:py-12 mb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {manufacturingProcesses.map((process, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-lg shadow-lg h-[280px] sm:h-[320px] md:h-[350px] bg-white"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Image
                  src={process.image || "/placeholder.svg"}
                  alt={process.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 sm:p-6 text-white transition-all duration-300 hover:from-black/90">
                  <div className="flex items-center mb-2">
                    <div className="bg-primary p-2 sm:p-3 rounded-full mr-3 flex-shrink-0">
                      {process.icon}
                    </div>
                    <h3 className="font-semibold text-lg sm:text-xl">
                      {process.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base mb-4 opacity-80">
                    {process.description}
                  </p>
                  <Button
                    variant="secondary"
                    className="self-start text-xs sm:text-sm md:text-base font-semibold text-white"
                    asChild
                  >
                    <Link href={process.href}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
