// import PublicLayout from "@/components/layout/PublicLayout"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Laptop, Zap, Clock, Shield, ChevronRight, Home, Layers, PenTool } from "lucide-react"
// import Link from "next/link"

// export default function Component() {
//   return (
//     <PublicLayout>
//       <div className="flex flex-col min-h-screen">
//         {/* Hero Banner */}
//         <section
//           className="relative w-full h-[65vh] md:h-[65vh] lg:h-[70vh] bg-cover bg-center"
//           style={{
//             backgroundImage:
//               "url('https://images.unsplash.com/photo-1505424297051-c3ad50b055ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGNifGVufDB8fDB8fHww')",
//           }}
//         >
//           <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white p-4">
//             <div className="container mx-auto px-4 md:px-6 lg:px-8">
//               <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-4xl  font-bold mb-2 md:mb-4 lg:mb-6 xl:mt-30 mt-28 ">
//                 Multilayer PCB Manufacturing Solutions
//               </h1>
//               <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-4 md:mb-6 lg:mb-8 max-w-2xl mx-auto">
//                 Specializing in high-precision multilayer PCB production to meet the needs of complex electronic
//                 designs. Reliable, cost-effective, and scalable manufacturing for your projects.
//               </p>
//               <div className="space-x-4">
//                 <Link href="/request">
//                   <Button className="text-sm md:text-base lg:text-lg">Request a Quote</Button>
//                 </Link>
//               </div>
//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex justify-center mt-4 md:mt-6" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 md:-ml-96 md:mr-96">
//                   <li className="inline-flex items-center">
//                     <Link
//                       href="/"
//                       className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                     >
//                       <Home className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
//                       Home
//                     </Link>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
//                       <Link
//                         href="/services"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Services
//                       </Link>
//                     </div>
//                   </li>
//                   <li>
//                   <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
//                       <Link
//                         href="/services/multilayer-pcbs"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Multilayer PCB
//                       </Link>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </div>
//           </div>
//         </section>

//         <section className="w-full py-12 sm:py-16 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800 shadow-xl">
//           <div className="container px-4 md:px-6">
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter text-center mb-8 sm:mb-12">
//               Why Choose Us for High-Volume Production
//             </h2>
//             <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//               <FeatureCard
//                 icon={<Layers className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary" />}
//                 title="High Layer Count Support"
//                 description="Expertise in fabricating multilayer PCBs with high layer counts for complex electronic systems."
//               />
//               <FeatureCard
//                 icon={<Shield className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary" />}
//                 title="Robust Performance"
//                 description="Ensuring durability and reliable performance with advanced manufacturing techniques."
//               />
//               <FeatureCard
//                  icon={<PenTool className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary" />}
//                 title="Tailored Designs"
//                 description="Custom-designed multilayer PCBs tailored to meet the unique requirements of your projects."
//               />
//               <FeatureCard
//                 icon={<Clock className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary" />}
//                 title="Timely Delivery"
//                 description="Fast turnaround times and on-time delivery, even for intricate multilayer PCB designs."
//               />
//             </div>
//           </div>
//         </section>

//          {/* Call to Action Section */}
//          <section className="w-full py-12 sm:py-16 md:py-24 lg:py-32">
//           <div className="container px-4 sm:px-6 mx-auto">
//             <div className="flex flex-col items-center justify-center space-y-4 text-center">
//               <div className="space-y-2">
//                 <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter">
//                   Ready to Scale Your PCB Assembly Needs?
//                 </h2>
//                 <p className="max-w-[600px] text-sm sm:text-base md:text-lg text-gray-500 dark:text-gray-400">
//                   Partner with us for high-quality PCB assembly services. Let us handle your assembly needs with
//                   precision, efficiency, and scalability.
//                 </p>
//               </div>
//               <div className="w-full max-w-sm space-y-2">
//                 <form className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
//                   {/* <Input
//                     className="w-full sm:max-w-[200px] md:max-w-[300px]"
//                     placeholder="Enter your email"
//                     type="email"
//                   /> */}
//                   <Link href="/contact">
//                   <Button type="submit" className="w-full sm:w-auto ml-40">
//                     Contact Us
//                   </Button>
//                   </Link>
//                 </form>
//                 <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2">
//                  Contact us to receive updates on our PCB assembly services and capabilities.
//                   <Link className="underline underline-offset-2 ml-1" href="/terms-conditions">
//                     Terms & Conditions
//                   </Link>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//       </div>
//     </PublicLayout>
//   )
// }

// interface FeatureCardProps {
//   icon: React.ReactNode
//   title: string
//   description: string
// }

