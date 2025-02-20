


// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { AlertCircle, Trash2, AlertTriangle } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Pagination } from "@/components/ui/pagination"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { useRouter } from "next/navigation"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
// } from "@/components/ui/dialog"

// interface Message {
//   id: string
//   name: string
//   email: string
//   message: string
//   mobile: string
//   createdAt: string
// }

// interface ErrorResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: null
//   error: {
//     code: number
//     message: string
//   }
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
//     console.log("API response:", responseData)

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




// async function moveMessageToTrash(id: string): Promise<void> {
//   try {
//     const res = await fetch(`https://server.networkpcb.com/contact/${id}/trash`, {
//       method: "PATCH",
//     });

//     if (!res.ok) {
//       const errorData = await res.json();
//       throw new Error(errorData?.error?.message || "Failed to move message to trash");
//     }

//     console.log("Move to trash response:", await res.json());
//   } catch (error) {
//     console.error("Error moving message to trash:", error);
//     throw error;
//   }
// }



// export default function AdminMessagesPage() {
//   const [messages, setMessages] = useState<Message[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [deleteError, setDeleteError] = useState<string | null>(null)
//   const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
//   const [messageToDelete, setMessageToDelete] = useState<string | null>(null)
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
//     setMessageToDelete(id)
//     setIsDeleteDialogOpen(true)
//   }




//   const confirmDelete = async () => {
//     if (!messageToDelete) return;

//     try {
//       await moveMessageToTrash(messageToDelete);
//       toast.success("Message moved to trash successfully");

//       // Remove the deleted message from state
//       setMessages((prevMessages) => prevMessages.filter((msg) => msg.id !== messageToDelete));

//     } catch (error) {
//       console.error("Error moving message to trash:", error);
//       setDeleteError(error instanceof Error ? error.message : "Failed to move message to trash");
//     } finally {
//       setIsDeleteDialogOpen(false);
//       setMessageToDelete(null);
//     }
//   };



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

//       <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Move to Trash</DialogTitle>
//             <DialogDescription>
//               Are you sure you want to move this message to trash? You can restore it from the trash later if needed.
//             </DialogDescription>
//           </DialogHeader>
//           {deleteError && (
//             <Alert variant="destructive">
//               <AlertTriangle className="h-4 w-4" />
//               <AlertTitle>Error</AlertTitle>
//               <AlertDescription>{deleteError}</AlertDescription>
//             </Alert>
//           )}
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
//               Cancel
//             </Button>
//             <Button variant="destructive" onClick={confirmDelete}>
//               Move to Trash
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }




















// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { AlertCircle, Trash2, AlertTriangle, Download, MoreHorizontal } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Pagination } from "@/components/ui/pagination"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { useRouter } from "next/navigation"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
// } from "@/components/ui/dialog"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import jsPDF from "jspdf"
// import autoTable from "jspdf-autotable"


// interface Message {
//   id: string
//   name: string
//   email: string
//   message: string
//   mobile: string
//   createdAt: string
// }

// interface ErrorResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: null
//   error: {
//     code: number
//     message: string
//   }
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
//     console.log("API response:", responseData)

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

// async function moveMessageToTrash(id: string): Promise<void> {
//   try {
//     const res = await fetch(`https://server.networkpcb.com/contact/${id}/trash`, {
//       method: "PATCH",
//     })

//     if (!res.ok) {
//       const errorData = await res.json()
//       throw new Error(errorData?.error?.message || "Failed to move message to trash")
//     }

//     console.log("Move to trash response:", await res.json())
//   } catch (error) {
//     console.error("Error moving message to trash:", error)
//     throw error
//   }
// }

// export default function AdminMessagesPage() {
//   const [messages, setMessages] = useState<Message[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [deleteError, setDeleteError] = useState<string | null>(null)
//   const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
//   const [messageToDelete, setMessageToDelete] = useState<string | null>(null)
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
//     setMessageToDelete(id)
//     setIsDeleteDialogOpen(true)
//   }

//   const confirmDelete = async () => {
//     if (!messageToDelete) return

//     try {
//       await moveMessageToTrash(messageToDelete)
//       toast.success("Message moved to trash successfully")

//       // Remove the deleted message from state
//       setMessages((prevMessages) => prevMessages.filter((msg) => msg.id !== messageToDelete))
//     } catch (error) {
//       console.error("Error moving message to trash:", error)
//       setDeleteError(error instanceof Error ? error.message : "Failed to move message to trash")
//     } finally {
//       setIsDeleteDialogOpen(false)
//       setMessageToDelete(null)
//     }
//   }

