
// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import { ChevronRight, Home, Calendar, Clock, ArrowRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import PublicLayout from "@/components/layout/PublicLayout";

// // This would typically come from a database or API
// const blogPosts = [
//   {
//     id: 1,
//     title:
//       "The Convenience of a 'One Stop Solution' for PCB Fabrication and Assembly Needs",
//     excerpt:
//       "Discover how a one-stop PCB solution can streamline your manufacturing process, reduce costs, and improve quality control.",
//     date: "May 15, 2023",
//     readTime: "5 min read",
//     image: "/about/blog-pcb-fabrication.jpg",
//   },
//   {
//     id: 2,
//     title:
//       "The Capabilities of Multilayer PCBs: From Individual Prototypes to Mass Production",
//     excerpt:
//       "Explore the versatility of multilayer PCBs and how they can be scaled from prototype to high-volume manufacturing.",
//     date: "June 22, 2023",
//     readTime: "7 min read",
//     image: "/about/blog-multilayer.jpg",
//   },
//   {
//     id: 3,
//     title: "Why Choose Network PCB",
//     excerpt:
//       "Learn about the advantages of partnering with Network PCB for your electronic manufacturing needs and what sets us apart.",
//     date: "July 10, 2023",
//     readTime: "4 min read",
//     image: "/about/blog-why-pcb.jpg",
//   },
// ];

// export default function BlogPage() {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section with Breadcrumb */}
//         <section className="relative h-[400px] md:h-[500px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           {/* Background Image */}
//           <Image
//             src="/about/banner.jpg"
//             alt="PCB Manufacturing"
//             fill
//             className="object-cover"
//             priority
//             quality={100}
//           />

//           {/* Overlay */}
//           <div className="absolute inset-0 bg-primary opacity-70" />

//           {/* Content */}
//           <motion.header
//             className="container relative z-10 text-primary-foreground px-4 py-4 md:py-8"
//             initial={{ opacity: 0, y: -50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <div className="flex flex-col items-center justify-center text-center px-4 md:px-6">
//               <h1 className="text-xl md:text-4xl font-bold mt-20 md:mt-32 mb-2">
//                  Our Blog
//               </h1>
//                <p className="text-sm sm:text-base md:text-lg max-w-3xl text-center md:mt-4 leading-relaxed">
//                 Stay updated with the latest insights, trends, and innovations
//                 in PCB manufacturing and electronic assembly.
//               </p>
//             </div>
//           </motion.header>
//         </section>

//         {/* BREADCRUMB - OUTSIDE HERO SECTION & INSIDE CONTAINER */}
//         <nav className="w-full bg-white py-3">
//           <div className="container  md:px-8 text-gray-700 mt-1 md:mt-5">
//             <ol className="inline-flex items-center space-x-1 md:space-x-3">
//               <li className="inline-flex items-center">
//                 <a
//                   href="/"
//                   className="inline-flex items-center text-sm font-medium hover:text-primary"
//                 >
//                   <Home className="w-4 h-4 mr-1" />
//                   Home
//                 </a>
//               </li>
//               <li>
//                 <div className="flex items-center">
//                   <ChevronRight className="w-4 h-4 text-gray-500" />
//                   <a
//                     href="/about/blog"
//                     className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
//                   >
//                     Blog
//                   </a>
//                 </div>
//               </li>
//               <li>
//                 <div className="flex items-center">
//                   <ChevronRight className="w-4 h-4 text-gray-500" />
//                   <a
//                     href="/about/blog"
//                     className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
//                   >
//                     Our Blog
//                   </a>
//                 </div>
//               </li>
//             </ol>
//           </div>
//         </nav>

