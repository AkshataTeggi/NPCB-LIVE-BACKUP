// "use client"

// import { useEffect } from "react"
// import { motion, useAnimation } from "framer-motion"
// import { useInView } from "react-intersection-observer"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { Shield, ChevronRight, Home, Calendar, Users, Globe, ArrowRight, Clock } from "lucide-react"
// import Image from "next/image"
// import Link from "next/link"
// import PublicLayout from "@/components/layout/PublicLayout"

// export default function AboutPage() {
//   const controls = useAnimation()
//   const [ref, inView] = useInView()

//   useEffect(() => {
//     if (inView) {
//       controls.start("visible")
//     }
//   }, [controls, inView])

//   const fadeIn = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6 },
//     },
//   }

//   // const stats = [
//   //   { icon: Calendar, value: "1994", label: "Year Established" },
//   //   { icon: Users, value: "500+", label: "Employees Worldwide" },
//   //   { icon: Globe, value: "50+", label: "Countries Served" },
//   //   { icon: Shield, value: "ISO 9001", label: "Certified" },
//   // ]

//   const serviceHighlights = [
//     { icon: Calendar, value: "30+ Years", label: "of Experience" },
//     { icon: Shield, value: "Prototyping", label: "Services" },
//     { icon: Clock, value: "Quick-Turn", label: "Services" },
//     { icon: Globe, value: "Fab & Assembly", label: "Services" },
//   ]

//   const timeline = [
//     { year: "1994", event: "Network PCB founded in San Jose, California" },
//     { year: "2000", event: "Expanded operations to include multi-layer PCB manufacturing" },
//     { year: "2008", event: "Achieved ISO 9001:2015 certification" },
//     { year: "2015", event: "Launched advanced prototyping services" },
//     { year: "2020", event: "Implemented AI-driven quality control processes" },
//     { year: "2023", event: "Expanded global presence with new facilities in Asia and Europe" },
//   ]

//   return (
//     <PublicLayout>
//       <div className="min-h-screen mt-12 sm:mt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[350px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container bg-primary text-primary-foreground py-4 sm:py-6 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mt-20 sm:mt-20">Our Journey</h1>
//                 <p className="text-sm sm:text-base md:text-lg max-w-md mx-auto">
//                   Explore our cutting-edge PCB products for various applications in electronics manufacturing
//                 </p>
//               </div>

//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex mt-4 sm:mt-10" aria-label="Breadcrumb">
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
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       <a
//                         href="/about"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         About
//                       </a>
//                     </div>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       <a
//                         href="/about/our-journey"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Our Journey
//                       </a>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         <div className="container mx-auto py-6 sm:py-8 px-4 md:px-6">
//           {/* About Content */}

//           <motion.section
//             ref={ref}
//             animate={controls}
//             variants={fadeIn}
//             className="mb-8 sm:mb-12 grid md:grid-cols-2 gap-6 sm:gap-8 items-center"
//           >
//             <div>
//               <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-primary">
//                 Our Journey
//               </h2>
//               <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4 text-justify">
//                 Started in 1994, Network PCB is a Printed Circuit Board manufacturing and assembly company based in San Jose, California.
//                 We specialize in prototyping, assembly, engineering excellence, innovation, and advanced manufacturing technologies
//                 to deliver a diverse range of high-quality printed circuit boards.
//               </p>
//               <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4 text-justify">
//                 Our expertise extends beyond manufacturing—we offer technical guidance and services on PCB design, components,
//                 software, and mechanical engineering, ensuring value-driven solutions with a fast time-to-market approach.
//                 With a strong commitment to continuous improvement, we invest in employee training, cutting-edge tools,
//                 and best industry practices.
//               </p>
//               <p className="text-sm sm:text-base text-gray-700 mb-4 text-justify">
//                 Over the past few decades, we have built strong partnerships with top PCB manufacturers and established a loyal
//                 customer base across North America, Europe, Australia, Canada, and Asia. We prioritize customer satisfaction through
//                 quality products, on-time delivery, and competitive pricing. Our collaborative approach, rapid prototyping,
//                 inventory management, and system-level manufacturing make us a trusted partner for all your PCB and electronic
//                 manufacturing needs.
//               </p>
//               <Link href="/about/certifications">
//                 <Button className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm sm:text-base">
//                   Our Certifications
//                   <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
//                 </Button>
//               </Link>
//             </div>
//             <div className="hidden md:block relative h-80 rounded-lg overflow-hidden shadow-xl">
//               <Image src="/about/banner.jpg" alt="PCB Manufacturing Process" layout="fill" objectFit="cover" />
//             </div>
//           </motion.section>

