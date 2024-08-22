'use client';
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, ChevronRight, Home } from 'lucide-react'
import GetInTouchForm from '@/components/application/contact/GetInTouchForm';
import Image from "next/image";
export default function DynamicContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', { name, email, message })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  }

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
          className="container bg-primary text-primary-foreground py-8 px-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="container mx-auto text-center py-2">
            <h1 className="text-4xl md:text-3xl font-bold py-2">
           Get in touch with us
            </h1>
            
            <p className="text-sm md:text-md max-w-md mx-auto">
            
            </p>
          </div>
          {/* Breadcrumb */}
          <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li className="inline-flex items-center">
                <a
                  href="/about"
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
                    href="#"
                    className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                  >
                  
                    Contact us
                  </a>
                </div>
              </li>
            </ol>
          </nav>{" "}
        </motion.header>
      </div>
    </section>
 

      <div className="bg-gradient-to-br from-gray-50 to-gray-100">

      <motion.div
        className="container mx-auto px-4 py-16"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Phone</h2>
                <p>Sales: (408) 943-8760</p>
                <p>Support: (408) 943-8760</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Email</h2>
                <p>info@networkpcb.com</p>
                <p>sales@networkpcb.com</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Address</h2>
                <p>1371 Old Oakland Rd</p>
                <p>San Jose, CA, 95112</p>
                <p>United States</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Business Hours</h2>
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
               
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants} className="flex justify-center"> {/* Center the form */}
          <GetInTouchForm/>
          </motion.div>
        </div>

        {/* World Map Infographic */}
        <motion.div variants={itemVariants} className="mt-16">
          <h2 className="text-2xl font-semibold mb-6 text-center">Our Global Presence</h2>
          <div className="bg-white p-8 rounded-lg shadow-md relative">
            <img
              src="/map.svg?height=250&width=70"
              alt="World Map"
              className="w-full h-auto rounded-lg"
            />
            <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary rounded-full pulse-animation" />
            <div className="absolute top-1/4 left-2/3 w-4 h-4 bg-primary rounded-full pulse-animation" />
            <div className="absolute top-2/3 left-1/2 w-4 h-4 bg-primary rounded-full pulse-animation" />
          </div>
        </motion.div>
      </motion.div>
    </div>  </div>
  )
}