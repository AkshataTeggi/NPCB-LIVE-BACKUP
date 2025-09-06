// "use client";

// import { useEffect, useRef } from "react";
// import { motion, useAnimation, useInView } from "framer-motion";
// import {
//   Award,
//   CircuitBoard,
//   Globe,
//   HeartHandshake,
//   Truck,
//   Zap,
// } from "lucide-react";

// export default function AboutUsPage() {
//   const controls = useAnimation();
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true });

//   useEffect(() => {
//     if (isInView) {
//       controls.start("visible");
//     }
//   }, [controls, isInView]);

//   const containerVariants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.1,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         type: "spring",
//         stiffness: 100,
//         damping: 10,
//       },
//     },
//   };

//   const stats = [
//     {
//       value: "3+",
//       icon: <Award className="w-6 h-6 mb-2 mx-auto text-primary/70" />,
//       label: "Decades of Experience",
//     },
//     {
//       value: "100%",
//       icon: <HeartHandshake className="w-6 h-6 mb-2 mx-auto text-primary/70" />,
//       label: "Customer Satisfaction",
//     },
//     {
//       value: "99.9%",
//       icon: <Truck className="w-6 h-6 mb-2 mx-auto text-primary/70" />,
//       label: "On-Time Delivery",
//     },
//   ];

//   return (
//     <section ref={ref} className="py-4 sm:py-6 md:py-16 overflow-hidden">
//       <div className="mx-auto px-4">
//         <motion.div
//           initial="hidden"
//           animate={controls}
//           variants={containerVariants}
//           className="relative"
//         >
//           {/* PCB-inspired background */}
//           <div className="absolute inset-0 opacity-5">
//             <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
//               <pattern
//                 id="circuit-pattern"
//                 x="0"
//                 y="0"
//                 width="100"
//                 height="100"
//                 patternUnits="userSpaceOnUse"
//               >
//                 <path
//                   d="M 0 50 L 100 50 M 50 0 L 50 100"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   fill="none"
//                 />
//                 <circle cx="50" cy="50" r="8" fill="currentColor" />
//               </pattern>
//               <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
//             </svg>
//           </div>

//           {/* Content */}
//           <div className="relative z-10 flex flex-col items-center justify-center gap-6 sm:gap-12 max-w-5xl mx-auto">
//             {/* Text content */}
//             <motion.div variants={itemVariants} className="text-center">
//               <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-4 sm:mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
//                 Pioneering PCB Excellence
//               </h2>
//               <p className="text-black mb-3 sm:mb-4 max-w-4xl mx-auto text-xs sm:text-sm leading-relaxed">
//                 At Network PCB, we’re more than just a PCB provider—we’re
//                 pioneers in innovation. With over 3+ decades of expertise, we
//                 continually advance the limits of PCB technology, supplying
//                 forward-thinking solutions to industries across the globe.
//               </p>
//               <p className="text-black mb-6 sm:mb-8 max-w-4xl mx-auto text-xs sm:text-sm leading-relaxed mt-4">
//                 Backed by modern facilities and a skilled engineering team, we
//                 produce high-performance, dependable PCBs for everything from
//                 everyday electronics to aerospace systems. Our unwavering focus
//                 on quality, innovation, and customer satisfaction sets us apart
//                 as a trusted partner in every project.
//               </p>
//             </motion.div>

//             {/* Stats and visual element */}
//             <motion.div variants={itemVariants} className="w-full">
//               <div className="relative">
//                 {/* Animated circuit board icon */}
//                 <motion.div
//                   className="absolute -top-8 -left-8 sm:-top-12 sm:-left-12 text-primary opacity-20"
//                   animate={{
//                     rotate: [0, 360],
//                     scale: [1, 1.1, 1],
//                   }}
//                   transition={{
//                     duration: 20,
//                     ease: "linear",
//                     repeat: Number.POSITIVE_INFINITY,
//                   }}
//                 >
//                   <CircuitBoard
//                     size={80}
//                     className="sm:w-[120px] sm:h-[120px]"
//                   />
//                 </motion.div>

