// app/about/page.tsx
'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const AboutOverview = () => {
  return (
    <div className="container mx-auto py-16 px-4 md:px-8">
      <h1 className="text-4xl font-semibold text-center mb-8 mt-14">About Us</h1>
      <p className="text-lg text-gray-700 text-center mb-12">
        We are passionate about delivering high-quality products and services. Learn more about our journey and the amazing partners we work with.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <motion.div
          className="text-center bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-semibold text-black mb-4">Our Journey</h2>
          <p className="text-gray-600 mb-4">
            Explore the history of our company, the challenges we've overcome, and the milestones we've reached.
          </p>
          <Link
            href="/about/our-journey"
            className="text-black font-medium hover:text-black underline"
          >
            Learn More
          </Link>
        </motion.div>
        <motion.div
          className="text-center bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-semibold text-black mb-4">Partners</h2>
          <p className="text-gray-600 mb-4">
            Discover the companies and organizations that help us deliver the best solutions to our clients.
          </p>
          <Link
            href="/about/partners"
            className="text-black font-medium hover:text-black underline"
          >
            Learn More
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default AboutOverview
