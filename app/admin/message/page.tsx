




// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { AlertCircle } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Pagination } from "@/components/ui/pagination"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

// interface Message {
//   id: string
//   name: string
//   email: string
//   message: string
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
//         (item: { id: any; name: any; email: any; message: any; createdAt: any }) => ({
//           id: item.id || crypto.randomUUID(),
//           name: item.name || "No Name Provided",
//           email: item.email || "No Email Provided",
//           message: item.message || "No message available",
//           createdAt: item.createdAt || new Date().toISOString(),
//         }),
//       )
//       return { data: messages, total: responseData.total || messages.length }
//     }

//     console.log("Unexpected API response format:", responseData)
//     return { data: [], total: 0 }
//   } catch (error) {
//     console.error("Error fetching messages:", error)
//     throw error
//   }
// }

// export default function AdminMessagesPage() {
//   const [messages, setMessages] = useState<Message[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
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

//   const handleMessageClick = (message: Message) => {
//     setSelectedMessage(message)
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
//     <div className="container mx-auto px-4 py-6">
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
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>Name</TableHead>
//                   <TableHead>Email</TableHead>
//                   <TableHead>Message</TableHead>
//                   <TableHead>Date</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {messages.map((message) => (
//                   <TableRow
//                     key={message.id}
//                     onClick={() => handleMessageClick(message)}
//                     className="cursor-pointer hover:bg-gray-100"
//                   >
//                     <TableCell className="font-medium">{message.name}</TableCell>
//                     <TableCell>{message.email}</TableCell>
//                     <TableCell className="max-w-xs truncate">{message.message}</TableCell>
//                     <TableCell>{new Date(message.createdAt).toLocaleString()}</TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </div>
//           <div className="mt-6 flex justify-center">
//             <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
//           </div>
//         </>
//       )}

//       <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
//         <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto flex flex-col custom-scrollbar">
//           <DialogHeader>
//             <DialogTitle className="text-xl">{selectedMessage?.name}</DialogTitle>
//             <DialogDescription className="text-sm">{selectedMessage?.email}</DialogDescription>
//           </DialogHeader>
//           <div className="mt-4 max-h-[60vh] overflow-y-auto px-4 py-2 custom-scrollbar bg-gray-50 rounded-md">
//             <p className="text-sm text-gray-500 mb-2">
//               Sent on: {selectedMessage && new Date(selectedMessage.createdAt).toLocaleString()}
//             </p>
//             <p className="text-base whitespace-pre-wrap break-words">{selectedMessage?.message}</p>
//           </div>
//         </DialogContent>
//       </Dialog>

//       <style jsx global>{`
//         .custom-scrollbar {
//           scrollbar-width: thin;
//           scrollbar-color: #cbd5e0 #f1f5f9;
//         }
//         .custom-scrollbar::-webkit-scrollbar {
//           width: 8px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-track {
//           background: #f1f5f9;
//           border-radius: 4px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb {
//           background-color: #cbd5e0;
//           border-radius: 4px;
//           border: 2px solid #f1f5f9;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb:hover {
//           background-color: #a0aec0;
//         }
//       `}</style>
//     </div>
//   )
// }
















"use client"

import { useState, useEffect, useCallback } from "react"
import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Pagination } from "@/components/ui/pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface Message {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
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
    console.log("API response:", responseData) // Debugging log

    if (responseData?.data?.data && Array.isArray(responseData.data.data)) {
      const messages = responseData.data.data.map(
        (item: { id: any; name: any; email: any; message: any; createdAt: any }) => ({
          id: item.id || crypto.randomUUID(),
          name: item.name || "No Name Provided",
          email: item.email || "No Email Provided",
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

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const itemsPerPage = 10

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
    <div className="container mx-auto px-4 py-6">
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
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messages.map((message) => (
                    <Tooltip key={message.id}>
                      <TooltipTrigger asChild>
                        <TableRow className="cursor-pointer hover:bg-gray-100">
                          <TableCell className="font-medium">{message.name}</TableCell>
                          <TableCell>{message.email}</TableCell>
                          <TableCell className="max-w-xs truncate">{message.message}</TableCell>
                          <TableCell>{new Date(message.createdAt).toLocaleString()}</TableCell>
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
    </div>
  )
}