//         {/* Blog Posts Section */}
//         <section className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mt-5 md:mt-5 ">
//             {blogPosts.map((post) => (
//               <motion.div
//                 key={post.id}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5 }}
//                 whileHover={{ y: -5 }}
//                 className="h-full"
//               >
//                 <Card className="flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden ">
//                   <CardHeader className="p-0">
//                     <div className="relative h-48 w-full">
//                       <Image
//                         src={
//                           post.image || "/placeholder.svg?height=200&width=400"
//                         }
//                         alt={post.title}
//                         fill
//                         className="object-cover transition-transform duration-300 hover:scale-105"
//                       />
//                     </div>
//                   </CardHeader>
//                   <CardContent className="flex-grow p-4 sm:p-6">
//                     <CardTitle className="text-sm sm:text-xl font-bold mb-2 line-clamp-2 mt-5 md:mt-5 ">
//                       {post.title}
//                     </CardTitle>
//                     <p className="text-sm text-gray-600 line-clamp-3 mb-4">
//                       {post.excerpt}
//                     </p>
//                   </CardContent>
//                   <CardFooter className="p-4 sm:p-6 pt-0">
//                     <Button asChild className="w-full sm:w-auto">
//                       <Link
//                         href={`/blog/${post.id}`}
//                         className="flex items-center justify-center"
//                       >
//                         Read More
//                         <ArrowRight className="ml-2 h-4 w-4" />
//                       </Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </section>
//       </div>
//     </PublicLayout>
//   );
// }
















"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Home, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import PublicLayout from "@/components/layout/PublicLayout";

// Blog data
const blogPosts = [
  {
    id: 1,
    title:
      "The Convenience of a 'One Stop Solution' for PCB Fabrication and Assembly Needs",
    excerpt:
      "Discover how a one-stop PCB solution can streamline your manufacturing process, reduce costs, and improve quality control.",
    date: "May 15, 2023",
    readTime: "5 min read",
    image: "/about/blog-pcb-fabrication.jpg",
  },
  {
    id: 2,
    title:
      "The Capabilities of Multilayer PCBs: From Individual Prototypes to Mass Production",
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
];

export default function BlogPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section - DO NOT CHANGE */}
        <section className="relative h-[300px] md:h-[500px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          <Image
             src="/blog.webp"
            alt="PCB Manufacturing"
            fill
            className="object-cover"
            priority
            quality={100}
          />
          <div className="absolute inset-0 bg-black bg-opacity-70" />
          <motion.header
            className="container relative z-10 text-primary-foreground px-4 py-4 md:py-8"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col items-center justify-center text-center px-4 md:px-6">
              <h1 className="text-xl md:text-5xl font-bold mt-20 md:mt-32 mb-2">
                Our Blog
              </h1>
              <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed">
                Stay updated with the latest insights, trends, and innovations
                in PCB manufacturing and electronic assembly.
              </p>
            </div>
          </motion.header>
        </section>

        {/* Breadcrumb - Responsive container */}
        <nav className="w-full bg-white py-3">
          <div className="container px-4 sm:px-6 text-gray-700 mt-1 md:mt-5">
            <ol className="flex flex-wrap items-center space-x-1 md:space-x-3 text-xs sm:text-sm">
              <li className="flex items-center">
                <Link
                  href="/"
                  className="inline-flex items-center font-medium hover:text-primary"
                >
                  <Home className="w-4 h-4 mr-1" />
                  Home
                </Link>
              </li>
              <li className="flex items-center">
                <ChevronRight className="w-4 h-4 text-gray-500" />
                <Link
                  href="/blog"
                  className="ml-1 font-medium hover:text-primary md:ml-2"
                >
                  Blog
                </Link>
              </li>
              <li className="flex items-center">
                <ChevronRight className="w-4 h-4 text-gray-500" />
                <Link
                  href="/blog"
                  className="ml-1 font-medium hover:text-primary md:ml-2"
                >
                  Our Blog
                </Link>
              </li>
            </ol>
          </div>
        </nav>

        {/* Blog Posts */}
        <section className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {blogPosts.map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <Card className="flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                  <CardHeader className="p-0">
                    <div className="relative h-48 w-full">
                      <Image
                        src={
                          post.image || "/placeholder.svg?height=200&width=400"
                        }
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow p-4">
                    <CardTitle className="text-base sm:text-lg font-bold mb-2 line-clamp-2">
                      {post.title}
                    </CardTitle>
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button asChild className="w-full sm:w-auto">
                      <Link
                        href={`/blog/${post.id}`}
                        className="flex items-center justify-center"
                      >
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
  );
}
