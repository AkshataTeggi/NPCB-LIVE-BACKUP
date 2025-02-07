// "use client"
// import Link from "next/link"
// import { motion } from "framer-motion"
// import PublicLayout from "@/components/layout/PublicLayout"

// const AboutOverview = () => {
//   return (
//     <PublicLayout>
//       <div className="h-[600px] ">
//         <div className="container mx-auto py-8 px-4 sm:py-10 md:py-16 md:px-8 md:mt-8 mt-20">
//           <h1 className="text-3xl sm:text-4xl font-semibold text-center mb-6 sm:mb-8 md:mt-14 sm:mt-20">About Us</h1>
//           <p className="text-base sm:text-lg text-gray-700 text-center mb-8 sm:mb-12 max-w-2xl mx-auto">
//             We are passionate about delivering high-quality products and services. Learn more about our journey and the
//             amazing partners we work with.
//           </p>
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mt-10">
//             <motion.div
//               className="text-center  p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 max-w-xl mx-auto"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <h2 className="text-xl sm:text-2xl font-semibold text-black mb-3 sm:mb-4">Our Journey</h2>
//               <p className="text-sm sm:text-base text-gray-600 mb-4">
//                 Explore the history of our company, the challenges we&apos;ve overcome, and the milestones we&apos;ve
//                 reached.
//               </p>
//               <Link
//                 href="/about/our-journey"
//                 className="text-black font-medium hover:text-gray-700 underline text-sm sm:text-base"
//               >
//                 Learn More
//               </Link>
//             </motion.div>
//             <motion.div
//               className="text-center  p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 max-w-xl mx-auto"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: 0.2 }}
//             >
//               <h2 className="text-xl sm:text-2xl font-semibold text-black mb-3 sm:mb-4">Partners</h2>
//               <p className="text-sm sm:text-base text-gray-600 mb-4">
//                 Discover the companies and organizations that help us deliver the best solutions to our clients.
//               </p>
//               <Link
//                 href="/about/partners"
//                 className="text-black font-medium hover:text-gray-700 underline text-sm sm:text-base"
//               >
//                 Learn More
//               </Link>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }

// export default AboutOverview













"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import PublicLayout from "@/components/layout/PublicLayout"

const AboutOverview = () => {
  return (
    <PublicLayout>
      <div className="min-h-screen flex flex-col justify-start md:justify-center pt-16 md:pt-0">
        <div className="container mx-auto py-8 px-4 sm:py-12 md:py-16 lg:py-20">
          <motion.h1
            className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mb-10 md:mb-8  mt-24 sm:mt-24"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            About Us
          </motion.h1>
          <motion.p
            className="text-sm sm:text-base md:text-lg text-gray-700 text-center mb-8 sm:mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            We are passionate about delivering high-quality products and services. Learn more about our journey and the
            amazing partners we work with.
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-10">
            <InfoCard
              title="Our Journey"
              description="Explore the history of our company, the challenges we've overcome, and the milestones we've reached."
              link="/about/our-journey"
              delay={0.4}
            />
            <InfoCard
              title="Partners"
              description="Discover the companies and organizations that help us deliver the best solutions to our clients."
              link="/about/partners"
              delay={0.6}
            />
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}

interface InfoCardProps {
  title: string
  description: string
  link: string
  delay: number
}

const InfoCard = ({ title, description, link, delay }: InfoCardProps) => (
  <motion.div
    className="text-center p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
  >
    <h2 className="text-xl sm:text-2xl font-semibold text-black mb-3 sm:mb-4">{title}</h2>
    <p className="text-sm sm:text-base text-gray-600 mb-4">{description}</p>
    <Link
      href={link}
      className="inline-block text-black font-medium hover:text-gray-700 underline text-sm sm:text-base transition-colors duration-300"
    >
      Learn More
    </Link>
  </motion.div>
)

export default AboutOverview

