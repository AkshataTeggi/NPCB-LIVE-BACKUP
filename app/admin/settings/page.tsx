


// "use client"

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { useRouter } from "next/navigation"
// import { FileText } from "lucide-react"

// export default function AdminSettings() {
//   const router = useRouter()

//   return (
//     <div className="container mx-auto p-4 h-full flex items-center justify-center">
//       <div className="max-w-md w-full">
//         <h1 className="text-2xl font-bold mb-6 text-center mt-40">Admin Settings</h1>
//         <Card className="w-full">
//           <CardHeader>
//             <CardTitle className="flex items-center justify-center">
//               <FileText className="mr-2 h-6 w-6" />
//               Specifications
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p className="mb-4 text-center">Manage RFQ specifications</p>
//             <div className="flex justify-center">
//               <Button onClick={() => router.push("/admin/specification")}>Manage Specifications</Button>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }















"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useRouter } from "next/navigation"
import { FileText, Users, Trash2 } from "lucide-react"

export default function AdminSettings() {
  const router = useRouter()

  const settingsCards = [
    {
      title: "Specifications",
      icon: FileText,
      description: "Manage RFQ specifications",
      route: "/admin/specification",
    },
    {
      title: "User Management",
      icon: Users,
      description: "Manage user accounts",
      route: "/admin/users",
    },
    {
      title: "Trash",
      icon: Trash2,
      description: "View and manage deleted items",
      content: (
        <Tabs defaultValue="messages" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="messages">Messages</TabsTrigger>
            <TabsTrigger value="rfqs">RFQs</TabsTrigger>
          </TabsList>
          <TabsContent value="messages">
            <p className="mb-4 text-center text-gray-600 dark:text-gray-400">Manage deleted messages</p>
            <div className="flex justify-center">
              <Button
                onClick={() => router.push("/admin/trash/messages")}
                className="bg-black hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300"
              >
                View Deleted Messages
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="rfqs">
            <p className="mb-4 text-center text-gray-600 dark:text-gray-400">Manage deleted RFQs</p>
            <div className="flex justify-center">
              <Button
                onClick={() => router.push("/admin/trash/rfqs")}
                className="bg-black hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300"
              >
                View Deleted RFQs
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      ),
    },
  ]

  return (
    <div className="container mx-auto p-4 min-h-screen bg-gray-50 dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-8 text-center mt-10 text-gray-800 dark:text-gray-100">Admin Dashboard</h1>
      <div className="flex flex-col md:flex-row gap-6 max-w-7xl mx-auto">
        {settingsCards.map((card, index) => (
          <Card
            key={index}
            className="w-full md:w-1/3 hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800"
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-center text-xl text-gray-700 dark:text-gray-300">
                <card.icon className="mr-2 h-6 w-6" />
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {card.content ? (
                card.content
              ) : (
                <>
                  <p className="mb-6 text-center text-gray-600 dark:text-gray-400">{card.description}</p>
                  <div className="flex justify-center">
                    <Button
                      onClick={() => router.push(card.route)}
                      className="bg-black hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300"
                    >
                      Manage {card.title}
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

