"use client"

import React from 'react'
import { Layers, Cog, Cpu, Package, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

interface ProcessStep {
  title: string
  description: string
  substeps: string[]
  icon: React.ReactNode
}

const pcbProcess: ProcessStep[] = [
  {
    title: "PCB Fabrication",
    description: "Creating the bare board",
    icon: <Layers className="w-6 h-6" />,
    substeps: [
      "Design and Preparation",
      "Material Selection",
      "Printing the Design",
      "Layer Alignment and Lamination",
      "Drilling",
      "Plating",
      "Solder Mask Application",
      "Silkscreen Printing",
      "Surface Finish",
      "Testing"
    ]
  },
  {
    title: "PCB Manufacturing",
    description: "Scaling the production process",
    icon: <Cog className="w-6 h-6" />,
    substeps: [
      "Panelization",
      "Quality Control",
      "Environmental Safety"
    ]
  },
  {
    title: "PCB Assembly",
    description: "Adding components",
    icon: <Cpu className="w-6 h-6" />,
    substeps: [
      "Solder Paste Application",
      "Pick-and-Place Assembly",
      "Soldering",
      "Inspection",
      "Manual Assembly",
      "Functional Testing"
    ]
  },
  {
    title: "Final Steps",
    description: "Completing the process",
    icon: <Package className="w-6 h-6" />,
    substeps: [
      "Cleaning",
      "Packaging",
      "Shipping"
    ]
  }
]

export default function PCBProcess() {
  return (
    <div className=' bg-gradient-to-b from-green-50 to-yellow-50 h-[1000px]'>
    <div className='container bg-gradient-to-b from-green-50 to-yellow-50 mt-10'>
    <Card className="w-full mx-auto my-4 mt-10">
      <CardHeader className="pb-2">
        <CardTitle className="text-2xl font-bold text-center">PCB Manufacturing Process</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {pcbProcess.map((step, index) => (
            <Card key={index} className="w-full">
              <CardHeader className="py-2 px-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center">
                    <div className="bg-primary text-primary-foreground p-1.5 rounded-full mr-2 flex-shrink-0">
                      {step.icon}
                    </div>
                    <CardTitle className="text-base">{step.title}</CardTitle>
                  </div>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
              </CardHeader>
              <CardContent className="py-2 px-3 mt-1">
                <ScrollArea className="h-[120px] w-full rounded-md border p-2">
                  <ul className="space-y-1">
                    {step.substeps.map((substep, subIndex) => (
                      <li key={subIndex} className="flex items-start text-xs">
                        <ArrowRight className="w-3 h-3 text-primary mr-1 mt-0.5 flex-shrink-0" />
                        <span>{substep}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
    </div>
    </div>
  )
}

