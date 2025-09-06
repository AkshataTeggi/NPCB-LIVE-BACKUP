

"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { CircuitBoard, Clock, Shield, Zap, ArrowRight } from "lucide-react"
import { motion, useAnimation } from "framer-motion"
import Link from "next/link"

export default function CallForQuotationSection() {
  const controls = useAnimation()
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start("visible")
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.querySelector("#quotation-section")
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [controls])

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  }

  return (
    <section id="quotation-section" className="py-8 md:py-16 lg:py-24 text-white relative overflow-hidden">
      {/* Animated circuit background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="circuit-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 0 50 L 100 50 M 50 0 L 50 100" stroke="currentColor" strokeWidth="2" fill="none" />
            <circle cx="50" cy="50" r="8" fill="currentColor" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        >
          {/* Left column: Call to Action */}
          <div className="space-y-4 md:space-y-6">
            <h2 className="text-xl md:text-2xl lg:text-4xl font-bold mb-4 md:mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
              Get Your Custom PCB Quote Today
            </h2>
            <p className="text-black mb-8 md:mb-16 max-w-4xl mx-auto text-sm md:text-base leading-relaxed">
              Ready to bring your PCB designs to life? Our expert team is here to provide you with a tailored quote that
              meets your specific requirements. Experience the Network PCB difference - where quality meets innovation.
            </p>
            <div className="flex justify-center lg:justify-start">
              <Link href="/request" passHref>
                <Button
                  className="bg-primary text-primary-foreground hover:bg-green-800 px-6 md:px-8 py-3 md:py-4 rounded-full text-sm font-semibold transition-all duration-300"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <span className="relative z-10">Request a Quote</span>
                  <ArrowRight
                    className={`ml-2 h-4 md:h-5 w-4 md:w-5 transition-transform duration-300 ${isHovered ? "translate-x-1" : ""}`}
                  />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right column: Benefits */}
          <div className="relative mt-8 lg:mt-0">
            {/* Animated CircuitBoard icon */}
            <motion.div
              className="absolute -top-12 -left-12 text-primary opacity-20 hidden lg:block"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 20,
                ease: "linear",
                repeat: Number.POSITIVE_INFINITY,
              }}
            >
              <CircuitBoard size={120} />
            </motion.div>

            {/* Benefits grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 backdrop-blur-sm p-4 md:p-8 rounded-lg shadow-xl">
              {[
                {
                  icon: Clock,
                  title: "Fast Turnaround",
                  description: "Get your PCBs quickly with our efficient production process",
                },
                {
                  icon: Shield,
                  title: "Quality Assured",
                  description: "We guarantee high-quality PCBs that meet industry standards",
                },
                {
                  icon: Zap,
                  title: "Cutting-Edge Tech",
                  description: "Access to the latest in PCB manufacturing technology",
                },
                {
                  icon: CircuitBoard,
                  title: "Custom Solutions",
                  description: "Tailored PCB solutions to fit your unique requirements",
                },
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <benefit.icon className="w-8 h-8 md:w-10 md:h-10 text-green-800 mb-2 md:mb-3" />
                  <h6 className="text-base md:text-lg font-bold text-primary mb-1 md:mb-2">{benefit.title}</h6>
                  <p className="text-xs md:text-sm text-black">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}



