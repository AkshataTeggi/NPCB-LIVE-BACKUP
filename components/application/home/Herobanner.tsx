

// "use client"

// import { Button } from "@/components/ui/button"
// import Image from "next/image"
// import Link from "next/link"
// import { useEffect, useState, useCallback } from "react"

// export function Herobanner() {
//   const [currentSlide, setCurrentSlide] = useState(0)
//   const [isVisible, setIsVisible] = useState(false)

//   const heroImages = [
//     { src: "/home/sliders/1.jpg", alt: "PCB Manufacturing Process" },
//     { src: "/home/sliders/2.jpg", alt: "Advanced PCB Technology" },
//     { src: "/home/sliders/3.jpg", alt: "Quality Control in PCB Production" },
//   ]

//   // const nextSlide = useCallback(() => {
//   //   setCurrentSlide((prev) => (prev + 1) % heroImages.length)
//   // }, [])

//   // const prevSlide = useCallback(() => {
//   //   setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
//   // }, [])


//   const nextSlide = useCallback(() => {
//     setCurrentSlide((prev) => (prev + 1) % heroImages.length)
//   }, [heroImages.length]) // 
  
//   const prevSlide = useCallback(() => {
//     setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
//   }, [heroImages.length]) // 
  

//   const goToSlide = (index: number) => {
//     setCurrentSlide(index)
//   }

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true)
//           observer.unobserve(entry.target)
//         }
//       },
//       { threshold: 0.1 },
//     )

//     const section = document.querySelector("#hero-section")
//     if (section) observer.observe(section)

//     return () => {
//       if (section) observer.unobserve(section)
//     }
//   }, [])

//   useEffect(() => {
//     const timer = setInterval(() => {
//       nextSlide()
//     }, 5000) // Change slide every 5 seconds

//     return () => clearInterval(timer)
//   }, [nextSlide])

//   return (
//     <section id="hero-section" className="relative">
//       <div className="relative h-[50vh] sm:h-[40vh] md:h-[60vh] w-full overflow-hidden">
//         {heroImages.map((image, index) => (
//           <div
//             key={index}
//             className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
//               index === currentSlide ? "opacity-100" : "opacity-50"
//             }`}
//           >
//             <Image
//               src={image.src || "/placeholder.svg"}
//               alt={image.alt}
//               layout="fill"
//               objectFit="cover"
//               priority={index === 0}
//             />
//           </div>
//         ))}
//       </div>
//       <div className="absolute inset-0 bg-black bg-opacity-10 flex items-center justify-center">
//         <div className="text-center px-4 sm:px-6 md:px-8">
//           <h1 className="text-xl sm:text-2xl md:text-5xl mb-2 sm:mb-4 tracking-tight text-white">
//             Network PCB Manufacturing
//           </h1>
//           <p className="text-xs sm:text-sm md:text-2xl text-white mb-4 sm:mb-8">
//             Cutting-edge PCB solutions for your innovative designs
//           </p>
//           <Link href="/services">
//             <Button className="bg-primary text-white hover:bg-primary/90 text-xs sm:text-sm px-4 sm:px-8 py-2 sm:py-3">
//               Explore Our Services
//             </Button>
//           </Link>
//         </div>
//       </div>

//       <div className="absolute bottom-2 sm:bottom-4 left-0 right-0 flex justify-center space-x-1 sm:space-x-2">
//         {heroImages.map((_, index) => (
//           <button
//             key={index}
//             className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
//               index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
//             }`}
//             onClick={() => goToSlide(index)}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>
//     </section>
//   )
// }

















"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState, useCallback } from "react"

export function Herobanner() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  const heroImages = [
    { src: "/home/sliders/1.jpg", alt: "PCB Manufacturing Process" },
    { src: "/home/sliders/2.jpg", alt: "Advanced PCB Technology" },
    { src: "/home/sliders/quality-control.webp", alt: "Quality Control in PCB Production" },
  ]

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
  }, [heroImages.length])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }, [heroImages.length])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.querySelector("#hero-section")
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(timer)
  }, [nextSlide])

  return (
    <section id="hero-section" className="relative">
      <div className="relative h-[38vh] sm:h-[40vh] md:h-[60vh] w-full overflow-hidden">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              layout="fill"
              objectFit="cover"
              priority={index === 0}
            />
          </div>
        ))}
      </div>
    <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">

        <div className="text-center px-4 sm:px-6 md:px-8">
          <h1 className="text-xl sm:text-2xl md:text-5xl mb-2 font-bold sm:mb-4 tracking-tight text-white md:mt-20">
            Network PCB Manufacturing
          </h1>
          <p className="text-xs sm:text-sm md:text-2xl text-white mb-4 sm:mb-8">
             Delivering high-performance PCB solutions tailored to your technology needs.
          </p>
          <Link href="/services">
            <Button className="bg-primary text-white hover:bg-primary/90 text-xs sm:text-sm px-4 sm:px-8 py-2 sm:py-3">
              Explore Our Services
            </Button>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-2 sm:bottom-4 left-0 right-0 flex justify-center space-x-1 sm:space-x-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
            }`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