//   const handleMessageClick = (id: string) => {
//     router.push(`/admin/message/${id}`)
//   }

//   const exportToPDF = () => {
//     const doc = new jsPDF()

//     // Add title
//     doc.setFontSize(18)
//     doc.setTextColor(0, 0, 0)
//     doc.text("Contact Messages", 14, 22)

//     // Add date
//     doc.setFontSize(11)
//     doc.setTextColor(100)
//     doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30)

//     // Add table
//     const tableColumn = ["Name", "Email", "Message", "Mobile", "Date"]
//     const tableRows = messages.map((message) => [
//       message.name,
//       message.email,
//       message.message.substring(0, 30) + "...",
//       message.mobile,
//       new Date(message.createdAt).toLocaleString(),
//     ])

//     doc.autoTable({
//       head: [tableColumn],
//       body: tableRows,
//       startY: 40,
//       styles: { fontSize: 10, cellPadding: 3 },
//       columnStyles: {
//         0: { cellWidth: 30 },
//         1: { cellWidth: 50 },
//         2: { cellWidth: 50 },
//         3: { cellWidth: 30 },
//         4: { cellWidth: 30 },
//       },
//       alternateRowStyles: { fillColor: [245, 245, 245] },
//       headStyles: { fillColor: [41, 128, 185], textColor: 255 },
//     })


    


//     doc.save("contact_messages.pdf")
//     toast.success("PDF exported successfully")
//   }

//   const exportSingleMessageToPDF = (message: Message) => {
//     const doc = new jsPDF()

//     // Add title
//     doc.setFontSize(18)
//     doc.setTextColor(0, 0, 0)
//     doc.text("Contact Message Details", 14, 22)

//     // Add date
//     doc.setFontSize(11)
//     doc.setTextColor(100)
//     doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30)

//     // Add message details
//     doc.setFontSize(12)
//     doc.setTextColor(0, 0, 0)

//     const addField = (label: string, value: string, y: number) => {
//       doc.setFont(undefined, "bold")
//       doc.text(`${label}:`, 14, y)
//       doc.setFont(undefined, "normal")
//       doc.text(value, 45, y)
//     }


   


//     addField("Name", message.name, 45)
//     addField("Email", message.email, 55)
//     addField("Mobile", message.mobile, 65)
//     addField("Date", new Date(message.createdAt).toLocaleString(), 75)

//   //   // Add message content
//     doc.setFont(undefined, "bold")
//     doc.text("Message:", 14, 90)
//     doc.setFont(undefined, "normal")
//     const messageLines = doc.splitTextToSize(message.message, 180)
//     doc.text(messageLines, 14, 100)

//     doc.save(`contact_message_${message.id}.pdf`)
//     toast.success("PDF exported successfully")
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
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold">Contact Request</h1>
//         <Button onClick={exportToPDF}>
//           <Download className="mr-2 h-4 w-4" /> Export All to PDF
//         </Button>
//       </div>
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
//                             <DropdownMenu>
//                               <DropdownMenuTrigger asChild>
//                                 <Button variant="ghost" className="h-8 w-8 p-0">
//                                   <span className="sr-only">Open menu</span>
//                                   <MoreHorizontal className="h-4 w-4" />
//                                 </Button>
//                               </DropdownMenuTrigger>
//                               <DropdownMenuContent align="end">
//                                 <DropdownMenuLabel>Actions</DropdownMenuLabel>
//                                 <DropdownMenuItem
//                                   onClick={(e) => {
//                                     e.stopPropagation()
//                                     handleDelete(message.id)
//                                   }}
//                                 >
//                                   <Trash2 className="mr-2 h-4 w-4" />
//                                   <span>Delete</span>
//                                 </DropdownMenuItem>
//                                 <DropdownMenuItem
//                                   onClick={(e) => {
//                                     e.stopPropagation()
//                                     exportSingleMessageToPDF(message)
//                                   }}
//                                 >
//                                   <Download className="mr-2 h-4 w-4" />
//                                   <span>Export</span>
//                                 </DropdownMenuItem>
//                               </DropdownMenuContent>
//                             </DropdownMenu>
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

//       <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Move to Trash</DialogTitle>
//             <DialogDescription>
//               Are you sure you want to move this message to trash? You can restore it from the trash later if needed.
//             </DialogDescription>
//           </DialogHeader>
//           {deleteError && (
//             <Alert variant="destructive">
//               <AlertTriangle className="h-4 w-4" />
//               <AlertTitle>Error</AlertTitle>
//               <AlertDescription>{deleteError}</AlertDescription>
//             </Alert>
//           )}
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
//               Cancel
//             </Button>
//             <Button variant="destructive" onClick={confirmDelete}>
//               Move to Trash
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }
















