'use client'

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { CircuitBoard, Cog, Shield, ArrowRight } from 'lucide-react';
import { motion, useAnimation } from 'framer-motion';
import Link from 'next/link';

export default function HomeAboutComponent() {
  const controls = useAnimation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start("visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.querySelector('#welcome-section');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, [controls]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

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
  };

  const features = [
    { title: "Advanced Technology", icon: CircuitBoard },
    { title: "Quality Assurance", icon: Shield },
    { title: "Custom Solutions", icon: Cog }
  ];

  return (
    <section id="welcome-section" className="py-16 md:py-24 lg:py-16 bg-gray-50 text-gray-800 relative overflow-hidden shadow-sm">
      {/* PCB Infographics */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="pcb-grid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(0,128,0,0.1)" strokeWidth="1"/>
          </pattern>
          <pattern id="pcb-circles" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="50" cy="50" r="2" fill="rgba(0,128,0,0.2)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pcb-grid)" />
        <rect width="100%" height="100%" fill="url(#pcb-circles)" />
        <path d="M 0 50 Q 25 0, 50 50 T 100 50" stroke="rgba(0,128,0,0.2)" strokeWidth="2" fill="none" />
        <path d="M 0 70 H 100 M 20 0 V 100 M 80 0 V 100" stroke="rgba(0,128,0,0.1)" strokeWidth="1" fill="none" />
      </svg>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="flex flex-col md:flex-row items-center justify-center gap-12"
        >
          {/* Title, Subtitle, and Button on the Same Row */}
          <motion.div variants={itemVariants} className="md:w-1/2">
            <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0 md:mr-4 text-center md:text-left"> {/* Added text-center for smaller screens and text-left for larger screens */}
  <h2 className="text-3xl md:text-4xl  mb-2 tracking-tight">
   Innovative PCB Solutions
  </h2>
  <p className="text-sm text-gray-600">
  From design to delivery, we leverage cutting-edge technology and expert craftsmanship to meet diverse PCB needs across various industries. Our commitment to quality and customer satisfaction ensures that every PCB we produce exceeds expectations..
  </p> <p className="text-sm text-gray-600 mt-2">
  At Network PCB, we&apos;re more than just a manufacturer. We&apos;re your partners in innovation, combining engineering expertise with cutting-edge technology to deliver high-quality PCB solutions that exceed expectations.
  </p>
</div>
            </div>
          </motion.div>

          {/* Feature Icons */}
          <motion.div variants={itemVariants} className="md:w-1/2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white p-4 rounded-full inline-block mb-2 shadow-sm">
                    <feature.icon className="h-6 w-6 text-custom-green" /> {/* Replace 'text-custom-green' with your actual color class */}
                  </div>
                  <h3 className="text-sm font-medium">{feature.title}</h3>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}