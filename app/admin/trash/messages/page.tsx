

// "use client"

// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Checkbox } from "@/components/ui/checkbox"
// import { toast } from "@/components/ui/toast"
// import { Loader2, Trash2, RefreshCw } from "lucide-react"
// import { Pagination } from "@/components/ui/pagination"

// interface DeletedMessage {
//   id: string
//   name: string
//   email: string
//   message: string
//   deletedAt: string | null
// }


// export default function AdminMessageTrash() {
//   const [messages, setMessages] = useState<DeletedMessage[]>([])
//   const [loading, setLoading] = useState(true)
//   const [selectedMessages, setSelectedMessages] = useState<string[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [totalMessages, setTotalMessages] = useState(0)
//   const router = useRouter()

//   // Update the fetchDeletedMessages function

  
//   const fetchDeletedMessages = async (page = 1, limit = 10) => {
//   setLoading(true);
//   try {
//     const response = await fetch(`https://server.networkpcb.com/contact/trashed?page=${page}&limit=${limit}`, {
//       cache: "no-store",
//     });

//     if (!response.ok) throw new Error("Failed to fetch deleted messages");

//     const result = await response.json();
//     console.log("Fetched Trashed Contacts:", result);

//     if (!result?.data?.data || !Array.isArray(result.data.data)) {
//       console.error("Unexpected API response format:", result);
//       return;
//     }

//     const formattedMessages = result.data.data.map((msg: any) => ({
//       id: msg.id,
//       name: msg.name || "No Name Provided",
//       email: msg.email || "No Email Provided",
//       message: msg.message || "No message available",
//       mobile: msg.mobile || "No Mobile Provided",
//       deletedAt: msg.deletedAt || "Unknown",
//     }));

//     setMessages(formattedMessages);
//     setTotalMessages(result.data.total); // Use correct path
//     setTotalPages(Math.ceil(result.data.total / limit));
//     setCurrentPage(page);
//   } catch (error) {
//     console.error("Error fetching deleted messages:", error);
//     toast.error("Failed to load deleted messages");
//   } finally {
//     setLoading(false);
//   }
// };


// useEffect(() => {
//   fetchDeletedMessages(currentPage);
// }, [currentPage]); // Include currentPage as a dependency



//   const handleSelectMessage = (messageId: string) => {
//     setSelectedMessages((prev) =>
//       prev.includes(messageId) ? prev.filter((id) => id !== messageId) : [...prev, messageId],
//     )
//   }

//   const handleSelectAll = () => {
//     setSelectedMessages(selectedMessages.length === messages.length ? [] : messages.map((message) => message.id))
//   }

//   // Update the handleRestore function
//   const handleRestore = async () => {
//     try {
//       for (const id of selectedMessages) {
//         const response = await fetch(`https://server.networkpcb.com/contact/restore/${id}`, {
//           method: "PATCH",
//         })
//         if (!response.ok) {
//           throw new Error(`Failed to restore message with id ${id}`)
//         }
//       }
//       toast.success("Messages restored successfully")
//       fetchDeletedMessages(currentPage)
//       setSelectedMessages([])
//     } catch (error) {
//       console.error("Error restoring messages:", error)
//       toast.error("Failed to restore messages")
//     }
//   }


  

//   // Update the handleDelete function

//   const handleDelete = async () => {
//     if (selectedMessages.length === 0) return;
  
//     try {
//       // Send delete requests for all selected messages
//       const deleteRequests = selectedMessages.map((id) =>
//         fetch(`https://server.networkpcb.com/contact/trash/${id}`, {
//           method: "DELETE",
//           headers: { "Content-Type": "application/json" },
//         })
//       );
  
//       // Await all delete operations
//       const responses = await Promise.all(deleteRequests);
//       const failedDeletes = responses.filter((res) => !res.ok);
  
//       if (failedDeletes.length > 0) {
//         throw new Error(`${failedDeletes.length} messages failed to delete`);
//       }
  
//       toast.success("Messages permanently deleted");
  
//       // Refresh the deleted messages list
//       setSelectedMessages([]);
//       fetchDeletedMessages(currentPage);
//     } catch (error) {
//       console.error("Error deleting messages:", error);
//       toast.error("Failed to delete messages");
//     }
//   };
  

