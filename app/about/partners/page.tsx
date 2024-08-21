import React from 'react'
import { Card, CardContent } from "@/components/ui/card"

interface Partner {
  name: string;
  description: string;
  logoUrl: string;
  testimonial: {
    text: string;
    author: string;
    position: string;
  };
}

const partners: Partner[] = [
  {
    name: "TechInnovate Solutions",
    description: "Leading provider of cutting-edge PCB design software.",
    logoUrl: "/placeholder.svg?height=100&width=200",
    testimonial: {
      text: "Our partnership with this PCB manufacturer has been instrumental in delivering high-quality products to our clients. Their attention to detail and commitment to innovation align perfectly with our values.",
      author: "Jane Doe",
      position: "CTO, TechInnovate Solutions"
    }
  },
  {
    name: "GlobalConnect Electronics",
    description: "Worldwide distributor of electronic components and PCB assemblies.",
    logoUrl: "/placeholder.svg?height=100&width=200",
    testimonial: {
      text: "We've been working with this PCB manufacturer for over a decade, and their consistent quality and reliability have been key to our global success. They're not just a supplier, but a true partner in our growth.",
      author: "John Smith",
      position: "Supply Chain Director, GlobalConnect Electronics"
    }
  },
  {
    name: "EcoTech Innovations",
    description: "Pioneers in sustainable electronics and green technology solutions.",
    logoUrl: "/placeholder.svg?height=100&width=200",
    testimonial: {
      text: "As a company focused on sustainability, finding a PCB manufacturer that shares our environmental values was crucial. This partner not only meets but exceeds our expectations in terms of quality and eco-friendly practices.",
      author: "Emily Green",
      position: "Sustainability Manager, EcoTech Innovations"
    }
  }
]

export default function Component() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-12">Our Trusted Partners</h1>
      <div className="space-y-16">
        {partners.map((partner, index) => (
          <Card key={index} className="overflow-hidden transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-0">
              <div className="md:flex">
                <div className="md:w-1/3 bg-gray-100 p-6 flex flex-col justify-center items-center">
                  <img 
                    src={partner.logoUrl} 
                    alt={`${partner.name} logo`} 
                    className="w-full max-w-[200px] h-auto mb-4"
                  />
                  <h2 className="text-xl font-semibold text-center mb-2">{partner.name}</h2>
                  <p className="text-sm text-gray-600 text-center">{partner.description}</p>
                </div>
                <div className="md:w-2/3 p-6">
                  <blockquote className="text-lg italic mb-4">
                    "{partner.testimonial.text}"
                  </blockquote>
                  <div className="text-right">
                    <p className="font-semibold">{partner.testimonial.author}</p>
                    <p className="text-sm text-gray-600">{partner.testimonial.position}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}