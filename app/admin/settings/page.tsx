

// "use client"

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { useRouter } from "next/navigation"
// import { Users, FileText } from "lucide-react"

// export default function AdminSettings() {
//   const router = useRouter()

//   const adminCards = [
//     {
//       title: "User Management",
//       icon: Users,
//       description: "Manage user accounts",
//       route: "/admin/users",
//     },
//     {
//       title: "Specifications",
//       icon: FileText,
//       description: "Manage PCB specifications",
//       route: "/admin/specification",
//     },
//   ]

//   return (
//     <div className="container mx-auto p-4 min-h-screen">
//       <h1 className="text-2xl font-bold mb-8 text-center text-gray-800 dark:text-gray-100  mr-[700px]">Admin Settings</h1>
//       <div className="flex justify-center gap-6">
//         {adminCards.map((card, index) => (
//           <Card
//             key={index}
//             className="w-full max-w-md hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800 cursor-pointer"
//             onClick={() => router.push(card.route)}
//           >
//             <CardHeader>
//               <CardTitle className="flex items-center justify-center text-xl text-gray-700 dark:text-gray-300">
//                 <card.icon className="mr-2 h-6 w-6" />
//                 {card.title}
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <p className="text-center text-gray-600 dark:text-gray-400">{card.description}</p>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   )
// }













// "use client"

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { useRouter } from "next/navigation"
// import { Users, FileText, Settings } from "lucide-react"

// export default function AdminSettings() {
//   const router = useRouter()

//   const adminCards = [
//     {
//       title: "User Management",
//       icon: Users,
//       description: "Manage user accounts",
//       route: "/admin/users",
//     },
//     {
//       title: "Specifications",
//       icon: FileText,
//       description: "Manage PCB specifications",
//       route: "/admin/specification",
//     },
//     {
//       title: "Configuration Settings",
//       icon: Settings,
//       description: "Manage system configurations",
//       route: "/admin/configuration",
//     },
//   ]

//   return (
//     <div className="container mx-auto p-4 min-h-screen">
//        <h1 className="text-2xl font-bold mb-8 text-center text-gray-800 dark:text-gray-100 -ml-[1100px]">
//         Admin Settings
//       </h1>
//       <div className="flex justify-center gap-6">
//         {adminCards.map((card, index) => (
//           <Card
//             key={index}
//             className="w-full max-w-md hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800 cursor-pointer"
//             onClick={() => router.push(card.route)}
//           >
//             <CardHeader>
//               <CardTitle className="flex items-center justify-center text-xl text-gray-700 dark:text-gray-300">
//                 <card.icon className="mr-2 h-6 w-6" />
//                 {card.title}
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <p className="text-center text-gray-600 dark:text-gray-400">{card.description}</p>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   )
// }








"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { Users, FileText, Settings } from "lucide-react"

export default function AdminSettings() {
  const router = useRouter()

  const adminCards = [
    {
      title: "User Management",
      icon: Users,
      description: "Manage user accounts",
      route: "/admin/users",
    },
    {
      title: "Specifications",
      icon: FileText,
      description: "Manage PCB specifications",
      route: "/admin/specification",
    },
    {
      title: "Configuration Settings",
      icon: Settings,
      description: "Manage system configurations",
      route: "/admin/configuration",
    },
  ]

  return (
    <div className="container mx-auto p-4 min-h-screen">
      <h1 className="text-2xl font-bold mb-8 text-center text-gray-800 dark:text-gray-100">
        Admin Settings
      </h1>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {adminCards.map((card, index) => (
          <Card
            key={index}
            className="hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800 cursor-pointer"
            onClick={() => router.push(card.route)}
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-center text-xl text-gray-700 dark:text-gray-300">
                <card.icon className="mr-2 h-6 w-6" />
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-gray-600 dark:text-gray-400">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
