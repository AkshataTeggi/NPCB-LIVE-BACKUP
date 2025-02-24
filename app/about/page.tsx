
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
            At Network PCB, we specialize in providing high-quality printed circuit board (PCB) solutions tailored to the needs of various industries.
             With a commitment to precision, innovation, and reliability, we offer cutting-edge PCB design, manufacturing, and assembly services.
              Our expert team ensures that every board meets the highest industry standards, delivering exceptional performance for your electronic applications.
             Whether for prototyping or full-scale production, we are your trusted partner in connectivity and technology.													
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





















// "use client"

// import Link from "next/link"
// import { motion } from "framer-motion"
// import PublicLayout from "@/components/layout/PublicLayout"

// const AboutOverview = () => {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen flex flex-col justify-start md:justify-center pt-16 md:pt-0">
//         <div className="container mx-auto py-8 px-4 sm:py-12 md:py-16 lg:py-20">
//           <motion.h1
//             className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mb-10 md:mb-8 mt-24"
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             About Us
//           </motion.h1>
//           <motion.p
//             className="text-sm sm:text-base md:text-lg text-gray-700 text-center mb-8 sm:mb-12 max-w-2xl mx-auto"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.2 }}
//           >
//             At Network PCB, we specialize in providing high-quality printed circuit board (PCB) solutions tailored to the needs of various industries.
//           </motion.p>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-10">
//             <InfoCard
//               title="Our Journey"
//               description="Started in 1994, Network PCB is a Printed Circuit Board manufacturing and assembly company based in San Jose, California. We specialize in prototyping, assembly, engineering excellence, innovation, and advanced manufacturing technologies to deliver a diverse range of high-quality printed circuit boards. Our expertise extends beyond manufacturing—we offer technical guidance and services on PCB design, components, software, and mechanical engineering, ensuring value-driven solutions with a fast time-to-market approach. Over the past few decades, we have built strong partnerships with top PCB manufacturers and established a loyal customer base across North America, Europe, Australia, Canada, and Asia. We prioritize customer satisfaction through quality products, on-time delivery, and competitive pricing. Our collaborative approach, rapid prototyping, inventory management, and system-level manufacturing make us a trusted partner for all your PCB and electronic manufacturing needs."
//               link="/about/our-journey"
//               delay={0.4}
//               showLink
//             />
//             <InfoCard
//               title="Our Mission"
//               description="At Network PCB, our mission is to be recognized as a leading global PCB manufacturing and assembly services company that embraces innovation, values people, and upholds the highest ethical standards. We are committed to delivering world-class products by integrating cutting-edge technologies, ensuring superior quality, and providing cost-effective solutions. Through our dedication to on-time delivery and customer satisfaction, we strive to be the partner of choice in the PCB prototype and manufacturing industry, driving sustainable and consistent growth."
//               delay={0.6}
//             />
//             <InfoCard
//               title="Industries"
//               description="We serve multiple industries, including Electronics & Consumer Devices, Telecommunications, Automotive, Aerospace & Defense, Medical & Healthcare, Industrial & Automation, Renewable Energy, Computing & Data Processing, and LED & Lighting Systems. Our PCBs ensure compact design, high-speed data transmission, safety features, precision, and reliability across various applications."
//               delay={0.8}
//             />
//             <InfoCard
//               title="Partners"
//               description="Discover the companies and organizations that collaborate with us to deliver high-quality solutions."
//               link="/about/partners"
//               delay={1.0}
//               showLink
//             />
//           </div>
//         </div>
//       </div>
//     </PublicLayout>
//   )
// }

// interface InfoCardProps {
//   title: string
//   description: string
//   link?: string
//   delay: number
//   showLink?: boolean
// }

// const InfoCard = ({ title, description, link, delay, showLink }: InfoCardProps) => (
//   <motion.div
//     className="text-center p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5, delay }}
//   >
//     <h2 className="text-xl sm:text-2xl font-semibold text-black mb-3 sm:mb-4">{title}</h2>
//     <p className="text-sm sm:text-base text-gray-600 mb-4">{description}</p>
//     {showLink && link && (
//       <Link
//         href={link}
//         className="inline-block text-black font-medium hover:text-gray-700 underline text-sm sm:text-base transition-colors duration-300"
//       >
//         Learn More
//       </Link>
//     )}
//   </motion.div>
// )

// export default AboutOverview
