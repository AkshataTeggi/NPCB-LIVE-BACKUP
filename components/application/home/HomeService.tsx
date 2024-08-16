import { ArrowRight, Layers, Cpu, Cog, Zap } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Component() {
  const services = [
    {
      icon: Layers,
      title: "Multiple Layer PCB Manufacturing",
      description: "Expertise in creating complex, multi-layer PCBs for advanced applications."
    },
    {
      icon: Cpu,
      title: "High Volume PCB Manufacturing",
      description: "Efficient production of large quantities of PCBs with consistent quality."
    },
    {
      icon: Cog,
      title: "PCB Fabrication & Assembly",
      description: "End-to-end service from PCB fabrication to complete assembly."
    },
    {
      icon: Zap,
      title: "PCB Prototype Fabrication",
      description: "Rapid prototyping services for quick iteration and testing."
    }
  ]

  return (
    <section className="w-full py-6 md:py-12 lg:py-32 bg-background relative overflow-hidden">
      {/* Background Graphics */}
      <div className="absolute inset-0 z-0">
        <motion.svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.path
            d="M0 20 Q 20 40, 40 20 T 80 20"
            stroke="#38bdf810"
            strokeWidth="0.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
          <motion.path
            d="M10 80 Q 30 60, 50 80 T 90 80"
            stroke="#38bdf810"
            strokeWidth="0.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut", delay: 0.5 }}
          />
          <motion.circle
            cx="10"
            cy="10"
            r="5"
            fill="#38bdf805"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, delay: 1 }}
          />
          <motion.rect
            x="85"
            y="75"
            width="10"
            height="10"
            fill="#38bdf805"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          />
          <motion.polygon
            points="40,5 37,10 43,10"
            fill="#38bdf805"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
          />
        </motion.svg>
      </div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-xl font-bold tracking-tighter sm:text-4xl md:text-4xl">
            PCB Manufacturing Services
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            From prototyping to mass production, we offer comprehensive PCB manufacturing solutions tailored to your needs.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="rounded-full bg-primary/10 p-3 mb-4">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/all-services"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4"
          >
            View All Services
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}