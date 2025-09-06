// "use client"

// import { motion } from "framer-motion"
// import { Card, CardContent } from "@/components/ui/card"
// import {
//   ChevronRight,
//   Home,
// } from "lucide-react"
// import Image from "next/image"
// import PublicLayout from "@/components/layout/PublicLayout"

// const partners: any[] = [
//   {
//     name: "Mouser Corporation",
//     description: "Authorised Distributor of All the World Leaders in Electronic Components. Semiconductor & Components for Design Engineers.",
//     logoUrl: "/partner/mouser.png?height=100&width=200",
//     testimonial: {
//       text: "Our partnership with this PCB manufacturer has been instrumental in delivering high-quality products to our clients. Their attention to detail and commitment to innovation align perfectly with our values.",
//       author: "Jane Doe",
//       position: "CTO, Mouser Corporation",
//     },
//   },
//   {
//     name: "Mouser Corporation",
//     description: "Authorised Distributor of All the World Leaders in Electronic Components. Semiconductor & Components for Design Engineers.",
//     logoUrl: "/partner/mouser.png?height=100&width=200",
//     testimonial: {
//       text: "Our partnership with this PCB manufacturer has been instrumental in delivering high-quality products to our clients. Their attention to detail and commitment to innovation align perfectly with our values.",
//       author: "Jane Doe",
//       position: "CTO, Mouser Corporation",
//     },
//   },
//   {
//     name: "Mouser Corporation",
//     description: "Authorised Distributor of All the World Leaders in Electronic Components. Semiconductor & Components for Design Engineers.",
//     logoUrl: "/partner/mouser.png?height=100&width=200",
//     testimonial: {
//       text: "Our partnership with this PCB manufacturer has been instrumental in delivering high-quality products to our clients. Their attention to detail and commitment to innovation align perfectly with our values.",
//       author: "Jane Doe",
//       position: "CTO, Mouser Corporation",
//     },
//   },
// ]

// export default function Component() {
//   return (<PublicLayout>
//     <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//       {/* Hero Section with Breadcrumb */}
//       <section className="relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//         <Image
//           src="/about/banner.jpg"
//           alt="PCB Manufacturing"
//           layout="fill"
//           objectFit="cover"
//           quality={100}
//         />
//         <div className="absolute inset-0 bg-primary opacity-70">
//           <motion.header
//             className="container bg-primary text-primary-foreground py-8 px-4"
//             initial={{ opacity: 0, y: -50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <div className="container mx-auto text-center py-2">
//               <h1 className="text-xl md:text-3xl font-bold py-2">
//                 Our Trusted Partners
//               </h1>
//               <p className="text-sm md:text-md max-w-md mx-auto">
//                 We collaborate with industry leaders to deliver cutting-edge PCB
//                 solutions and drive innovation in electronics manufacturing.
//               </p>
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
//                       href="/about"
//                       className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                     >
//                       About
//                     </a>
//                   </div>
//                 </li>
//                 <li aria-current="page">
//                   <div className="flex items-center">
//                     <ChevronRight className="w-4 h-4 text-white" />
//                     <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">
//                       Partners
//                     </span>
//                   </div>
//                 </li>
//               </ol>
//             </nav>
//           </motion.header>
//         </div>
//       </section>
 
//         {/* Existing Partner Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {partners.map((partner, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//             >
//               <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg">
//                 <CardContent className="p-6">
//                   <div className="flex items-center justify-between mb-4">
//                     <img
//                       src={partner.logoUrl}
//                       alt={`${partner.name} logo`}
//                       className="w-24 h-auto"
//                     />
//                     <ChevronRight className="text-primary" />
//                   </div>
//                   <h2 className="text-xl font-semibold mb-2">{partner.name}</h2>
//                   <p className="text-sm text-gray-600 mb-4">
//                     {partner.description}
//                   </p>
//                   <blockquote className="text-sm italic text-gray-700 border-l-4 border-primary pl-4 py-2 mb-4">
//                     &quot;{partner.testimonial.text}&quot;
//                   </blockquote>
//                   <div className="text-right">
//                     <p className="font-semibold text-sm">
//                       {partner.testimonial.author}
//                     </p>
//                     <p className="text-xs text-gray-600">
//                       {partner.testimonial.position}
//                     </p>
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//    </PublicLayout>
//   )
// }














