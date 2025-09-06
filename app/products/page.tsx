// "use client"

// import { motion } from "framer-motion"
// import Image from "next/image"
// import { ChevronRight, Home } from "lucide-react"
// import Link from "next/link"
// import PublicLayout from "@/components/layout/PublicLayout"

// // Product data
// const products = [
//   {
//     id: 1,
//     name: "BIB (BURN IN BOARD)",
//     category: "Burn In Boards",
//     image: "/product/bib.jpg?height=200&width=300",
//     link: "/products/bib",
//   },
//   {
//     id: 2,
//     name: "Probe Card",
//     category: "Probe Card",
//     image: "/product/probe-card.jpg?height=200&width=300",
//     link: "/products/probe-card",
//   },
//   {
//     id: 3,
//     name: "Back Plane Board",
//     category: "Back Plane Board",
//     image: "/product/back-plane-board.jpg?height=200&width=300",
//     link: "/products/back-plane-board",
//   },
//   {
//     id: 4,
//     name: "HDI Board ",
//     category: "HDI Boards",
//     image: "/product/hdi-board.jpg?height=200&width=300",
//     link: "/products/hdi-boards",
//   },
//   {
//     id: 5,
//     name: "Flex PCB",
//     category: "Flex PCB Boards",
//     image: "/product/flex-board.png?height=200&width=300",
//     link: "/products/flex-boards",
//   },
//   {
//     id: 6,
//     name: "RF & Microwave PCB",
//     category: "RF & Microwave PCB Boards",
//     image: "/product/rf-microwave.jpg?height=200&width=300",
//     link: "/products/rf-microwave-pcb-boards",
//   },
// ]

// export default function Component() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen pt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[45vh] md:h-[50vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="container bg-primary text-primary-foreground py-4 sm:py-6 md:py-8 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="container mx-auto text-center py-2">
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 md:mt-20 mt-20">Our Products</h1>
//                 <p className="text-sm sm:text-base md:text-lg max-w-md mx-auto">
//                   Explore our cutting-edge PCB products for various applications in electronics manufacturing
//                 </p>
//               </div>
//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex mt-4 sm:mt-6" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 md:ml-5 ml-16">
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
//                         href="/products"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Products
//                       </Link>
//                     </div>
//                   </li>
//                   <li>
//                   <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       <Link
//                         href="/products"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Our Products
//                       </Link>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         <section className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
//             {products.map((product) => (
//               <Link href={product.link} key={product.id}>
//                 <div className="bg-card text-card-foreground rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
//                   <div className="relative h-48 sm:h-52 md:h-56">
//                     <Image
//                       src={product.image || "/placeholder.svg"}
//                       alt={product.name}
//                       layout="fill"
//                       objectFit="cover"
//                     />
//                   </div>
//                   <div className="p-4 sm:p-5">
//                     <h2 className="font-semibold text-base sm:text-lg md:text-xl mb-2">{product.name}</h2>
//                     <p className="text-sm sm:text-base text-muted-foreground">{product.category}</p>
//                   </div>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </section>
//       </div>
//     </PublicLayout>
//   )
// }

// "use client"

// import { motion } from "framer-motion"
// import Image from "next/image"
// import { ChevronRight, Home } from "lucide-react"
// import Link from "next/link"
// import PublicLayout from "@/components/layout/PublicLayout"

// // Product data
// const products = [
//   {
//     id: 1,
//     name: "BIB (BURN IN BOARD)",
//     category: "Burn In Boards",
//     image: "/product/bib.jpg?height=200&width=300",
//     link: "/products/bib",
//   },
//   {
//     id: 2,
//     name: "Probe Card",
//     category: "Probe Card",
//     image: "/product/probe-card.jpg?height=200&width=300",
//     link: "/products/probe-card",
//   },
//   {
//     id: 3,
//     name: "Back Plane Board",
//     category: "Back Plane Board",
//     image: "/product/back-plane-board.jpg?height=200&width=300",
//     link: "/products/back-plane-board",
//   },
//   {
//     id: 4,
//     name: "HDI Board ",
//     category: "HDI Boards",
//     image: "/product/hdi-board.jpg?height=200&width=300",
//     link: "/products/hdi-boards",
//   },
//   {
//     id: 5,
//     name: " Flex, Rigid, & Rigid Flex PCB Boards",
//     category: " Flex, Rigid, & Rigid Flex PCB Boards",
//     image: "/product/flex-board.png?height=200&width=300",
//     link: "/products/flex-boards",
//   },
//   {
//     id: 6,
//     name: "RF & Microwave PCB",
//     category: "RF & Microwave PCB Boards",
//     image: "/product/rf-microwave.jpg?height=200&width=300",
//     link: "/products/rf-microwave-pcb-boards",
//   },
// ]

