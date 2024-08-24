'use client'

import { useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Cpu, Shield, Target, Lightbulb, Mail, Phone, ChevronRight, Home, Calendar, Users, Globe, ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default function AboutPage() {
  const controls = useAnimation()
  const [ref, inView] = useInView()

  useEffect(() => {
    if (inView) {
      controls.start("visible")
    }
  }, [controls, inView])

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6 } 
    }
  }

  const stats = [
    { icon: Calendar, value: '1994', label: 'Year Established' },
    { icon: Users, value: '500+', label: 'Employees Worldwide' },
    { icon: Globe, value: '50+', label: 'Countries Served' },
    { icon: Shield, value: 'ISO 9001', label: 'Certified' }
  ]

  const timeline = [
    { year: '1994', event: 'Network PCB founded in San Jose, California' },
    { year: '2000', event: 'Expanded operations to include multi-layer PCB manufacturing' },
    { year: '2008', event: 'Achieved ISO 9001:2015 certification' },
    { year: '2015', event: 'Launched advanced prototyping services' },
    { year: '2020', event: 'Implemented AI-driven quality control processes' },
    { year: '2023', event: 'Expanded global presence with new facilities in Asia and Europe' }
  ]

  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
    {/* Hero Section with Breadcrumb */}
    <section className=" relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
      <Image
        src="/about/banner.jpg"
        alt="PCB Manufacturing"
        layout="fill"
        objectFit="cover"
        quality={100}
      />
      <div className=" absolute inset-0 bg-primary opacity-70">
      <motion.header 
        className="container bg-primary text-primary-foreground py-6 px-4"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto text-center py-2">
        <h1 className="text-2xl md:text-5xl px-1 md:mx-0 mb-4 tracking-tight text-white">
       
            About us 
          </h1>
          <p className="text-sm  md:text-2xl text-white mb-8">
            Explore our cutting-edge PCB products for various applications in electronics manufacturing
          </p>
        </div>
 
     
      {/* Breadcrumb */}
      <nav className="relative z-10 flex  " aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-3">
          <li className="inline-flex items-center">
            <a href="/about" className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200">
              <Home className="w-4 h-4 mr-2" />
              Home
            </a>
          </li>
          <li>
            <div className="flex items-center">
              <ChevronRight className="w-4 h-4 text-white" />
              <a href="#" className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2">About</a>
            </div>
          </li>
          {/* <li aria-current="page">
            <div className="flex items-center">
              <ChevronRight className="w-4 h-4 text-white" />
              <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">Team</span>
            </div>
          </li> */}
        </ol>
      </nav>     </motion.header>
      </div>
    </section>

    <div className="container mx-auto py-8 px-4 md:px-6">
       

        {/* About Content */}
        <motion.section
          ref={ref}
         
          animate={controls}
          variants={fadeIn}
          className="mb-12 grid md:grid-cols-2 gap-8 items-center"
        >
          <div>
            <h2 className="text-2xl font-bold mb-4 text-primary">Our Journey to Excellence</h2>
            <p className="text-sm text-gray-700 mb-4">
              Since our inception in 1994, Network PCB has been at the forefront of PCB manufacturing innovation. 
              From our roots in San Jose to our global presence today, we&apos;ve consistently pushed the boundaries of 
              what&apos;s possible in PCB technology.
            </p>
            <p className="text-sm text-gray-700 mb-4">
              Our commitment to quality, cutting-edge solutions, and customer satisfaction has made us a trusted 
              partner for businesses worldwide, from startups to Fortune 500 companies.
            </p>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
             Our Certifications
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="hidden md:block relative h-72 rounded-lg overflow-hidden shadow-xl">
  <Image
    src="/about/banner.jpg"
    alt="PCB Manufacturing Process"
    layout="fill"
    objectFit="cover"
  />
</div>
        </motion.section>

       
        {/* Vision and Mission */}
        <motion.section
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={fadeIn}
      className="mb-12 grid md:grid-cols-2 gap-6 sm:px-4" // Responsiveness
    >
      <Card className="text-primary text-center">
        <CardContent className="p-4 sm:p-3"> 
          <Target className="w-12 h-12 mb-3 sm:w-10 sm:h-10  mx-auto" /> 
          <h2 className="text-xl font-bold mb-2 sm:text-lg">Our Vision</h2>
          <p className="text-sm sm:text-xs">
            To be the global leader in PCB manufacturing, driving innovation and
            setting industry standards for quality and reliability.
          </p>
        </CardContent>
      </Card>

      <Card className="text-primary text-center" >
        <CardContent className="p-4 sm:p-3">
          <Lightbulb className="w-12 h-12 mb-3 sm:w-10 sm:h-10 mx-auto" />
          <h2 className="text-xl font-bold mb-2 sm:text-lg">Our Mission</h2>
          <p className="text-sm sm:text-xs">
            To deliver cutting-edge PCB solutions that empower our clients to
            create groundbreaking technologies, while maintaining the highest
            standards of quality and customer satisfaction.
          </p>
        </CardContent>
      </Card>
    </motion.section>
 {/* Stats Grid */}
 <motion.section
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={fadeIn}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <CardContent className="p-4 flex flex-col items-center">
                <stat.icon className="w-10 h-10 text-primary mb-3" />
                <span className="text-2xl font-bold text-primary mb-1">{stat.value}</span>
                <span className="text-xs text-gray-600 text-center">{stat.label}</span>
              </CardContent>
            </Card>
          ))}
        </motion.section>
        {/* Contact and Quote */}
    
      </div>
    </div>
  )
}