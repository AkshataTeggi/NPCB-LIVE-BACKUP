
// import PublicLayout from "@/components/layout/PublicLayout"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { ChevronRight, Home, Award, Cpu, Sliders, Clock } from "lucide-react"
// import Link from "next/link"
// import type React from "react" // Import React

// export default function Component() {
//   return (
//     <PublicLayout>
//       <div className="flex flex-col min-h-screen">
//         {/* Hero Banner */}
//         <section
//           className="relative w-full h-[60vh] sm:h-[70vh] md:h-[70vh] bg-cover bg-center"
//           style={{
//             backgroundImage:
//               "url('https://images.unsplash.com/photo-1505424297051-c3ad50b055ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGNifGVufDB8fDB8fHww')",
//           }}
//         >
//           <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white p-4">
//             <div className="container mx-auto px-4">
//               <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold mb-2 sm:mb-4 md:mb-6 lg:mt-32 mt-24">
//                 PCB Assembly Solutions
//               </h1>
//               <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto">
//                 Specializing in efficient and high-quality PCB assembly services to bring your designs to life. Fast,
//                 reliable, and scalable assembly solutions tailored to your needs.
//               </p>
//               <div className="space-x-4">
//                 <Link href="/request">
//                   <Button className="text-sm sm:text-base md:text-lg">Request a Quote</Button>
//                 </Link>
//               </div>
//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex justify-center mt-4 sm:mt-6 md:mt-8" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 sm:space-x-2 md:space-x-3 md:-ml-96 md:mr-96">
//                   <li className="inline-flex items-center">
//                     <Link
//                       href="/"
//                       className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                     >
//                       <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
//                       Home
//                     </Link>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       <Link
//                         href="/services"
//                         className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                       >
//                         Services
//                       </Link>
//                     </div>
//                   </li>
//                   <li>
//                   <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       <Link
//                         href="/services/pcb-assembly"
//                         className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                       >
//                        PCB Assembly Solutions
//                       </Link>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </div>
//           </div>
//         </section>

//         {/* Why Choose Us Section */}
//         <section className="w-full py-12 sm:py-16 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800 shadow-xl">
//           <div className="container px-4 sm:px-6 mx-auto">
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter text-center mb-8 sm:mb-12 md:mb-16">
//               Why Choose Us for PCB Assembly?
//             </h2>
//             <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//               <FeatureCard
//                  icon={<Cpu className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary" />}
//                 title="Efficient Assembly"
//                 description="Streamlined processes for quick and efficient PCB assembly with minimal lead times."
//               />
//               <FeatureCard
//                  icon={<Award className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary" />}
//                 title="High-Quality Standards"
//                 description="Rigorous quality control measures to ensure the highest quality assembly and reliability."
//               />
//               <FeatureCard
//                 icon={<Sliders className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary" />}
//                 title="Custom Solutions"
//                 description="Tailored PCB assembly solutions that meet your specific project requirements."
//               />
//               <FeatureCard
//                 icon={<Clock className="h-10 w-10 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary" />}
//                 title="On-Time Delivery"
//                 description="Fast and reliable delivery, ensuring your PCBs are assembled and shipped on schedule."
//               />
//             </div>
//           </div>
//         </section>

//         {/* Call to Action Section */}
//         <section className="w-full py-12 sm:py-16 md:py-24 lg:py-32">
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
// }












"use client"


import PublicLayout from "@/components/layout/PublicLayout"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ChevronRight, Home, Award, Cpu, Sliders, Clock } from "lucide-react"
import Link from "next/link"
import type React from "react"

