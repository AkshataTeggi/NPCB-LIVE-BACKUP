
// import { Button } from "@/components/ui/button";
// import { Laptop, Zap, Clock, Shield } from "lucide-react";
// import { ChevronRight, Home } from "lucide-react";
// import Link from "next/link";

// export default function Component() {
//   return (
//     <div className="flex flex-col min-h-screen">
//       {/* Hero Section with Breadcrumb */}
//       <section className="relative w-full h-[50vh] bg-cover bg-center" style={{ backgroundImage: "url('/image/certi/quick-turn.jpg')" }}>
//         <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white">
//           <h1 className="text-4xl sm:text-5xl font-bold mb-4 mt-5">Quick-Turn PCB Manufacturing Solutions</h1>
//           <p className="text-lg sm:text-xl mb-8 max-w-lg mx-auto">
//             Specialized in rapid PCB production to meet the urgent needs of industries. Fast, reliable, and cost-effective services tailored to your timeline.
//           </p>
//           <div className="space-x-4 mb-6">
//             <Link href="/request">
//               <Button className="bg-primary text-white hover:bg-primary/90 px-6 py-3 rounded-md">
//                 Request a Quote
//               </Button>
//             </Link>
//           </div>
//           {/* Breadcrumb */}
//           <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb ">
//             <ol className="inline-flex items-center space-x-1 md:space-x-3">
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
//         </div>
//       </section>

//       {/* Why Choose Us */}
//       <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
//         <div className="container px-4 md:px-6">
//           <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl text-center mb-12">
//             Why Choose Us for Quick-Turn PCB Manufacturing
//           </h2>
//           <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
//             <div className="flex flex-col items-center text-center">
//               <Zap className="h-12 w-12 mb-4 text-primary" />
//               <h3 className="text-md font-bold mb-2">
//                 Rapid Production
//               </h3>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 Advanced processes for rapid turnaround without compromising quality.
//               </p>
//             </div>
//             <div className="flex flex-col items-center text-center">
//               <Shield className="h-12 w-12 mb-4 text-primary" />
//               <h3 className="text-md font-bold mb-2">
//                 High-Quality Standards
//               </h3>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 Our rigorous quality control ensures flawless PCBs in every order.
//               </p>
//             </div>
//             <div className="flex flex-col items-center text-center">
//               <Laptop className="h-12 w-12 mb-4 text-primary" />
//               <h3 className="text-md font-bold mb-2">
//                 Customizable Options
//               </h3>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 Tailored solutions to fit your specific project needs and requirements.
//               </p>
//             </div>
//             <div className="flex flex-col items-center text-center">
//               <Clock className="h-12 w-12 mb-4 text-primary" />
//               <h3 className="text-md font-bold mb-2">
//                 Fast Lead Times
//               </h3>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 Get your PCBs delivered on time, even with tight deadlines.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }




















import { Button } from "@/components/ui/button"
import { Laptop, Zap, Clock, Shield, ChevronRight, Home } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Component() {
  return (
    <div className="flex flex-col min-h-screen ">
      {/* Hero Section with Breadcrumb */}
      <section className="relative w-full h-[50vh] sm:h-[50vh] bg-cover bg-center md:h-[450px]">
        <Image
          src="/image/certi/quick-turn.jpg"
          alt="Quick-Turn PCB Manufacturing"
          layout="fill"
          objectFit="cover"
          quality={100}
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white p-4 mt-20 ">
          <h1 className="text-2xl sm:text-4xl md:text-4xl font-bold mb-2 sm:mb-4 md:mt-20 sm:mt-5">
            Quick-Turn PCB Manufacturing Solutions
          </h1>
          <p className="text-sm sm:text-lg md:text-xl mb-4 sm:mb-8 max-w-lg mx-auto">
            Specialized in rapid PCB production to meet the urgent needs of industries. Fast, reliable, and
            cost-effective services tailored to your timeline.
          </p>
          <div className="space-x-4 mb-4 sm:mb-6">
            <Link href="/request">
              <Button className="bg-primary text-white hover:bg-primary/90 px-4 sm:px-6 py-2 sm:py-3 rounded-md text-sm sm:text-base">
                Request a Quote
              </Button>
            </Link>
          </div>
          {/* Breadcrumb */}
          <nav className="relative z-10 flex mt-2 sm:mt-4" aria-label="Breadcrumb md:mb-10 mb-10">
            <ol className="inline-flex items-center space-x-1 md:space-x-3 md:mb-20">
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
                  <span className="ml-1 text-xs sm:text-sm font-medium text-gray-200 md:ml-2">Quick-Turn PCB</span>
                </div>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="w-full h-[500px] py-8 sm:py-12 md:py-24 lg:py-32 bg-gradient-to-r from-green-100 to-yellow-100">
        <div className="container px-4 md:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter text-center mb-8 sm:mb-12 md:mt-[-60px]">
            Why Choose Us for Quick-Turn PCB Manufacturing
          </h2>
          <div className="grid gap-6 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4 ">
            <div className="flex flex-col items-center text-center md:mt-4 ">
              <Zap className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary bg-gradient-to-r from-green-200 to-yellow-200" />
              <h3 className="text-sm sm:text-md font-bold mb-2">Rapid Production</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Advanced processes for rapid turnaround without compromising quality.
              </p>
            </div>
            <div className="flex flex-col items-center text-center md:mt-4">
              <Shield className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary bg-gradient-to-r from-green-200 to-yellow-200" />
              <h3 className="text-sm sm:text-md font-bold mb-2">High-Quality Standards</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Our rigorous quality control ensures flawless PCBs in every order.
              </p>
            </div>
            <div className="flex flex-col items-center text-center md:mt-4">
              <Laptop className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary bg-gradient-to-r from-green-200 to-yellow-200" />
              <h3 className="text-sm sm:text-md font-bold mb-2">Customizable Options</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Tailored solutions to fit your specific project needs and requirements.
              </p>
            </div>
            <div className="flex flex-col items-center text-center md:mt-4">
              <Clock className="h-8 w-8 sm:h-12 sm:w-12 mb-3 sm:mb-4 text-primary bg-gradient-to-r from-green-200 to-yellow-200" />
              <h3 className="text-sm sm:text-md font-bold mb-2">Fast Lead Times</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Get your PCBs delivered on time, even with tight deadlines.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

