

// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { AlertCircle } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Pagination } from "@/components/ui/pagination"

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
//     <div className="mx-auto px-4 sm:px-6 py-6 sm:py-10">
//       <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Admin Messages</h1>
//       {messages.length === 0 ? (
//         <Alert>
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Info</AlertTitle>
//           <AlertDescription>No messages found.</AlertDescription>
//         </Alert>
//       ) : (
//         <>
//           <div className="space-y-4 sm:space-y-6">
//             {messages.map((message) => (
//               <Card key={message.id}>
//                 <CardHeader>
//                   <CardTitle className="text-lg sm:text-xl">{message.name}</CardTitle>
//                   <CardDescription className="text-sm break-all">{message.email}</CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                   <p className="text-xs sm:text-sm text-gray-500 mb-2">
//                     Sent on: {new Date(message.createdAt).toLocaleString()}
//                   </p>
//                   <p className="text-sm sm:text-base">{message.message}</p>
//                 </CardContent>
//               </Card>
//             ))}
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Pagination } from "@/components/ui/pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MessageDetailsModal } from "@/components/message-details-modal"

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
      return { data: messages, total: responseData.total || messages.length }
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
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const itemsPerPage = 10
  const previewLength = 10 // Number of characters to display before "View More"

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

  const handleViewMore = (message: Message) => {
    setSelectedMessage(message)
    setIsModalOpen(true)
  }

  const truncateMessage = (message: string) => {
    if (message.length <= previewLength) return message
    return `${message.slice(0, previewLength)}...`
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
      {messages.length === 0 ? (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Info</AlertTitle>
          <AlertDescription>No messages found.</AlertDescription>
        </Alert>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Contact Messages</CardTitle>
          </CardHeader>
          <CardContent>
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
                  <TableRow key={message.id}>
                    <TableCell className="font-medium">{message.name}</TableCell>
                    <TableCell>{message.email}</TableCell>
                    <TableCell>
                      {truncateMessage(message.message)}
                      {message.message.length > previewLength && (
                        <Button
                          variant="link"
                          size="sm"
                          className="p-0 h-auto ml-1"
                          onClick={() => handleViewMore(message)}
                        >
                          View More
                        </Button>
                      )}
                    </TableCell>
                    <TableCell>{new Date(message.createdAt).toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
      <div className="mt-6 flex justify-center">
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
      </div>
      <MessageDetailsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} message={selectedMessage} />
    </div>
  )
}