//           {/* Stats Grid */}
//           {/* <motion.section
//             ref={ref}
//             initial="hidden"
//             animate={controls}
//             variants={fadeIn}
//             className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12"
//           >
//             {stats.map((stat, index) => (
//               <Card
//                 key={index}
//                 className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
//               >
//                 <CardContent className="p-4 sm:p-6 flex flex-col items-center">
//                   <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary mb-2 sm:mb-3" />
//                   <span className="text-lg sm:text-2xl font-bold text-primary mb-1">{stat.value}</span>
//                   <span className="text-xs sm:text-sm text-gray-600 text-center">{stat.label}</span>
//                 </CardContent>
//               </Card>
//             ))}
//           </motion.section> */}

//           {/* Service Highlights */}
//           <motion.section
//             ref={ref}
//             initial="hidden"
//             animate={controls}
//             variants={fadeIn}
//             className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12"
//           >
//             {serviceHighlights.map((service, index) => (
//               <Card
//                 key={index}
//                 className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-t-4 border-primary"
//               >
//                 <CardContent className="p-4 sm:p-6 flex flex-col items-center text-center">
//                   <service.icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary mb-2 sm:mb-3" />
//                   <span className="text-lg sm:text-xl font-bold text-primary mb-1">{service.value}</span>
//                   <span className="text-xs sm:text-sm text-gray-600">{service.label}</span>
//                 </CardContent>
//               </Card>
//             ))}
//           </motion.section>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }

"use client";

import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  ChevronRight,
  Home,
  Calendar,
  Users,
  Globe,
  ArrowRight,
  Clock,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";

