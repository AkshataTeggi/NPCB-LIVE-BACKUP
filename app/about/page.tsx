// "use client"

// import Link from "next/link"
// import Image from "next/image"
// import { motion } from "framer-motion"
// import { ChevronRight, Home } from "lucide-react"
// import PublicLayout from "@/components/layout/PublicLayout"

// const AboutOverview = () => {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen flex flex-col justify-start md:justify-center bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section */}
//         <section className="relative h-[50vh] sm:h-[400px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image src="/about/banner.jpg" alt="About Us" layout="fill" objectFit="cover" quality={100} />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="bg-primary text-primary-foreground py-4 sm:py-6 px-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="text-center py-2">
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mt-16 sm:mt-32 mb-4">About Us</h1>
//                 <p className="text-xs sm:text-sm md:text-base max-w-2xl mx-auto px-4 sm:px-6 leading-relaxed">
//                   At Network PCB, we specialize in providing high-quality printed circuit board (PCB) solutions tailored
//                   to the needs of various industries. With a commitment to precision, innovation, and reliability, we
//                   offer cutting-edge PCB design, manufacturing, and assembly services.
//                 </p>
//               </div>

//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex mt-4 sm:mt-10" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 ml-16 -mt-5">
//                   <li className="inline-flex items-center">
//                     <a
//                       href="/"
//                       className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                     >
//                       <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
//                       Home
//                     </a>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       <a
//                         href="/about"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         About
//                       </a>
//                     </div>
//                   </li>
//                   <li>
//                     <div className="flex items-center">
//                       <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
//                       <a
//                         href="/about"
//                         className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
//                       >
//                         About Us
//                       </a>
//                     </div>
//                   </li>
//                 </ol>
//               </nav>
//             </motion.header>
//           </div>
//         </section>

//         <div className="py-8 px-6 sm:px-10 sm:py-12 md:py-16 lg:py-20">
//           {/* Our Mission Section */}
//           <motion.div
//             className="mt-4 sm:mt-12"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.8 }}
//           >
//             <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 text-gray-800 -mt-14">Our Mission</h2>
//             <div className="max-w-7xl mx-auto">
//               <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
//                 At Network PCB, our mission is to be recognized as a leading global PCB manufacturing and assembly
//                 services company that embraces innovation, values people, and upholds the highest ethical standards. We
//                 are committed to delivering world-class products by integrating cutting-edge technologies, ensuring
//                 superior quality, and providing cost-effective solutions. Through our dedication to on-time delivery and
//                 customer satisfaction, we strive to be the partner of choice in the PCB prototype and manufacturing
//                 industry, driving sustainable and consistent growth.
//               </p>
//             </div>
//           </motion.div>

//           {/* Industries Section */}
//           <motion.div
//             className="mt-16 sm:mt-24 p-8 sm:p-12 rounded-lg border-t border-gray-300"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 1.0 }}
//           >
//             <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 text-gray-800">Industries We Serve</h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
//               {industries.map((industry, index) => (
//                 <IndustryCard
//                   key={index}
//                   title={industry.title}
//                   description={industry.description}
//                   image={industry.image}
//                 />
//               ))}
//             </div>
//           </motion.div>

//           {/* Our Journey & Our Partners */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 max-w-7xl mx-auto border-t border-gray-300 pt-8">
//             <InfoCard
//               title="Our Journey"
//               description="Started in 1994, Network PCB is a Printed Circuit Board manufacturing and assembly company based in San Jose, California..."
//               link="/about/our-journey"
//               delay={0.4}
//               showLink
//             />
//             <InfoCard
//               title="Our Partners"
//               description="Discover the companies and organizations that collaborate with us to deliver high-quality solutions."
//               link="/about/partners"
//               delay={0.6}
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
//     className="text-center p-6 sm:p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 mt-16 bg-gradient-to-br from-white to-gray-100 border border-gray-200"
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5, delay }}
//   >
//     <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">{title}</h2>
//     <p className="text-base sm:text-lg text-gray-600 mb-6">{description}</p>
//     {showLink && link && (
//       <Link
//         href={link}
//         className="inline-block text-black font-semibold hover:text-black underline text-base sm:text-lg transition-colors duration-300"
//       >
//         Learn More
//       </Link>
//     )}
//   </motion.div>
// )

// interface IndustryCardProps {
//   title: string
//   description: string
//   image: string
// }

// const IndustryCard = ({ title, description, image }: IndustryCardProps) => (
//   <motion.div
//     className="relative overflow-hidden rounded-lg shadow-lg h-[200px] sm:h-[250px] w-full group"
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5 }}
//     whileHover={{ scale: 1.02 }}
//   >
//     <Image src={image || "/placeholder.svg"} alt={title} layout="fill" objectFit="cover" />
//     <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-end p-4 sm:p-6 text-white transition-all duration-300">
//       <h3 className="text-xl sm:text-2xl font-semibold mb-2">{title}</h3>
//       <p className="text-sm sm:text-base opacity-0 max-h-0 overflow-hidden transition-all duration-300 group-hover:opacity-100 group-hover:max-h-[200px]">
//         {description}
//       </p>
//     </div>
//   </motion.div>
// )