// export default function Component() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[40vh] sm:h-[45vh] md:h-[50vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image src="/about/banner.jpg" alt="PCB Manufacturing" fill className="object-cover" priority quality={100} />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="h-full flex flex-col justify-between py-4 sm:py-6 md:py-8 px-4 sm:px-6"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="flex-1 flex flex-col justify-center items-center text-center py-2">
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 md:mt-24 mt-20">Our Products</h1>
//                 <p className="text-sm sm:text-base md:text-lg max-w-md mx-auto px-4">
//                   Explore our cutting-edge PCB products for various applications in electronics manufacturing
//                 </p>
//               </div>

//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex justify-start px-2 sm:px-4 pb-2 sm:pb-4" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 md:ml-20 ml-14">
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
//                         href="/products"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Products
//                       </Link>
//                     </div>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       <Link
//                         href="/products"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         Our Products
//                       </Link>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         <section className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
//             {products.map((product) => (
//               <Link href={product.link} key={product.id} className="block h-full">
//                 <div className="bg-card text-card-foreground rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full hover:-translate-y-1">
//                   <div className="relative h-48 sm:h-52 md:h-56 w-full">
//                     <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
//                   </div>
//                   <div className="p-4 sm:p-5 md:p-6">
//                     <h2 className="font-semibold text-base sm:text-lg md:text-xl mb-2">{product.name}</h2>
//                     <p className="text-sm sm:text-base text-muted-foreground">{product.category}</p>
//                   </div>
//                 </div>
//               </Link>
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
import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";

// Product data
const products = [
  {
    id: 1,
    name: "BIB (BURN IN BOARD)",
    category: "Burn In Boards",
    image: "/product/Burn-in-board.png",
    link: "/products/bib",
  },
  {
    id: 2,
    name: "Probe Card",
    category: "Probe Card",
    image: "/product/probe-card.jpg",
    link: "/products/probe-card",
  },
  {
    id: 3,
    name: "Back Plane Board",
    category: "Back Plane Board",
    image: "/product/back-plane-board.jpg",
    link: "/products/back-plane-board",
  },
  {
    id: 4,
    name: "HDI Board ",
    category: "HDI Boards",
    image: "/product/hdi-board.jpg",
    link: "/products/hdi-boards",
  },
  {
    id: 5,
    name: " Flex, Rigid, & Rigid Flex PCB Boards",
    category: " Flex, Rigid, & Rigid Flex PCB Boards",
    image: "/product/flex-board.png",
    link: "/products/flex-boards",
  },
  {
    id: 6,
    name: "RF & Microwave PCB",
    category: "RF & Microwave PCB Boards",
    image: "/product/rf-microwave.png",
    link: "/products/rf-microwave-pcb-boards",
  },
];

export default function Component() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
         <section className="relative h-[350px] md:h-[500px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
                  {/* Background Image */}
                  <Image
                    src="/product/products-home.webp"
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
                      <h1 className="text-xl md:text-5xl font-bold mt-20 md:mt-32 mb-2">
                      Our Products
                      </h1>
                      <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed mt-2">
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
                        <a
                          href="/"
                          className="inline-flex items-center text-sm font-medium hover:text-primary"
                        >
                          <Home className="w-4 h-4 mr-1" />
                          Home
                        </a>
                      </li>
                      <li>
                        <div className="flex items-center">
                          <ChevronRight className="w-4 h-4 text-gray-500" />
                          <a
                            href="/products"
                            className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                          >
                            Products
                          </a>
                        </div>
                      </li>
                      <li>
                        <div className="flex items-center">
                          <ChevronRight className="w-4 h-4 text-gray-500" />
                          <a
                            href="/products"
                            className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                          >
                           Our Products
                          </a>
                        </div>
                      </li>
                    </ol>
                  </div>
                </nav>
        

        <section className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {products.map((product) => (
              <Link
                href={product.link}
                key={product.id}
                className="block h-full group cursor-pointer"
                style={{ touchAction: "manipulation" }}
              >
                <div className="bg-card text-card-foreground rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full group-hover:-translate-y-1 group-active:scale-95">
                  <div className="relative h-48 sm:h-52 md:h-56 w-full overflow-hidden">
                    <div className="w-full">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={600}
                        height={400}
                        className="w-full h-auto object-contain rounded-t-lg transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 md:p-6">
                    <h2 className="font-semibold text-base sm:text-lg md:text-xl mb-2">
                      {product.name}
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      {product.category}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
