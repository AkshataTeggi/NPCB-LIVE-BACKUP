'use client';
import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownIcon } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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
]
export default function Component() {
  const targetRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      const fullHeight = document.documentElement.scrollHeight - windowHeight
      const newProgress = scrollPosition / fullHeight
      setProgress(newProgress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen mt-[88px] bg-background" ref={targetRef}>
      <header className="bg-primary text-white  relative overflow-hidden ">
      <div className=" container  text-primary-foreground py-4 px-4 sticky top-0 z-10 flex justify-between items-center">
        <h1 className="text-xl font-bold">PCB Manufacturing Walkthrough</h1>
        <div className="relative w-12 h-12">
          <svg className="w-full h-full" viewBox="0 0 32 32">
            <circle
              cx="16"
              cy="16"
              r="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeOpacity="0.2"
            />
            <circle
              cx="16"
              cy="16"
              r="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray={`${progress * 88} 88`}
              transform="rotate(-90 16 16)"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">
            {Math.round(progress * 18)}
          </span>
        </div></div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      {step.stepNo}
                    </span>
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <img
                    src={step.image}
                    alt={`Step ${step.stepNo}: ${step.title}`}
                    className="rounded-lg shadow-md w-full h-40 object-cover"
                  />
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    {step.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="text-muted-foreground">{point}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  )
}