// const industries = [
//   {
//     title: "Electronics & Consumer Devices",
//     description:
//       "PCBs are the backbone of modern gadgets like smartphones, laptops, smart home devices, and wearables, ensuring compact design and efficient functionality.",
//     image: "/about/electronics-consumer.jpeg",
//   },
//   {
//     title: "Telecommunications",
//     description:
//       "Essential for networking and communication, PCBs are used in routers, data centers, satellites, and wireless systems, enabling high-speed data transmission.",
//     image: "/about/telecommunication.jpeg",
//   },
//   {
//     title: "Automotive",
//     description:
//       "Modern vehicles rely on PCBs for engine control, infotainment, safety features (ADAS), electric vehicle (EV) battery management, and autonomous driving technologies.",
//     image: "/about/automotive.jpeg",
//   },
//   {
//     title: "Aerospace & Defense",
//     description:
//       "PCBs are crucial in avionics, radar, military-grade electronics, space applications, and satellite communication, requiring high reliability and durability.",
//     image: "/about/aerospace-defense.jpeg",
//   },
//   {
//     title: "Medical & Healthcare",
//     description:
//       "Used in diagnostic imaging (MRI, X-ray), wearable health devices, patient monitoring systems, and medical lab equipment for precision and reliability.",
//     image: "/about/medical-healthcare.jpeg",
//   },
//   {
//     title: "Industrial & Automation",
//     description:
//       "PCBs play a vital role in industrial control systems, robotics, smart manufacturing, and IoT devices, enhancing efficiency and automation in various sectors.",
//     image: "/about/industrial-automation.jpeg",
//   },
//   {
//     title: "Renewable Energy",
//     description:
//       "Found in solar inverters, wind turbines, and energy storage solutions, PCBs support sustainable energy production and grid management.",
//     image: "/about/renewable-energy.jpeg",
//   },
//   {
//     title: "Computing & Data Processing",
//     description:
//       "Integral to high-performance computing, AI hardware, cloud storage, and server infrastructure, ensuring seamless data processing.",
//     image: "/about/computing-data processing.jpeg",
//   },
//   {
//     title: "LED & Lighting Systems",
//     description:
//       "PCBs are used in LED displays, automotive lighting, smart lighting solutions, and industrial lighting, improving energy efficiency and durability.",
//     image: "/about/led.jpeg",
//   },
// ]

// export default AboutOverview
























"use client"

import React from "react"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  ChevronRight,
  Home,
  Smartphone,
  Wifi,
  Car,
  Plane,
  Stethoscope,
  Factory,
  Sun,
  Server,
  Lightbulb,
} from "lucide-react"
import PublicLayout from "@/components/layout/PublicLayout"
import Image from "next/image"

