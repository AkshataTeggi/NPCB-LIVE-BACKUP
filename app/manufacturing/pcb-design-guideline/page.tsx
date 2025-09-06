// "use client"

// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
// import { motion } from "framer-motion"
// import { Cpu, Layout, Layers, Zap, Thermometer, Radio } from "lucide-react"
// import Image from "next/image"
// import { ChevronRight, Home } from "lucide-react"
// import PublicLayout from "@/components/layout/PublicLayout"

// export default function Component() {
//   const guidelines = [
//     {
//       title: "Board Constraint PCB Design Guidelines",
//       icon: <Cpu className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
//       content:
//         "These guidelines are associated with the constraints of the overall board , such as size, shape, and some of the factors that affect the overall design or concept of the PCB.",
//       items: [
//         "Choose reference points that suit the manufacturing process",
//         "Allow adequate board area for the circuit",
//         "Determine the number of layers required",
//         "Consider the board mounting method",
//       ],
//     },
//     {
//       title: "Overall Layout PCB Design Guidelines",
//       icon: <Layout className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
//       content:
//         "These guidelines should be addressed before the start of the main circuit design. They should effectively be some of the first elements of the component placement.",
//       items: ["Draw an overview plan of where the different circuit areas will be located"],
//     },
//     {
//       title: "PCB Design Guidelines Associated With The Planes Or Layers Used",
//       icon: <Layers className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
//       content:
//         "It is common practice to use a complete layer or plane for earth or power rails. The most effective way is to ensure early consideration during the initial stages of the design.",
//       items: ["Consider whether complete planes will be used for power, earth, etc", "Avoid partial planes"],
//     },
//     {
//       title: "Track Design Guidelines",
//       icon: <Zap className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
//       content:
//         "It is advisable to consider the track design elements early into the design process since there can be potential trade-offs involved.",
//       items: [
//         "Determine the standard track width to be used",
//         "Consider track size for lines carrying current",
//         "Fix the printed circuit board pad to hole ratio and size",
//         "Determine PCB pad shapes",
//       ],
//     },
//     {
//       title: "Thermal Design",
//       icon: <Thermometer className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
//       content:
//         "Although for many smaller printed circuit boards thermal issues do not present a problem, with higher processing speeds and higher component densities for modern PCBs, thermal issues can often start to become a significant hurdle.",
//       items: ["Allow sufficient space for cooling around hot components"],
//     },
//     {
//       title: "Signal Integrity & RF Considerations",
//       icon: <Radio className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
//       content:
//         "There are many issues with PCB design associated with Signal integrity, RF and EMC considerations. An effective design incorporates the management of tracks & their routing.",
//       items: ["Avoid running tracks in parallel", "When tracks need to cross have them cross at right angles"],
//     },
//   ]

//   return (<PublicLayout>
//     <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//       {/* Hero Section with Breadcrumb */}
//       <section className="relative h-[50vh] sm:h-[45vh] md:h-[450px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//         <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
//         <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white p-4">
//           <div className="container mx-auto px-4 md:mt-20">
//             <h1 className="text-lg sm:text-3xl md:text-4xl lg:text-4xl font-bold mb-2 md:mb-6 mt-10 md:-mt-8">
//               PCB Design Guidelines
//             </h1>
//             <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-4 md:mb-8 max-w-2xl mx-auto">
//               Printed circuit board design is one of the most critical aspects for the success of any electronic
//               assembly within a product. It requires specialist skills, knowledge of PCB design software, and various
//               standards and techniques.
//             </p>

//             {/* Breadcrumb */}
//             <nav className="relative z-10 flex mt-2 sm:mt-3 md:mt-4" aria-label="Breadcrumb">
//               <ol className="inline-flex items-center space-x-1 md:space-x-3 md:ml-20  ml-10 md:mb-8">
//                 <li className="inline-flex items-center">
//                   <a
//                     href="#"
//                     className="inline-flex items-center text-xs sm:text-sm md:text-base font-medium text-white hover:text-gray-200"
//                   >
//                     <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
//                     Home
//                   </a>
//                 </li>
//                 <li>
//                   <div className="flex items-center">
//                     <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                     <a
//                       href="#"
//                       className="ml-1 text-xs sm:text-sm md:text-base font-medium text-white hover:text-gray-200 md:ml-2"
//                     >
//                       Manufacturing
//                     </a>
//                   </div>
//                 </li>
//                 <li>
//                   <div className="flex items-center">
//                     <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                     <a
//                       href="#"
//                       className="mr-5 text-xs sm:text-sm md:text-base font-medium text-white hover:text-gray-200 md:ml-2"
//                     >
//                       Guidelines
//                     </a>
//                   </div>
//                 </li>

//               </ol>
//             </nav>
//           </div>
//         </div>
//       </section>

