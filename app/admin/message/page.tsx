

// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { AlertCircle, Trash2 } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Pagination } from "@/components/ui/pagination"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"

// interface Message {
//   id: string
//   name: string
//   email: string
//   message: string
//   mobile: string
//   createdAt: string
// }

// async function getMessages(page: number, itemsPerPage: number): Promise<{ data: Message[]; total: number }> {
//   try {
//     const res = await fetch(`https://server.networkpcb.com/contact/?page=${page}&limit=${itemsPerPage}`, {
//       cache: "no-store",
//     })

//     if (!res.ok) {
//       throw new Error(`Failed to fetch messages: ${res.status}`)
//     }

//     const responseData = await res.json()
//     console.log("API response:", responseData) // Debugging log

//     if (responseData?.data?.data && Array.isArray(responseData.data.data)) {
//       const messages = responseData.data.data.map(
//         (item: { id: any; name: any; email: any; mobile: any; message: any; createdAt: any }) => ({
//           id: item.id || crypto.randomUUID(),
//           name: item.name || "No Name Provided",
//           email: item.email || "No Email Provided",
//           mobile: item.mobile || "No mobile number available",
//           message: item.message || "No message available",
//           createdAt: item.createdAt || new Date().toISOString(),
//         }),
//       )
//       return { data: messages, total: responseData.data.total || messages.length }
//     }

//     console.log("Unexpected API response format:", responseData)
//     return { data: [], total: 0 }
//   } catch (error) {
//     console.error("Error fetching messages:", error)
//     throw error
//   }
// }

// async function deleteMessage(id: string): Promise<void> {
//   try {
//     const res = await fetch(`https://server.networkpcb.com/contact/${id}`, {
//       method: "DELETE",
//     })

//     if (!res.ok) {
//       throw new Error(`Failed to delete message: ${res.status}`)
//     }

//     const data = await res.json()
//     console.log("Delete response:", data)
//   } catch (error) {
//     console.error("Error deleting message:", error)
//     throw error
//   }
// }

// export default function AdminMessagesPage() {
//   const [messages, setMessages] = useState<Message[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const itemsPerPage = 10

//   const loadMessages = useCallback(async () => {
//     try {
//       setLoading(true)
//       const { data, total } = await getMessages(currentPage, itemsPerPage)
//       setMessages(data)
//       setTotalPages(Math.ceil(total / itemsPerPage))
//     } catch (error) {
//       setError(error instanceof Error ? error.message : "An unexpected error occurred")
//     } finally {
//       setLoading(false)
//     }
//   }, [currentPage])

//   useEffect(() => {
//     loadMessages()
//   }, [loadMessages])

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page)
//   }

//   const handleDelete = async (id: string) => {
//     try {
//       await deleteMessage(id)
//       toast.success("Message deleted successfully")
//       loadMessages() // Reload messages after deletion
//     } catch (error) {
//       toast.error("Failed to delete message")
//     }
//   }

//   if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>{error}</AlertDescription>
//       </Alert>
//     )