//   return (
//     <div className="container mx-auto p-4 min-h-screen ">
//       <Card className="w-full">
//         <CardHeader className="flex flex-row items-center justify-between">
//           <CardTitle className="text-2xl font-bold">Deleted Messages</CardTitle>
//           <Button onClick={() => router.push("/admin/message")} variant="outline">
//             Back to messages
//           </Button>
//         </CardHeader>
//         <CardContent>
//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <Loader2 className="h-8 w-8 animate-spin" />
//             </div>
//           ) : (
//             <>
//               <div className="mb-4 flex justify-between items-center">
//                 <div className="space-x-2">
//                   <Button
//                     onClick={handleRestore}
//                     disabled={selectedMessages.length === 0}
//                     className="bg-green-600 hover:bg-green-700 text-white"
//                   >
//                     <RefreshCw className="mr-2 h-4 w-4" /> Restore Selected
//                   </Button>
//                   <Button
//                     onClick={handleDelete}
//                     disabled={selectedMessages.length === 0}
//                     className="bg-red-600 hover:bg-red-700 text-white"
//                   >
//                     <Trash2 className="mr-2 h-4 w-4" /> Delete Permanently
//                   </Button>
//                 </div>
//                 <Button onClick={() => fetchDeletedMessages(currentPage)} variant="outline">
//                   Refresh
//                 </Button>
//               </div>
//               <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead className="w-[50px]">
//                         <Checkbox
//                           checked={selectedMessages.length === messages.length}
//                           onCheckedChange={handleSelectAll}
//                         />
//                       </TableHead>
//                       <TableHead>Name</TableHead>
//                       <TableHead>Email</TableHead>
//                       <TableHead>Message</TableHead>
//                       <TableHead>Deleted At</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {messages.map((message) => (
//                       <TableRow key={message.id}>
//                         <TableCell>
//                           <Checkbox
//                             checked={selectedMessages.includes(message.id)}
//                             onCheckedChange={() => handleSelectMessage(message.id)}
//                           />
//                         </TableCell>
//                         <TableCell>{message.name}</TableCell>
//                         <TableCell>{message.email}</TableCell>
//                         <TableCell>{message.message || "No message"}</TableCell>
//                         <TableCell>{message.deletedAt ? new Date(message.deletedAt).toLocaleString() : "N/A"}</TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>

//               </Table>
//               <div className="mt-4 flex justify-center">
//                 <Pagination
//                   currentPage={currentPage}
//                   totalPages={totalPages}
//                   onPageChange={(page) => fetchDeletedMessages(page)}
//                 />
//               </div>
//             </>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   )
// }


















"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "@/components/ui/toast"
import { Loader2, Trash2, RefreshCw, ArrowLeft } from "lucide-react"
import { Pagination } from "@/components/ui/pagination"

interface DeletedMessage {
  id: string
  name: string
  email: string
  message: string
  deletedAt: string | null
}

