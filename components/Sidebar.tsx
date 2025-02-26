"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const sidebarItems = [
  { name: "BIB", href: "/products/bib" },
  { name: "Probe Card", href: "/products/probe-card" },
  { name: "Back Plane Boards", href: "/products/back-plane-board "},
  { name: "HDI Boards", href: "/products/hdi-boards" },
  { name: "Flex Boards", href: "/products/flex-boards" },
  { name: "RF & Microwave PCB Boards", href: "/products/rf-microwave-pcb-boards" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-gray-100 p-4">
      <nav>
        <ul>
          {sidebarItems.map((item) => (
            <li key={item.name} className="mb-2">
              <Link
                href={item.href}
                className={`block p-2 rounded ${
                  pathname === item.href ? "bg-primary text-white" : "hover:bg-gray-200"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

