import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Laptop, Zap, Clock, Shield, ChevronRight, Home } from "lucide-react"
import Link from "next/link"

export default function Component() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Banner */}
            <section className="relative w-full h-[60vh] bg-cover bg-center" style={{ backgroundImage: "url('/services/pcb-assembly.jpg')" }}>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4 mt-12">PCB Assembly Solutions</h1>
                    <p className="text-lg sm:text-xl mb-8 max-w-lg mx-auto">
                        Specializing in efficient and high-quality PCB assembly services to bring your designs to life. Fast, reliable, and scalable assembly solutions tailored to your needs.
                    </p>
                    <div className="space-x-4">
                        <Link href="/request">
                            <Button>Request a Quote</Button>
                        </Link>
                    </div>
                    {/* Breadcrumb */}
          <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb ">
            <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-4">
              <li className="inline-flex items-center">
                <Link href="/" className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200">
                  <Home className="w-4 h-4 mr-2" />
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <ChevronRight className="w-4 h-4 text-white" />
                  <Link href="/services" className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2">
                    Services
                  </Link>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <ChevronRight className="w-4 h-4 text-white" />
                  <span className="ml-1 text-sm font-medium text-gray-200 md:ml-2">
                    Quick-Turn PCB
                  </span>
                </div>
              </li>
            </ol>
          </nav>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
                <div className="container px-4 md:px-6">
                    <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl text-center mb-12">
                        Why Choose Us for PCB Assembly?
                    </h2>
                    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="flex flex-col items-center text-center">
                            <Zap className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                Efficient Assembly
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Streamlined processes for quick and efficient PCB assembly with minimal lead times.
                            </p>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <Shield className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                High-Quality Standards
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Rigorous quality control measures to ensure the highest quality assembly and reliability.
                            </p>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <Laptop className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                Custom Solutions
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Tailored PCB assembly solutions that meet your specific project requirements.
                            </p>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <Clock className="h-12 w-12 mb-4 text-primary" />
                            <h3 className="text-md font-bold mb-2">
                                On-Time Delivery
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Fast and reliable delivery, ensuring your PCBs are assembled and shipped on schedule.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="w-full py-12 md:py-24 lg:py-32">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col items-center justify-center space-y-4 text-center">
                        <div className="space-y-2">
                            <h2 className="text-2xl font-bold tracking-tighter sm:text-4xl">
                                Ready to Scale Your PCB Assembly Needs?
                            </h2>
                            <p className="max-w-[600px] text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed dark:text-gray-400">
                                Partner with us for high-quality PCB assembly services. Let us handle your assembly needs with precision, efficiency, and scalability.
                            </p>
                        </div>
                        <div className="w-full max-w-sm space-y-2">
                            <form className="flex space-x-2">
                                <Input className="max-w-lg flex-1" placeholder="Enter your email" type="email" />
                                <Button type="submit">Contact Us</Button>
                            </form>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Sign up to receive updates on our PCB assembly services and capabilities.
                                <Link className="underline underline-offset-2" href="#">
                                    Terms & Conditions
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}


















// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Laptop, Zap, Clock, Shield, ChevronRight, Home } from "lucide-react"
// import Link from "next/link"

// export default function Component() {
//     return (
//         <div className="flex flex-col min-h-screen">
//             {/* Hero Banner */}
//             <section className="relative w-full h-[50vh] bg-cover bg-center" style={{ backgroundImage: "url('/services/pcb-assembly.jpg')" }}>
//                 <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white">
//                     <h1 className="text-4xl sm:text-5xl font-bold mb-4 mt-5">PCB Assembly Solutions</h1>
//                     <p className="text-lg sm:text-xl mb-8 max-w-lg mx-auto">
//                         Specializing in efficient and high-quality PCB assembly services to bring your designs to life. Fast, reliable, and scalable assembly solutions tailored to your needs.
//                     </p>
//                     <div className="space-x-4">
//                         <Link href="/request">
//                             <Button>Request a Quote</Button>
//                         </Link>
//                     </div>
//                     {/* Breadcrumb */}
//                     <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb ">
//                         <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-4">
//                             <li className="inline-flex items-center">
//                                 <Link href="/" className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200">
//                                     <Home className="w-4 h-4 mr-2" />
//                                     Home
//                                 </Link>
//                             </li>
//                             <li>
//                                 <div className="flex items-center">
//                                     <ChevronRight className="w-4 h-4 text-white" />
//                                     <Link href="/services" className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2">
//                                         Services
//                                     </Link>
//                                 </div>
//                             </li>
//                             <li>
//                                 <div className="flex items-center">
//                                     <ChevronRight className="w-4 h-4 text-white" />
//                                     <span className="ml-1 text-sm font-medium text-gray-200 md:ml-2">
//                                         Quick-Turn PCB
//                                     </span>
//                                 </div>
//                             </li>
//                         </ol>
//                     </nav>
//                 </div>
//             </section>

