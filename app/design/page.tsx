'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const steps = [
  {
    stepNo: 1,
    title: "Pre-Production",
    image: "/design/step/step-1.gif",
    points: [
      "Gerber file & associated data analysis",
      "Engineers verify specifications & run DRC checks",
      "Determine process steps & additional checks",
    ],
  },
  {
    stepNo: 2,
    title: "Photo tools Preparation",
    image: "/design/step/step-1.gif",
    points: [
      "Photographic image of PCB pattern created",
      "Conductive Pattern, Solder mask & Silkscreen types used",
    ],
  },
  {
    stepNo: 3,
    title: "Inner Layers Printing",
    image: "/design/step/step-1.gif",
    points: [
      "Image transferred to board surface using photosensitive dry-films & UV light",
      "Exposed dry film is polymerized or cured in a clean room",
    ],
  },
  {
    stepNo: 4,
    title: "Etching of Inner Layers",
    image: "/design/step/step-1.gif",
    points: [
      "Excess copper removed from the panel using etching",
      "Remaining dry film removed, leaving desired copper circuitry",
    ],
  },
  {
    stepNo: 5,
    title: "Inner Layer AOI",
    image: "/design/step/step-1.gif",
    points: [
      "Automated Optical Inspection (AOI) scans circuitry",
      "Verification against design & defect check",
    ],
  },
  {
    stepNo: 6,
    title: "Lamination Process",
    image: "/design/step/step-1.gif",
    points: [
      "Oxide layer applied to inner layers, stacked with pre-pregs & copper foil",
      "Lamination under high temperature & pressure, then cured",
    ],
  },
  {
    stepNo: 7,
    title: "Drilling Process",
    image: "/design/step/step-1.gif",
    points: [
      "Holes drilled for electrical connections between layers",
      "Conventional or laser drilling techniques used",
    ],
  },
  {
    stepNo: 8,
    title: "Copper Deposition",
    image: "/design/step/step-1.gif",
    points: [
      "Thin copper layer deposited on drilled hole walls",
      "Panel plating & thickness control for electrical continuity",
    ],
  },
  {
    stepNo: 9,
    title: "Image Transfer",
    image: "/design/step/step-1.gif",
    points: [
      "Similar to step 3, but dry film removed for later copper deposition",
    ],
  },
  {
    stepNo: 10,
    title: "Plating Process",
    image: "/design/step/step-1.gif",
    points: [
      "Additional copper plating in areas without dry film",
      "Tin layer applied to protect plated copper",
    ],
  },
  {
    stepNo: 11,
    title: "Etching Process",
    image: "/design/step/step-1.gif",
    points: [
      "Three-step etching: remove dry film, etch excess copper, remove tin layer",
      "Exposes the final circuitry",
    ],
  },
  {
    stepNo: 12,
    title: "Outer Layer AOI",
    image: "/design/step/step-1.gif",
    points: [
      "Etched panel scanned for design compliance & defect detection",
    ],
  },
  {
    stepNo: 13,
    title: "Solder mask Process",
    image: "/design/step/step-1.gif",
    points: [
      "Solder mask ink applied, UV light exposes certain areas",
      "Unexposed areas removed, remaining solder mask cured",
    ],
  },
  {
    stepNo: 14,
    title: "Surface Finishing",
    image: "/design/step/step-1.gif",
    points: [
      "Finishes applied to exposed copper for protection & solderability",
      "ENIG, HASL, Immersion Silver, etc., based on requirements",
    ],
  },
  {
    stepNo: 15,
    title: "Profiling Step",
    image: "/design/step/step-1.gif",
    points: [
      "PCB cut from production panel using router or milling machine",
    ],
  },
  {
    stepNo: 16,
    title: "Electrical Testing",
    image: "/design/step/step-1.gif",
    points: [
      "Tracks & interconnections checked for open/short circuits",
      "Flying probe or fixture-based testing",
    ],
  },
  {
    stepNo: 17,
    title: "Final Inspection",
    image: "/design/step/step-1.gif",
    points: ["Final checks to ensure PCB meets specifications & quality"],
  },
  {
    stepNo: 18,
    title: "Final Packaging",
    image: "/design/step/step-1.gif",
    points: ["PCBs packaged for transport to customer"],
  },
];
function StepCard({ step, index }:any) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })
  
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="flex items-start space-x-4"
      >
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold">
            {step.stepNo}
          </div>
          {index < steps.length - 1 && (
            <div className="w-0.5 h-full bg-dotted-line mt-2" />
          )}
        </div>
        <Card className="w-full max-w-2xl mb-8">
          <CardHeader>
            <CardTitle>{step.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <Image
                src={step.image}
                alt={step.title}
                width={200}
                height={150}
                className="rounded-md object-cover"
              />
              <ul className="list-disc list-inside space-y-1 text-sm">
                {step.points.map((point:any, idx:any) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, delay: (index * 0.1) + (idx * 0.1) }}
                  >
                    {point}
                  </motion.li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }
  
  export default function StepsPage() {
    return (
        <div className="min-h-screen mt-[88px] to-secondary/10">
        {/* Services Section */}
        <div className="bg-primary text-white py-12 relative overflow-hidden">
    <div className="container mx-auto px-4 relative z-10 text-center"> {/* Centered text */}
    <h2 className="text-2xl md:text-3xl  mt-2 tracking-tight uppercase">
    Board Production – Step-by-Step Process
    </h2>
    <div className="text-center mx-auto w-2/3 mt-4">
    <p className="text-sm text-gray-200 ">
    The Printed Circuit Board manufacturing involves multiple stages to achieve a end product. The process is more often an integrated process since each stage of the assembly and production must be compatible with the next, and there must be feedback from the output to the input to ensure that the highest quality is maintained & produced.   
    </p> </div>
    </div></div>
 
        <div className="max-w-3xl mt-8 mx-auto">
          <div className="space-y-4">
            {steps.map((step, index) => (
              <StepCard key={step.stepNo} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    )
  }