'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from 'next/link'
import Image from 'next/image'
import { MenuIcon, ChevronDownIcon, FacebookIcon, TwitterIcon, LinkedinIcon, InstagramIcon, ChevronLeftIcon, ChevronRightIcon, CircuitBoard, Cog, Shield, Clock, Cpu, Microscope, Truck, Zap, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import HomeAboutComponent from '@/components/application/home/HomeAbout'
import HomeServiceComponent from '@/components/application/home/HomeService'
import CallQuotationComponent from '@/components/application/home/CallQuotation'
 
export default function Component() {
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

  const services = [
    { icon: Cpu, title: "PCB Design", description: "Expert PCB design services tailored to your specific requirements." },
    { icon: Zap, title: "Prototype Manufacturing", description: "Rapid prototyping to bring your ideas to life quickly." },
    { icon: Microscope, title: "Quality Testing", description: "Rigorous quality control and testing procedures." },
    { icon: Truck, title: "Mass Production", description: "Efficient mass production capabilities for large-scale orders." },
    { icon: Clock, title: "Quick Turnaround", description: "Fast turnaround times to meet your project deadlines." },
    { icon: Shield, title: "Compliance & Certification", description: "Ensuring all PCBs meet industry standards and certifications." },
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

  return (
    <div className="flex flex-col min-h-screen bg-custom-black text-white">
      <header className={`sticky top-0 z-50 w-full border-b border-custom-green bg-white shadow-md transition-all duration-200 ${isScrolled ? 'h-20' : 'h-24'}`}>
        <div className=" mx-auto px-4 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2" prefetch={false}>
            <Image
              src="https://networkpcb.com/images/Networkpcb_blacklogo.png"
              alt="Network PCB Logo"
              width={160}
              height={40}
              className="h-20 w-auto"
            />
          </Link>
          <nav className="hidden lg:flex space-x-1">
            {navItems.map((item) => (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center text-custom-black hover:text-white hover:bg-custom-green">
                    {item.name}
                    <ChevronDownIcon className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white border-custom-green">
                  <DropdownMenuItem className="text-custom-black hover:text-white hover:bg-custom-green">
                    <Link href={item.href} className="w-full" prefetch={false}>
                      {item.name} Overview
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-custom-black hover:text-white hover:bg-custom-green">
                    <Link href={`${item.href}/details`} className="w-full" prefetch={false}>
                      {item.name} Details
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
          </nav>
          <div className="hidden lg:flex items-center space-x-4">
            <Button variant="outline" className="border-custom-green text-custom-green hover:bg-custom-green hover:text-white">Request Quote</Button>
            <Button className="bg-custom-green text-white hover:bg-custom-green/90">Login</Button>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden text-custom-black">
                <MenuIcon className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white border-custom-green">
              <nav className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <Link key={item.name} href={item.href} className="block py-2 text-lg text-custom-black hover:text-custom-green" prefetch={false}>
                    {item.name}
                  </Link>
                ))}
                <Button className="w-full border-custom-green text-custom-green hover:bg-custom-green hover:text-white" variant="outline">Request Quote</Button>
                <Button className="w-full bg-custom-green text-white hover:bg-custom-green/90">Login</Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <main className="flex-1">
        <section className="relative">
          <div className="relative h-[700px] w-full overflow-hidden">
            {heroImages.map((image, index) => (
              <div
                key={index}
                className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  layout="fill"
                  objectFit="cover"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Network PCB Manufacturing</h1>
              <p className="text-xl md:text-2xl text-white mb-8">Cutting-edge PCB solutions for your innovative designs</p>
              <Button className="bg-custom-green text-white hover:bg-custom-green/90 text-lg px-8 py-3">
                Explore Our Services
              </Button>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20"
            onClick={prevSlide}
          >
            <ChevronLeftIcon className="h-8 w-8" />
            <span className="sr-only">Previous slide</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20"
            onClick={nextSlide}
          >
            <ChevronRightIcon className="h-8 w-8" />
            <span className="sr-only">Next slide</span>
          </Button>
        </section>
        <HomeAboutComponent/>
        {/* Add more sections for About Us, Services, Products, Gallery, Guidance, and Contact Us */}
       <HomeServiceComponent/>
    
       <CallQuotationComponent/>
    
      </main>
      <footer className="bg-custom-green text-white py-6 md:py-0">
        <div className="container mx-auto px-4 flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <div className="flex items-center space-x-4">
            <Link href="#" className="text-white hover:text-custom-green" prefetch={false}>
              <FacebookIcon className="h-6 w-6" />
              <span className="sr-only">Facebook</span>
            </Link>
            <Link href="#" className="text-white hover:text-custom-green" prefetch={false}>
              <TwitterIcon className="h-6 w-6" />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="text-white hover:text-custom-green" prefetch={false}>
              <LinkedinIcon className="h-6 w-6" />
              <span className="sr-only">LinkedIn</span>
            </Link>
            <Link href="#" className="text-white hover:text-custom-green" prefetch={false}>
              <InstagramIcon className="h-6 w-6" />
              <span className="sr-only">Instagram</span>
            </Link>
          </div>
          <p className="text-center text-sm leading-loose text-white md:text-left">
            © 2024 Network PCB. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}