'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Table,  TableHeader,TableRow, TableCell, TableBody, TableHead } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Mountain, Facebook, Twitter, Linkedin } from 'lucide-react';

export default function Component() {
  const designLimits = [
    {
      image: '/placeholder.svg?height=100&width=100',
      specification: 'Minimum Trace Width',
      standard: '0.005"',
      intermediate: '0.003"',
      significant: '0.002"'
    },
    {
      image: '/placeholder.svg?height=100&width=100',
      specification: 'Outer Layer Via Pad Size',
      standard: 'Class 3: 2 Mil, and capable up to landless via',
      intermediate: '0.005"',
      significant: '0.003"'
    },
    {
      image: '/placeholder.svg?height=100&width=100',
      specification: 'Line to Line Spacing',
      standard: '0.005" / 0.005"',
      intermediate: '0.003" / 0.003"',
      significant: '0.002" / 0.002"'
    },
    // Add more items as needed
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <Mountain className="h-8 w-8 text-primary" />
            <span className="sr-only">Network PCB</span>
          </Link>
          <nav className="hidden md:flex space-x-4">
            <Link href="/" className="text-sm font-medium hover:text-primary">Home</Link>
            <Link href="/services" className="text-sm font-medium hover:text-primary">Services</Link>
            <Link href="/products" className="text-sm font-medium hover:text-primary">Products</Link>
            <Link href="/capabilities" className="text-sm font-medium hover:text-primary">Capabilities</Link>
            <Link href="/design" className="text-sm font-medium hover:text-primary">Design</Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary">Contact</Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Button variant="outline">Login</Button>
            <Button>Request A Quote</Button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <div className="relative h-64 bg-gray-200">
          <Image
            src="/placeholder.svg?height=256&width=1024"
            alt="Design Banner"
            layout="fill"
            objectFit="cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <h1 className="text-4xl font-bold text-white">Design</h1>
          </div>
        </div>

        <section className="py-12" id="designLimits">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-6">Design Limits</h2>
            <p className="text-lg mb-8">
              <strong>
                The production of Printed Circuit Boards is carried out according
                to the relevant IPC guidelines and standards and also according to
                customer defined specifications & requirements. Additionally we have
                the capability to produce boards of various types with tighter
                tolerances & also any other speciality requirements. Discuss with us
                for your requirements.
              </strong>
            </p>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-1/5">Descriptional Images</TableHead>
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
      </main>

      <footer className="bg-gray-100">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h6 className="font-bold mb-4">About Us</h6>
              <p className="text-sm">
                Network PCB is a state-of-art PCB manufacturing company,
                strategically located in San Jose, California, United States of
                America. Network PCB combines engineering expertise, innovation,
                manufacturing excellence & state-of-art technologies to produce
                the most diverse range of printed circuit boards.
              </p>
            </div>
            <div>
              <h6 className="font-bold mb-4">Our Products</h6>
              <ul className="space-y-2">
                <li><Link href="/products/bib" className="text-sm hover:underline">BIB (Burn In Boards)</Link></li>
                <li><Link href="/products/probe-card" className="text-sm hover:underline">Probe Card</Link></li>
                <li><Link href="/products/back-plane" className="text-sm hover:underline">Back Plane Board</Link></li>
                {/* Add more product links */}
              </ul>
            </div>
            <div>
              <h6 className="font-bold mb-4">Quick Links</h6>
              <ul className="space-y-2">
                <li><Link href="/specifications" className="text-sm hover:underline">Specifications & Tolerances</Link></li>
                <li><Link href="/materials" className="text-sm hover:underline">Circuit Board Materials</Link></li>
                <li><Link href="/finishes" className="text-sm hover:underline">Range of Surface Finishes</Link></li>
                {/* Add more quick links */}
              </ul>
            </div>
            <div>
              <h6 className="font-bold mb-4">Follow Us</h6>
              <div className="flex space-x-4">
                <Link href="#" className="text-gray-400 hover:text-primary">
                  <Facebook className="h-6 w-6" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-primary">
                  <Twitter className="h-6 w-6" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-primary">
                  <Linkedin className="h-6 w-6" />
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Network PCB. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}