//       <div >
//         <div className="container mx-auto px-4 py-8 sm:py-10 md:py-12">
//           <Accordion type="single" collapsible className="space-y-4 sm:space-y-5 md:space-y-6">
//             {guidelines.map((guideline, index) => (
//               <AccordionItem
//                 value={`item-${index}`}
//                 key={index}
//                 className="border border-gray-200 rounded-lg overflow-hidden"
//               >
//                 <AccordionTrigger className=" p-4 sm:p-5 md:p-6 hover:bg-gray-50 transition-all duration-300">
//                   <motion.div
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.1 }}
//                     className="flex items-center space-x-2 sm:space-x-3 md:space-x-4"
//                   >
//                     {guideline.icon}
//                     <span className="text-xs sm:text-sm md:text-base font-semibold">{guideline.title}</span>
//                   </motion.div>
//                 </AccordionTrigger>
//                 <AccordionContent className="bg-white p-4 sm:p-5 md:p-6">
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.2 }}
//                     className="max-w-3xl mx-auto"
//                   >
//                     <p className="text-gray-700 mb-4 sm:mb-5 md:mb-6 text-sm sm:text-base md:text-lg">
//                       {guideline.content}
//                     </p>
//                     <ul className="list-disc pl-4 sm:pl-5 md:pl-6 space-y-2 sm:space-y-2.5 md:space-y-3">
//                       {guideline.items.map((item, itemIndex) => (
//                         <motion.li
//                           key={itemIndex}
//                           initial={{ opacity: 0, x: 20 }}
//                           animate={{ opacity: 1, x: 0 }}
//                           transition={{ delay: 0.3 + itemIndex * 0.1 }}
//                           className="text-gray-600 text-xs sm:text-sm md:text-base"
//                         >
//                           {item}
//                         </motion.li>
//                       ))}
//                     </ul>
//                   </motion.div>
//                 </AccordionContent>
//               </AccordionItem>
//             ))}
//           </Accordion>
//         </div>
//       </div>
//     </div></PublicLayout>
//   )
// }

"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import {
  Cpu,
  Layout,
  Layers,
  Zap,
  Thermometer,
  Radio,
  ChevronRight,
  Home,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";

export default function PCBDesignGuidelines() {
  const guidelines = [
    {
      title: "Board Constraint PCB Design Guidelines",
      icon: <Cpu className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
      content:
        "These guidelines are associated with the constraints of the overall board, such as size, shape, and some of the factors that affect the overall design or concept of the PCB.",
      items: [
        "Choose reference points that suit the manufacturing process",
        "Allow adequate board area for the circuit",
        "Determine the number of layers required",
        "Consider the board mounting method",
      ],
    },
    {
      title: "Overall Layout PCB Design Guidelines",
      icon: <Layout className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
      content:
        "These guidelines should be addressed before the start of the main circuit design. They should effectively be some of the first elements of the component placement.",
      items: [
        "Draw an overview plan of where the different circuit areas will be located",
      ],
    },
    {
      title: "PCB Design Guidelines Associated With The Planes Or Layers Used",
      icon: <Layers className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
      content:
        "It is common practice to use a complete layer or plane for earth or power rails. The most effective way is to ensure early consideration during the initial stages of the design.",
      items: [
        "Consider whether complete planes will be used for power, earth, etc",
        "Avoid partial planes",
      ],
    },
    {
      title: "Track Design Guidelines",
      icon: <Zap className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
      content:
        "It is advisable to consider the track design elements early into the design process since there can be potential trade-offs involved.",
      items: [
        "Determine the standard track width to be used",
        "Consider track size for lines carrying current",
        "Fix the printed circuit board pad to hole ratio and size",
        "Determine PCB pad shapes",
      ],
    },
    {
      title: "Thermal Design",
      icon: <Thermometer className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
      content:
        "Although for many smaller printed circuit boards thermal issues do not present a problem, with higher processing speeds and higher component densities for modern PCBs, thermal issues can often start to become a significant hurdle.",
      items: ["Allow sufficient space for cooling around hot components"],
    },
    {
      title: "Signal Integrity & RF Considerations",
      icon: <Radio className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
      content:
        "There are many issues with PCB design associated with Signal integrity, RF and EMC considerations. An effective design incorporates the management of tracks & their routing.",
      items: [
        "Avoid running tracks in parallel",
        "When tracks need to cross have them cross at right angles",
      ],
    },
  ];

  return (
    <PublicLayout>
      <div className="min-h-screen pt-16 sm:pt-18 md:pt-20 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}

        <section className="relative h-[250px] md:h-[500px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          {/* Background Image */}
          <Image
           src="/manufacturing/design-guidelines.png"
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
                 PCB Design Guidelines
              </h1>
              <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed">
                Printed circuit board design is one of the most critical
                  aspects for the success of any electronic assembly within a
                  product. It requires specialist skills, knowledge of PCB
                  design software, and various standards and techniques.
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
                                                            href="/manufacturing/pcb-design-guideline"
                                                          className="text-sm font-medium hover:text-primary"
                                                        >
                                                         Design Guidelines
                                                        </a>
                                                      </li>
                                                    </ol>
                                                  </div>
                                                </nav>
        

        <div className="container mx-auto px-4 py-8 sm:py-10 md:py-12">
          <Accordion
            type="single"
            collapsible
            className="space-y-4 sm:space-y-5 md:space-y-6"
          >
            {guidelines.map((guideline, index) => (
              <AccordionItem
                value={`item-${index}`}
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <AccordionTrigger className="p-4 sm:p-5 md:p-6 hover:bg-gray-50 transition-all duration-300">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-2 sm:space-x-3 md:space-x-4"
                  >
                    <div className="text-primary">{guideline.icon}</div>
                    <span className="text-xs sm:text-sm md:text-base font-semibold text-left">
                      {guideline.title}
                    </span>
                  </motion.div>
                </AccordionTrigger>
                <AccordionContent className="bg-white p-4 sm:p-5 md:p-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-3xl mx-auto"
                  >
                    <p className="text-gray-700 mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm md:text-base">
                      {guideline.content}
                    </p>
                    <ul className="list-disc pl-4 sm:pl-5 md:pl-6 space-y-2 sm:space-y-2.5 md:space-y-3">
                      {guideline.items.map((item, itemIndex) => (
                        <motion.li
                          key={itemIndex}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + itemIndex * 0.1 }}
                          className="text-gray-600 text-xs sm:text-sm md:text-base"
                        >
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </PublicLayout>
  );
}