//                 {/* Stats grid */}
//                 <div className="flex items-center justify-center gap-x-20 sm:gap-10 lg:gap-48 backdrop-blur-sm p-4 sm:p-8 rounded-lg shadow-lg">
//                   {stats.map((stat, index) => (
//                     <div key={index} className="text-center">
//                       {stat.icon}
//                       <div className="text-xl sm:text-2xl md:text-3xl font-bold text-primary mb-1 sm:mb-2">
//                         {stat.value}
//                       </div>
//                       <div className="text-xs sm:text-sm text-muted-foreground">
//                         {stat.label}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Award, CircuitBoard, HeartHandshake, Truck } from "lucide-react";

export default function AboutUsPage() {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [controls, isInView]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  const stats = [
    {
      value: "3+",
      icon: (
        <Award className="w-4 h-4 xs:w-6 xs:h-6 mb-1 xs:mb-2 mx-auto text-primary/70" />
      ),
      label: "Decades of Experience",
    },
    {
      value: "100%",
      icon: (
        <HeartHandshake className="w-4 h-4 xs:w-6 xs:h-6 mb-1 xs:mb-2 mx-auto text-primary/70" />
      ),
      label: "Customer Satisfaction",
    },
    {
      value: "99.9%",
      icon: (
        <Truck className="w-4 h-4 xs:w-6 xs:h-6 mb-1 xs:mb-2 mx-auto text-primary/70" />
      ),
      label: "On-Time Delivery",
    },
  ];

  return (
    <section ref={ref} className="py-4 sm:py-6 md:py-16 overflow-hidden">
      <div className="mx-auto px-2 xs:px-4">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="relative"
        >
          {/* PCB-inspired background */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <pattern
                id="circuit-pattern"
                x="0"
                y="0"
                width="100"
                height="100"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 0 50 L 100 50 M 50 0 L 50 100"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
                <circle cx="50" cy="50" r="8" fill="currentColor" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
            </svg>
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-4 xs:gap-6 sm:gap-12 max-w-5xl mx-auto">
            {/* Text content */}
            <motion.div variants={itemVariants} className="text-center">
              <h2 className="text-lg xs:text-xl sm:text-2xl md:text-4xl font-bold mb-3 xs:mb-4 sm:mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600 px-2">
                Pioneering PCB Excellence
              </h2>
             
              <p className="text-black mb-2 xs:mb-3 sm:mb-4 max-w-4xl mx-auto text-sm leading-relaxed px-2">
                At Network PCB, we&apos;re more than just a PCB
                provider—we&apos;re pioneers in innovation. With over 3+ decades
                of expertise, we continually advance the limits of PCB
                technology, supplying forward-thinking solutions to industries
                across the globe.
              </p>

              <p className="text-black mb-4 xs:mb-6 sm:mb-8 max-w-4xl mx-auto text-sm leading-relaxed mt-2 xs:mt-4 px-2">
                Backed by modern facilities and a skilled engineering team, we
                produce high-performance, dependable PCBs for everything from
                everyday electronics to aerospace systems. Our unwavering focus
                on quality, innovation, and customer satisfaction sets us apart
                as a trusted partner in every project.
              </p>
            </motion.div>

            {/* Stats and visual element */}
            <motion.div variants={itemVariants} className="w-full">
              <div className="relative">
                {/* Animated circuit board icon */}
                <motion.div
                  className="absolute -top-6 -left-6 xs:-top-8 xs:-left-8 sm:-top-12 sm:-left-12 text-primary opacity-20"
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 20,
                    ease: "linear",
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                >
                  <CircuitBoard
                    size={60}
                    className="xs:w-[80px] xs:h-[80px] sm:w-[120px] sm:h-[120px]"
                  />
                </motion.div>

                {/* Stats grid */}
                <div className="flex items-center justify-center gap-x-4 xs:gap-x-8 sm:gap-10 lg:gap-48 backdrop-blur-sm p-2 xs:p-4 sm:p-8 rounded-lg shadow-lg">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="text-center flex-1 max-w-[100px] xs:max-w-none"
                    >
                      {stat.icon}
                      <div className="text-sm xs:text-xl sm:text-2xl md:text-3xl font-bold text-primary mb-1 xs:mb-1 sm:mb-2">
                        {stat.value}
                      </div>
                      <div className="text-[10px] xs:text-xs sm:text-sm text-muted-foreground leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
