// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Checkbox } from "@/components/ui/checkbox"
// import { toast } from "@/components/ui/toast"
// import { Loader2, Trash2, RefreshCw } from "lucide-react"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { Pagination } from "@/components/ui/pagination"

// interface DeletedItem {
//   id: string
//   subject: string
//   sender: string
//   deletedAt: string
// }

// export default function AdminTrashPage() {
//   const [rfqs, setRfqs] = useState<DeletedItem[]>([])
//   const [messages, setMessages] = useState<DeletedItem[]>([])
//   const [loading, setLoading] = useState(true)
//   const [selectedItems, setSelectedItems] = useState<string[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [activeTab, setActiveTab] = useState("rfqs")
//   const router = useRouter()

//   const itemsPerPage = 10

//   const fetchTrashedItems = useCallback(async (type: "rfqs" | "messages", page = 1, limit = itemsPerPage) => {
//     setLoading(true)
//     try {
//       const response = await fetch(`/api/${type}/trash?page=${page}&limit=${limit}`)
//       if (!response.ok) {
//         throw new Error(`Failed to fetch trashed ${type}`)
//       }
//       const data = await response.json()
//       if (type === "rfqs") {
//         setRfqs(data.data)
//       } else {
//         setMessages(data.data)
//       }
//       setTotalPages(Math.ceil(data.total / limit))
//       setCurrentPage(page)
//     } catch (error) {
//       console.error(`Error fetching trashed ${type}:`, error)
//       toast.error(`Failed to load trashed ${type}`)
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     fetchTrashedItems(activeTab as "rfqs" | "messages")
//   }, [activeTab, fetchTrashedItems])

//   const handleSelectItem = (itemId: string) => {
//     setSelectedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
//   }

//   const handleSelectAll = () => {
//     const items = activeTab === "rfqs" ? rfqs : messages
//     setSelectedItems(selectedItems.length === items.length ? [] : items.map((item) => item.id))
//   }

//   const handleRestore = async () => {
//     try {
//       for (const id of selectedItems) {
//         await fetch(`/api/${activeTab}/${id}/restore`, {
//           method: "PATCH",
//         })
//       }
//       toast.success(`${activeTab === "rfqs" ? "RFQs" : "Messages"} restored successfully`)
//       fetchTrashedItems(activeTab as "rfqs" | "messages", currentPage)
//       setSelectedItems([])
//     } catch (error) {
//       console.error(`Error restoring ${activeTab}:`, error)
//       toast.error(`Failed to restore ${activeTab}`)
//     }
//   }

//   const handleDelete = async () => {
//     try {
//       for (const id of selectedItems) {
//         await fetch(`/api/${activeTab}/${id}`, {
//           method: "DELETE",
//         })
//       }
//       toast.success(`${activeTab === "rfqs" ? "RFQs" : "Messages"} permanently deleted`)
//       fetchTrashedItems(activeTab as "rfqs" | "messages", currentPage)
//       setSelectedItems([])
//     } catch (error) {
//       console.error(`Error deleting ${activeTab}:`, error)
//       toast.error(`Failed to delete ${activeTab}`)
//     }
//   }

//   const renderTable = (items: DeletedItem[]) => (
//     <Table>
//       <TableHeader>
//         <TableRow>
//           <TableHead className="w-[50px]">
//             <Checkbox checked={selectedItems.length === items.length} onCheckedChange={handleSelectAll} />
//           </TableHead>
//           <TableHead>Subject</TableHead>
//           <TableHead>Sender</TableHead>
//           <TableHead>Deleted At</TableHead>
//         </TableRow>
//       </TableHeader>
//       <TableBody>
//         {items.map((item) => (
//           <TableRow key={item.id}>
//             <TableCell>
//               <Checkbox checked={selectedItems.includes(item.id)} onCheckedChange={() => handleSelectItem(item.id)} />
//             </TableCell>
//             <TableCell>{item.subject}</TableCell>
//             <TableCell>{item.sender}</TableCell>
//             <TableCell>{new Date(item.deletedAt).toLocaleString()}</TableCell>
//           </TableRow>
//         ))}
//       </TableBody>
//     </Table>
//   )

