"use client";

import { motion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import PublicLayout from "@/components/layout/PublicLayout";

const pcbFabricationData = [
  {
    title: "Blind and Buried Vias",
    sections: [
      {
        name: "HDI",
        data: [
          {
            description: "Structure",
            production: "3+n+3 (9+N+9 MAX)",
            advanced: "10+N+10",
          },
          { description: "Layer Count", production: "2~42L", advanced: "50L" },
          {
            description: "Min. Board thickness",
            production: '0.005" (+/-10%)',
            advanced: '0.005" (+/-10%)s',
          },
          {
            description: "Max. Board thickness",
            production: '0.250" (+/-10%)',
            advanced: '0.280" (+/-8%)',
          },
          {
            description: "BGA Pitch",
            production: "10mils (0.25mm)",
            advanced: "7mils (0.175mm)",
          },
          {
            description: "Min.BGA pad/space",
            production: "7mils/3mils",
            advanced: "5mils/2mils",
          },
        ],
      },
      {
        name: "Materials for build up",
        data: [
          {
            description: "Prepreg (FR4 1067/1086/2113)",
            production: "Yes",
            advanced: "Yes",
          },
          {
            description: "Prepreg (ceramics Ro4350)",
            production: "Yes",
            advanced: "Yes",
          },
          {
            description: "Laser Drillable Prepreg",
            production: "Yes",
            advanced: "Yes",
          },
          {
            description: "laser Drillable core (FR4, PI, PTFE, ceramics)",
            production: "Yes",
            advanced: "Yes",
          },
          {
            description: "laser Drillable Min.Dielectric thickness",
            production: "1.5mils",
            advanced: "1.5mils",
          },
          {
            description: "laser Drillable Max.Dielectric thickness",
            production: "5mils",
            advanced: "6mils",
          },
        ],
      },
      {
        name: "Laser via",
        data: [
          {
            description: "Min / Max",
            production: "2.5mils / 6mils",
            advanced: "2mils / 6mils",
          },
          {
            description: "Min via edge to via edge space",
            production: "6mils",
            advanced: "4mils",
          },
          {
            description: "True position Tolerance",
            production: "+/-1mils",
            advanced: "+/-1mils",
          },
        ],
      },
      {
        name: "Drilling",
        data: [
          {
            description: "Min. Drilled blind via diameter (as drilled)",
            production: "10mils",
            advanced: "8mils",
          },
          {
            description: "Min via edge to via edge space (as drilled)",
            production: "8mils",
            advanced: "6mils",
          },
        ],
      },
      {
        name: "PTH Design",
        data: [
          {
            description:
              "Blind via aspect ratio (dielectric thickness/ Laser drill hole size)",
            production: "0.8",
            advanced: "1",
          },
          {
            description: "Blind via plating thickness",
            production: "0.3~1mils",
            advanced: "0.3~1mils",
          },
          {
            description: "Capture pad A/R",
            production: "2mils",
            advanced: "1.5mils",
          },
          {
            description: "Laser via Fill Material",
            production: "Epoxy resin/Copper paste",
            advanced: "Epoxy resin/Copper paste",
          },
          {
            description:
              "Blind via aspect ratio (as drilled) (dielectric thickness/ drilling hole size)",
            production: "0.5",
            advanced: "0.5",
          },
          {
            description: "Blind via plating thickness (as drilled)",
            production: "0.5mils",
            advanced: "0.8mils",
          },
          {
            description: "Capture pad A/R (as drilled)",
            production: "4mils",
            advanced: "3mils",
          },
        ],
      },
    ],
  },
  {
    title: "Flex and Rigid-Flex PCBs",
    sections: [
      {
        name: "Board Dimensions",
        data: [
          {
            description: "Max. Finish Board Size",
            production: '16"X20"',
            advanced: '18"X26"',
          },
          {
            description: "min. Finish Board Size",
            production: '0.2"x0.2"',
            advanced: '0.15"*0.15"',
          },
          {
            description: "Max. Board Thickness",
            production: '0.250"(+/-10%)',
            advanced: '0.280"(+/-8%)',
          },
          {
            description: "Min. Board Thickness",
            production: '0.016"(+/-10%) For 4L',
            advanced: '0.016"(+/-10%) For 4L',
          },
        ],
      },
      {
        name: "Lamination",
        data: [
          { description: "Layer Count", production: "4~42L", advanced: "50L" },
          {
            description: "Layer to Layer Registration",
            production: "+/-4mils",
            advanced: "+/-3mils",
          },
        ],
      },
    ],
  },
  {
    title: "Single and Double Sided Aluminium PCBs",
    sections: [
      {
        name: "Board Specifications",
        data: [
          {
            description: "Max. Finish Board Size",
            production: '19"X24"',
            advanced: '18"X26"',
          },
          {
            description: "min. Finish Board Size",
            production: '0.2"x0.2"',
            advanced: '0.15"*0.15"',
          },
          {
            description: "Max. Board Thickness",
            production: '0.260"(+/-10%)',
            advanced: '0.280"(+/-8%)',
          },
          {
            description: "Min. Board Thickness",
            production: '0.007"(+/-10%) For 4L',
            advanced: '0.005"(+/-10%) For 4L',
          },
          { description: "Layer Count", production: "50L", advanced: "60L" },
          {
            description: "Layer to Layer Registration",
            production: "+/-4mils",
            advanced: "+/-2mils",
          },
        ],
      },
    ],
  },
];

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
                PCB Fabrication
              </h1>
              <p className="text-sm md:text-md max-w-md mx-auto">
                Advanced manufacturing capabilities for complex PCB designs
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
                      href="/capabilities"
                      className="ml-1 text-sm font-medium text-white hover:text-gray-200 md:ml-2"
                    >
                      Capabilities
                    </a>
                  </div>
                </li>
                <li aria-current="page">
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                    <span className="ml-1 text-sm font-medium text-gray-300 md:ml-2">
                      PCB Fabrication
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
          className="  mx-auto text-center mb-12"
        >
          <p className="text-lg text-muted-foreground">
            PCB fabrication capabilities have advanced over the years, enabling
            the production of smaller, more complex, and high-performance
            boards. These advancements include the ability to create boards with
            higher layer counts, finer trace widths and spacing, controlled
            impedance for signal integrity, and various surface finishes to meet
            specific application requirements. The quality and reliability of
            the fabricated PCB are crucial to the overall performance of
            electronic devices, making PCB fabrication a vital step in the
            manufacturing process.
          </p>
        </motion.div>

        {pcbFabricationData.map((category, categoryIndex) => (
          <motion.div
            key={categoryIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * categoryIndex }}
            className="mb-8"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-center">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs
                  defaultValue={category.sections[0].name}
                  className="w-full"
                >
                  <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {category.sections.map((section, sectionIndex) => (
                      <TabsTrigger key={sectionIndex} value={section.name}>
                        {section.name}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {category.sections.map((section, sectionIndex) => (
                    <TabsContent key={sectionIndex} value={section.name}>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-[300px]">
                              Description
                            </TableHead>
                            <TableHead>Production</TableHead>
                            <TableHead>Advanced</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {section.data.map((item, itemIndex) => (
                            <TableRow key={itemIndex}>
                              <TableCell className="font-medium">
                                {item.description}
                              </TableCell>
                              <TableCell>{item.production}</TableCell>
                              <TableCell>{item.advanced}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div></PublicLayout>
  );
}