"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronRight, Home } from "lucide-react"
import Image from "next/image"
import PublicLayout from "@/components/layout/PublicLayout"

const partners: any[] = [
  {
    name: "Mouser Corporation",
    description:
      "Authorised Distributor of All the World Leaders in Electronic Components. Semiconductor & Components for Design Engineers.",
    logoUrl: "/partner/mouser.png?height=100&width=200",
    testimonial: {
      text: "Our partnership with this PCB manufacturer has been instrumental in delivering high-quality products to our clients. Their attention to detail and commitment to innovation align perfectly with our values.",
      author: "Jane Doe",
      position: "CTO, Mouser Corporation",
    },
  },
  {
    name: "Mouser Corporation",
    description:
      "Authorised Distributor of All the World Leaders in Electronic Components. Semiconductor & Components for Design Engineers.",
    logoUrl: "/partner/mouser.png?height=100&width=200",
    testimonial: {
      text: "Our partnership with this PCB manufacturer has been instrumental in delivering high-quality products to our clients. Their attention to detail and commitment to innovation align perfectly with our values.",
      author: "Jane Doe",
      position: "CTO, Mouser Corporation",
    },
  },
  {
    name: "Mouser Corporation",
    description:
      "Authorised Distributor of All the World Leaders in Electronic Components. Semiconductor & Components for Design Engineers.",
    logoUrl: "/partner/mouser.png?height=100&width=200",
    testimonial: {
      text: "Our partnership with this PCB manufacturer has been instrumental in delivering high-quality products to our clients. Their attention to detail and commitment to innovation align perfectly with our values.",
      author: "Jane Doe",
      position: "CTO, Mouser Corporation",
    },
  },
]

export default function Component() {
  return (
    <PublicLayout>
      <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
        <section className="relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          <Image src="/about/banner.jpg" alt="PCB Manufacturing" layout="fill" objectFit="cover" quality={100} />
          <div className="absolute inset-0 bg-primary opacity-70">
            <motion.header
              className="container bg-primary text-primary-foreground py-8 px-4"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="container mx-auto text-center py-2">
                <h1 className="text-xl md:text-3xl font-bold py-2">Our Trusted Partners</h1>
                <p className="text-sm md:text-md max-w-md mx-auto">
                  We collaborate with industry leaders to deliver cutting-edge PCB solutions and drive innovation in
                  electronics manufacturing.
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
                      <a href="/about" className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2">
                        About
                      </a>
                    </div>
                  </li>
                  <li aria-current="page">
                    <div className="flex items-center">
                      <ChevronRight className="w-4 h-4 text-white" />
                      <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">Partners</span>
                    </div>
                  </li>
                </ol>
              </nav>
            </motion.header>
          </div>
        </section>

        {/* Existing Partner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Image
                      src={partner.logoUrl || "/placeholder.svg"}
                      alt={`${partner.name} logo`}
                      width={96}
                      height={48}
                      className="w-24 h-auto"
                    />
                    <ChevronRight className="text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold mb-2">{partner.name}</h2>
                  <p className="text-sm text-gray-600 mb-4">{partner.description}</p>
                  <blockquote className="text-sm italic text-gray-700 border-l-4 border-primary pl-4 py-2 mb-4">
                    &quot;{partner.testimonial.text}&quot;
                  </blockquote>
                  <div className="text-right">
                    <p className="font-semibold text-sm">{partner.testimonial.author}</p>
                    <p className="text-xs text-gray-600">{partner.testimonial.position}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </PublicLayout>
  )
}

