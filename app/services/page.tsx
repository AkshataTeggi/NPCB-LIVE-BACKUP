"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  TruckIcon,
  CircuitBoardIcon,
  CpuIcon,
  FactoryIcon,
  ChevronRight,
  Home,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";

const services = [
  {
    icon: <TruckIcon className="h-6 w-6 sm:h-8 sm:w-8" />,
    title: "Quick Turn PCBs",
    description:
      "Integrated one-stop solution for PCB manufacturing from 01 to 36 layers. Accelerated production times to speed up market entry.",
    image: "/services/quick-turn-pcb.jpeg",
    href: "/services/quick-turn-pcbs",
    featured: true,
  },
  {
    icon: <FactoryIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
    title: "High Volume Production",
    description:
      "Turnkey electronic PCB manufacturing and assembly services with complete Supply Chain Management.",
    image: "/services/high-volume-production.jpeg",
    href: "../services/high-volume-production",
  },
  {
    icon: <CircuitBoardIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
    title: "Multilayer PCBs",
    description:
      "Capacity to manufacture up to 36 layer PCBs from prototypes to mass production.",
    image: "/services/multilayer-pcb.jpeg",
    href: "../services/multilayer-pcbs",
  },
  {
    icon: <CpuIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
    title: "PCB Assembly",
    description:
      "'One Stop Solution' for PCB fabrication and assembly services.",
    image: "/services/pcbassembly.jpg",
    href: "../services/pcb-assembly",
  },
];

const whyChooseUs = [
  {
    icon: <CheckCircle2 className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />,
    title: "Quality Assurance",
    description:
      "ISO 9001:2015 certified with rigorous quality control processes.",
  },
  {
    icon: <Clock className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />,
    title: "Fast Turnaround",
    description:
      "Industry-leading production times without compromising quality.",
  },
  {
    icon: <Award className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />,
    title: "Expert Team",
    description:
      "Highly skilled engineers and technicians with years of experience.",
  },
  {
    icon: <Zap className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />,
    title: "Cutting-Edge Technology",
    description:
      "State-of-the-art equipment for precise and efficient manufacturing.",
  },
];

export default function Component() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-16 sm:pt-20">
        {/* Hero Section with Breadcrumb */}

        <section className="relative h-[300px] md:h-[450px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          {/* Background Image */}
          <Image
            src="/services/servicess-home.jpg"
            alt="PCB Manufacturing"
            fill
            className="object-cover"
            priority
            quality={100}
          />

          {/* Overlay */}
           <div className="absolute inset-0 bg-black bg-opacity-70" />

          {/* Content */}
          <motion.header
            className="container relative z-10 text-primary-foreground px-4 py-4 md:py-8"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col items-center justify-center text-center px-4 md:px-6">
              <h1 className="text-2xl md:text-5xl font-bold mt-10 md:mt-10 mb-2">
                Our Services
              </h1>
              <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed mt-2">
                We collaborate with industry leaders to deliver cutting-edge PCB
                solutions and drive innovation in electronics manufacturing.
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
                    href="/services"
                    className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                  >
                    services
                  </a>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                  <a
                    href="/services"
                    className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                  >
                    Our Services
                  </a>
                </div>
              </li>
            </ol>
          </div>
        </nav>

        {/* Service Offerings Introduction */}
        <section className="container mx-auto px-4 pt-8 sm:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
              Comprehensive PCB Solutions
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-3xl mx-auto">
              Equipped with cutting-edge facilities and a highly skilled team,
              we provide top-tier PCB assembly and production solutions
              customized to your exact requirements. Whether it’s a prototype or
              high-volume order, we guarantee precision, reliability, and
              on-time delivery at every stage.
            </p>
          </motion.div>
        </section>

        <section className="container mx-auto px-4 py-4 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className={`relative overflow-hidden rounded-lg shadow-lg ${
                  service.featured
                    ? "sm:col-span-2 lg:col-span-3 h-[300px] sm:h-[350px] md:h-[400px]"
                    : "h-[250px] sm:h-[300px]"
                }`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Link href={service.href}>
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    layout="fill"
                    objectFit="cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 sm:p-6 text-white transition-all duration-300 hover:from-black/90">
                    <div className="flex items-center mb-2">
                      <div
                        className={`bg-primary p-2 sm:p-3 rounded-full mr-3 ${
                          service.featured ? "sm:p-4" : ""
                        }`}
                      >
                        {service.icon}
                      </div>
                      <h3
                        className={`font-semibold ${
                          service.featured
                            ? "text-lg sm:text-xl md:text-2xl"
                            : "text-base sm:text-lg md:text-xl"
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <p
                      className={`mb-4 opacity-80 ${
                        service.featured
                          ? "text-sm sm:text-base"
                          : "text-xs sm:text-sm"
                      }`}
                    >
                      {service.description}
                    </p>
                    <Button
                      variant="secondary"
                      className="self-start text-sm sm:text-base font-semibold text-white"
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                    </Button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="container mx-auto px-4 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {whyChooseUs.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center text-center p-6 rounded-lg shadow-md"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </div>
    </PublicLayout>
  );
}
