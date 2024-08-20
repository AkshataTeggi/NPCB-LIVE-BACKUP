'use client';
import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { motion } from 'framer-motion';

// Product data
const products = [
  { id: 1, name: "Burn In Board 1", category: "Burn In Boards", image: "/image/gallery/1.jpg?height=200&width=300" },
  { id: 2, name: "Probe Card 1", category: "Probe Card", image: "/image/gallery/2.jpg?height=200&width=300" },
  { id: 3, name: "Back Plane Board 1", category: "Back Plane Board", image: "/image/gallery/1.jpg?height=200&width=300" },
  { id: 4, name: "HDI Board 1", category: "HDI Boards", image: "/image/gallery/2.jpg?height=200&width=300" },
  { id: 5, name: "Flex PCB 1", category: "Flex PCB Boards", image: "/image/gallery/1.jpg?height=200&width=300" },
  { id: 6, name: "RF & Microwave PCB 1", category: "RF & Microwave PCB Boards", image: "/image/gallery/2.jpg?height=200&width=300" },
  { id: 7, name: "Burn In Board 2", category: "Burn In Boards", image: "/image/gallery/1.jpg?height=200&width=300" },
  { id: 8, name: "Probe Card 2", category: "Probe Card", image: "/image/gallery/2.jpg?height=200&width=300" },
  // Add more products as needed
]

const categories = [
  "All",
  "Burn In Boards",
  "Probe Card",
  "Back Plane Board",
  "HDI Boards",
  "Flex PCB Boards",
  "RF & Microwave PCB Boards"
]

export default function Component() {
  const [filter, setFilter] = useState("All")

  const filteredProducts = filter === "All" 
    ? products 
    : products.filter(product => product.category === filter)

  return (
    <div className="min-h-screen mt-[88px] to-secondary/10">
      <div className="  bg-background">
      <motion.header 
        className="bg-primary text-primary-foreground py-12 px-4"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-4xl font-bold mb-4">
            Advanced PCB Solutions  
          </h1>
          <p className="text-lg md:text-md max-w-md mx-auto">
            Explore our cutting-edge PCB products for various applications in electronics manufacturing
          </p>
        </div>
      </motion.header>
      </div>
      <div className=" container flex flex-wrap justify-center gap-2 mt-8">
        {categories.map((category) => (
          <Button
            key={category}
            onClick={() => setFilter(category)}
            variant={filter === category ? "default" : "outline"}
            className="mb-2"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className=" container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-card text-card-foreground rounded-lg overflow-hidden shadow-md">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-lg mb-2">{product.name}</h2>
              <p className="text-sm text-muted-foreground">{product.category}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center text-muted-foreground mt-8">No products found in this category.</p>
      )}
    </div>
  )
}