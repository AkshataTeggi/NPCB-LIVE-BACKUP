'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, Facebook, Twitter, Instagram, Phone } from 'lucide-react'
import Link from 'next/link'
import { ContactBlock } from './contact-block'

export function LayoutHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const isHomePage = pathname === '/'

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out shadow-2xl ${
      isScrolled && isHomePage ? 'bg-primary py-1 shadow-2xl' : (isHomePage ? ' bg-primary shadow-2xl border-secondary border-b-1' : 'bg-primary   shadow-2xl') 
    }`}>
      <div className="container">
        <div className="   flex items-center justify-between">
          <div className={`flex-shrink-0 flex items-center transition-all duration-300 ${isScrolled ? 'scale-75' : 'scale-90'}`}>
            <img className="h-16 w-auto" src="/logo.png" alt="Logo" />
          </div>

          <div className="flex items-center">
            {/* <div className={`flex-shrink-0 transition-all duration-300 ${isScrolled ? 'scale-90' : 'scale-95'}`}>
              <a href="tel:+1234567890" className="flex items-center text-white"> 
                <Phone className="h-4 w-4 mr-1" />
                <span className="text-sm">+1 (408) 943-8760</span>
              </a>
            </div> */}

            <div className="hidden md:block ml-8">
              <div className="flex items-baseline space-x-3">
                <a href="/" className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200">Home</a>
                <div className="relative group">
                  <button className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center">
                    About
                    <ChevronDown className="ml-1 h-3 w-3" />
                  </button>
                  <div className="absolute left-0 mt-1 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-10">
                    <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                      <a href="/about" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Our Journey</a>
                      <a href="/about/team" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Our Team</a>
                      <a href="/about/certificates" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Certificates</a>
                      <a href="/about/partners" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Partners</a>
                    </div>
                  </div>
                </div>
                <div className="relative group">
                  <button className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center">
                    Services
                    <ChevronDown className="ml-1 h-3 w-3" />
                  </button>
                  <div className="absolute left-0 mt-1 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-10">
                    <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                      <a href="/services" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Our Services</a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">...</a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">...</a>
                    </div>
                  </div>
                </div>
                <div className="relative group">
                  <button className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center">
                    Products
                    <ChevronDown className="ml-1 h-3 w-3" />
                  </button>
                  <div className="absolute left-0 mt-1 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-10">
            
                      <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                      <a href="/gallery" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Gallery</a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">...</a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">...</a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">...</a>
                    </div>
                  </div>
                </div>
                <div className="relative group">
                  <button className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center">
                    Design
                    <ChevronDown className="ml-1 h-3 w-3" />
                  </button>
                  <div className="absolute left-0 mt-1 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-10">
                    <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                      <a href="/design" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Manufacturing Walktrhoug</a>
                      <a href="/design/pcb-design-guideline" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Design Guidelines</a>
                       <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Value Proposition</a>
                     
                    </div>
                  </div>
                </div>
                <div className="relative group">
                  <button className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200 flex items-center">
                    Capabilites
                    <ChevronDown className="ml-1 h-3 w-3" />
                  </button>
                  <div className="absolute left-0 mt-1 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out z-10">
                    <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                      <a href="/capability" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Specifications & Tolerances</a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Circuit Board Materials</a>
                       <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Range of Surface Finishes</a>
                       <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Industry Standards</a>
                       <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Manufacturing Turnaround Time</a>
                       <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200" role="menuitem">Quality Practices</a>
                    </div>
                  </div>
                </div>
               
           
                <a href="/contact" className="px-2 py-1 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200">Contact Us</a>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center">
            <div className="flex space-x-3 mr-3">
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
            <Link href="/tour">
              <button className="bg-secondary text-white px-3 py-1 rounded-md text-sm  mx-2 font-medium hover:bg-tertiary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-colors duration-200">
                Virtual Tour
              </button>
            </Link>
            <Link href="/request">
              <button className="bg-secondary text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-tertiary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-colors duration-200">
                Request Quote
              </button>
            </Link>
            <Link href="https://newpcbnetworkui-vinsmarttechs-projects-7577a339.vercel.app/">
            <button className="ml-3 bg-secondary text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-colors duration-200">
              Login
            </button></Link>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-1 rounded-md text-white hover:bg-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-colors duration-200"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="block h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="block h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200">Home</a>
            <a href="#" className="block px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200">Services</a>
            <a href="#" className="block px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200">About</a>
            <a href="#" className="block px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200">Contact</a>
          </div>
          <div className="pt-4 pb-3 border-t border-gray-700">
            <div className="flex items-center px-5">
              <div className="flex-shrink-0">
                <img className="h-8 w-8 rounded-full" src="/placeholder.svg?height=32&width=32" alt="User avatar" />
              </div>
              <div className="ml-3">
                <div className="text-sm font-medium text-white">John Doe</div>
                <div className="text-sm font-medium text-gray-300">john@example.com</div>
              </div>
            </div>
            <div className="mt-3 px-2 space-y-1">
              <a href="#" className="block px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200">Request Quote</a>
              <a href="#" className="block px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-accent transition-colors duration-200">Login</a>
            </div>
          </div>
        </div>
      )}

    </header>
  )
}