// "use client"

// import React from "react"
// import Link from "next/link"
// import { motion } from "framer-motion"
// import {
//   ChevronRight,
//   Home,
//   Smartphone,
//   Wifi,
//   Car,
//   Plane,
//   Stethoscope,
//   Factory,
//   Sun,
//   Server,
//   Lightbulb,
// } from "lucide-react"
// import PublicLayout from "@/components/layout/PublicLayout"
// import Image from "next/image"

// const AboutOverview = () => {
//   return (
//     <PublicLayout>
//       <div className="min-h-screen flex flex-col justify-start bg-gradient-to-b from-gray-50 to-white">
//         {/* Hero Section */}
//         <section className="relative h-[50vh] sm:h-[50vh] md:h-[400px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
//           <Image src="/about/banner.jpg" alt="About Us" fill className="object-cover" priority quality={100} />
//           <div className="absolute inset-0 bg-primary opacity-70">
//             <motion.header
//               className="bg-primary text-primary-foreground py-4 sm:py-6 px-4 h-full flex flex-col justify-between"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="text-center py-2 flex-1 flex flex-col justify-center">
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold py-2 mb-2 sm:mb-4 sm:mt-28 mt-20">About Us</h1>
//                 <p className="text-xs sm:text-sm md:text-base max-w-2xl mx-auto px-4 sm:px-6 leading-relaxed">
//                   At Network PCB, we specialize in providing high-quality printed circuit board (PCB) solutions tailored
//                   to the needs of various industries. With a commitment to precision, innovation, and reliability, we
//                   offer cutting-edge PCB design, manufacturing, and assembly services.
//                 </p>
//               </div>

//               {/* Breadcrumb */}
//               <nav className="relative z-10 flex justify-start px-4 sm:px-6 md:px-10 pb-4" aria-label="Breadcrumb">
//                 <ol className="inline-flex items-center space-x-1 md:space-x-3 sm:ml-10 ml-16">
//                   <li className="inline-flex items-center">
//                     <a
//                       href="/"
//                       className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-gray-200"
//                     >
//                       <Home className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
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

//         <div className="py-6 px-4 sm:px-6 md:px-10 lg:px-16 sm:py-10 md:py-16">
//           {/* Our Mission Section */}
//           <motion.div
//             className="mt-4 sm:mt-8 md:mt-12"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.8 }}
//           >
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-8 text-gray-800">
//               Our Mission
//             </h2>
//             <div className="max-w-7xl mx-auto">
//               <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4 text-justify sm:text-left">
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
//             className="mt-10 sm:mt-16 md:mt-24 p-4 sm:p-8 md:p-12 rounded-lg border-t border-gray-300 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 1.0 }}
//           >
//             <div className="absolute inset-0 opacity-10">
//               <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
//               <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
//               <div className="grid grid-cols-10 grid-rows-10 h-full w-full">
//                 {Array.from({ length: 100 }).map((_, i) => (
//                   <div key={i} className="border-[0.5px] border-gray-200/20"></div>
//                 ))}
//               </div>
//             </div>
//             <h2 className="text-xl sm:text-2xl md:text-4xl font-bold text-center mb-6 sm:mb-8 text-gray-800">
//               Industries We Serve
//             </h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
//               {industries.map((industry, index) => (
//                 <IndustryCard
//                   key={index}
//                   title={industry.title}
//                   description={industry.description}
//                   icon={industry.icon}
//                 />
//               ))}
//             </div>
//           </motion.div>

//           {/* Our Journey & Our Partners */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 md:gap-16 mt-10 mx-4 sm:mx-6 md:mx-10 border-t border-gray-300 pt-8">
//             <InfoCard
//               title="Our Journey"
//               description="Our journey began in 1994 in San Jose, California, when our team set out to become a trusted
// name in printed circuit board solutions."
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
//     className="text-center p-4 sm:p-6 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 mt-6 sm:mt-10 md:mt-16 bg-gradient-to-br from-white to-gray-100 border border-gray-200"
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5, delay }}
//   >
//     <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 sm:mb-4 md:mb-6">{title}</h2>
//     <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-4 sm:mb-6">{description}</p>
//     {showLink && link && (
//       <Link
//         href={link}
//         className="inline-block text-black font-semibold hover:text-black underline text-sm sm:text-base md:text-lg transition-colors duration-300"
//       >
//         Learn More
//       </Link>
//     )}
//   </motion.div>
// )

// interface IndustryCardProps {
//   title: string
//   description: string
//   icon: React.ReactNode
// }

