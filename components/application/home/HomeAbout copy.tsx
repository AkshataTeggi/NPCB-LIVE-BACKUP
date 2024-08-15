
import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { CircuitBoard, Cog, Shield, Clock, Cpu, Microscope, Truck, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
export default function HomeAboutComponent() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.querySelector('#welcome-section')
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

 
  const [hoveredCard, setHoveredCard] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.querySelector('#services-section')
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

 

  const navItems = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Products', href: '#products' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Guidance', href: '#guidance' },
    { name: 'Contact Us', href: '#contact' },
  ]

  const heroImages = [
    { src: "/home/sliders/1.jpg", alt: "PCB Manufacturing Process" },
    { src: "/home/sliders/2.jpg", alt: "Advanced PCB Technology" },
    { src: "/home/sliders/3.jpg", alt: "Quality Control in PCB Production" },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    const section = document.querySelector('#services-section')
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  const services = [
    { icon: Cpu, title: "PCB Design", description: "Expert design services for your specific needs." },
    { icon: Zap, title: "Rapid Prototyping", description: "Quick turnaround for prototype manufacturing." },
    { icon: Microscope, title: "Quality Assurance", description: "Rigorous testing to ensure top-notch quality." },
  ]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <section id="welcome-section" className="py-16 md:py-24 lg:py-32 bg-gradient-to-b from-white to-custom-green/10 text-custom-black overflow-hidden">
    <div className="container mx-auto px-4">
      <motion.div
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        variants={fadeInUp}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-custom-green to-custom-black">
          Welcome to Network PCB
        </h2>
        <p className="text-xl text-custom-black/80 max-w-3xl mx-auto">
          Your trusted partner for high-quality network PCB manufacturing solutions. We combine cutting-edge technology with expert craftsmanship to deliver superior PCBs for your innovative designs.
        </p>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { title: "Advanced Technology", description: "State-of-the-art equipment and processes for precision manufacturing.", icon: CircuitBoard },
          { title: "Quality Assurance", description: "Rigorous testing and inspection to ensure the highest quality standards.", icon: Shield },
          { title: "Custom Solutions", description: "Tailored PCB designs to meet your specific project requirements.", icon: Cog }
        ].map((item, index) => (
          <motion.div
            key={item.title}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
              <CardContent className="p-6">
                <div className="mb-4 text-custom-green group-hover:scale-110 transition-transform duration-300">
                  <item.icon size={48} />
                </div>
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-custom-green transition-colors duration-300">{item.title}</h3>
                <p className="text-custom-black/80">{item.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        variants={fadeInUp}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-16 text-center"
      >
        <Button className="bg-custom-green text-white hover:bg-custom-green/90 text-lg px-8 py-3">
          Discover Our Capabilities
        </Button>
      </motion.div>
    </div>
  </section>
  )
}