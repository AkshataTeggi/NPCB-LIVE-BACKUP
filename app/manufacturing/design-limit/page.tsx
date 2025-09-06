"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Mountain,
  Facebook,
  Twitter,
  Linkedin,
  ChevronRight,
  Home,
} from "lucide-react";
import { motion } from "framer-motion";
import PublicLayout from "@/components/layout/PublicLayout";

export default function Component() {
  const designLimits = [
    {
      image: "/limits/MinimumTraceWidth-min-1.jpg?height=100&width=100",
      specification: "Minimum Trace Width",
      standard: '0.005"',
      intermediate: '0.003"',
      significant: '0.002"',
    },
    {
      image:
        "/limits/MinimumOuterLayerViaPadSize-min-2.jpg?height=100&width=100",
      specification: "Outer Layer Via Pad Size",
      standard: "Class 3: 2 Mil, and capable up to landless via",
      intermediate: '0.005"',
      significant: '0.003"',
    },
    {
      image: "/limits/MinimumTraceWidth-min-3.jpg?height=100&width=100",
      specification: "Line to Line Spacing",
      standard: '0.005" / 0.005"',
      intermediate: '0.003" / 0.003"',
      significant: '0.002" / 0.002"',
    },
    {
      image:
        "/limits/MinimumOuterLayerViaPadSize-min-2.jpg?height=100&width=100",
      specification: "Minimum Through Hole Drilled",
      standard: '0.008"',
      intermediate: '0.006"',
      significant: '0.004"',
    },
    {
      image: "/limits/MinimumBuriedViaSpec-min.jpg?height=100&width=100",
      specification: "Minimum Buried Via Drilled",
      standard: '0.008"',
      intermediate: '0.006"',
      significant: '0.004"',
    },
    {
      image: "/limits/MinimumBuriedViaSpec-min-1.jpg?height=100&width=100",
      specification: "Minimum Blind Via Drilled",
      standard: '0.008"',
      intermediate: '0.006"',
      significant: '0.004"',
    },
    {
      image: "/limits/MinimumThroughHoleViaSpec-min.jpg?height=100&width=100",
      specification: "Blind Via Aspect Ratio",
      standard: "8:1 Aspect Ratio",
      intermediate: "1:1",
      significant: "1:1",
    },
    {
      image: "/limits/MaximumPCBThickness-min.jpg?height=100&width=100",
      specification: "Maximum PCB Thickness",
      standard: "300 mil",
      intermediate: '0.008-0.125"',
      significant: '0.002"-0.4"',
    },
    {
      image: "/limits/MaximumNumberofLayers-min.jpg?height=100&width=100",
      specification: "Number of Layers",
      standard: "12 Layers",
      intermediate: "22 layers",
      significant: "40 layers",
    },
    {
      image:
        "/limits/ControlledImpedanceTolerance-min.jpg?height=100&width=100",
      specification: "Controlled Impedance Tolerance",
      standard: "+- 5% or Under Tolerance",
      intermediate: "-0.05",
      significant: "-0.025",
    },
    {
      image: "/limits/MaximumBoardSize-min.jpg?height=100&width=100",
      specification: "Maximum Board Size",
      standard: '19.5" X 22.5"',
      intermediate: '20.5 X 24.5"',
      significant: '20.5 X 26"',
    },
    {
      image: "/limits/CopperThickness-min.jpg?height=100&width=100",
      specification: "Copper Thickness/Density",
      standard: "Able to meet customer requirements",
      intermediate: ".25-2 oz",
      significant: "5 microns-20 oz",
    },
    {
      image: "/limits/MinimumDrilltoConductor-min.jpg?height=100&width=100",
      specification: "Minimum Drill-to-Conductor",
      standard: "6 Mil (edge of hole to track)",
      intermediate: '0.005"',
      significant: '0.003"',
    },
    {
      image: "/limits/PCBEdgetoConductor-min.jpg?height=100&width=100",
      specification: "PCB Edge to Conductor",
      standard: '0.010"',
      intermediate: '0.005"',
      significant: '0.002"',
    },
    {
      image: "/limits/BowandTwist-min.jpg?height=100&width=100",
      specification: "Warp (Bow and Twist)",
      standard: "Exceeds IPC-TM-650",
      intermediate: "exceeds IPC Spec",
      significant: "exceeds IPC Spec",
    },
    {
      image: "/limits/SolderMaskDAMClearance-min.jpg?height=100&width=100",
      specification: "Solder Mask DAM",
      standard: '0.010"',
      intermediate: '0.005"',
      significant: '0.002"',
    },
  ];
  const targetRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight - windowHeight;
      const newProgress = scrollPosition / fullHeight;
      setProgress(newProgress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <PublicLayout>
      <div className="min-h-screen mt-16 ">
        {/* Hero Section with Breadcrumb */}
        <section className="relative h-[300px] md:h-[500px] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
          {/* Background Image */}
          <Image
            src="/manufacturing/design-limits.jpeg"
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
              <h1 className="text-2xl md:text-5xl font-bold mt-10 md:mt-20 mb-2">
                Design Limits
              </h1>
              <p className="text-sm sm:text-base md:text-xl max-w-3xl text-center md:mt-4 leading-relaxed">
                Understanding PCB manufacturing design limits is crucial for
                creating reliable and manufacturable circuit boards. These
                specifications define the technical boundaries and capabilities
                of our manufacturing process.
              </p>
            </div>
          </motion.header>
        </section>

        {/* BREADCRUMB - OUTSIDE HERO SECTION & INSIDE CONTAINER */}
    <nav className="w-full bg-white py-3">
          <div className="container md:px-8 text-gray-700 mt-1 md:mt-5">
            <ol className="flex items-center space-x-1 md:space-x-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
              <li className="flex items-center shrink-0">
                <a
                  href="/"
                  className="inline-flex items-center text-sm font-medium hover:text-primary"
                >
                  <Home className="w-4 h-4 mr-1" />
                  Home
                </a>
              </li>
              <li className="flex items-center shrink-0">
                <ChevronRight className="w-4 h-4 text-gray-500 mx-1" />
                <a
                  href="/manufacturing"
                  className="text-sm font-medium hover:text-primary"
                >
                  Manufacturing
                </a>
              </li>
              <li className="flex items-center shrink-0">
                <ChevronRight className="w-4 h-4 text-gray-500 mx-1" />
                <a
                  href="/manufacturing/design-limit"
                  className="text-sm font-medium hover:text-primary"
                >
                  Design Limits
                </a>
              </li>
            </ol>
          </div>
        </nav>

        <section className="py-12" id="designLimits">
          <div className="container mx-auto px-2">
            <div className="text-sm md:text-lg text-justify p-3 -mt-10">
              <p>
                All Printed Circuit Boards are produced in accordance with
                applicable certifications, standards, and tailored to meet
                specific customer requirements. We also offer the capability to
                deliver a wide range of board types, including those with tight
                tolerances and unique specifications. For specialized needs or
                custom requests, our team is ready to collaborate—let’s discuss
                how we can support your project.
              </p>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-1/5">
                      Descriptional Images
                    </TableHead>
                    <TableHead className="w-1/5">Specification</TableHead>
                    <TableHead className="w-1/5">Standard Design</TableHead>
                    <TableHead className="w-1/5">Intermediate Design</TableHead>
                    <TableHead className="w-1/5">Significant Design</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {designLimits.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Image
                          src={item.image}
                          alt={`Design limit ${index + 1}`}
                          width={100}
                          height={100}
                          className="object-cover"
                        />
                      </TableCell>
                      <TableCell>{item.specification}</TableCell>
                      <TableCell>{item.standard}</TableCell>
                      <TableCell>{item.intermediate}</TableCell>
                      <TableCell>{item.significant}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
