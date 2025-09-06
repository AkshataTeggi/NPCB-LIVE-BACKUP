'use client';
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, ChevronRight, Home } from 'lucide-react'
import GetInTouchForm from '@/components/application/contact/GetInTouchForm';
import Image from "next/image";
import PublicLayout from '@/components/layout/PublicLayout';
export default function DynamicContactPage() {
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

  return (<PublicLayout>
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
    {/* Hero Section with Breadcrumb */}
      <section className="relative h-[250px] md:h-[400px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
                    {/* Background Image */}
                    <Image
                      src="/contact.jpg"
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
                        <h1 className="text-xl md:text-5xl font-bold mt-10 md:mt-20 mb-2">
                         Get in touch with us
                        </h1>
                       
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
                               href="/contact"
                              className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                            >
                              Contact
                            </a>
                          </div>
                        </li>
                        <li>
                          <div className="flex items-center">
                            <ChevronRight className="w-4 h-4 text-gray-500" />
                            <a
                               href="/contact"
                              className="ml-1 text-sm font-medium hover:text-primary md:ml-2"
                            >
                              Contact us
                            </a>
                          </div>
                        </li>
                      </ol>
                    </div>
                  </nav>
 

      <div >

      <motion.div
        className="container mx-auto px-4 py-16"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="grid md:grid-cols-2 gap-12 ">
          {/* Contact Information */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className=" p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Phone</h2>
                <p>Support: (408) 943-8760</p>
              </div>
            </div>
            <div className=" p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Email</h2>
                <p>info@networkpcb.com</p>
                <p>sales@networkpcb.com</p>
              </div>
            </div>
            <div className=" p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Address</h2>
                <p>1371 Old Oakland Rd,</p>
                <p>San Jose, CA 95112,</p>
                <p>United States</p>
              </div>
            </div>
            <div className=" p-6 rounded-lg shadow-md flex items-start space-x-4">
              <div className="bg-primary p-3 rounded-full">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Business Hours</h2>
                <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
               
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants} className="flex justify-center"> {/* Center the form */}
          <GetInTouchForm/>
          </motion.div>
     
          </div>  </motion.div> </div> </div></PublicLayout>
          
        
   
  )
}