'use client'

import { motion } from "framer-motion"
import { ChevronRight, Home, CheckCircle, Search, Zap, Ruler, Activity } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Image from "next/image"
import PublicLayout from "@/components/layout/PublicLayout"

const qualityPractices = [
  {
    title: "Design Rule Check (DRC)",
    icon: CheckCircle,
    content: "A design rule is a geometric constraint imposed on the circuit board, semiconductor device, and the integrated circuit (IC) designers to ensure their designs function properly, reliably, and can be produced with acceptable yield. We ensure that the Design rules for production are developed by our experienced process engineers based on our process capabilities to materialize the design intent. Electronic design automation is used extensively to ensure that the design rules are not violated. DRC practices are followed before any signoff on the design by way of LVS (layout versus schematic) checks, XOR checks, ERC (electrical rule check), and antenna checks."
  },
  {
    title: "Automated Optical Inspection (AOI)",
    icon: Search,
    content: "AOI will scan the inner layers to detect short or open circuits. PCBs and inner layers for multilayers undergo an automated visual inspection depending on the composition. This inspection device covers the entire PCB and examines it for: Short circuit, Restrictions, Breaks and Foreign particles."
  },
  {
    title: "Flying Probe Testing",
    icon: Zap,
    content: "The testing of circuit boards is performed after the manufacturing. The circuit boards are checked with a flying probe, or for larger series we use an adapter E-Test. The layout is analysed according to the net list (from the Gerber data) for short circuits and interruptions. We employ new generation of flying probes aimed at providing increased test speed, improved access, and greater fault coverage. We use this testing for low-volume and for prototype circuit boards. Typically the flying probe test validates the line set-up without the cost and cycle time associated with designing and building traditional bed-of-nails fixtures."
  },
  {
    title: "Verification of Manufacturing Tolerances",
    icon: Ruler,
    content: "The production of printed circuit boards is carried out according to the valid IPC guidelines and relevant standards in addition to various inhouse technical specifications, that include Pattern tolerances, vias & drills, Cu thickness in vias, Impedance Control, etc."
  },
  {
    title: "Impedance Control",
    icon: Activity,
    content: "Printed Circuit Boards with controlled impedance require a very high degree of accuracy in order to function appropriately. We work with the PCB designers with their definition of trace impedance and tolerance requirements, to ensure that the specifications are materialized. We source our materials from reputed manufacturers to ensure that our customers receive only the highest-quality printed circuit boards that meet all impedance specifications."
  }
]

export default function Component() {
  return (<PublicLayout>
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
      <Image
        src="/about/banner.jpg"
        alt="PCB Manufacturing"
        layout="fill"
        objectFit="cover"
        quality={100}
      />
        <div className="absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2">
              <h1 className="text-xl md:text-3xl font-bold py-2">
                Quality Practices
              </h1>
              <p className="text-sm md:text-md max-w-md mx-auto">
                Ensuring excellence in every PCB we manufacture
              </p>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <a
                    href="/"
                    className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Home
                  </a>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <a
                      href="/about"
                      className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                    >
                      About
                    </a>
                  </div>
                </li>
                <li aria-current="page">
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">
                      Quality Practices
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <p className="text-lg text-muted-foreground">
            We operate to the ISO9001:2015 accredited quality management system. Our quality system ensures we adhere to processes and procedures commensurate with providing a quality of service demanded by our customers. At Network PCB, we specialize in developing high-quality PCBs serving various industries segments. Our PCB manufacturing process is built upon advanced technology equipment and automated processes to ensure quality & reliability.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">Our Quality Practices</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {qualityPractices.map((practice, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>
                      <div className="flex items-center">
                        <practice.icon className="w-6 h-6 mr-2 text-primary" />
                        <span>{practice.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">{practice.content}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div></PublicLayout>
  )
}