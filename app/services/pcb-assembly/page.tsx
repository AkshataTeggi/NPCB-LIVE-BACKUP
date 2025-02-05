// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Laptop, Zap, Clock, Shield, ChevronRight, Home } from "lucide-react"
// import Link from "next/link"

// export default function Component() {
//     return (
//         <div className="flex flex-col min-h-screen">
//             {/* Hero Banner */}
//             <section className="relative w-full h-[60vh] bg-cover bg-center" style={{ backgroundImage: "url('/services/pcb-assembly.jpg')" }}>
//                 <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white">
//                     <h1 className="text-3xl sm:text-4xl font-bold mb-4 mt-12">PCB Assembly Solutions</h1>
//                     <p className="text-lg sm:text-xl mb-8 max-w-lg mx-auto">
//                         Specializing in efficient and high-quality PCB assembly services to bring your designs to life. Fast, reliable, and scalable assembly solutions tailored to your needs.
//                     </p>
//                     <div className="space-x-4">
//                         <Link href="/request">
//                             <Button>Request a Quote</Button>
//                         </Link>
//                     </div>
//                     {/* Breadcrumb */}
//           <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb ">
//             <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-4">
//               <li className="inline-flex items-center">
//                 <Link href="/" className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200">
//                   <Home className="w-4 h-4 mr-2" />
//                   Home
//                 </Link>
//               </li>
//               <li>
//                 <div className="flex items-center">
//                   <ChevronRight className="w-4 h-4 text-white" />
//                   <Link href="/services" className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2">
//                     Services
//                   </Link>
//                 </div>
//               </li>
//               <li>
//                 <div className="flex items-center">
//                   <ChevronRight className="w-4 h-4 text-white" />
//                   <span className="ml-1 text-sm font-medium text-gray-200 md:ml-2">
//                     Quick-Turn PCB
//                   </span>
//                 </div>
//               </li>
//             </ol>
//           </nav>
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












import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Laptop, Zap, Clock, Shield, ChevronRight, Home } from "lucide-react"
import Link from "next/link"

export default function Component() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-r from-green-100 to-yellow-100">


      {/* Hero Banner */}
      <section
        className="relative w-full h-[60vh]  bg-cover bg-center md:h-[60vh]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1505424297051-c3ad50b055ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGNifGVufDB8fDB8fHww')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white p-4">
          <div className="container mx-auto px-4 md:mt-20">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-6 mt-10 md:-mt-8">
              PCB Assembly Solutions
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-4 md:mb-8 max-w-2xl mx-auto">
              Specializing in efficient and high-quality PCB assembly services to bring your designs to life. Fast, reliable, and scalable assembly solutions tailored to your needs.
            </p>
            <div className="space-x-4">
              <Link href="/request">
                <Button className="text-sm md:text-base">Request a Quote</Button>
              </Link>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex justify-center mt-2 md:mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3 mt-2 md:mt-4">
                <li className="inline-flex items-center">
                  <Link
                    href="/"
                    className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                  >
                    <Home className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                    Home
                  </Link>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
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
                    <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
                    <span className="ml-1 text-xs sm:text-sm font-medium text-gray-200 md:ml-2">PCB Assembly Solutions</span>
                  </div>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="w-full h-[400px] py-8 sm:py-12 md:py-24 lg:py-32 bg-gradient-to-r from-green-100 to-yellow-100 dark:bg-gray-800 md:mb-10 shadow-xl">
        <div className="container px-4 md:px-6 md:mb-10 md:-mt-12">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tighter  md:text-4xl text-center mb-8 sm:mb-12 ">
            Why Choose Us for PCB Assembly?

          </h2>
          <div className="grid gap-6 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center text-center md:mt-10">
              <Zap className="h-10 w-10 md:h-12 md:w-12 mb-3 md:mb-4 text-primary" />
              <h3 className="text-sm sm:text-md font-bold mb-2">Efficient Assembly</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Streamlined processes for quick and efficient PCB assembly with minimal lead times.
              </p>
            </div>
            <div className="flex flex-col items-center text-center md:mt-10">
              <Laptop className="h-10 w-10 md:h-12 md:w-12 mb-3 md:mb-4 text-primary" />

              <h3 className="text-sm sm:text-md font-bold mb-2">High-Quality Standards</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Rigorous quality control measures to ensure the highest quality assembly and reliability.
              </p>
            </div>
            <div className="flex flex-col items-center text-center md:mt-10">
              <Shield className="h-10 w-10 md:h-12 md:w-12 mb-3 md:mb-4 text-primary" />
              <h3 className="text-sm sm:text-md font-bold mb-2">Custom Solutions</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Tailored PCB assembly solutions that meet your specific project requirements.
              </p>
            </div>
            <div className="flex flex-col items-center text-center md:mt-10">
              <Clock className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary " />
              <h3 className="text-sm sm:text-md font-bold mb-2">On-Timely Delivery</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Fast and reliable delivery, ensuring your PCBs are assembled and shipped on schedule.
              </p>
            </div>
          </div>
        </div>
      </section>




      {/* Call to Action Section */}
      <section className="w-full py-8 sm:py-12 md:py-24 lg:py-32 bg-gradient-to-r from-green-100 to-yellow-100">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tighter">
                Ready to Scale Your PCB Assembly Needs?
              </h2>
              <p className="max-w-[600px] text-sm sm:text-base md:text-lg text-gray-500 dark:text-gray-400">
                Partner with us for high-quality PCB assembly services. Let us handle your assembly needs with
                precision, efficiency, and scalability.
              </p>
            </div>
            <div className="w-full max-w-sm space-y-2">
              <form className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <Input
                  className="w-full sm:max-w-[200px] md:max-w-[300px]"
                  placeholder="Enter your email"
                  type="email"
                />
                <Button type="submit" className="w-full sm:w-auto">
                  Contact Us
                </Button>
              </form>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Sign up to receive updates on our PCB assembly services and capabilities.
                <Link className="underline underline-offset-2 ml-1" href="#">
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





