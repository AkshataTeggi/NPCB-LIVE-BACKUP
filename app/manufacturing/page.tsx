"use client"

import React from "react";
import { Home, ChevronRight } from "lucide-react"; // Import icons
import Image from "next/image"; // Import Image from Next.js
import { motion } from "framer-motion"; // Import motion from framer-motion
import PCBProcess from "@/components/manufacturing-process/PCBProcess";

export default function Component() {
  return (
    <div>
      <div className="min-h-screen mt-20 bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section with Breadcrumb */}
        <section className="relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          <Image
            src="/about/banner.jpg"
            alt="PCB Manufacturing"
            layout="fill"
            objectFit="cover"
            quality={100}
          />
          <div className="absolute inset-0 bg-primary/70">
            <motion.header
              className="container text-primary-foreground py-8 px-4"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center">
                <h1 className="text-xl md:text-3xl font-bold py-2 mt-9">Production Walkthrough</h1>
                {/* <p className="text-sm md:text-md max-w-md mx-auto">
                  We collaborate with industry leaders to deliver cutting-edge PCB
                  solutions and drive innovation in electronics manufacturing.
                </p> */}
              </div>
              {/* Breadcrumb */}
              <nav className="flex mt-14" aria-label="Breadcrumb">
                <ol className="inline-flex items-center space-x-1 md:space-x-3">
                  <li className="inline-flex items-center">
                    <a
                      href="/"
                      className="inline-flex items-center text-sm font-medium text-white hover:text-gray-200"
                    >
                      <Home className="w-4 h-4 mr-2" /> {/* Rendered properly */}
                      Home
                    </a>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <ChevronRight className="w-4 h-4 text-white" /> {/* Rendered properly */}
                      <span className="ml-1 text-sm font-medium text-white md:ml-2">
                        Production Walkthrough
                      </span>
                    </div>
                  </li>
                </ol>
              </nav>
            </motion.header>
          </div>
        </section>
        <PCBProcess />
      </div>
    </div>
  );
}