//   return (
//     <div className="mx-auto px-4 py-6">
//       <h1 className="text-2xl font-bold mb-6">Contact Request</h1>
//       {messages.length === 0 ? (
//         <Alert>
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Info</AlertTitle>
//           <AlertDescription>No messages found.</AlertDescription>
//         </Alert>
//       ) : (
//         <>
//           <div className="overflow-x-auto">
//             <TooltipProvider>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Email</TableHead>
//                     <TableHead>Message</TableHead>
//                     <TableHead>Mobile</TableHead>
//                     <TableHead>Date</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {messages.map((message) => (
//                     <Tooltip key={message.id}>
//                       <TooltipTrigger asChild>
//                         <TableRow className="cursor-pointer hover:bg-gray-100">
//                           <TableCell className="font-medium">{message.name}</TableCell>
//                           <TableCell>{message.email}</TableCell>
//                           <TableCell className="max-w-xs truncate">{message.message}</TableCell>
//                           <TableCell>{message.mobile}</TableCell>
//                           <TableCell>{new Date(message.createdAt).toLocaleString()}</TableCell>
//                           <TableCell>
//                             <Button
//                               variant="ghost"
//                               size="icon"
//                               onClick={(e) => {
//                                 e.stopPropagation()
//                                 handleDelete(message.id)
//                               }}
//                             >
//                               <Trash2 className="h-4 w-4" />
//                               <span className="sr-only">Delete</span>
//                             </Button>
//                           </TableCell>
//                         </TableRow>
//                       </TooltipTrigger>
//                       <TooltipContent
//                         side="top"
//                         align="center"
//                         className="w-96 p-4 bg-white border border-gray-200 rounded-lg shadow-lg"
//                       >
//                         <div className="space-y-2">
//                           <h3 className="font-bold text-lg">{message.name}</h3>
//                           <p className="text-sm">{message.email}</p>
//                           <p className="text-sm">{message.mobile}</p>
//                           <p className="text-sm text-gray-500">
//                             Sent on: {new Date(message.createdAt).toLocaleString()}
//                           </p>
//                           <p className="text-sm whitespace-pre-wrap break-words">{message.message}</p>
//                         </div>
//                       </TooltipContent>
//                     </Tooltip>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TooltipProvider>
//           </div>
//           <div className="mt-6 flex justify-center">
//             <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
//           </div>
//         </>
//       )}
//     </div>
//   )
// }














// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { AlertCircle, Trash2 } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Pagination } from "@/components/ui/pagination"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { useRouter } from "next/navigation"

// interface Message {
//   id: string
//   name: string
//   email: string
//   message: string
//   mobile: string
//   createdAt: string
// }

// async function getMessages(page: number, itemsPerPage: number): Promise<{ data: Message[]; total: number }> {
//   try {
//     const res = await fetch(`https://server.networkpcb.com/contact/?page=${page}&limit=${itemsPerPage}`, {
//       cache: "no-store",
//     })

//     if (!res.ok) {
//       throw new Error(`Failed to fetch messages: ${res.status}`)
//     }

//     const responseData = await res.json()
//     console.log("API response:", responseData) // Debugging log

//     if (responseData?.data?.data && Array.isArray(responseData.data.data)) {
//       const messages = responseData.data.data.map(
//         (item: { id: any; name: any; email: any; mobile: any; message: any; createdAt: any }) => ({
//           id: item.id || crypto.randomUUID(),
//           name: item.name || "No Name Provided",
//           email: item.email || "No Email Provided",
//           mobile: item.mobile || "No mobile number available",
//           message: item.message || "No message available",
//           createdAt: item.createdAt || new Date().toISOString(),
//         }),
//       )
//       return { data: messages, total: responseData.data.total || messages.length }
//     }

//     console.log("Unexpected API response format:", responseData)
//     return { data: [], total: 0 }
//   } catch (error) {
//     console.error("Error fetching messages:", error)
//     throw error
//   }
// }

// async function deleteMessage(id: string): Promise<void> {
//   try {
//     const res = await fetch(`https://server.networkpcb.com/contact/${id}`, {
//       method: "DELETE",
//     })

//     if (!res.ok) {
//       throw new Error(`Failed to delete message: ${res.status}`)
//     }

//     const data = await res.json()
//     console.log("Delete response:", data)
//   } catch (error) {
//     console.error("Error deleting message:", error)
//     throw error
//   }
// }

// export default function AdminMessagesPage() {
//   const [messages, setMessages] = useState<Message[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const itemsPerPage = 10

//   const router = useRouter()

//   const loadMessages = useCallback(async () => {
//     try {
//       setLoading(true)
//       const { data, total } = await getMessages(currentPage, itemsPerPage)
//       setMessages(data)
//       setTotalPages(Math.ceil(total / itemsPerPage))
//     } catch (error) {
//       setError(error instanceof Error ? error.message : "An unexpected error occurred")
//     } finally {
//       setLoading(false)
//     }
//   }, [currentPage])

//   useEffect(() => {
//     loadMessages()
//   }, [loadMessages])

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page)
//   }