export default function AboutPage() {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const serviceHighlights = [
    { icon: Calendar, value: "30+ Years", label: "of Experience" },
    { icon: Shield, value: "Prototyping", label: "Services" },
    { icon: Clock, value: "Quick-Turn", label: "Services" },
    { icon: Globe, value: "Fab & Assembly", label: "Services" },
  ];

  const timeline = [
    { year: "1994", event: "Network PCB founded in San Jose, California" },
    {
      year: "2000",
      event: "Expanded operations to include multi-layer PCB manufacturing",
    },
    { year: "2008", event: "Achieved ISO 9001:2015 certification" },
    { year: "2015", event: "Launched advanced prototyping services" },
    { year: "2020", event: "Implemented AI-driven quality control processes" },
    {
      year: "2023",
      event: "Expanded global presence with new facilities in Asia and Europe",
    },
  ];

  return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
    



         <section className="relative h-[350px] md:h-[450px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
                          {/* Background Image */}
                          <Image
                            src="/about/banner.jpg"
                            alt="PCB Manufacturing"
                            fill
                            className="object-cover"
                            priority
                            quality={100}
                          />
                
                          {/* Overlay */}
                          <div className="absolute inset-0 bg-primary opacity-70" />
                
                          {/* Content */}
                          <motion.header
                            className="container relative z-10 text-primary-foreground px-4 py-4 md:py-8"
                            initial={{ opacity: 0, y: -50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                          >
                            <div className="flex flex-col items-center justify-center text-center px-4 md:px-6">
                              <h1 className="text-2xl md:text-4xl font-bold mt-20 md:mt-20 mb-2">
                                   Our Journey
                              </h1>
                              <p className="text-sm sm:text-base md:text-lg max-w-3xl text-center md:mt-4 leading-relaxed mt-2">
                                Explore our cutting-edge PCB products for various applications
                  in electronics manufacturing
                              </p>
                            </div>
                          </motion.header>
                        </section>
                
                        {/* BREADCRUMB - OUTSIDE HERO SECTION & INSIDE CONTAINER */}
                        <nav className="w-full bg-white py-3">
                          <div className="container  md:px-8 text-gray-700 mt-1 md:mt-5">
                            <ol className="inline-flex items-center space-x-1 md:space-x-3">
                              <li className="inline-flex items-center">
                                <Link
                                  href="/"
                                  className="inline-flex items-center text-sm font-medium hover:text-primary"
                                >
                                  <Home className="w-4 h-4 mr-1" />
                                  Home
                                </Link>
                              </li>
                              <li>
                                <div className="flex items-center">
                                  <ChevronRight className="w-4 h-4 text-gray-500" />
                                  <Link
                                     href="/about"
                                    className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                                  >
                                      About
                                  </Link>
                                </div>
                              </li>
                              <li>
                                <div className="flex items-center">
                                  <ChevronRight className="w-4 h-4 text-gray-500" />
                                  <Link
                                  href="/about/our-journey"
                                    className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                                  >
                                  Our Journey
                                  </Link>
                                </div>
                              </li>
                            </ol>
                          </div>
                        </nav>

        <div className="container mx-auto py-6 sm:py-8 md:py-12 px-4 sm:px-6 md:px-8">
          {/* About Content */}
          <motion.section
            ref={ref}
            animate={controls}
            variants={fadeIn}
            className="mb-8 sm:mb-12"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-primary">
              Our Journey
            </h2>

            {/* First paragraph - visible on all devices */}
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-3 sm:mb-4 text-justify sm:text-left">
              Our journey began in 1994 in San Jose, California, when our team
              set out to become a trusted name in printed circuit board
              solutions. Today, we specialize in prototyping, assembly, and
              engineering excellence—driven by innovation and advanced
              technologies to deliver a wide range of high-quality PCBs.
            </p>

            {/* Image - visible on mobile between paragraphs, hidden on md+ screens */}
            <div className="md:hidden relative h-60 rounded-lg overflow-hidden shadow-xl my-4 sm:my-6">
              <Image
                src="/about/banner.jpg"
                alt="PCB Manufacturing Process"
                fill
                className="object-cover"
              />
            </div>

            {/* Desktop layout - 2 columns, hidden on mobile */}
            <div className="hidden md:grid md:grid-cols-2 md:gap-12 md:items-center">
              <div>
                <p className="text-lg text-gray-700 mb-4 text-left">
                  Our expertise extends far beyond production. We provide
                  end-to-end support in PCB design, component sourcing, software
                  integration, and mechanical engineering. With a value-driven
                  mindset and a focus on speed and precision, we help customers
                  bring their products to market faster.
                </p>
                <p className="text-lg text-gray-700 mb-6 text-left">
                  Through continuous investment in employee training, modern
                  tools, and best practices, we’ve built strong partnerships
                  with leading PCB manufacturers and earned the loyalty of
                  clients across the world. With our collaborative approach,
                  rapid prototyping, and system-level support, Network PCB is
                  your one-stop partner for reliable, high-performance
                  electronic manufacturing solutions.
                </p>
                <Link href="/about/certifications">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-6 py-2">
                    Our Certifications
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
              <div className="relative h-80 rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/about/banner.jpg"
                  alt="PCB Manufacturing Process"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Second paragraph - visible only on mobile */}
            <p className="md:hidden text-sm sm:text-base text-gray-700 mb-3 sm:mb-4 text-justify sm:text-left">
              Our expertise extends beyond manufacturing—we offer technical
              guidance and services on PCB design, components, software, and
              mechanical engineering, ensuring value-driven solutions with a
              fast time-to-market approach. With a strong commitment to
              continuous improvement, we invest in employee training,
              cutting-edge tools, and best industry practices.
            </p>

            {/* Third paragraph - visible only on mobile */}
            <p className="md:hidden text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 text-justify sm:text-left">
              Over the past few decades, we have built strong partnerships with
              top PCB manufacturers and established a loyal customer base across
              North America, Europe, Australia, Canada, and Asia. We prioritize
              customer satisfaction through quality products, on-time delivery,
              and competitive pricing. Our collaborative approach, rapid
              prototyping, inventory management, and system-level manufacturing
              make us a trusted partner for all your PCB and electronic
              manufacturing needs.
            </p>

            {/* Button - visible only on mobile */}
            <div className="md:hidden">
              <Link href="/about/certifications">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm sm:text-base px-4 py-2 sm:px-6">
                  Our Certifications
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Button>
              </Link>
            </div>
          </motion.section>

          {/* Service Highlights */}
          <motion.section
            initial="hidden"
            animate={controls}
            variants={fadeIn}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12"
          >
            {serviceHighlights.map((service, index) => (
              <Card
                key={index}
                className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-t-4 border-primary"
              >
                <CardContent className="p-4 sm:p-6 flex flex-col items-center text-center">
                  <service.icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary mb-2 sm:mb-3" />
                  <span className="text-base sm:text-lg md:text-xl font-bold text-primary mb-1">
                    {service.value}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-600">
                    {service.label}
                  </span>
                </CardContent>
              </Card>
            ))}
          </motion.section>
        </div>
      </div>
    </PublicLayout>
  );
}