// function FeatureCard({ icon, title, description }: FeatureCardProps) {
//   return (
//     <div className="flex flex-col items-center text-center">
//       {icon}
//       <h3 className="text-lg sm:text-xl font-bold mb-2">{title}</h3>
//       <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">{description}</p>
//     </div>
//   )

"use client";

import type React from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import {
  Layers,
  Clock,
  Shield,
  ChevronRight,
  Home,
  PenTool,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

import Image from "next/image";

export default function Component() {
  return (
    <PublicLayout>
      <div className="flex flex-col min-h-screen">
        {/* Hero Banner */}


         <section className="relative h-[450px] md:h-[520px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
                          <Image
                            src="/services/multilayer-pcb.jpeg"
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
                               <div className="flex-1 flex flex-col justify-center items-center text-center py-2">
                                <h1 className="text-xl md:text-4xl font-bold py-2 mt-24 md:mt-32">
                                   Multilayer PCB Solutions
                                </h1>
                                 <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white text-center max-w-2xl w-full px-4 mt-4">
                                  We specialize in high-precision multilayer PCB fabrication
                  designed for complex electronic systems. We strive to deliver
                  dependable and scalable solutions to satisfy your
                  requirements.
                                </p>
                              </div>
                               <div className="mb-4 sm:mb-6 flex justify-center">
                              <Link href="/request">
                                <Button className="bg-black mt-2 text-white hover:bg-primary/90 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base">
                                  Request a Quote
                                </Button>
                              </Link>
                            </div>
                
                              {/* Breadcrumb */}
                              <nav
                                className="relative z-10 flex mt-2 md:mt-4 -ml-10"
                                aria-label="Breadcrumb"
                              >
                                <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-0 ml-16 sm:mb-5 md:mt-5">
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
                                        href="/services"
                                        className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                                      >
                                        services
                                      </Link>
                                    </div>
                                  </li>
                                  <li>
                                    <div className="flex items-center">
                                      <ChevronRight className="w-4 h-4 text-white" />
                                      <Link
                                         href="/services/multilayer-pcbs"
                                        className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                                      >
                                         Multilayer PCB
                                      </Link>
                                    </div>
                                  </li>
                                </ol>
                              </nav>
                            </motion.header>
                          </div>
                        </section>

        <section className="w-full py-10 sm:py-16 md:py-20 bg-gray-100 dark:bg-gray-800 shadow-xl">
          <div className="container px-4 sm:px-6 mx-auto">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter text-center mb-6 sm:mb-10 md:mb-12">
              Choose Us for Multilayer PCB Production
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <FeatureCard
                icon={
                  <Layers className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 mb-3 sm:mb-4 text-primary" />
                }
                title="High Layer Count Support"
                description="Expertise in fabricating multilayer PCBs with high layer counts for complex electronic systems."
              />
              <FeatureCard
                icon={
                  <Shield className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 mb-3 sm:mb-4 text-primary" />
                }
                title="Robust Performance"
                description="Ensuring durability and reliable performance with advanced manufacturing techniques."
              />
              <FeatureCard
                icon={
                  <PenTool className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 mb-3 sm:mb-4 text-primary" />
                }
                title="Tailored Designs"
                description="Custom-designed multilayer PCBs tailored to meet the unique requirements of your projects."
              />
              <FeatureCard
                icon={
                  <Clock className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 mb-3 sm:mb-4 text-primary" />
                }
                title="Timely Delivery"
                description="Fast turnaround times and on-time delivery, even for intricate multilayer PCB designs."
              />
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="w-full py-10 sm:py-16 md:py-20">
          <div className="container px-4 sm:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2 max-w-3xl">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter">
                  Ready to Scale Your PCB Assembly Needs?
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-gray-500 dark:text-gray-400 px-4">
                  Partner with us for high-quality PCB assembly services. Let us
                  handle your assembly needs with precision, efficiency, and
                  scalability.
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <div className="flex justify-center mt-4 sm:mt-6">
                  <Link href="/contact">
                    <Button className="w-full sm:w-auto px-6 py-2 sm:py-3">
                      Contact Us
                    </Button>
                  </Link>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2 px-4">
                  Contact us to receive updates on our PCB assembly services and
                  capabilities.
                  <Link
                    className="underline underline-offset-2 ml-1"
                    href="/terms-conditions"
                  >
                    Terms & Conditions
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex flex-col items-center text-center p-4 sm:p-6 bg-white dark:bg-gray-700 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      {icon}
      <h3 className="text-lg sm:text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}
