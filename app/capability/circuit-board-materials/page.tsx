'use client'
import React, { useState } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
 
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'

 
 

import Image from "next/image";
import {
  ChevronRight,
  Home,
} from "lucide-react";
type Specification = {
  name: string;
  standard: string;
  advanced: string;
}

type Category = {
  name: string;
  description: string;
  specifications: Specification[];
}
const materials = [
    { type: "FR4/FR4 HIGH TG", partners: "ISOLA, TAIWAIN, VENTEC,", products: "IT180,185HR,370HR,VT42,VT47" },
    { type: "Special FR4", partners: "ISOLA", products: "IS410, FR408HR" },
    { type: "RF/ HIGH FREQUENCY MATERIAL", partners: "ROGER", products: "RO4003, RO4350, RO4360, RO4835" },
    { type: "PTFE/ HIGH FREQUENCY/ CERAMIC BASE", partners: "ROGER", products: "RO3003, RO3006, RO3010, RO3210, RO5880, RO6002, RO6006, RO3010, RO6035" },
    { type: "POLYIMIDE", partners: "ISOLA, ARLON", products: "G200, 85N" },
    { type: "NELCO", partners: "NELCO", products: "N4000, N4350, N5000" },
    { type: "BLACK FR4", partners: "VENTEC", products: "VT42-B" },
    { type: "MEGTRON", partners: "PANASONIC", products: "MEG6" },
    { type: "FLEX CORE", partners: "DUPOINT, APEXYL", products: "AP SERIES" },
    { type: "FLEX ADHESIVE", partners: "DUPOINT, APEXYL", products: "LF/FR SERIES" },
    { type: "FLEX COVERLAY", partners: "DUPOINT, APEXYL", products: "LF/FR SERIES" },
  ];

export default function Component() {
 

  return (
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white ">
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
            Circuit Board Materials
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
             Circuit Board Materials
                  </a>
                </div>
              </li>
            </ol>
          </nav>{" "}
        </motion.header>
      </div>
    </section>
 

      <div className="bg-gradient-to-br from-gray-50 to-gray-100">
    
    <div className="container mx-auto py-4">
    <section className="py-12" id="circuitBoardMaterials">
          <div className="container mx-auto px-4">
            
            <p className="text-sm mb-8">
              <strong>
                Material selection and integration is an essential facet of
                Printed Circuit Board fabrication. With our extensive expertise
                with standard & advanced material types and related combinations,
                we offer a cost-effective solution for almost any design
                requirement. From high signal integrity to superior dimensional
                stability, trust Network PCB to make the optimal recommendation
                for every packaging requirement.
              </strong>
            </p>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-1/3">Material Type</TableHead>
                    <TableHead className="w-1/3">Partners</TableHead>
                    <TableHead className="w-1/3">Typical Products</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {materials.map((material, index) => (
                    <TableRow key={index}>
                      <TableCell>{material.type}</TableCell>
                      <TableCell>{material.partners}</TableCell>
                      <TableCell>{material.products}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </section></div>
    </div> </div>
  )
}