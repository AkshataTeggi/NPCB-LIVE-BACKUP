'use client'

import { motion } from "framer-motion"
import { ChevronRight, Home, Clock, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import PublicLayout from "@/components/layout/PublicLayout"

const turnaroundTimes = [
  { layers: "Upto 6 Layers", time: "1 day" },
  { layers: "Upto 10 Layers", time: "2 days" },
  { layers: "Upto 16 Layers", time: "3 days" },
]

export default function Component() {
  return (<PublicLayout>
    <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[25vh] bg-cover bg-center flex flex-col items-center justify-center text-white overflow-hidden shadow-2xl">
      <Image
          src="/about/banner.jpg"
          alt="PCB Manufacturing"
          layout="fill"
          objectFit="cover"
          quality={100}
        />
        <div className="absolute inset-0 bg-primary opacity-70">
          <motion.header
            className="container bg-primary text-primary-foreground py-8 px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto text-center py-2">
              <h1 className="text-xl md:text-3xl font-bold py-2">
                Manufacturing Turnaround Time
              </h1>
              <p className="text-sm md:text-md max-w-md mx-auto">
                Delivering high-quality PCBs & Assemblies with unmatched speed
              </p>
            </div>
            {/* Breadcrumb */}
            <nav className="relative z-10 flex mt-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <a
                    href="/"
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
                      href="/services"
                      className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                    >
                      Services
                    </a>
                  </div>
                </li>
                <li aria-current="page">
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">
                      Turnaround Time
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
          </motion.header>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <p className="text-lg text-muted-foreground">
            At Network PCB, timely delivery of PCBs & Assemblies is always a top-most criteria. We continuously strive to improve our ability to get the PCBs to our customers on time. For over 25 years, we have equipped our resources with latest technologies and equipment to provide our customers unmatched PCB manufacturing turn-around times.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">Standard Turn Times</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Layer Count</TableHead>
                    <TableHead>Turnaround</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {turnaroundTimes.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.layers}</TableCell>
                      <TableCell>{item.time}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <h2 className="text-2xl font-semibold mb-4">Need a More Precise Estimate?</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Give us a call or send your files for a more precise duration estimate of the PCB turn-around time.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="outline" className="flex items-center">
              <Phone className="mr-2 h-4 w-4" />
              (408) 943-8760
            </Button>
            <Button variant="outline" className="flex items-center">
              <Mail className="mr-2 h-4 w-4" />
              sales@networkpcb.com
            </Button>
          </div>
        </motion.div>
      </div>
    </div></PublicLayout>
  )
}