//             {/* Why Choose Us Section */}
//             <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
//                 <div className="container px-4 md:px-6">
//                     <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl text-center mb-12">
//                         Why Choose Us for PCB Assembly?
//                     </h2>
//                     <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
//                         <div className="flex flex-col items-center text-center">
//                             <Zap className="h-12 w-12 mb-4 text-primary" />
//                             <h3 className="text-md font-bold mb-2">
//                                 Efficient Assembly
//                             </h3>
//                             <p className="text-sm text-gray-500 dark:text-gray-400">
//                                 Streamlined processes for quick and efficient PCB assembly with minimal lead times.
//                             </p>
//                         </div>
//                         <div className="flex flex-col items-center text-center">
//                             <Shield className="h-12 w-12 mb-4 text-primary" />
//                             <h3 className="text-md font-bold mb-2">
//                                 High-Quality Standards
//                             </h3>
//                             <p className="text-sm text-gray-500 dark:text-gray-400">
//                                 Rigorous quality control measures to ensure the highest quality assembly and reliability.
//                             </p>
//                         </div>
//                         <div className="flex flex-col items-center text-center">
//                             <Laptop className="h-12 w-12 mb-4 text-primary" />
//                             <h3 className="text-md font-bold mb-2">
//                                 Custom Solutions
//                             </h3>
//                             <p className="text-sm text-gray-500 dark:text-gray-400">
//                                 Tailored PCB assembly solutions that meet your specific project requirements.
//                             </p>
//                         </div>
//                         <div className="flex flex-col items-center text-center">
//                             <Clock className="h-12 w-12 mb-4 text-primary" />
//                             <h3 className="text-md font-bold mb-2">
//                                 On-Time Delivery
//                             </h3>
//                             <p className="text-sm text-gray-500 dark:text-gray-400">
//                                 Fast and reliable delivery, ensuring your PCBs are assembled and shipped on schedule.
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* PCB Assembly Process Section */}
//             <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-gray-800">
//                 <div className="container px-4 md:px-6">
//                     <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl text-center mb-12">
//                         PCB Assembly Process
//                     </h2>
//                     <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
//                         <div className="flex flex-col items-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
//                             <h3 className="text-xl font-semibold mb-2">1. Solder Paste Application</h3>
//                             <p className="text-gray-500 dark:text-gray-400 text-center">
//                                 Solder paste is applied to pads using a stencil to facilitate component soldering.
//                             </p>
//                         </div>
//                         <div className="flex flex-col items-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
//                             <h3 className="text-xl font-semibold mb-2">2. Pick-and-Place Assembly</h3>
//                             <p className="text-gray-500 dark:text-gray-400 text-center">
//                                 Automated machines place surface-mount devices (SMDs) on the board with precision.
//                             </p>
//                         </div>
//                         <div className="flex flex-col items-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
//                             <h3 className="text-xl font-semibold mb-2">3. Soldering</h3>
//                             <p className="text-gray-500 dark:text-gray-400 text-center">
//                                 The board passes through a reflow oven to melt the solder and secure components.
//                             </p>
//                         </div>
//                         <div className="flex flex-col items-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
//                             <h3 className="text-xl font-semibold mb-2">4. Inspection</h3>
//                             <p className="text-gray-500 dark:text-gray-400 text-center">
//                                 Automated Optical Inspection (AOI) ensures correct placement and soldering.
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Final Steps Section */}
//             <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-700">
//                 <div className="container px-4 md:px-6">
//                     <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl text-center mb-12">
//                         Final Steps
//                     </h2>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//                         <div className="flex flex-col items-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
//                             <h3 className="text-xl font-semibold mb-2">1. Cleaning</h3>
//                             <p className="text-gray-500 dark:text-gray-400 text-center">
//                                 Any residual flux or contaminants are cleaned to ensure the board is free from impurities.
//                             </p>
//                         </div>
//                         <div className="flex flex-col items-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
//                             <h3 className="text-xl font-semibold mb-2">2. Packaging</h3>
//                             <p className="text-gray-500 dark:text-gray-400 text-center">
//                                 Boards are carefully packaged to prevent any damage during transport and ensure safe delivery.
//                             </p>
//                         </div>
//                         <div className="flex flex-col items-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
//                             <h3 className="text-xl font-semibold mb-2">3. Shipping</h3>
//                             <p className="text-gray-500 dark:text-gray-400 text-center">
//                                 The final product is shipped to the customer or integrated into a larger system for use.
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Call to Action Section */}
//             <section className="w-full py-12 md:py-24 lg:py-32">
//                 <div className="container px-4 md:px-6">
//                     <div className="flex flex-col items-center justify-center space-y-4 text-center">
//                         <div className="space-y-2">
//                             <h2 className="text-2xl font-bold tracking-tighter sm:text-4xl">
//                                 Ready to Scale Your PCB Assembly Needs?
//                             </h2>
//                             <p className="max-w-[600px] text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed dark:text-gray-400">
//                                 Partner with us for high-quality PCB assembly services. Let us handle your assembly needs with precision, efficiency, and scalability.
//                             </p>
//                         </div>
//                         <div className="w-full max-w-sm space-y-2">
//                             <form className="flex space-x-2">
//                                 <Input className="max-w-lg flex-1" placeholder="Enter your email" type="email" />
//                                 <Button type="submit">Contact Us</Button>
//                             </form>
//                             <p className="text-xs text-gray-500 dark:text-gray-400">
//                                 Sign up to receive updates on our PCB assembly services and capabilities.
//                                 <Link className="underline underline-offset-2" href="#">
//                                     Terms & Conditions
//                                 </Link>
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     )
// }