export default function AdminMessageTrash() {
  const [messages, setMessages] = useState<DeletedMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMessages, setSelectedMessages] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalMessages, setTotalMessages] = useState(0)
  const router = useRouter()

  // Update the fetchDeletedMessages function

  const fetchDeletedMessages = async (page = 1, limit = 10) => {
    setLoading(true)
    try {
      const response = await fetch(`https://server.networkpcb.com/contact/trashed?page=${page}&limit=${limit}`, {
        cache: "no-store",
      })

      if (!response.ok) throw new Error("Failed to fetch deleted messages")

      const result = await response.json()
      console.log("Fetched Trashed Contacts:", result)

      if (!result?.data?.data || !Array.isArray(result.data.data)) {
        console.error("Unexpected API response format:", result)
        return
      }

      const formattedMessages = result.data.data.map((msg: any) => ({
        id: msg.id,
        name: msg.name || "No Name Provided",
        email: msg.email || "No Email Provided",
        message: msg.message || "No message available",
        mobile: msg.mobile || "No Mobile Provided",
        deletedAt: msg.deletedAt || "Unknown",
      }))

      setMessages(formattedMessages)
      setTotalMessages(result.data.total) // Use correct path
      setTotalPages(Math.ceil(result.data.total / limit))
      setCurrentPage(page)
    } catch (error) {
      console.error("Error fetching deleted messages:", error)
      toast.error("Failed to load deleted messages")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDeletedMessages(currentPage)
  }, [currentPage]) // Include currentPage as a dependency

  const handleSelectMessage = (messageId: string) => {
    setSelectedMessages((prev) =>
      prev.includes(messageId) ? prev.filter((id) => id !== messageId) : [...prev, messageId],
    )
  }

  const handleSelectAll = () => {
    setSelectedMessages(selectedMessages.length === messages.length ? [] : messages.map((message) => message.id))
  }

  // Update the handleRestore function
  const handleRestore = async () => {
    try {
      for (const id of selectedMessages) {
        const response = await fetch(`https://server.networkpcb.com/contact/restore/${id}`, {
          method: "PATCH",
        })
        if (!response.ok) {
          throw new Error(`Failed to restore message with id ${id}`)
        }
      }
      toast.success("Messages restored successfully")
      fetchDeletedMessages(currentPage)
      setSelectedMessages([])
    } catch (error) {
      console.error("Error restoring messages:", error)
      toast.error("Failed to restore messages")
    }
  }

  // Update the handleDelete function

  const handleDelete = async () => {
    if (selectedMessages.length === 0) return

    try {
      // Send delete requests for all selected messages
      const deleteRequests = selectedMessages.map((id) =>
        fetch(`https://server.networkpcb.com/contact/trash/${id}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        }),
      )

      // Await all delete operations
      const responses = await Promise.all(deleteRequests)
      const failedDeletes = responses.filter((res) => !res.ok)

      if (failedDeletes.length > 0) {
        throw new Error(`${failedDeletes.length} messages failed to delete`)
      }

      toast.success("Messages permanently deleted")

      // Refresh the deleted messages list
      setSelectedMessages([])
      fetchDeletedMessages(currentPage)
    } catch (error) {
      console.error("Error deleting messages:", error)
      toast.error("Failed to delete messages")
    }
  }

  return (
    <div className="container mx-auto p-4 min-h-screen">
      <Card className="w-full shadow-sm">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <CardTitle className="text-xl sm:text-2xl font-bold">Deleted Messages</CardTitle>
          <Button onClick={() => router.push("/admin/message")} variant="outline" size="sm" className="sm:px-4">
            <ArrowLeft className="h-4 w-4 mr-2 hidden sm:inline" />
            Back to messages
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <>
              <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-2">
                <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                  <Button
                    onClick={handleRestore}
                    disabled={selectedMessages.length === 0}
                    className="bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm"
                    size="sm"
                  >
                    <RefreshCw className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                    Restore Selected
                  </Button>
                  <Button
                    onClick={handleDelete}
                    disabled={selectedMessages.length === 0}
                    className="bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm"
                    size="sm"
                  >
                    <Trash2 className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                    Delete Permanently
                  </Button>
                </div>
                <Button
                  onClick={() => fetchDeletedMessages(currentPage)}
                  variant="outline"
                  size="sm"
                  className="ml-auto hidden"
                >
                  Refresh
                </Button>
              </div>
              <div className="rounded-md border overflow-x-auto">
                <Table className="min-w-full">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">
                        <Checkbox
                          checked={selectedMessages.length === messages.length}
                          onCheckedChange={handleSelectAll}
                        />
                      </TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead >Message</TableHead>
                      <TableHead >Deleted At</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {messages.map((message) => (
                      <TableRow key={message.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedMessages.includes(message.id)}
                            onCheckedChange={() => handleSelectMessage(message.id)}
                          />
                        </TableCell>
                        <TableCell>
                          <div>
                            <div>{message.name}</div>
                            <div className="text-xs text-muted-foreground sm:hidden mt-1">{message.email}</div>
                            <div className="text-xs text-muted-foreground md:hidden mt-1 line-clamp-2">
                              {message.message}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{message.email}</TableCell>
                        <TableCell className=" md:table-cell max-w-[200px] truncate">
                          {message.message || "No message"}
                        </TableCell>
                        <TableCell className=" lg:table-cell">
                          {message.deletedAt ? new Date(message.deletedAt).toLocaleString() : "N/A"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => fetchDeletedMessages(page)}
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