//   const handleDelete = async (id: string) => {
//     try {
//       await deleteMessage(id)
//       toast.success("Message deleted successfully")
//       loadMessages() // Reload messages after deletion
//     } catch (error) {
//       toast.error("Failed to delete message")
//     }
//   }

//   const handleMessageClick = (id: string) => {
//     router.push(`/admin/message/${id}`)
//   }

//   if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>{error}</AlertDescription>
//       </Alert>
//     )

//   return (
//     <div className="mx-auto px-4 py-6">
//       <h1 className="text-2xl font-bold mb-6">Contact Request</h1>
//       {messages.length === 0 ? (
//         <Alert>
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Info</AlertTitle>
//           <AlertDescription>No messages found.</AlertDescription>
//         </Alert>
//       ) : (
//         <>
//           <div className="overflow-x-auto">
//             <TooltipProvider>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Email</TableHead>
//                     <TableHead>Message</TableHead>
//                     <TableHead>Mobile</TableHead>
//                     <TableHead>Date</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {messages.map((message) => (
//                     <Tooltip key={message.id}>
//                       <TooltipTrigger asChild>
//                         <TableRow
//                           className="cursor-pointer hover:bg-gray-100"
//                           onClick={() => handleMessageClick(message.id)}
//                         >
//                           <TableCell className="font-medium">{message.name}</TableCell>
//                           <TableCell>{message.email}</TableCell>
//                           <TableCell className="max-w-xs truncate">{message.message}</TableCell>
//                           <TableCell>{message.mobile}</TableCell>
//                           <TableCell>{new Date(message.createdAt).toLocaleString()}</TableCell>
//                           <TableCell>
//                             <Button
//                               variant="ghost"
//                               size="icon"
//                               onClick={(e) => {
//                                 e.stopPropagation()
//                                 handleDelete(message.id)
//                               }}
//                             >
//                               <Trash2 className="h-4 w-4" />
//                               <span className="sr-only">Delete</span>
//                             </Button>
//                           </TableCell>
//                         </TableRow>
//                       </TooltipTrigger>
//                       <TooltipContent
//                         side="top"
//                         align="center"
//                         className="w-96 p-4 bg-white border border-gray-200 rounded-lg shadow-lg"
//                       >
//                         <div className="space-y-2">
//                           <h3 className="font-bold text-lg">{message.name}</h3>
//                           <p className="text-sm">{message.email}</p>
//                           <p className="text-sm">{message.mobile}</p>
//                           <p className="text-sm text-gray-500">
//                             Sent on: {new Date(message.createdAt).toLocaleString()}
//                           </p>
//                           <p className="text-sm whitespace-pre-wrap break-words">{message.message}</p>
//                         </div>
//                       </TooltipContent>
//                     </Tooltip>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TooltipProvider>
//           </div>
//           <div className="mt-6 flex justify-center">
//             <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
//           </div>
//         </>
//       )}
//     </div>
//   )
// }









"use client"

import { useState, useEffect, useCallback } from "react"
import { AlertCircle, Trash2, AlertTriangle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Pagination } from "@/components/ui/pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

interface Message {
  id: string
  name: string
  email: string
  message: string
  mobile: string
  createdAt: string
}

interface ErrorResponse {
  statusCode: number
  status: string
  timestamp: string
  version: {
    appVersion: string
    apiVersion: string
  }
  data: null
  error: {
    code: number
    message: string
  }
}

async function getMessages(page: number, itemsPerPage: number): Promise<{ data: Message[]; total: number }> {
  try {
    const res = await fetch(`https://server.networkpcb.com/contact/?page=${page}&limit=${itemsPerPage}`, {
      cache: "no-store",
    })

    if (!res.ok) {
      throw new Error(`Failed to fetch messages: ${res.status}`)
    }

    const responseData = await res.json()
    console.log("API response:", responseData)

    if (responseData?.data?.data && Array.isArray(responseData.data.data)) {
      const messages = responseData.data.data.map(
        (item: { id: any; name: any; email: any; mobile: any; message: any; createdAt: any }) => ({
          id: item.id || crypto.randomUUID(),
          name: item.name || "No Name Provided",
          email: item.email || "No Email Provided",
          mobile: item.mobile || "No mobile number available",
          message: item.message || "No message available",
          createdAt: item.createdAt || new Date().toISOString(),
        }),
      )
      return { data: messages, total: responseData.data.total || messages.length }
    }

    console.log("Unexpected API response format:", responseData)
    return { data: [], total: 0 }
  } catch (error) {
    console.error("Error fetching messages:", error)
    throw error
  }
}