// const IndustryCard = ({ title, description, icon }: IndustryCardProps) => (
//   <motion.div
//     className="text-center p-4 sm:p-6 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-100 to-yellow-50 border border-gray-200 group relative h-[250px] sm:h-[220px] md:h-[250px] overflow-hidden"
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5 }}
//     whileHover={{ y: -5 }}
//   >
//     <div className="flex flex-col items-center justify-center h-full transition-all duration-300 group-hover:translate-y-[-40px]">
//       <div className="mb-3 sm:mb-4">
//         {React.cloneElement(icon as React.ReactElement, { className: "h-8 w-8 sm:h-10 sm:w-10 text-primary mx-auto" })}
//       </div>
//       <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 text-gray-800">{title}</h3>
//     </div>

//     <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 bg-gradient-to-t from-white to-transparent translate-y-full transition-all duration-300 group-hover:translate-y-0">
//       <p className="text-xs sm:text-sm md:text-base text-gray-600">{description}</p>
//     </div>
//   </motion.div>
// )

// const industries = [
//   {
//     title: "Electronics & Consumer Devices",
//     description:
//       "PCBs are the backbone of modern gadgets like smartphones, laptops, smart home devices, and wearables, ensuring compact design and efficient functionality.",
//     icon: <Smartphone />,
//   },
//   {
//     title: "Telecommunications",
//     description:
//       "Essential for networking and communication, PCBs are used in routers, data centers, satellites, and wireless systems, enabling high-speed data transmission.",
//     icon: <Wifi />,
//   },
//   {
//     title: "Automotive",
//     description:
//       "Modern vehicles rely on PCBs for engine control, infotainment, safety features (ADAS), electric vehicle (EV) battery management, and autonomous driving technologies.",
//     icon: <Car />,
//   },
//   {
//     title: "Aerospace & Defense",
//     description:
//       "PCBs are crucial in avionics, radar, military-grade electronics, space applications, and satellite communication, requiring high reliability and durability.",
//     icon: <Plane />,
//   },
//   {
//     title: "Medical & Healthcare",
//     description:
//       "Used in diagnostic imaging (MRI, X-ray), wearable health devices, patient monitoring systems, and medical lab equipment for precision and reliability.",
//     icon: <Stethoscope />,
//   },
//   {
//     title: "Industrial & Automation",
//     description:
//       "PCBs play a vital role in industrial control systems, robotics, smart manufacturing, and IoT devices, enhancing efficiency and automation in various sectors.",
//     icon: <Factory />,
//   },
//   {
//     title: "Renewable Energy",
//     description:
//       "Found in solar inverters, wind turbines, and energy storage solutions, PCBs support sustainable energy production and grid management.",
//     icon: <Sun />,
//   },
//   {
//     title: "Computing & Data Processing",
//     description:
//       "Integral to high-performance computing, AI hardware, cloud storage, and server infrastructure, ensuring seamless data processing.",
//     icon: <Server />,
//   },
//   {
//     title: "LED & Lighting Systems",
//     description:
//       "PCBs are used in LED displays, automotive lighting, smart lighting solutions, and industrial lighting, improving energy efficiency and durability.",
//     icon: <Lightbulb />,
//   },
// ]

// export default AboutOverview

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
} from "lucide-react";
import PublicLayout from "@/components/layout/PublicLayout";
import Image from "next/image";