//   return (
//     <div className="container mx-auto p-4 min-h-screen bg-gray-50 dark:bg-gray-900">
//       <Card className="w-full">
//         <CardHeader className="flex flex-row items-center justify-between">
//           <CardTitle className="text-2xl font-bold">Trash</CardTitle>
//           <Button onClick={() => router.push("/admin")} variant="outline">
//             Back to Dashboard
//           </Button>
//         </CardHeader>
//         <CardContent>
//           <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value)}>
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="rfqs">RFQs</TabsTrigger>
//               <TabsTrigger value="messages">Messages</TabsTrigger>
//             </TabsList>
//             <TabsContent value="rfqs">
//               {loading ? (
//                 <div className="flex justify-center items-center h-64">
//                   <Loader2 className="h-8 w-8 animate-spin" />
//                 </div>
//               ) : (
//                 <>
//                   <div className="mb-4 flex justify-between items-center">
//                     <div className="space-x-2">
//                       <Button
//                         onClick={handleRestore}
//                         disabled={selectedItems.length === 0}
//                         className="bg-green-600 hover:bg-green-700 text-white"
//                       >
//                         <RefreshCw className="mr-2 h-4 w-4" /> Restore Selected
//                       </Button>
//                       <Button
//                         onClick={handleDelete}
//                         disabled={selectedItems.length === 0}
//                         className="bg-red-600 hover:bg-red-700 text-white"
//                       >
//                         <Trash2 className="mr-2 h-4 w-4" /> Delete Permanently
//                       </Button>
//                     </div>
//                     <Button onClick={() => fetchTrashedItems("rfqs", currentPage)} variant="outline">
//                       Refresh
//                     </Button>
//                   </div>
//                   {renderTable(rfqs)}
//                 </>
//               )}
//             </TabsContent>
//             <TabsContent value="messages">
//               {loading ? (
//                 <div className="flex justify-center items-center h-64">
//                   <Loader2 className="h-8 w-8 animate-spin" />
//                 </div>
//               ) : (
//                 <>
//                   <div className="mb-4 flex justify-between items-center">
//                     <div className="space-x-2">
//                       <Button
//                         onClick={handleRestore}
//                         disabled={selectedItems.length === 0}
//                         className="bg-green-600 hover:bg-green-700 text-white"
//                       >
//                         <RefreshCw className="mr-2 h-4 w-4" /> Restore Selected
//                       </Button>
//                       <Button
//                         onClick={handleDelete}
//                         disabled={selectedItems.length === 0}
//                         className="bg-red-600 hover:bg-red-700 text-white"
//                       >
//                         <Trash2 className="mr-2 h-4 w-4" /> Delete Permanently
//                       </Button>
//                     </div>
//                     <Button onClick={() => fetchTrashedItems("messages", currentPage)} variant="outline">
//                       Refresh
//                     </Button>
//                   </div>
//                   {renderTable(messages)}
//                 </>
//               )}
//             </TabsContent>
//           </Tabs>
//           <div className="mt-4 flex justify-center">
//             <Pagination
//               currentPage={currentPage}
//               totalPages={totalPages}
//               onPageChange={(page) => fetchTrashedItems(activeTab as "rfqs" | "messages", page)}
//             />
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }











"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Inbox, FileText } from 'lucide-react'

export default function AdminTrashPage() {
  const router = useRouter()

  const trashCards = [
    {
      title: "Trash Messages",
      icon: Inbox,
      description: "View and manage deleted messages",
      route: "/admin/trash/messages",
    },
    {
      title: "Trash RFQs",
      icon: FileText,
      description: "View and manage deleted RFQs",
      route: "/admin/trash/rfqs",
    },
  ]

  return (
    <div className="container mx-auto p-4 min-h-screen ">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Admin Trash</h1>
        <Button onClick={() => router.push("/admin")} variant="outline">
          Back to Dashboard
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trashCards.map((card, index) => (
          <Card
            key={index}
            className="w-full hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800 cursor-pointer"
            onClick={() => router.push(card.route)}
          >
            <CardHeader>
              <CardTitle className="flex items-center text-xl text-gray-700 dark:text-gray-300">
                <card.icon className="mr-2 h-6 w-6" />
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
