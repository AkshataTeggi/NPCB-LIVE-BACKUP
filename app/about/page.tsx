"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import PublicLayout from "@/components/layout/PublicLayout"

const AboutOverview = () => {
  return (
    <PublicLayout>
      <div className="h-[600px] bg-gradient-to-r from-green-100 to-yellow-100">
        <div className="container mx-auto py-8 px-4 sm:py-10 md:py-16 md:px-8 md:mt-8 mt-20">
          <h1 className="text-3xl sm:text-4xl font-semibold text-center mb-6 sm:mb-8 md:mt-14 sm:mt-20">About Us</h1>
          <p className="text-base sm:text-lg text-gray-700 text-center mb-8 sm:mb-12 max-w-2xl mx-auto">
            We are passionate about delivering high-quality products and services. Learn more about our journey and the
            amazing partners we work with.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mt-10">
            <motion.div
              className="text-center bg-gradient-to-r from-green-50 to-yellow-100 p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-xl sm:text-2xl font-semibold text-black mb-3 sm:mb-4">Our Journey</h2>
              <p className="text-sm sm:text-base text-gray-600 mb-4">
                Explore the history of our company, the challenges we&apos;ve overcome, and the milestones we&apos;ve
                reached.
              </p>
              <Link
                href="/about/our-journey"
                className="text-black font-medium hover:text-gray-700 underline text-sm sm:text-base"
              >
                Learn More
              </Link>
            </motion.div>
            <motion.div
              className="text-center bg-gradient-to-r from-green-50 to-yellow-100 p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-xl sm:text-2xl font-semibold text-black mb-3 sm:mb-4">Partners</h2>
              <p className="text-sm sm:text-base text-gray-600 mb-4">
                Discover the companies and organizations that help us deliver the best solutions to our clients.
              </p>
              <Link
                href="/about/partners"
                className="text-black font-medium hover:text-gray-700 underline text-sm sm:text-base"
              >
                Learn More
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}

export default AboutOverview