

"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import PublicLayout from "@/components/layout/PublicLayout"

const AboutOverview = () => {
  return (
    <PublicLayout>
      <div className="min-h-screen flex flex-col justify-start md:justify-center pt-16 md:pt-0">
        <div className="py-8 px-6 sm:px-10 sm:py-12 md:py-16 lg:py-20 max-w-7xl mx-auto">

          <motion.h1
            className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mb-10 md:mb-8 mt-24"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            About Us
          </motion.h1>
          <motion.p
            className="text-sm sm:text-base md:text-lg text-gray-700 text-center mb-8 sm:mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            At Network PCB, we specialize in providing high-quality printed circuit board (PCB) solutions tailored to the needs of various industries. With a commitment to precision, innovation, and reliability, we offer cutting-edge PCB design, manufacturing, and assembly services. Our expert team ensures that every board meets the highest industry standards, delivering exceptional performance for your electronic applications. Whether for prototyping or full-scale production, we are your trusted partner in connectivity and technology.
          </motion.p>

          {/* Our Mission Section */}
          <motion.div
           className="mt-12 sm:mt-16 p-6 sm:p-10 border-t border-gray-300 max-w-7xl mx-auto"

            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-4">Our Mission</h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 text-center">
              At Network PCB, our mission is to be recognized as a leading global PCB manufacturing and assembly services company that embraces innovation, values people, and upholds the highest ethical standards. We are committed to delivering world-class products by integrating cutting-edge technologies, ensuring superior quality, and providing cost-effective solutions. Through our dedication to on-time delivery and customer satisfaction, we strive to be the partner of choice in the PCB prototype and manufacturing industry, driving sustainable and consistent growth.
            </p>
          </motion.div>

          {/* Industries Section */}
          <motion.div
            className="mt-12 sm:mt-16 p-6 sm:p-10 rounded-lg  border-t border-gray-300  max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-4">Industries We Serve</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <IndustryCard
                title="Electronics & Consumer Devices"
                description="PCBs are the backbone of modern gadgets like smartphones, laptops, smart home devices, and wearables, ensuring compact design and efficient functionality."
              />
              <IndustryCard
                title="Telecommunications"
                description="Essential for networking and communication, PCBs are used in routers, data centers, satellites, and wireless systems, enabling high-speed data transmission."
              />
              <IndustryCard
                title="Automotive"
                description="Modern vehicles rely on PCBs for engine control, infotainment, safety features (ADAS), electric vehicle (EV) battery management, and autonomous driving technologies."
              />
              <IndustryCard
                title="Aerospace & Defense"
                description="PCBs are crucial in avionics, radar, military-grade electronics, space applications, and satellite communication, requiring high reliability and durability."
              />
              <IndustryCard
                title="Medical & Healthcare"
                description="Used in diagnostic imaging (MRI, X-ray), wearable health devices, patient monitoring systems, and medical lab equipment for precision and reliability."
              />
              <IndustryCard
                title="Industrial & Automation"
                description="PCBs power factory automation, robotic systems, and industrial machinery, ensuring seamless and reliable operations in automated environments."
              />
              <IndustryCard
                title="Renewable Energy"
                description="Found in solar inverters, wind turbines, and energy storage solutions, PCBs support sustainable energy production and grid management."
              />
              <IndustryCard
                title="Computing & Data Processing"
                description="Integral to high-performance computing, AI hardware, cloud storage, and server infrastructure, ensuring seamless data processing."
              />
              <IndustryCard
                title="LED & Lighting Systems"
                description="PCBs are used in LED displays, automotive lighting, smart lighting solutions, and industrial lighting, improving energy efficiency and durability."
              />
            </div>
          </motion.div>

          {/* Our Journey & Our Partners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-10 max-w-5xl mx-auto border-t border-gray-300 pt-6">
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
    className="text-center p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 mt-10 "
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
  >
    <h2 className="text-xl sm:text-2xl font-semibold text-black mb-3 sm:mb-4">{title}</h2>
    <p className="text-sm sm:text-base text-gray-600 mb-4">{description}</p>
    {showLink && link && (
      <Link
        href={link}
        className="inline-block text-black font-medium hover:text-gray-700 underline text-sm sm:text-base transition-colors duration-300"
      >
        Learn More
      </Link>
    )}
  </motion.div>
)

interface IndustryCardProps {
  title: string
  description: string
}

const IndustryCard = ({ title, description }: IndustryCardProps) => (
  <motion.div
    className="p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 bg-white"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <h3 className="text-lg sm:text-xl font-semibold text-black mb-2">{title}</h3>
    <p className="text-sm sm:text-base text-gray-600">{description}</p>
  </motion.div>
)

export default AboutOverview