export default function Component() {
  return (
    <PublicLayout>
      <div className="flex flex-col min-h-screen">
        {/* Hero Banner */}
    



          <section
                          className="relative h-[350px] sm:h-[450px] md:h-[500px] lg:h-[520px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl"
                         style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1505424297051-c3ad50b055ae?w=1200&auto=format&fit=crop&q=80&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGNifGVufDB8fDB8fHww')",
          }}
        >
                          <div className="absolute inset-0 bg-primary opacity-70">
                            <motion.header
                              className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 px-4 h-full flex flex-col justify-between"
                              initial={{ opacity: 0, y: -50 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5 }}
                            >
                              <div className="container mx-auto text-center py-2 flex flex-col justify-center min-h-full">
                                <h1 className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold py-2 mt-8 sm:mt-12 md:mt-16 lg:mt-20">
                                  PCB Assembly Solutions
                                </h1>
                                <p className="text-xs sm:text-sm md:text-base lg:text-xl max-w-xs sm:max-w-md mx-auto px-2">
                              Dedicated to providing efficient, high-quality PCB assembly
                               services that transform your design into reality. We deliver fast, 
                               quality, and scalable assembly solutions customized to fit your project needs.
                                 </p>
                                <div className="mb-4 sm:mb-6 flex justify-center mt-4 sm:mt-6">
                                  <Link href="/request">
                                    <Button className="bg-black text-white hover:bg-primary/90 px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm md:text-base">
                                      Request a Quote
                                    </Button>
                                  </Link>
                                </div>
                              </div>
                
                              {/* Breadcrumb */}
                              <nav className="relative z-10 flex justify-start -mt-10 ml-5 mb-20 md:-mt-6" aria-label="Breadcrumb">
                                <ol className="inline-flex items-center space-x-1 md:space-x-3 mb-2">
                                  <li className="inline-flex items-center">
                                    <Link
                                      href="/"
                                      className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                                    >
                                      <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                                      Home
                                    </Link>
                                  </li>
                                  <li>
                                    <div className="flex items-center">
                                      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                                      <Link
                                        href="/services"
                                        className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                                      >
                                        Services
                                      </Link>
                                    </div>
                                  </li>
                                  <li>
                                    <div className="flex items-center">
                                      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                                      <Link
                                           href="/services/pcb-assembly"
                                        className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                                      >
                                      PCB Assembly Solutions
                                      </Link>
                                    </div>
                                  </li>
                                </ol>
                              </nav>
                            </motion.header>
                          </div>
                        </section>

        {/* Why Choose Us Section */}
        <section className="w-full py-10 sm:py-16 md:py-20 bg-gray-100 dark:bg-gray-800 shadow-xl">
          <div className="container px-4 sm:px-6 mx-auto">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter text-center mb-6 sm:mb-10 md:mb-12">
              Choose Us for PCB Assembly Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <FeatureCard
                icon={<Cpu className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 mb-3 sm:mb-4 text-primary" />}
                title="Efficient Assembly"
                description="Streamlined processes for quick and efficient PCB assembly with minimal lead times."
              />
              <FeatureCard
                icon={<Award className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 mb-3 sm:mb-4 text-primary" />}
                title="High-Quality Standards"
                description="Rigorous quality control measures to ensure the highest quality assembly and reliability."
              />
              <FeatureCard
                icon={<Sliders className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 mb-3 sm:mb-4 text-primary" />}
                title="Custom Solutions"
                description="Tailored PCB assembly solutions that meet your specific project requirements."
              />
              <FeatureCard
                icon={<Clock className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 mb-3 sm:mb-4 text-primary" />}
                title="On-Time Delivery"
                description="Fast and reliable delivery, ensuring your PCBs are assembled and shipped on schedule."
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
                  Partner with us for high-quality PCB assembly services. Let us handle your assembly needs with
                  precision, efficiency, and scalability.
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <div className="flex justify-center mt-4 sm:mt-6">
                  <Link href="/contact">
                    <Button className="w-full sm:w-auto px-6 py-2 sm:py-3">Contact Us</Button>
                  </Link>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2 px-4">
                  Contact us to receive updates on our PCB assembly services and capabilities.
                  <Link className="underline underline-offset-2 ml-1" href="/terms-conditions">
                    Terms & Conditions
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  )
}

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex flex-col items-center text-center p-4 sm:p-6 bg-white dark:bg-gray-700 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      {icon}
      <h3 className="text-lg sm:text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">{description}</p>
    </div>
  )
}