"use client"

import { useState, useEffect, useCallback } from "react"
import { AlertCircle, Trash2, AlertTriangle, Download, MoreHorizontal } from "lucide-react"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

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

async function moveMessageToTrash(id: string): Promise<void> {
  try {
    const res = await fetch(`https://server.networkpcb.com/contact/${id}/trash`, {
      method: "PATCH",
    })

    if (!res.ok) {
      const errorData = await res.json()
      throw new Error(errorData?.error?.message || "Failed to move message to trash")
    }

    console.log("Move to trash response:", await res.json())
  } catch (error) {
    console.error("Error moving message to trash:", error)
    throw error
  }
}

const exportSingleMessageToPDF = (message: Message) => {
  const doc = new jsPDF()

  // Add title
  doc.setFontSize(18)
  doc.setTextColor(0, 0, 0)
  doc.text("Contact Message Details", 14, 22)

  // Add date
  doc.setFontSize(11)
  doc.setTextColor(100)
  doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30)

  // Add message details
  doc.setFontSize(12)
  doc.setTextColor(0, 0, 0)

  const addField = (label: string, value: string, y: number) => {
    doc.setFont("helvetica", "bold")
    doc.text(`${label}:`, 14, y)
    doc.setFont("helvetica", "normal")
    doc.text(value, 45, y)
  }

  addField("Name", message.name, 45)
  addField("Email", message.email, 55)
  addField("Mobile", message.mobile, 65)
  addField("Date", new Date(message.createdAt).toLocaleString(), 75)

  // Add message content
  doc.setFont("helvetica", "bold")
  doc.text("Message:", 14, 90)
  doc.setFont("helvetica", "normal")
  const messageLines = doc.splitTextToSize(message.message, 180)
  doc.text(messageLines, 14, 100)

  doc.save(`contact_message_${message.id}.pdf`)
  toast.success("PDF exported successfully")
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
      await moveMessageToTrash(messageToDelete)
      toast.success("Message moved to trash successfully")

      // Remove the deleted message from state
      setMessages((prevMessages) => prevMessages.filter((msg) => msg.id !== messageToDelete))
    } catch (error) {
      console.error("Error moving message to trash:", error)
      setDeleteError(error instanceof Error ? error.message : "Failed to move message to trash")
    } finally {
      setIsDeleteDialogOpen(false)
      setMessageToDelete(null)
    }
  }

  const handleMessageClick = (id: string) => {
    router.push(`/admin/message/${id}`)
  }

  const exportToPDF = () => {
    const doc = new jsPDF()

    // Add title
    doc.setFontSize(18)
    doc.setTextColor(0, 0, 0)
    doc.text("Contact Messages", 14, 22)

    // Add date
    doc.setFontSize(11)
    doc.setTextColor(100)
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30)

    // Add table
    const tableColumn = ["Name", "Email", "Message", "Mobile", "Date"]
    const tableRows = messages.map((message) => [
      message.name,
      message.email,
      message.message.substring(0, 30) + "...",
      message.mobile,
      new Date(message.createdAt).toLocaleString(),
    ])

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 40,
      styles: { fontSize: 10, cellPadding: 3 },
      columnStyles: {
        0: { cellWidth: 30 },
        1: { cellWidth: 50 },
        2: { cellWidth: 50 },
        3: { cellWidth: 30 },
        4: { cellWidth: 30 },
      },
      alternateRowStyles: { fillColor: [245, 245, 245] },
      headStyles: { fillColor: [41, 128, 185], textColor: 255 },
    })

    doc.save("contact_messages.pdf")
    toast.success("PDF exported successfully")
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
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Contact Request</h1>
        <Button onClick={exportToPDF}>
          <Download className="mr-2 h-4 w-4" /> Export All to PDF
        </Button>
      </div>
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
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <span className="sr-only">Open menu</span>
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleDelete(message.id)
                                  }}
                                >
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  <span>Delete</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    exportSingleMessageToPDF(message)
                                  }}
                                >
                                  <Download className="mr-2 h-4 w-4" />
                                  <span>Export</span>
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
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
            <DialogTitle>Move to Trash</DialogTitle>
            <DialogDescription>
              Are you sure you want to move this message to trash? You can restore it from the trash later if needed.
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

