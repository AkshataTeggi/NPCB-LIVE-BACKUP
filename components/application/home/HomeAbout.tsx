

"use client"

import { useEffect, useRef } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import { Award, CircuitBoard, Globe, HeartHandshake, Truck, Zap } from "lucide-react"

export default function AboutUsPage() {
  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [controls, isInView])

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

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

  const stats = [
    { value: "3+",icon: <Award className="w-6 h-6 mb-2 mx-auto text-primary/70" />, label: "decades of Experience" },
    { value: "100%", icon: <HeartHandshake className="w-6 h-6 mb-2 mx-auto text-primary/70" />,label: "Customer Satisfaction" },
    { value: "99.9%",icon: <Truck className="w-6 h-6 mb-2 mx-auto text-primary/70" />, label: "On-Time Delivery" },
    { value: "24/7",icon: <Globe className="w-6 h-6 mb-2 mx-auto text-primary/70" />, label: "Tech Support" },
  ]

  return (
    <section ref={ref} className="py-4 sm:py-6 md:py-16 overflow-hidden">
      <div className="mx-auto px-4">
        <motion.div initial="hidden" animate={controls} variants={containerVariants} className="relative">
          {/* PCB-inspired background */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <pattern id="circuit-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M 0 50 L 100 50 M 50 0 L 50 100" stroke="currentColor" strokeWidth="2" fill="none" />
                <circle cx="50" cy="50" r="8" fill="currentColor" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
            </svg>
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-6 sm:gap-12 max-w-5xl mx-auto">
            {/* Text content */}
            <motion.div variants={itemVariants} className="text-center">
              <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-4 sm:mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
                Pioneering PCB Excellence
              </h2>
              <p className="text-black mb-3 sm:mb-4 max-w-4xl mx-auto text-xs sm:text-sm leading-relaxed">
                At Network PCB, we&apos;re not just manufacturers; we&apos;re innovators in the world of printed circuit
                boards. With over two decades of experience, we&apos;ve been pushing the boundaries of what&apos;s
                possible in PCB technology, delivering cutting-edge solutions to industries worldwide.
              </p>
              <p className="text-black mb-6 sm:mb-8 max-w-4xl mx-auto text-xs sm:text-sm leading-relaxed">
                Our state-of-the-art facilities and expert team of engineers ensure that we deliver high-quality,
                reliable PCBs for a wide range of applications, from consumer electronics to aerospace technology. We
                pride ourselves on our commitment to quality, innovation, and customer satisfaction.
              </p>
            </motion.div>

            {/* Stats and visual element */}
            <motion.div variants={itemVariants} className="w-full">
              <div className="relative">
                {/* Animated circuit board icon */}
                <motion.div
                  className="absolute -top-8 -left-8 sm:-top-12 sm:-left-12 text-primary opacity-20"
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
                  <CircuitBoard size={80} className="sm:w-[120px] sm:h-[120px]" />
                </motion.div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-4 sm:gap-6 backdrop-blur-sm p-4 sm:p-8 rounded-lg shadow-lg">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      {stat.icon}
                      <div className="text-xl sm:text-2xl md:text-3xl font-bold text-primary mb-1 sm:mb-2">
                        {stat.value}
                      </div>
                      <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

