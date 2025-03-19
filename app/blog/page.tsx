// import Link from "next/link"
// import Image from "next/image"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import PublicLayout from "@/components/layout/PublicLayout"

// // This would typically come from a database or API
// const blogPosts = [
//   {
//     id: 1,
//     title: "The Convenience of a 'One Stop Solution' for PCB Fabrication and Assembly Needs",
//     image:"/about/blog-pcb-fabrication.jpg",
//   },
//   {
//     id: 2,
//     title: "The Capabilities of Multilayer PCBs: From Individual Prototypes to Mass Production",
//     image: "/about/blog-multilayer.jpg",
//   },
//   {
//     id: 3,
//     title: "Why Choose Network PCB",
//     image: "/about/blog-why-pcb.jpg",
//   },
// ]

// export default function BlogPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
//         {/* Blog Posts Section */}
//         <section className="container mx-auto px-4 py-16 my-20 ">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-32">
//             {blogPosts.map((post) => (
//               <Card key={post.id} className="flex flex-col">
//                 <CardHeader className="p-0">
//                   <Image
//                     src={post.image || "/placeholder.svg"}
//                     alt={post.title}
//                     width={400}
//                     height={200}
//                     className="w-full h-48 object-cover rounded-t-lg"
//                   />
//                 </CardHeader>
//                 <CardContent className="flex-grow p-6">
//                   <CardTitle className="text-xl font-bold mb-2">{post.title}</CardTitle>
//                 </CardContent>
//                 <CardFooter className="p-6 pt-0">
//                   <Button asChild>
//                     <Link href={`/about/blog/${post.id}`}>Read More</Link>
//                   </Button>
//                 </CardFooter>
//               </Card>
//             ))}
//           </div>
//         </section>
//       </div>
//     </PublicLayout>
//   )
// }















"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ChevronRight, Home, Calendar, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import PublicLayout from "@/components/layout/PublicLayout"

// This would typically come from a database or API
const blogPosts = [
  {
    id: 1,
    title: "The Convenience of a 'One Stop Solution' for PCB Fabrication and Assembly Needs",
    excerpt:
      "Discover how a one-stop PCB solution can streamline your manufacturing process, reduce costs, and improve quality control.",
    date: "May 15, 2023",
    readTime: "5 min read",
    image: "/about/blog-pcb-fabrication.jpg",
  },
  {
    id: 2,
    title: "The Capabilities of Multilayer PCBs: From Individual Prototypes to Mass Production",
    excerpt:
      "Explore the versatility of multilayer PCBs and how they can be scaled from prototype to high-volume manufacturing.",
    date: "June 22, 2023",
    readTime: "7 min read",
    image: "/about/blog-multilayer.jpg",
  },
  {
    id: 3,
    title: "Why Choose Network PCB",
    excerpt:
      "Learn about the advantages of partnering with Network PCB for your electronic manufacturing needs and what sets us apart.",
    date: "July 10, 2023",
    readTime: "4 min read",
    image: "/about/blog-why-pcb.jpg",
  },
]

export default function BlogPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
        <section className="relative h-[40vh] sm:h-[300px] md:h-[350px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          <Image
            src="/about/banner.jpg"
            alt="PCB Manufacturing Blog"
            fill
            className="object-cover"
            priority
            quality={100}
          />
          <div className="absolute inset-0 bg-primary opacity-70">
            <motion.header
              className="h-full flex flex-col justify-between py-4 sm:py-6 px-4 sm:px-6"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex-1 flex flex-col justify-center items-center text-center py-2">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mb-2 sm:mb-4 sm:mt-28 mt-20">Our Blog</h1>
                <p className="text-xs sm:text-sm md:text-base max-w-2xl mx-auto px-4 sm:px-6 leading-relaxed">
                  Stay updated with the latest insights, trends, and innovations in PCB manufacturing and electronic
                  assembly.
                </p>
              </div>

              {/* Breadcrumb */}
              <nav
                className="relative z-10 flex justify-start px-2 sm:px-4 pb-2 sm:pb-4 overflow-x-auto whitespace-nowrap hide-scrollbar"
                aria-label="Breadcrumb"
              >
                <ol className="inline-flex items-center space-x-1 md:space-x-3 ml-20 sm:ml-[620px]">
                  <li className="inline-flex items-center">
                    <a
                      href="/"
                      className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                    >
                      <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      Home
                    </a>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      <a
                        href="/about/blog"
                        className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                      >
                        Blog
                      </a>
                    </div>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      <a
                        href="/about/blog"
                        className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                      >
                        Our Blog
                      </a>
                    </div>
                  </li>
                </ol>
              </nav>
            </motion.header>
          </div>
        </section>

        {/* Blog Posts Section */}
        <section className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {blogPosts.map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <Card className="flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                  <CardHeader className="p-0">
                    <div className="relative h-48 w-full">
                      <Image
                        src={post.image || "/placeholder.svg?height=200&width=400"}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow p-4 sm:p-6">
                   
                    <CardTitle className="text-lg sm:text-xl font-bold mb-2 line-clamp-2">{post.title}</CardTitle>
                    <p className="text-sm text-gray-600 line-clamp-3 mb-4">{post.excerpt}</p>
                  </CardContent>
                  <CardFooter className="p-4 sm:p-6 pt-0">
                    <Button asChild className="w-full sm:w-auto">
                      <Link href={`/blog/${post.id}`} className="flex items-center justify-center">
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  )
}

