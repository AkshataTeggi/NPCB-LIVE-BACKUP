// "use client"

// import Link from "next/link"
// import { usePathname } from "next/navigation"

// const sidebarItems = [
//   { name: "BIB", href: "/products/bib" },
//   { name: "Probe Card", href: "/products/probe-card" },
//   { name: "Back Plane Boards", href: "/products/back-plane-board"},
//   { name: "HDI Boards", href: "/products/hdi-boards" },
//   { name: "Flex, Rigid, & Rigid Flex PCB Boards", href: "/products/flex-boards" },
//   { name: "RF & Microwave PCB Boards", href: "/products/rf-microwave-pcb-boards" },
// ]

// export function Sidebar() {
//   const pathname = usePathname()

//   return (
//     <div className="w-64 bg-gray-100 p-4">
//       <nav>
//         <ul>
//           {sidebarItems.map((item) => (
//             <li key={item.name} className="mb-2">
//               <Link
//                 href={item.href}
//                 className={`block p-2 rounded ${
//                   pathname === item.href ? "bg-primary text-white" : "hover:bg-gray-200"
//                 }`}
//               >
//                 {item.name}
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </nav>
//     </div>
//   )
// }
















"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const sidebarItems = [
  { name: "BIB", href: "/products/bib" },
  { name: "Probe Card", href: "/products/probe-card" },
  { name: "Back Plane Boards", href: "/products/back-plane-board" },
  { name: "HDI Boards", href: "/products/hdi-boards" },
  { name: "Flex, Rigid, & Rigid Flex PCB Boards", href: "/products/flex-boards" },
  { name: "RF & Microwave PCB Boards", href: "/products/rf-microwave-pcb-boards" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-full sm:w-72 md:w-64 lg:w-64 xl:w-72 bg-gray-100 p-2 sm:p-3 md:p-4 rounded-lg mb-4 lg:mb-0">
      <nav>
        <ul className="space-y-1 sm:space-y-2">
          {sidebarItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={`block p-2 sm:p-3 md:p-2 lg:p-3 rounded text-sm sm:text-base transition-colors duration-200 ${
                  pathname === item.href
                    ? "bg-primary text-white font-medium"
                    : "hover:bg-gray-200 text-gray-700 hover:text-gray-900"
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
