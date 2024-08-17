'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, Cpu, Shield, Target, Lightbulb,Mail, Phone, ChevronRight, Home } from 'lucide-react'
import backgroundImage from '@/public/about/banner.jpg' // Replace with your actual background image path

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const stats = [
    { icon: Award, value: '1994', label: 'Year Established' },
    { icon: Cpu, value: '99.9%', label: 'Technical Accuracy' },
    { icon: Shield, value: 'ISO 9001', label: 'Certified' }
  ]

  return (
    <div className="min-h-screen mt-[80px] bg-gradient-to-b from-white to-gray-50">
        <div className="bg-primary text-white py-12 relative overflow-hidden">
  <div className="container mx-auto px-4 relative z-10 text-center"> {/* Centered text */}
  <h2 className="text-2xl md:text-3xl  mb-2 tracking-tight">
  About us
  </h2>
  <p className="text-lg text-gray-200">
  Reach out to our dedicated team of experts</p> 
     
  </div>
  <div className="absolute inset-0 opacity-20"> {/* Reduced opacity for a softer background */}
    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
      {/* Subtler shapes */}
      <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="none" stroke="white" strokeWidth="0.3"/> 
      <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="0.3"/> 
      <path d="M20,50 Q50,30 80,50 T20,50" fill="none" stroke="white" strokeWidth="0.3"/> 
    </svg>
  </div>
</div>
              <div className="container px-4 md:px-6 mt-5">
        <nav className="flex mb-8  mt-1" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <a href="#" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary">
                <Home className="w-4 h-4 mr-2" />
                Home
              </a>
            </li>
            
            <li aria-current="page">
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
                <span className="ml-1 text-sm font-medium text-primary md:ml-2">About</span>
              </div>
            </li>
          </ol>
        </nav></div>
      <main className="container mx-auto px-4 py-6">
          {/* Main Heading */}
  <div className="text-center mb-8"> 
    <h2 className="text-4xl font-bold text-custom-black">Our Journey</h2>
  </div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none" // Background image styles
        style={{ backgroundImage: `url(${backgroundImage.src})` }}
      ></div>
        <motion.section
  initial="hidden"
  animate={isVisible ? "visible" : "hidden"}
  variants={fadeIn}
  className="prose prose-lg max-w-none"
>
    <p className="mb-4">
    Established in 1994, Network PCB has been a leading force in the PCB manufacturing industry for over three decades. 
    Strategically located in San Jose, California, we combine engineering expertise, innovation, and state-of-the-art 
    technologies to design and manufacture a diverse range of printed circuit boards.
  </p>
  <p className="mb-4">
    Our commitment to technical excellence and customer satisfaction has driven us to continuously improve our 
    processes and adopt cutting-edge technologies. We offer a flexible, time-bound, and responsive approach, 
    resulting in value-added, timely delivery of Printed Circuit Boards.
  </p>
  <p className="mb-4">
    Today, Network PCB proudly serves a wide range of industries, from aerospace and automotive to consumer 
    electronics and medical devices. Our ISO 9001:2015 certification underscores our dedication to quality, 
    ensuring that every PCB we produce meets the highest standards.
  </p>
  <p>
    As we look ahead, we remain committed to pushing the boundaries of PCB manufacturing. With a focus on 
    sustainability, innovation, and customer-centric solutions, we&apos;re excited to continue shaping the future of electronics.
  </p>
</motion.section>
        <motion.section
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          variants={fadeIn}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 flex flex-col items-center">
                <stat.icon className="w-12 h-12 text-custom-green mb-4" />
                <span className="text-3xl font-bold text-custom-black mb-2">{stat.value}</span>
                <span className="text-sm text-custom-black/70">{stat.label}</span>
              </CardContent>
            </Card>
          ))}
        </motion.section>

        <motion.section
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          variants={fadeIn}
          className="mb-16"
        >
          <div className="bg-primary text-white p-8 rounded-lg shadow-lg">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0 md:mr-8">
                <Target className="w-16 h-16 mb-4" />
                <h2 className="text-2xl font-bold mb-2">Our Vision</h2>
                <p className="max-w-md">
                  To be the global leader in PCB manufacturing, driving innovation and setting industry standards for quality and reliability.
                </p>
              </div>
              <div>
                <Lightbulb className="w-16 h-16 mb-4" />
                <h2 className="text-2xl font-bold mb-2">Our Mission</h2>
                <p className="max-w-md">
                  To deliver cutting-edge PCB solutions that empower our clients to create groundbreaking technologies, while maintaining the highest standards of quality and customer satisfaction.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

       
        <motion.section
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={fadeIn}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16"
    >
      {/* Contact Us Section */}
      <div className="bg-white p-8 rounded-lg  ">
        <div className="flex items-center mb-4">
          <Mail className="w-6 h-6 mr-2 text-custom-green" />
          <h3 className="text-xl font-bold text-custom-black">Contact Us</h3>
        </div>
        <p className="mb-4">
          Have a question or need assistance? Our dedicated team is here to help.
        </p>
        <Button className="bg-primary text-white hover:bg-primary/90">
          Get in Touch
        </Button>
      </div>

      {/* Request for Quotation Section */}
      <div className="bg-white p-8 rounded-lg  ">
        <div className="flex items-center mb-4">
          <Phone className="w-6 h-6 mr-2 text-custom-green" />
          <h3 className="text-xl font-bold text-custom-black">Request for Quotation</h3>
        </div>
        <p className="mb-4">
          Ready to get started? Request a quote for your PCB manufacturing needs.
        </p>
        <Button className=" bg-primary  hover:bg-primary/90">
          Request a Quote
        </Button>
      </div>
    </motion.section>
      </main>
    </div>
  )
}