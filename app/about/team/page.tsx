'use client'

import { useRef, useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Cpu, Shield, Target, Lightbulb, Mail, Phone, ChevronRight, Home, Calendar, Users, Globe, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import PublicLayout from '@/components/layout/PublicLayout'

export default function Component() {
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

  const teamMembers = [
    { name: "Kevin Le", role: "Director of Operations", profile:'/team/kevin.jpg', shape: "hex" },
    { name: "Kris Le", role: "Sales & Marketing", profile:'/team/kris.png', shape: "hex" },
    { name: "Dan Tran", role: "Quality Controller", profile:'/team/dan.jpg', shape: "hex" },
    { name: "Charlie Nguyen", role: "Production Manager", profile:'/team/charlie.jpg', shape: "hex" },
    { name: "Kaylee Tran", role: "Sales & Marketing", profile:'/team/kaylee.jpg', shape: "hex" },
    { name: "Tri Vo", role: "Document Controller", profile:'/team/tri.jpg', shape: "hex" },
    { name: "Lan Do", role: "Finance Controller", profile:'/team/lan.jpg', shape: "hex" },
    { name: "Ed LaQuay", role: "Sales Manager", profile:'/team/ed.jpg', shape: "hex" },
  ]

  const containerRef = useRef(null)

  useEffect(() => {
    const container: any = containerRef.current
    let scrollPosition = 0
    let scrollDirection = 1

    const autoScroll = () => {
      if (container) {
        scrollPosition += scrollDirection
        container.scrollLeft = scrollPosition

        if (scrollPosition >= container.scrollWidth - container.clientWidth || scrollPosition <= 0) {
          scrollDirection *= -1
        }
      }
    }

    const intervalId = setInterval(autoScroll, 50)

    return () => clearInterval(intervalId)
  }, [])

  return (<PublicLayout>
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
            Our Team
          </h1>
          <p className="text-sm md:text-md max-w-md mx-auto">
            Explore our cutting-edge PCB products for various applications in electronics manufacturing
          </p>
        </div>
 
     
      {/* Breadcrumb */}
      <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb">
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
              <a href="/about" className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2">About</a>
            </div>
          </li>
           <li aria-current="page">
            <div className="flex items-center">
              <ChevronRight className="w-4 h-4 text-white" />
              <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">Team</span>
            </div>
          </li>  
        </ol>
      </nav>     </motion.header>
      </div>
    </section>

    <div className="container mx-auto py-16 px-4 md:px-6">
      <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center max-w-4xl mx-auto px-4"
        >
         
        </motion.div>
        <p className="max-w-[900px] text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-center mx-auto mb-16">
          Meet the driving force behind our success. Our team of seasoned professionals brings a wealth of experience and an unwavering passion to every project. We&apos;re committed to exceeding your expectations and delivering exceptional results that empower your business to thrive.
        </p>
        <div 
          ref={containerRef}
          className="flex space-x-8 overflow-x-scroll scrollbar-hide pb-12 pt-6 px-6 relative"
          style={{ scrollBehavior: 'smooth' }}
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className={`flex-none ${index % 2 === 0 ? 'mt-16' : 'mb-16'}`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-64 flex flex-col items-center">
                <div 
                  className={`w-48 h-48 relative group mb-4
                    ${member.shape === 'circle' 
                      ? 'rounded-full' 
                      : 'clip-path-hexagon'
                    }`}
                >
                  <img
                    alt={`${member.name}'s photo`}
                    className="object-cover w-full h-full"
                    height={300}
                    src={`${member.profile}?height=300&width=300`}
                    style={{
                      aspectRatio: "1/1",
                      objectFit: "cover",
                    }}
                    width={300}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br from-primary/80 to-secondary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                    ${member.shape === 'circle' 
                      ? 'rounded-full' 
                      : 'clip-path-hexagon'
                    }`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-sm font-medium text-center px-2">Click to learn more</p>
                  </div>
                </div>
                <h3 className="font-bold text-lg text-center">{member.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 text-center">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>    
      <style jsx>{`
        .clip-path-hexagon {
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div></PublicLayout>
  )
}