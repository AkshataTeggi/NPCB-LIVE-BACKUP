import { useEffect, useState } from 'react'
import { Button } from "@/components/ui/button"
import { CircuitBoard, Cog, Shield, ArrowRight, Zap } from 'lucide-react'
import { motion, useAnimation } from 'framer-motion'
import backgroundImage from '@/public/background-image.svg' // Replace with your actual background image path

export default function Component() {
  const controls = useAnimation()
  const [isHovered, setIsHovered] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start("visible")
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
  }, [controls])
  
 
  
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
    <section id="services-section" className="py-16 lg:py-16 bg-gradient-to-br from-gray-50 to-white shadow-xl">
    <div className="container grid items-center gap-6 px-4 md:px-6 lg:gap-10">
        
            <motion.div
                variants={itemVariants}
                className="  rounded-lg shadow-lg overflow-hidden w-full" // Added w-full here
            >
                <div className="flex flex-col md:flex-row shadow-lg">
                    <div className="md:w-2/3 bg-primary p-8 text-white relative overflow-hidden">
                        <h3 className="text-2xl font-bold mb-4">Ready to Innovate?</h3>
                        <p className="mb-6">Let&apos;s collaborate on your next PCB project. Get a personalized quote tailored to your specific needs and start your innovation journey today.</p>
                        <svg className="absolute bottom-0 right-0 w-32 h-32 opacity-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M7 8.5H10" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M14 8.5H17" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M7 15.5H17" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <div className="md:w-1/2 p-8">
                    <motion.div
          variants={itemVariants}
          className=" rounded-lg   overflow-hidden w-full"
        >
          
            <div className="   "> {/* Add background color */}
             
              <motion.div
                className="relative"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
              >
                <p className="text-sm text-gray-500 mt-4 mb-4 text-center">
                
                </p>
                <p className="text-center text-sm text-gray-600 mb-2">
                Get your quote within 24 hours. Request a quote to get custom pricing. Please take a moment to fill in the form.
                </p> {/* Added text */}
                <Button 
                  className="w-full bg-primary text-white hover:bg-primary/90 px-6 py-3 rounded-full text-md font-semibold transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10">Request a Quote</span>
                </Button>
                {/* ... (hover animation elements remain the same) ... */}
              </motion.div>
            </div> 
          
        </motion.div>
      </div></div></motion.div></div>
    </section>                   
         
      
  
  )
}
 