const AboutOverview = () => {
  return (
    <PublicLayout>
      <div className="min-h-screen flex flex-col justify-start bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section */}
        <section className="relative h-[350px] md:h-[450px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          {/* Background Image */}
          <Image
            src="/about/banner.jpg"
            alt="PCB Manufacturing"
            fill
            className="object-cover"
            priority
            quality={100}
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-primary opacity-70" />

          {/* Content */}
          <motion.header
            className="container relative z-10 text-primary-foreground px-4 py-4 md:py-8"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col items-center justify-center text-center px-4 md:px-6">
              <h1 className="text-2xl md:text-4xl font-bold mt-20 md:mt-20 mb-2">
                About Us
              </h1>
              <p className="text-sm sm:text-base md:text-lg max-w-3xl text-center md:mt-4 leading-relaxed">
                At Network PCB, we specialize in providing high-quality printed
                circuit board (PCB) solutions tailored to the needs of various
                industries. With a commitment to precision, innovation, and
                reliability, we offer cutting-edge PCB design, manufacturing,
                and assembly services.
              </p>
            </div>
          </motion.header>
        </section>

        {/* BREADCRUMB - OUTSIDE HERO SECTION & INSIDE CONTAINER */}
      
        <nav className="w-full bg-white py-3">
          <div className="container md:px-8 text-gray-700 mt-1 md:mt-5 overflow-x-auto scrollbar-hide">
            <ol className="inline-flex items-center space-x-1 md:space-x-3 min-w-max">
              <li className="inline-flex items-center">
                <Link
                  href="/"
                  className="inline-flex items-center text-sm font-medium hover:text-primary"
                >
                  <Home className="w-4 h-4 mr-1" />
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                  <Link
                    href="/about"
                    className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                  >
                    About
                  </Link>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                  <Link
                    href="/about"
                    className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                  >
                    About Us
                  </Link>
                </div>
              </li>
            </ol>
          </div>
        </nav>

        <div className="py-6 px-4 sm:px-6 md:px-10 lg:px-16 sm:py-10 md:py-16">
          {/* Our Mission Section */}
          <motion.div
            className="mt-4 sm:mt-8 md:mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-8 text-gray-800">
              Our Mission
            </h2>
            <div className="max-w-7xl mx-auto">
              <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4 text-justify sm:text-left">
                At Network PCB, our mission is to be recognized as a leading
                global PCB manufacturing and assembly services company that
                embraces innovation, values people, and upholds the highest
                ethical standards. We are committed to delivering world-class
                products by integrating cutting-edge technologies, ensuring
                superior quality, and providing cost-effective solutions.
                Through our dedication to on-time delivery and customer
                satisfaction, we strive to be the partner of choice in the PCB
                prototype and manufacturing industry, driving sustainable and
                consistent growth.
              </p>
            </div>
          </motion.div>

          {/* Industries Section */}
          <motion.div
            className="mt-10 sm:mt-16 md:mt-24 p-4 sm:p-8 md:p-12 rounded-lg border-t border-gray-300 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
              <div className="grid grid-cols-10 grid-rows-10 h-full w-full">
                {Array.from({ length: 100 }).map((_, i) => (
                  <div
                    key={i}
                    className="border-[0.5px] border-gray-200/20"
                  ></div>
                ))}
              </div>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-4xl font-bold text-center mb-6 sm:mb-8 text-gray-800">
              Industries We Serve
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 md:gap-16 mt-10 mx-4 sm:mx-6 md:mx-10 border-t border-gray-300 pt-8">
            <InfoCard
              title="Our Journey"
              description="Our journey began in 1994 in San Jose, California, when our team set out to become a trusted
name in printed circuit board solutions."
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
  );
};

interface InfoCardProps {
  title: string;
  description: string;
  link?: string;
  delay: number;
  showLink?: boolean;
}

const InfoCard = ({
  title,
  description,
  link,
  delay,
  showLink,
}: InfoCardProps) => (
  <motion.div
    className="text-center p-4 sm:p-6 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 mt-6 sm:mt-10 md:mt-16 bg-gradient-to-br from-white to-gray-100 border border-gray-200"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
  >
    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 sm:mb-4 md:mb-6">
      {title}
    </h2>
    <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-4 sm:mb-6">
      {description}
    </p>
    {showLink && link && (
      <Link
        href={link}
        className="inline-block text-black font-semibold hover:text-black underline text-sm sm:text-base md:text-lg transition-colors duration-300"
      >
        Learn More
      </Link>
    )}
  </motion.div>
);

interface IndustryCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const IndustryCard = ({ title, description, icon }: IndustryCardProps) => (
  <motion.div
    className="text-center p-4 sm:p-5 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-100 to-yellow-50 border border-gray-200 group relative h-[280px] sm:h-[300px] md:h-[320px] lg:h-[280px] overflow-hidden"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    whileHover={{ y: -2 }}
  >
    <div className="flex flex-col items-center justify-start h-full pt-4 sm:pt-6 md:pt-8 transition-all duration-300 group-hover:translate-y-[-20px] sm:group-hover:translate-y-[-25px] md:group-hover:translate-y-[-30px]">
      <div className="mb-3 sm:mb-4 flex-shrink-0">
        {React.cloneElement(icon as React.ReactElement, {
          className:
            "h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-primary mx-auto",
        })}
      </div>
      <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold mb-2 text-gray-800 leading-tight px-2">
        {title}
      </h3>
    </div>

    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 md:p-6 bg-gradient-to-t from-white via-white/95 to-transparent translate-y-full transition-all duration-300 group-hover:translate-y-0">
      <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  </motion.div>
);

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
];

export default AboutOverview;
