"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { Cpu, Layout, Layers, Zap, Thermometer, Radio } from "lucide-react";

export default function Component() {
  const guidelines = [
    {
      title: "Board Constraint PCB Design Guidelines",
      icon: <Cpu className="w-6 h-6" />,
      content:
        "These guidelines are associated with the constraints of the overall board - size, shape, and some of the factors that affect the overall design or concept of the PCB.",
      items: [
        "Choose reference points that suit the manufacturing process",
        "Allow adequate board area for the circuit",
        "Determine the number of layers required",
        "Consider the board mounting method",
      ],
    },
    {
      title: "Overall Layout PCB Design Guidelines",
      icon: <Layout className="w-6 h-6" />,
      content:
        "These guidelines should be addressed before the start of the main circuit design. They should effectively be some of the first elements of the component placement.",
      items: [
        "Draw an overview plan of where the different circuit areas will be located",
      ],
    },
    {
      title: "PCB Design Guidelines Associated With The Planes Or Layers Used",
      icon: <Layers className="w-6 h-6" />,
      content:
        "It is common practice to use a complete layer or plane for earth or power rails. The most effective way is to ensure early consideration during the initial stages of the design.",
      items: [
        "Consider whether complete planes will be used for power, earth, etc",
        "Avoid partial planes",
      ],
    },
    {
      title: "Track Design Guidelines",
      icon: <Zap className="w-6 h-6" />,
      content:
        "It is advisable to consider the track design elements early into the design process since there can be potential trade-offs involved.",
      items: [
        "Determine the standard track width to be used",
        "Consider track size for lines carrying current",
        "Fix the printed circuit board pad to hole ratio and size",
        "Determine PCB pad shapes",
      ],
    },
    {
      title: "Thermal Design",
      icon: <Thermometer className="w-6 h-6" />,
      content:
        "Although for many smaller printed circuit boards thermal issues do not present a problem, with higher processing speeds and higher component densities for modern PCBs, thermal issues can often start to become a significant hurdle.",
      items: ["Allow sufficient space for cooling around hot components"],
    },
    {
      title: "Signal Integrity & RF Considerations",
      icon: <Radio className="w-6 h-6" />,
      content:
        "There are many issues with PCB design associated with Signal integrity, RF and EMC considerations. An effective design incorporates the management of tracks & their routing.",
      items: [
        "Avoid running tracks in parallel",
        "When tracks need to cross have them cross at right angles",
      ],
    },
  ];

  return (
    <div className="w-full mt-[88px]">
      <header className="bg-[#1A3636] text-white">
        <div className="container mx-auto px-8 py-16 relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <h1 className="text-3xl font-bold mb-6">PCB Design Guidelines</h1>
            <p className="text-sm max-w-3xl mb-8 leading-relaxed text-teal-100">
              Printed circuit board design is one of the most critical aspects
              for the success of any electronic assembly within a product. It
              requires specialist skills, knowledge of PCB design software, and
              various standards and techniques.
            </p>
            <p className="text-sm max-w-3xl mb-4 text-teal-200">
              We're listing some basic principles of various aspects of a PCB
              design environment. This is a partial list, and we recommend
              contacting our specialist team to discuss your specific
              requirements.
            </p>
          </motion.div>
          <motion.div
            className="absolute inset-0 opacity-10"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          >
            <svg
              className="w-full h-full"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10,10 L90,10 L90,90 L10,90 Z M20,20 L80,20 M20,40 L80,40 M20,60 L80,60 M20,80 L80,80 M40,20 L40,80 M60,20 L60,80"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </svg>
          </motion.div>
        </div>
      </header>

      <div className="bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4 py-12">
          <Accordion type="single" collapsible className="space-y-6">
            {guidelines.map((guideline, index) => (
              <AccordionItem
                value={`item-${index}`}
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <AccordionTrigger className="bg-white p-6 hover:bg-gray-50 transition-all duration-300">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4"
                  >
                    {guideline.icon}
                    <span className="text-sm font-semibold">
                      {guideline.title}
                    </span>
                  </motion.div>
                </AccordionTrigger>
                <AccordionContent className="bg-white p-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-3xl mx-auto"
                  >
                    <p className="text-gray-700 mb-6 text-lg">
                      {guideline.content}
                    </p>
                    <ul className="list-disc pl-6 space-y-3">
                      {guideline.items.map((item, itemIndex) => (
                        <motion.li
                          key={itemIndex}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + itemIndex * 0.1 }}
                          className="text-gray-600 text-lg"
                        >
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
