"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import Image from "next/image";
import {
  ChevronRight,
  Home,
} from "lucide-react";

const steps = [
  {
    stepNo: 1,
    title: "Pre-Production",
    image: "/design/step/step-1.gif",
    points: [
      "Gerber file & associated data analysis",
      "Engineers verify specifications & run DRC checks",
      "Determine process steps & additional checks",
    ],
  },
  {
    stepNo: 2,
    title: "Photo tools Preparation",
    image: "/design/step/step-1.gif",
    points: [
      "Photographic image of PCB pattern created",
      "Conductive Pattern, Solder mask & Silkscreen types used",
    ],
  },
  {
    stepNo: 3,
    title: "Inner Layers Printing",
    image: "/design/step/step-1.gif",
    points: [
      "Image transferred to board surface using photosensitive dry-films & UV light",
      "Exposed dry film is polymerized or cured in a clean room",
    ],
  },
  {
    stepNo: 4,
    title: "Etching of Inner Layers",
    image: "/design/step/step-1.gif",
    points: [
      "Excess copper removed from the panel using etching",
      "Remaining dry film removed, leaving desired copper circuitry",
    ],
  },
  {
    stepNo: 5,
    title: "Inner Layer AOI",
    image: "/design/step/step-1.gif",
    points: [
      "Automated Optical Inspection (AOI) scans circuitry",
      "Verification against design & defect check",
    ],
  },
  {
    stepNo: 6,
    title: "Lamination Process",
    image: "/design/step/step-1.gif",
    points: [
      "Oxide layer applied to inner layers, stacked with pre-pregs & copper foil",
      "Lamination under high temperature & pressure, then cured",
    ],
  },
  {
    stepNo: 7,
    title: "Drilling Process",
    image: "/design/step/step-1.gif",
    points: [
      "Holes drilled for electrical connections between layers",
      "Conventional or laser drilling techniques used",
    ],
  },
  {
    stepNo: 8,
    title: "Copper Deposition",
    image: "/design/step/step-1.gif",
    points: [
      "Thin copper layer deposited on drilled hole walls",
      "Panel plating & thickness control for electrical continuity",
    ],
  },
  {
    stepNo: 9,
    title: "Image Transfer",
    image: "/design/step/step-1.gif",
    points: [
      "Similar to step 3, but dry film removed for later copper deposition",
    ],
  },
  {
    stepNo: 10,
    title: "Plating Process",
    image: "/design/step/step-1.gif",
    points: [
      "Additional copper plating in areas without dry film",
      "Tin layer applied to protect plated copper",
    ],
  },
  {
    stepNo: 11,
    title: "Etching Process",
    image: "/design/step/step-1.gif",
    points: [
      "Three-step etching: remove dry film, etch excess copper, remove tin layer",
      "Exposes the final circuitry",
    ],
  },
  {
    stepNo: 12,
    title: "Outer Layer AOI",
    image: "/design/step/step-1.gif",
    points: ["Etched panel scanned for design compliance & defect detection"],
  },
  {
    stepNo: 13,
    title: "Solder mask Process",
    image: "/design/step/step-1.gif",
    points: [
      "Solder mask ink applied, UV light exposes certain areas",
      "Unexposed areas removed, remaining solder mask cured",
    ],
  },
  {
    stepNo: 14,
    title: "Surface Finishing",
    image: "/design/step/step-1.gif",
    points: [
      "Finishes applied to exposed copper for protection & solderability",
      "ENIG, HASL, Immersion Silver, etc., based on requirements",
    ],
  },
  {
    stepNo: 15,
    title: "Profiling Step",
    image: "/design/step/step-1.gif",
    points: ["PCB cut from production panel using router or milling machine"],
  },
  {
    stepNo: 16,
    title: "Electrical Testing",
    image: "/design/step/step-1.gif",
    points: [
      "Tracks & interconnections checked for open/short circuits",
      "Flying probe or fixture-based testing",
    ],
  },
  {
    stepNo: 17,
    title: "Final Inspection",
    image: "/design/step/step-1.gif",
    points: ["Final checks to ensure PCB meets specifications & quality"],
  },
  {
    stepNo: 18,
    title: "Final Packaging",
    image: "/design/step/step-1.gif",
    points: ["PCBs packaged for transport to customer"],
  },
];
export default function Component() {
  const targetRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight - windowHeight;
      const newProgress = scrollPosition / fullHeight;
      setProgress(newProgress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className=" relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
        <Image
          src="/about/banner.jpg"
          alt="PCB Manufacturing"
          layout="fill"
          objectFit="cover"
          quality={100}
        />
        <div className=" absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2">
              <h1 className="text-4xl md:text-3xl font-bold py-2">
               Board Production
              </h1>
              
              <p className="text-sm md:text-md max-w-md mx-auto">
              Production Walktrhough
              </p>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <a
                    href="/about"
                    className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Home
                  </a>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <a
                      href="#"
                      className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                    >
                      Board Production
                    </a>
                  </div>
                </li>
              </ol>
            </nav>{" "}
          </motion.header>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      {step.stepNo}
                    </span>
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <img
                    src={step.image}
                    alt={`Step ${step.stepNo}: ${step.title}`}
                    className="rounded-lg shadow-md w-full h-40 object-cover"
                  />
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    {step.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="text-muted-foreground">
                        {point}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}


























// "use client";
// import { useEffect, useRef, useState } from "react";
// import { motion } from "framer-motion";

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// import Image from "next/image";
// import {
//   ChevronRight,
//   Home,
// } from "lucide-react";

// const steps = [
//   // Your existing steps data
// ];

// export default function Component() {
//   const targetRef = useRef(null);
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollPosition = window.scrollY;
//       const windowHeight = window.innerHeight;
//       const fullHeight = document.documentElement.scrollHeight - windowHeight;
//       const newProgress = scrollPosition / fullHeight;
//       setProgress(newProgress);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//       {/* Hero Section with Breadcrumb */}
//       <section className=" relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//         <Image
//           src="/about/banner.jpg"
//           alt="PCB Manufacturing"
//           layout="fill"
//           objectFit="cover"
//           quality={100}
//         />
//         <div className=" absolute inset-0 bg-primary opacity-70">
//           <motion.header
//             className="container bg-primary text-primary-foreground py-8 px-4"
//             initial={{ opacity: 0, y: -50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <div className="container mx-auto text-center py-2">
//               <h1 className="text-4xl md:text-3xl font-bold py-2">
//               Production Walkthrough
//               </h1>
//               {/* <p className="text-sm md:text-md max-w-md mx-auto">
//                Production Walkthrough
//               </p> */}
//             </div>
//             {/* Breadcrumb */}
//             <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb">
//               <ol className="inline-flex items-center space-x-1 md:space-x-3">
//                 <li className="inline-flex items-center">
//                   <a
//                     href="/about"
//                     className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
//                   >
//                     <Home className="w-4 h-4 mr-2" />
//                     Home
//                   </a>
//                 </li>
//                 <li>
//                   <div className="flex items-center">
//                     <ChevronRight className="w-4 h-4 text-white" />
//                     <a
//                       href="#"
//                       className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                     >
//                       walkthrough
//                     </a>
//                   </div>
//                 </li>
//               </ol>
//             </nav>{" "}
//           </motion.header>
//         </div>
//       </section>

//       {/* Under Construction Banner */}
//       <section className="bg-yellow-100 text-yellow-800 py-4 text-center font-semibold">
//         Manufacturing Walkthrough is still under construction. Please check back later.
//       </section>

//       {/* Manufacturing Walkthrough Steps */}
//       <section className="container mx-auto px-4 py-16">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {steps.map((step, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//               viewport={{ once: true, margin: "-50px" }}
//             >
//               <Card className="h-full">
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-2">
//                     <span className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
//                       {step.stepNo}
//                     </span>
//                     {step.title}
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   <img
//                     src={step.image}
//                     alt={`Step ${step.stepNo}: ${step.title}`}
//                     className="rounded-lg shadow-md w-full h-40 object-cover"
//                   />
//                   <ul className="list-disc pl-5 space-y-1 text-sm">
//                     {step.points.map((point, pointIndex) => (
//                       <li key={pointIndex} className="text-muted-foreground">
//                         {point}
//                       </li>
//                     ))}
//                   </ul>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

