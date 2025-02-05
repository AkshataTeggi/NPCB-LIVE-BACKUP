"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { TruckIcon, CircuitBoardIcon, CpuIcon, FactoryIcon, ZapIcon, ChevronRight, Home, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react";
import VirtualTour from "@/components/application/tour/VirtualTour";

 
export default function Component() {
 

  return (
  <div className="  mt-28 bg-gradient-to-b from-gray-50 to-white">

  <div className="relative w-full" style={{ height: 'calc(100vh - 40vh)' }}>
 

 <VirtualTour />
 </div>
 </div>
  )
}