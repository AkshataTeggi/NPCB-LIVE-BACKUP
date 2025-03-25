"use client"

import { useState } from "react"
import { Profile } from "./profile"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-green-50 border-b shadow-2xl shadow-green-100 py-2">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex flex-1 items-center">
            <div className="flex-grow flex items-center transition-all duration-300 py-2">
              <Link href="/admin">

                <Image
                  src="/npcb_logo.png"
                  alt="NPCB Logo"
                  width={210} height={64}
                  className="  cursor-pointer"
                />

              </Link>
            </div>

            <nav className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <Button variant="ghost" asChild>
                  <Link href="/admin/rfq">RFQ</Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href="/admin/message">Messages</Link>
                </Button>
                {/* <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link href="/admin/specification">Specifications</Link>
                </Button> */}
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link href="/admin/customer">Customers</Link>
                </Button>
                {/* <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link href="/admin/archive">Archive RFQ</Link>
                </Button> */}
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link href="/admin/trash">Trash</Link>
                </Button>


                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link href="/admin/settings">Settings</Link>
                </Button>

              </div>
            </nav>
          </div>
          <div className="flex items-center py-8">
            <Profile />
            <div className="md:hidden ml-4">
              <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Button variant="ghost" asChild>
                <Link href="/admin/rfq">RFQ</Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
              <Link href="/admin/message">Messages</Link>
              </Button>
              {/* <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href="/admin/specification">Specifications</Link>
              </Button> */}
              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href="/admin/customer">Customers</Link>
              </Button>
              {/* <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href="/admin/archive">Archive RFQ</Link>
              </Button> */}
              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href="/admin/trash">Trash</Link>
              </Button>


              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href="/admin/settings">Settings</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}