async function deleteMessage(id: string): Promise<void> {
  const res = await fetch(`https://server.networkpcb.com/contact/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) {
    const errorData: ErrorResponse = await res.json()
    throw new Error(errorData.error.message || "Failed to delete message")
  }

  const data = await res.json()
  console.log("Delete response:", data)
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [messageToDelete, setMessageToDelete] = useState<string | null>(null)
  const itemsPerPage = 10

  const router = useRouter()

  const loadMessages = useCallback(async () => {
    try {
      setLoading(true)
      const { data, total } = await getMessages(currentPage, itemsPerPage)
      setMessages(data)
      setTotalPages(Math.ceil(total / itemsPerPage))
    } catch (error) {
      setError(error instanceof Error ? error.message : "An unexpected error occurred")
    } finally {
      setLoading(false)
    }
  }, [currentPage])

  useEffect(() => {
    loadMessages()
  }, [loadMessages])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleDelete = async (id: string) => {
    setMessageToDelete(id)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = async () => {
    if (!messageToDelete) return

    try {
      await deleteMessage(messageToDelete)
      toast.success("Message moved to trash successfully")
      loadMessages()
    } catch (error) {
      console.error("Error deleting message:", error)
      setDeleteError(error instanceof Error ? error.message : "Failed to move message to trash")
    } finally {
      setIsDeleteDialogOpen(false)
      setMessageToDelete(null)
    }
  }

  const handleMessageClick = (id: string) => {
    router.push(`/admin/message/${id}`)
  }

  if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>
  if (error)
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )

  return (
    <div className="mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">Contact Request</h1>
      {messages.length === 0 ? (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Info</AlertTitle>
          <AlertDescription>No messages found.</AlertDescription>
        </Alert>
      ) : (
        <>
          <div className="overflow-x-auto">
            <TooltipProvider>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Mobile</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messages.map((message) => (
                    <Tooltip key={message.id}>
                      <TooltipTrigger asChild>
                        <TableRow
                          className="cursor-pointer hover:bg-gray-100"
                          onClick={() => handleMessageClick(message.id)}
                        >
                          <TableCell className="font-medium">{message.name}</TableCell>
                          <TableCell>{message.email}</TableCell>
                          <TableCell className="max-w-xs truncate">{message.message}</TableCell>
                          <TableCell>{message.mobile}</TableCell>
                          <TableCell>{new Date(message.createdAt).toLocaleString()}</TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleDelete(message.id)
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Delete</span>
                            </Button>
                          </TableCell>
                        </TableRow>
                      </TooltipTrigger>
                      <TooltipContent
                        side="top"
                        align="center"
                        className="w-96 p-4 bg-white border border-gray-200 rounded-lg shadow-lg"
                      >
                        <div className="space-y-2">
                          <h3 className="font-bold text-lg">{message.name}</h3>
                          <p className="text-sm">{message.email}</p>
                          <p className="text-sm">{message.mobile}</p>
                          <p className="text-sm text-gray-500">
                            Sent on: {new Date(message.createdAt).toLocaleString()}
                          </p>
                          <p className="text-sm whitespace-pre-wrap break-words">{message.message}</p>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </TableBody>
              </Table>
            </TooltipProvider>
          </div>
          <div className="mt-6 flex justify-center">
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
          </div>
        </>
      )}

      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to move this message to trash? This action can be undone from the trash.
            </DialogDescription>
          </DialogHeader>
          {deleteError && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{deleteError}</AlertDescription>
            </Alert>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Move to Trash
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