const AboutOverview = () => {
  return (
    <PublicLayout>
      <div className="min-h-screen flex flex-col justify-start md:justify-center bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section */}
        <section className="relative h-[50vh] sm:h-[400px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          <Image src="/about/banner.jpg" alt="About Us" layout="fill" objectFit="cover" quality={100} />
          <div className="absolute inset-0 bg-primary opacity-70">
            <motion.header
              className="bg-primary text-primary-foreground py-4 sm:py-6 px-4"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center py-2">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mt-16 sm:mt-32 mb-4">About Us</h1>
                <p className="text-xs sm:text-sm md:text-base max-w-2xl mx-auto px-4 sm:px-6 leading-relaxed">
                  At Network PCB, we specialize in providing high-quality printed circuit board (PCB) solutions tailored
                  to the needs of various industries. With a commitment to precision, innovation, and reliability, we
                  offer cutting-edge PCB design, manufacturing, and assembly services.
                </p>
              </div>

              {/* Breadcrumb */}
              <nav className="relative z-10 flex mt-4 sm:mt-10" aria-label="Breadcrumb">
                <ol className="inline-flex items-center space-x-1 md:space-x-3 ml-16 -mt-5">
                  <li className="inline-flex items-center">
                    <a
                      href="/"
                      className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
                    >
                      <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                      Home
                    </a>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      <a
                        href="/about"
                        className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                      >
                        About
                      </a>
                    </div>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      <a
                        href="/about"
                        className="ml-1 text-xs sm:text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                      >
                        About Us
                      </a>
                    </div>
                  </li>
                </ol>
              </nav>
            </motion.header>
          </div>
        </section>

        <div className="py-8 px-6 sm:px-10 sm:py-12 md:py-16 lg:py-20">
          {/* Our Mission Section */}
          <motion.div
            className="mt-4 sm:mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 text-gray-800 -mt-14">Our Mission</h2>
            <div className="max-w-7xl mx-auto">
              <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                At Network PCB, our mission is to be recognized as a leading global PCB manufacturing and assembly
                services company that embraces innovation, values people, and upholds the highest ethical standards. We
                are committed to delivering world-class products by integrating cutting-edge technologies, ensuring
                superior quality, and providing cost-effective solutions. Through our dedication to on-time delivery and
                customer satisfaction, we strive to be the partner of choice in the PCB prototype and manufacturing
                industry, driving sustainable and consistent growth.
              </p>
            </div>
          </motion.div>

          {/* Industries Section */}
          <motion.div
            className="mt-16 sm:mt-24 p-8 sm:p-12 rounded-lg border-t border-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 text-gray-800">Industries We Serve</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {industries.map((industry, index) => (
                <IndustryCard
                  key={index}
                  title={industry.title}
                  description={industry.description}
                  icon={industry.icon}
                />
              ))}
            </div>
          </motion.div>

          {/* Our Journey & Our Partners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-10 mr-20 ml-20 mx-auto border-t border-gray-300 pt-8">
            <InfoCard
              title="Our Journey"
              description="Started in 1994, Network PCB is a Printed Circuit Board manufacturing and assembly company based in San Jose, California..."
              link="/about/our-journey"
              delay={0.4}
              showLink
            />
            <InfoCard
              title="Our Partners"
              description="Discover the companies and organizations that collaborate with us to deliver high-quality solutions."
              link="/about/partners"
              delay={0.6}
              showLink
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
  link?: string
  delay: number
  showLink?: boolean
}

const InfoCard = ({ title, description, link, delay, showLink }: InfoCardProps) => (
  <motion.div
    className="text-center p-6 sm:p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 mt-16 bg-gradient-to-br from-white to-gray-100 border border-gray-200"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
  >
    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">{title}</h2>
    <p className="text-base sm:text-lg text-gray-600 mb-6">{description}</p>
    {showLink && link && (
      <Link
        href={link}
        className="inline-block text-black font-semibold hover:text-black underline text-base sm:text-lg transition-colors duration-300"
      >
        Learn More
      </Link>
    )}
  </motion.div>
)

interface IndustryCardProps {
  title: string
  description: string
  icon: React.ReactNode
}

const IndustryCard = ({ title, description, icon }: IndustryCardProps) => (
  <motion.div
    className="text-center p-6 sm:p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-gray-100 border border-gray-200 group relative h-[200px] sm:h-[220px] overflow-hidden"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    whileHover={{ y: -5 }}
  >
    <div className="flex flex-col items-center justify-center h-full transition-all duration-300 group-hover:translate-y-[-40px]">
      <div className="mb-4">
        {React.cloneElement(icon as React.ReactElement, { className: "h-10 w-10 text-primary mx-auto" })}
      </div>
      <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-800">{title}</h3>
    </div>

    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-white to-transparent translate-y-full transition-all duration-300 group-hover:translate-y-0">
      <p className="text-sm sm:text-base text-gray-600">{description}</p>
    </div>
  </motion.div>
)

const industries = [
  {
    title: "Electronics & Consumer Devices",
    description:
      "PCBs are the backbone of modern gadgets like smartphones, laptops, smart home devices, and wearables, ensuring compact design and efficient functionality.",
    icon: <Smartphone />,
  },
  {
    title: "Telecommunications",
    description:
      "Essential for networking and communication, PCBs are used in routers, data centers, satellites, and wireless systems, enabling high-speed data transmission.",
    icon: <Wifi />,
  },
  {
    title: "Automotive",
    description:
      "Modern vehicles rely on PCBs for engine control, infotainment, safety features (ADAS), electric vehicle (EV) battery management, and autonomous driving technologies.",
    icon: <Car />,
  },
  {
    title: "Aerospace & Defense",
    description:
      "PCBs are crucial in avionics, radar, military-grade electronics, space applications, and satellite communication, requiring high reliability and durability.",
    icon: <Plane />,
  },
  {
    title: "Medical & Healthcare",
    description:
      "Used in diagnostic imaging (MRI, X-ray), wearable health devices, patient monitoring systems, and medical lab equipment for precision and reliability.",
    icon: <Stethoscope />,
  },
  {
    title: "Industrial & Automation",
    description:
      "PCBs play a vital role in industrial control systems, robotics, smart manufacturing, and IoT devices, enhancing efficiency and automation in various sectors.",
    icon: <Factory />,
  },
  {
    title: "Renewable Energy",
    description:
      "Found in solar inverters, wind turbines, and energy storage solutions, PCBs support sustainable energy production and grid management.",
    icon: <Sun />,
  },
  {
    title: "Computing & Data Processing",
    description:
      "Integral to high-performance computing, AI hardware, cloud storage, and server infrastructure, ensuring seamless data processing.",
    icon: <Server />,
  },
  {
    title: "LED & Lighting Systems",
    description:
      "PCBs are used in LED displays, automotive lighting, smart lighting solutions, and industrial lighting, improving energy efficiency and durability.",
    icon: <Lightbulb />,
  },
]

export default AboutOverview

