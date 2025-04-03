
// "use client"

// import { Pagination } from "@/components/ui/pagination"

// import { useState, useEffect } from "react"
// import { AlertCircle, Trash2, AlertTriangle, Eye, FileText, Printer } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
//   console.log(`Fetching messages for page ${page} with ${itemsPerPage} items per page`)
//   try {
//     const res = await fetch(`https://server.networkpcb.com/contact/?page=${page}&limit=${itemsPerPage}`, {
//       cache: "no-store",
//     })

//     console.log(`Response status: ${res.status}`)

//     if (!res.ok) {
//       const errorText = await res.text()
//       console.error(`Error response text: ${errorText}`)
//       throw new Error(`Failed to fetch messages: ${res.status} ${res.statusText}. ${errorText}`)
//     }

//     const responseData = await res.json()
//     console.log("API response:", JSON.stringify(responseData, null, 2))

//     if (responseData?.data?.data && Array.isArray(responseData.data.data)) {
//       const messages = responseData.data.data.map(
//         (item: { id: any; name: any; email: any; mobile: any; message: any; createdAt: any }) => ({
//           id: item.id || crypto.randomUUID(),
//           name: item.name || "N/A",
//           email: item.email || "N/A",
//           mobile: item.mobile || "N/A",
//           message: item.message || "N/A",
//           createdAt: item.createdAt || new Date().toISOString(),
//         }),
//       )
//       return { data: messages, total: responseData.data.total || messages.length }
//     }

//     console.error("Unexpected API response format:", JSON.stringify(responseData, null, 2))
//     throw new Error("Unexpected API response format")
//   } catch (error) {
//     console.error("Error in getMessages:", error)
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

// const exportSingleMessageToPDF = (message: Message) => {
//   const doc = new jsPDF()

//   // Add title
//   doc.setFontSize(18)
//   doc.setTextColor(0, 0, 0)
//   doc.text("Contact Message Details", 14, 22)

//   // Add date
//   doc.setFontSize(11)
//   doc.setTextColor(100)
//   doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30)

//   // Add message details
//   doc.setFontSize(12)
//   doc.setTextColor(0, 0, 0)

//   const addField = (label: string, value: string, y: number) => {
//     doc.setFont("helvetica", "bold")
//     doc.text(`${label}:`, 14, y)
//     doc.setFont("helvetica", "normal")
//     doc.text(value, 45, y)
//   }

//   addField("Name", message.name, 45)
//   addField("Email", message.email, 55)
//   addField("Mobile", message.mobile, 65)
//   addField("Date", new Date(message.createdAt).toLocaleString(), 75)

//   // Add message content
//   doc.setFont("helvetica", "bold")
//   doc.text("Message:", 14, 90)
//   doc.setFont("helvetica", "normal")
//   const messageLines = doc.splitTextToSize(message.message, 180)
//   doc.text(messageLines, 14, 100)

//   doc.save(`contact_message_${message.id}.pdf`)
//   toast.success("PDF exported successfully")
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

//   // Simplified loadMessages function without useCallback
//   const loadMessages = async (page: number) => {
//     console.log("loadMessages called for page:", page)
//     try {
//       setLoading(true)
//       setError(null)
//       const { data, total } = await getMessages(page, itemsPerPage)
//       setMessages(data)
//       setTotalPages(Math.ceil(total / itemsPerPage))
//     } catch (error) {
//       console.error("Error in loadMessages:", error)
//       setError(error instanceof Error ? error.message : "An unexpected error occurred while fetching messages")
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Initial load
//   useEffect(() => {
//     loadMessages(currentPage)
//   }, []) // Only run on mount

//   const handlePageChange = (page: number) => {
//     console.log("Page changed to:", page)
//     setCurrentPage(page)
//     loadMessages(page) // Directly load messages for the new page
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

//     autoTable(doc, {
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

//   const handlePrint = (message: Message) => {
//     const printWindow = window.open("", "_blank")
//     if (printWindow) {
//       printWindow.document.write(`
//       <html>
//         <head>
//           <title>Print Message</title>
//           <style>
//             body { font-family: Arial, sans-serif; line-height: 1.6; }
//             h1 { color: #333; }
//             p { margin-bottom: 10px; }
//           </style>
//         </head>
//         <body>
//           <h1>Message Details</h1>
//           <p><strong>Name:</strong> ${message.name}</p>
//           <p><strong>Email:</strong> ${message.email}</p>
//           <p><strong>Mobile:</strong> ${message.mobile}</p>
//           <p><strong>Date:</strong> ${new Date(message.createdAt).toLocaleString()}</p>
//           <p><strong>Message:</strong></p>
//           <p>${message.message}</p>
//         </body>
//       </html>
//     `)
//       printWindow.document.close()
//       printWindow.print()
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
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-xl font-bold">Contact Request</h1>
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
//                     <TableHead>Date</TableHead>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Email</TableHead>
//                     <TableHead>Contact Number</TableHead>
//                     <TableHead>Message</TableHead>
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
//                           <TableCell>{new Date(message.createdAt).toLocaleString()}</TableCell>
//                           <TableCell className="font-medium">{message.name}</TableCell>
//                           <TableCell>{message.email}</TableCell>
//                           <TableCell>{message.mobile}</TableCell>
//                           <TableCell className="max-w-xs truncate">{message.message}</TableCell>

//                           <TableCell>
//                             <div className="flex space-x-2">
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={(e) => {
//                                       e.stopPropagation()
//                                       handleMessageClick(message.id)
//                                     }}
//                                   >
//                                     <span className="sr-only">View</span>
//                                     <Eye className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>View</TooltipContent>
//                               </Tooltip>
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={(e) => {
//                                       e.stopPropagation()
//                                       exportSingleMessageToPDF(message)
//                                     }}
//                                   >
//                                     <span className="sr-only">Export PDF</span>
//                                     <FileText className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>Export PDF</TooltipContent>
//                               </Tooltip>
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={(e) => {
//                                       e.stopPropagation()
//                                       handlePrint(message)
//                                     }}
//                                   >
//                                     <span className="sr-only">Print</span>
//                                     <Printer className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>Print</TooltipContent>
//                               </Tooltip>
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={(e) => {
//                                       e.stopPropagation()
//                                       handleDelete(message.id)
//                                     }}
//                                   >
//                                     <span className="sr-only">Delete</span>
//                                     <Trash2 className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>Trash</TooltipContent>
//                               </Tooltip>
//                             </div>
//                           </TableCell>
//                         </TableRow>
//                       </TooltipTrigger>
//                       <TooltipContent
//                         side="top"
//                         align="center"
//                         className="w-96 p-4 bg-white border border-gray-200 rounded-lg shadow-lg"
//                       >
//                         <div className="space-y-2">
//                           <p className="text-sm text-gray-500">
//                             Sent on: {new Date(message.createdAt).toLocaleString()}
//                           </p>
//                           <h3 className="font-bold text-lg">{message.name}</h3>
//                           <p className="text-sm">{message.email}</p>
//                           <p className="text-sm">{message.mobile}</p>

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
//             <Pagination
//               currentPage={currentPage}
//               totalPages={totalPages}
//               onPageChange={(page) => {
//                 console.log("Changing to page:", page)
//                 handlePageChange(page)
//               }}
//             />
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

// import { useState, useEffect } from "react"
// import { AlertCircle, Trash2, AlertTriangle, Eye, FileText, Printer } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
// import { Pagination } from "@/components/ui/pagination"
// import { MessageToolbar, type MessageFilterParams } from "@/components/admin/message/message-toolbar"
// import jsPDF from "jspdf"

// interface Message {
//   id: string
//   name: string
//   email: string
//   message: string
//   mobile: string
//   createdAt: string
//   status?: "read" | "unread" | "replied"
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function AdminMessagesPage() {
//   const router = useRouter()
//   const [messages, setMessages] = useState<Message[]>([])
//   const [filteredMessages, setFilteredMessages] = useState<Message[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [itemsPerPage, setItemsPerPage] = useState(10)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [deleteError, setDeleteError] = useState<string | null>(null)
//   const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
//   const [messageToDelete, setMessageToDelete] = useState<string | null>(null)

//   // Search filters state
//   const [searchFilters, setSearchFilters] = useState<MessageFilterParams>({
//     query: "",
//     fromDate: undefined,
//     toDate: undefined,
//     status: "",
//   })

//   // Load messages with filters
//   const loadMessages = async (page: number, filters: MessageFilterParams) => {
//     try {
//       setLoading(true)
//       setError(null)

//       // In a real application, you would pass these filters to your API
//       // For now, we'll fetch all messages and filter them client-side
//       const response = await fetch(`${API_BASE_URL}/contact/?page=${page}&limit=${itemsPerPage}`, {
//         cache: "no-store",
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to fetch messages: ${response.status}`)
//       }

//       const responseData = await response.json()

//       if (responseData?.data?.data && Array.isArray(responseData.data.data)) {
//         // Map API response to our Message interface
//         const messages = responseData.data.data.map((item: any) => ({
//           id: item.id || crypto.randomUUID(),
//           name: item.name || "N/A",
//           email: item.email || "N/A",
//           mobile: item.mobile || "N/A",
//           message: item.message || "N/A",
//           createdAt: item.createdAt || new Date().toISOString(),
//           // For demo purposes, randomly assign a status
//           status: ["read", "unread", "replied"][Math.floor(Math.random() * 3)] as "read" | "unread" | "replied",
//         }))

//         // Apply filters (this would normally be done server-side)
//         const filtered = applyFilters(messages, filters)

//         setMessages(messages)
//         setFilteredMessages(filtered)

//         // Calculate total pages based on filtered results
//         const total = Math.ceil(filtered.length / itemsPerPage)
//         setTotalPages(total > 0 ? total : 1)
//       } else {
//         setMessages([])
//         setFilteredMessages([])
//         setTotalPages(1)
//       }
//     } catch (error) {
//       console.error("Error loading messages:", error)
//       setError(error instanceof Error ? error.message : "An unexpected error occurred")
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Apply filters to messages (client-side filtering)
//   const applyFilters = (messages: Message[], filters: MessageFilterParams): Message[] => {
//     return messages.filter((message) => {
//       // Text search filter
//       if (filters.query && filters.query.trim() !== "") {
//         const query = filters.query.toLowerCase()
//         const matchesQuery =
//           message.name.toLowerCase().includes(query) ||
//           message.email.toLowerCase().includes(query) ||
//           message.message.toLowerCase().includes(query)

//         if (!matchesQuery) return false
//       }

//       // Date range filter
//       if (filters.fromDate) {
//         const fromDate = new Date(filters.fromDate)
//         const messageDate = new Date(message.createdAt)
//         if (messageDate < fromDate) return false
//       }

//       if (filters.toDate) {
//         const toDate = new Date(filters.toDate)
//         // Set to end of day
//         toDate.setHours(23, 59, 59, 999)
//         const messageDate = new Date(message.createdAt)
//         if (messageDate > toDate) return false
//       }

//       // Status filter
//       if (filters.status && filters.status !== "") {
//         if (message.status !== filters.status) return false
//       }

//       return true
//     })
//   }

//   // Initial load
//   useEffect(() => {
//     loadMessages(currentPage, searchFilters)
//   }, [currentPage, itemsPerPage])

//   // Handle search filter changes
//   const handleSearchChange = (search: MessageFilterParams, page?: number) => {
//     setSearchFilters(search)
//     if (page !== undefined) {
//       setCurrentPage(page)
//     }
//   }

//   // Handle filter submission
//   const handleFilterSubmit = (search: MessageFilterParams) => {
//     setCurrentPage(1) // Reset to first page when applying new filters
//     loadMessages(1, search)
//   }

//   // Handle filter reset
//   const handleFilterReset = () => {
//     const resetFilters = {
//       query: "",
//       fromDate: undefined,
//       toDate: undefined,
//       status: "",
//     }
//     setSearchFilters(resetFilters)
//     setCurrentPage(1)
//     loadMessages(1, resetFilters)
//   }

//   // Handle rows per page change
//   const handleRowsPerPageChange = (rows: number) => {
//     setItemsPerPage(rows)
//     setCurrentPage(1) // Reset to first page when changing rows per page
//   }

//   // Handle page change
//   const handlePageChange = (page: number) => {
//     setCurrentPage(page)
//   }

//   // Handle message deletion
//   const handleDelete = (id: string) => {
//     setMessageToDelete(id)
//     setIsDeleteDialogOpen(true)
//   }

//   // Confirm message deletion
//   const confirmDelete = async () => {
//     if (!messageToDelete) return

//     try {
//       const response = await fetch(`${API_BASE_URL}/contact/${messageToDelete}/trash`, {
//         method: "PATCH",
//       })

//       if (!response.ok) {
//         throw new Error("Failed to move message to trash")
//       }

//       toast.success("Message moved to trash successfully")

//       // Remove the deleted message from state
//       setMessages((prevMessages) => prevMessages.filter((msg) => msg.id !== messageToDelete))
//       setFilteredMessages((prevMessages) => prevMessages.filter((msg) => msg.id !== messageToDelete))

//       // Recalculate total pages
//       const newTotalPages = Math.ceil((filteredMessages.length - 1) / itemsPerPage)
//       setTotalPages(newTotalPages > 0 ? newTotalPages : 1)

//       // If current page is now empty and not the first page, go to previous page
//       if (currentPage > 1 && (currentPage - 1) * itemsPerPage >= filteredMessages.length - 1) {
//         setCurrentPage(currentPage - 1)
//       }
//     } catch (error) {
//       console.error("Error moving message to trash:", error)
//       setDeleteError(error instanceof Error ? error.message : "Failed to move message to trash")
//     } finally {
//       setIsDeleteDialogOpen(false)
//       setMessageToDelete(null)
//     }
//   }

//   // Handle message view
//   const handleMessageClick = (id: string) => {
//     router.push(`/admin/message/${id}`)
//   }

//   // Export single message to PDF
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
//       doc.setFont("helvetica", "bold")
//       doc.text(`${label}:`, 14, y)
//       doc.setFont("helvetica", "normal")
//       doc.text(value, 45, y)
//     }

//     addField("Name", message.name, 45)
//     addField("Email", message.email, 55)
//     addField("Mobile", message.mobile, 65)
//     addField("Date", new Date(message.createdAt).toLocaleString(), 75)
//     addField("Status", message.status || "N/A", 85)

//     // Add message content
//     doc.setFont("helvetica", "bold")
//     doc.text("Message:", 14, 100)
//     doc.setFont("helvetica", "normal")
//     const messageLines = doc.splitTextToSize(message.message, 180)
//     doc.text(messageLines, 14, 110)

//     doc.save(`contact_message_${message.id}.pdf`)
//     toast.success("PDF exported successfully")
//   }

//   // Print message
//   const handlePrint = (message: Message) => {
//     const printWindow = window.open("", "_blank")
//     if (printWindow) {
//       printWindow.document.write(`
//         <html>
//           <head>
//             <title>Print Message</title>
//             <style>
//               body { font-family: Arial, sans-serif; line-height: 1.6; }
//               h1 { color: #333; }
//               p { margin-bottom: 10px; }
//               .status { 
//                 display: inline-block; 
//                 padding: 3px 8px; 
//                 border-radius: 4px; 
//                 font-weight: bold;
//                 background-color: ${
//                   message.status === "read" ? "#e2f2ff" : message.status === "replied" ? "#e6ffe6" : "#fff2e6"
//                 };
//                 color: ${message.status === "read" ? "#0066cc" : message.status === "replied" ? "#006600" : "#cc6600"};
//               }
//             </style>
//           </head>
//           <body>
//             <h1>Message Details</h1>
//             <p><strong>Name:</strong> ${message.name}</p>
//             <p><strong>Email:</strong> ${message.email}</p>
//             <p><strong>Mobile:</strong> ${message.mobile}</p>
//             <p><strong>Date:</strong> ${new Date(message.createdAt).toLocaleString()}</p>
//             <p><strong>Status:</strong> <span class="status">${message.status || "N/A"}</span></p>
//             <p><strong>Message:</strong></p>
//             <p>${message.message}</p>
//           </body>
//         </html>
//       `)
//       printWindow.document.close()
//       printWindow.print()
//     }
//   }

//   // Get current page items
//   const getCurrentPageItems = () => {
//     const startIndex = (currentPage - 1) * itemsPerPage
//     const endIndex = startIndex + itemsPerPage
//     return filteredMessages.slice(startIndex, endIndex)
//   }



//   if (loading && messages.length === 0) {
//     return <div className="flex justify-center items-center h-screen">Loading messages...</div>
//   }

//   if (error && messages.length === 0) {
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>{error}</AlertDescription>
//       </Alert>
//     )
//   }

//   return (
//     <div className="container mx-auto px-4 py-6">
//       <div className="mb-6">
//         <h1 className="text-2xl font-bold mb-4">Contact Messages</h1>

//         {/* Message Toolbar */}
//         <MessageToolbar
//           search={searchFilters}
//           onSearchChange={handleSearchChange}
//           noOfRows={itemsPerPage}
//           onNoOfRowsChange={handleRowsPerPageChange}
//           onFilterSubmit={handleFilterSubmit}
//           onReset={handleFilterReset}
//         />
//       </div>

//       {filteredMessages.length === 0 ? (
//         <Alert>
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>No messages found</AlertTitle>
         
//         </Alert>
//       ) : (
//         <>
//           <div className="overflow-x-auto bg-white rounded-md shadow">
//             <TooltipProvider>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Date</TableHead>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Email</TableHead>
//                     <TableHead>Contact Number</TableHead>
//                     <TableHead>Message</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {getCurrentPageItems().map((message) => (
//                     <Tooltip key={message.id}>
//                       <TooltipTrigger asChild>
//                         <TableRow
//                           className={`cursor-pointer hover:bg-gray-50 ${message.status === "unread" ? "bg-blue-50/30" : ""}`}
//                           onClick={() => handleMessageClick(message.id)}
//                         >
//                           <TableCell>{new Date(message.createdAt).toLocaleString()}</TableCell>
//                           <TableCell className="font-medium">{message.name}</TableCell>
//                           <TableCell>{message.email}</TableCell>
//                           <TableCell>{message.mobile}</TableCell>
//                           <TableCell className="max-w-xs truncate">{message.message}</TableCell>
//                           <TableCell>
//                             <div className="flex space-x-2" onClick={(e) => e.stopPropagation()}>
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button variant="ghost" size="icon" onClick={() => handleMessageClick(message.id)}>
//                                     <span className="sr-only">View</span>
//                                     <Eye className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>View</TooltipContent>
//                               </Tooltip>
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button variant="ghost" size="icon" onClick={() => exportSingleMessageToPDF(message)}>
//                                     <span className="sr-only">Export PDF</span>
//                                     <FileText className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>Export PDF</TooltipContent>
//                               </Tooltip>
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button variant="ghost" size="icon" onClick={() => handlePrint(message)}>
//                                     <span className="sr-only">Print</span>
//                                     <Printer className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>Print</TooltipContent>
//                               </Tooltip>
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button variant="ghost" size="icon" onClick={() => handleDelete(message.id)}>
//                                     <span className="sr-only">Delete</span>
//                                     <Trash2 className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>Move to Trash</TooltipContent>
//                               </Tooltip>
//                             </div>
//                           </TableCell>
//                         </TableRow>
//                       </TooltipTrigger>
//                       <TooltipContent
//                         side="top"
//                         align="center"
//                         className="w-96 p-4 bg-white border border-gray-200 rounded-lg shadow-lg"
//                       >
//                         <div className="space-y-2">
//                           <div className="flex justify-between items-start">
//                             <p className="text-sm text-gray-500">
//                               Sent on: {new Date(message.createdAt).toLocaleString()}
//                             </p>
//                           </div>
//                           <h3 className="font-bold text-lg">{message.name}</h3>
//                           <p className="text-sm">{message.email}</p>
//                           <p className="text-sm">{message.mobile}</p>
//                           <p className="text-sm whitespace-pre-wrap break-words">{message.message}</p>
//                         </div>
//                       </TooltipContent>
//                     </Tooltip>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TooltipProvider>
//           </div>

//           {/* Pagination */}
//           <div className="mt-6 flex justify-between items-center">
//             <div className="text-sm text-gray-500">
//               Showing {Math.min((currentPage - 1) * itemsPerPage + 1, filteredMessages.length)} to{" "}
//               {Math.min(currentPage * itemsPerPage, filteredMessages.length)} of {filteredMessages.length} messages
//             </div>
//             <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
//           </div>
//         </>
//       )}

//       {/* Delete Confirmation Dialog */}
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

// import { useState, useEffect } from "react"
// import { AlertCircle, Trash2, AlertTriangle, Eye, FileText, Printer } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
// import { Pagination } from "@/components/ui/pagination"
// import { MessageToolbar, type MessageFilterParams } from "@/components/admin/message/message-toolbar"
// import jsPDF from "jspdf"

// interface Message {
//   id: string
//   name: string
//   email: string
//   message: string
//   mobile: string
//   createdAt: string
//   status?: "read" | "unread" | "replied"
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function AdminMessagesPage() {
//   const router = useRouter()
//   const [messages, setMessages] = useState<Message[]>([])
//   const [filteredMessages, setFilteredMessages] = useState<Message[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [itemsPerPage, setItemsPerPage] = useState(10)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [deleteError, setDeleteError] = useState<string | null>(null)
//   const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
//   const [messageToDelete, setMessageToDelete] = useState<string | null>(null)

//   // Search filters state
//   const [searchFilters, setSearchFilters] = useState<MessageFilterParams>({
//     query: "",
//     fromDate: undefined,
//     toDate: undefined,
//     status: "",
//   })

//   // Load messages with filters
//   const loadMessages = async (page: number, filters: MessageFilterParams) => {
//     try {
//       setLoading(true)
//       setError(null)

//       // In a real application, you would pass these filters to your API
//       // For now, we'll fetch all messages and filter them client-side
//       const response = await fetch(`${API_BASE_URL}/contact/?page=${page}&limit=${itemsPerPage}`, {
//         cache: "no-store",
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to fetch messages: ${response.status}`)
//       }

//       const responseData = await response.json()

//       if (responseData?.data?.data && Array.isArray(responseData.data.data)) {
//         // Map API response to our Message interface
//         const messages = responseData.data.data.map((item: any) => ({
//           id: item.id || crypto.randomUUID(),
//           name: item.name || "N/A",
//           email: item.email || "N/A",
//           mobile: item.mobile || "N/A",
//           message: item.message || "N/A",
//           createdAt: item.createdAt || new Date().toISOString(),
//           // For demo purposes, randomly assign a status
//           status: ["read", "unread", "replied"][Math.floor(Math.random() * 3)] as "read" | "unread" | "replied",
//         }))

//         // Apply filters (this would normally be done server-side)
//         const filtered = applyFilters(messages, filters)

//         setMessages(messages)
//         setFilteredMessages(filtered)

//         // Calculate total pages based on filtered results
//         const total = Math.ceil(filtered.length / itemsPerPage)
//         setTotalPages(total > 0 ? total : 1)
//       } else {
//         setMessages([])
//         setFilteredMessages([])
//         setTotalPages(1)
//       }
//     } catch (error) {
//       console.error("Error loading messages:", error)
//       setError(error instanceof Error ? error.message : "An unexpected error occurred")
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Apply filters to messages (client-side filtering)
//   const applyFilters = (messages: Message[], filters: MessageFilterParams): Message[] => {
//     return messages.filter((message) => {
//       // Text search filter
//       if (filters.query && filters.query.trim() !== "") {
//         const query = filters.query.toLowerCase()
//         const matchesQuery =
//           message.name.toLowerCase().includes(query) ||
//           message.email.toLowerCase().includes(query) ||
//           message.message.toLowerCase().includes(query)

//         if (!matchesQuery) return false
//       }

//       // Date range filter
//       if (filters.fromDate) {
//         const fromDate = new Date(filters.fromDate)
//         const messageDate = new Date(message.createdAt)
//         if (messageDate < fromDate) return false
//       }

//       if (filters.toDate) {
//         const toDate = new Date(filters.toDate)
//         // Set to end of day
//         toDate.setHours(23, 59, 59, 999)
//         const messageDate = new Date(message.createdAt)
//         if (messageDate > toDate) return false
//       }

//       // Status filter
//       if (filters.status && filters.status !== "") {
//         if (message.status !== filters.status) return false
//       }

//       return true
//     })
//   }

//   // Initial load
//   useEffect(() => {
//     loadMessages(currentPage, searchFilters)
//   }, [currentPage, itemsPerPage])

//   // Handle search filter changes
//   const handleSearchChange = (search: MessageFilterParams, page?: number) => {
//     setSearchFilters(search)
//     if (page !== undefined) {
//       setCurrentPage(page)
//     }
//   }

//   // Handle filter submission
//   const handleFilterSubmit = (search: MessageFilterParams) => {
//     setCurrentPage(1) // Reset to first page when applying new filters
//     loadMessages(1, search)
//   }

//   // Handle filter reset
//   const handleFilterReset = () => {
//     const resetFilters = {
//       query: "",
//       fromDate: undefined,
//       toDate: undefined,
//       status: "",
//     }
//     setSearchFilters(resetFilters)
//     setCurrentPage(1)
//     loadMessages(1, resetFilters)
//   }

//   // Handle rows per page change
//   const handleRowsPerPageChange = (rows: number) => {
//     setItemsPerPage(rows)
//     setCurrentPage(1) // Reset to first page when changing rows per page
//   }

//   // Handle page change
//   const handlePageChange = (page: number) => {
//     setCurrentPage(page)
//   }

//   // Handle message deletion
//   const handleDelete = (id: string) => {
//     setMessageToDelete(id)
//     setIsDeleteDialogOpen(true)
//   }

//   // Confirm message deletion
//   const confirmDelete = async () => {
//     if (!messageToDelete) return

//     try {
//       const response = await fetch(`${API_BASE_URL}/contact/${messageToDelete}/trash`, {
//         method: "PATCH",
//       })

//       if (!response.ok) {
//         throw new Error("Failed to move message to trash")
//       }

//       toast.success("Message moved to trash successfully")

//       // Remove the deleted message from state
//       setMessages((prevMessages) => prevMessages.filter((msg) => msg.id !== messageToDelete))
//       setFilteredMessages((prevMessages) => prevMessages.filter((msg) => msg.id !== messageToDelete))

//       // Recalculate total pages
//       const newTotalPages = Math.ceil((filteredMessages.length - 1) / itemsPerPage)
//       setTotalPages(newTotalPages > 0 ? newTotalPages : 1)

//       // If current page is now empty and not the first page, go to previous page
//       if (currentPage > 1 && (currentPage - 1) * itemsPerPage >= filteredMessages.length - 1) {
//         setCurrentPage(currentPage - 1)
//       }
//     } catch (error) {
//       console.error("Error moving message to trash:", error)
//       setDeleteError(error instanceof Error ? error.message : "Failed to move message to trash")
//     } finally {
//       setIsDeleteDialogOpen(false)
//       setMessageToDelete(null)
//     }
//   }

//   // Handle message view
//   const handleMessageClick = (id: string) => {
//     router.push(`/admin/message/${id}`)
//   }

//   // Export single message to PDF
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
//       doc.setFont("helvetica", "bold")
//       doc.text(`${label}:`, 14, y)
//       doc.setFont("helvetica", "normal")
//       doc.text(value, 45, y)
//     }

//     addField("Name", message.name, 45)
//     addField("Email", message.email, 55)
//     addField("Mobile", message.mobile, 65)
//     addField("Date", new Date(message.createdAt).toLocaleString(), 75)
//     addField("Status", message.status || "N/A", 85)

//     // Add message content
//     doc.setFont("helvetica", "bold")
//     doc.text("Message:", 14, 100)
//     doc.setFont("helvetica", "normal")
//     const messageLines = doc.splitTextToSize(message.message, 180)
//     doc.text(messageLines, 14, 110)

//     doc.save(`contact_message_${message.id}.pdf`)
//     toast.success("PDF exported successfully")
//   }

//   // Print message
//   const handlePrint = (message: Message) => {
//     const printWindow = window.open("", "_blank")
//     if (printWindow) {
//       printWindow.document.write(`
//         <html>
//           <head>
//             <title>Print Message</title>
//             <style>
//               body { font-family: Arial, sans-serif; line-height: 1.6; }
//               h1 { color: #333; }
//               p { margin-bottom: 10px; }
//               .status { 
//                 display: inline-block; 
//                 padding: 3px 8px; 
//                 border-radius: 4px; 
//                 font-weight: bold;
//                 background-color: ${
//                   message.status === "read" ? "#e2f2ff" : message.status === "replied" ? "#e6ffe6" : "#fff2e6"
//                 };
//                 color: ${message.status === "read" ? "#0066cc" : message.status === "replied" ? "#006600" : "#cc6600"};
//               }
//             </style>
//           </head>
//           <body>
//             <h1>Message Details</h1>
//             <p><strong>Name:</strong> ${message.name}</p>
//             <p><strong>Email:</strong> ${message.email}</p>
//             <p><strong>Mobile:</strong> ${message.mobile}</p>
//             <p><strong>Date:</strong> ${new Date(message.createdAt).toLocaleString()}</p>
//             <p><strong>Status:</strong> <span class="status">${message.status || "N/A"}</span></p>
//             <p><strong>Message:</strong></p>
//             <p>${message.message}</p>
//           </body>
//         </html>
//       `)
//       printWindow.document.close()
//       printWindow.print()
//     }
//   }

//   // Get current page items
//   const getCurrentPageItems = () => {
//     const startIndex = (currentPage - 1) * itemsPerPage
//     const endIndex = startIndex + itemsPerPage
//     return filteredMessages.slice(startIndex, endIndex)
//   }



//   if (loading && messages.length === 0) {
//     return <div className="flex justify-center items-center h-screen">Loading messages...</div>
//   }

//   if (error && messages.length === 0) {
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>{error}</AlertDescription>
//       </Alert>
//     )
//   }

//   return (
//     <div className="container mx-auto px-4 py-6">
//       <div className="mb-6">
//         <h1 className="text-2xl font-bold mb-4">Contact Messages</h1>

//         {/* Message Toolbar */}
//         <MessageToolbar
//           search={searchFilters}
//           onSearchChange={handleSearchChange}
//           noOfRows={itemsPerPage}
//           onNoOfRowsChange={handleRowsPerPageChange}
//           onFilterSubmit={handleFilterSubmit}
//           onReset={handleFilterReset}
//         />
//       </div>

//       {filteredMessages.length === 0 ? (
//         <Alert>
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>No messages found</AlertTitle>
         
//         </Alert>
//       ) : (
//         <>
//           <div className="overflow-x-auto bg-white rounded-md shadow">
//             <TooltipProvider>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Date</TableHead>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Email</TableHead>
//                     <TableHead>Contact Number</TableHead>
//                     <TableHead>Message</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {getCurrentPageItems().map((message) => (
//                     <Tooltip key={message.id}>
//                       <TooltipTrigger asChild>
//                         <TableRow
//                           className={`cursor-pointer hover:bg-gray-50 ${message.status === "unread" ? "bg-blue-50/30" : ""}`}
//                           onClick={() => handleMessageClick(message.id)}
//                         >
//                           <TableCell>{new Date(message.createdAt).toLocaleString()}</TableCell>
//                           <TableCell className="font-medium">{message.name}</TableCell>
//                           <TableCell>{message.email}</TableCell>
//                           <TableCell>{message.mobile}</TableCell>
//                           <TableCell className="max-w-xs truncate">{message.message}</TableCell>
//                           <TableCell>
//                             <div className="flex space-x-2" onClick={(e) => e.stopPropagation()}>
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button variant="ghost" size="icon" onClick={() => handleMessageClick(message.id)}>
//                                     <span className="sr-only">View</span>
//                                     <Eye className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>View</TooltipContent>
//                               </Tooltip>
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button variant="ghost" size="icon" onClick={() => exportSingleMessageToPDF(message)}>
//                                     <span className="sr-only">Export PDF</span>
//                                     <FileText className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>Export PDF</TooltipContent>
//                               </Tooltip>
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button variant="ghost" size="icon" onClick={() => handlePrint(message)}>
//                                     <span className="sr-only">Print</span>
//                                     <Printer className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>Print</TooltipContent>
//                               </Tooltip>
//                               <Tooltip>
//                                 <TooltipTrigger asChild>
//                                   <Button variant="ghost" size="icon" onClick={() => handleDelete(message.id)}>
//                                     <span className="sr-only">Delete</span>
//                                     <Trash2 className="h-4 w-4" />
//                                   </Button>
//                                 </TooltipTrigger>
//                                 <TooltipContent>Move to Trash</TooltipContent>
//                               </Tooltip>
//                             </div>
//                           </TableCell>
//                         </TableRow>
//                       </TooltipTrigger>
//                       <TooltipContent
//                         side="top"
//                         align="center"
//                         className="w-96 p-4 bg-white border border-gray-200 rounded-lg shadow-lg"
//                       >
//                         <div className="space-y-2">
//                           <div className="flex justify-between items-start">
//                             <p className="text-sm text-gray-500">
//                               Sent on: {new Date(message.createdAt).toLocaleString()}
//                             </p>
//                           </div>
//                           <h3 className="font-bold text-lg">{message.name}</h3>
//                           <p className="text-sm">{message.email}</p>
//                           <p className="text-sm">{message.mobile}</p>
//                           <p className="text-sm whitespace-pre-wrap break-words">{message.message}</p>
//                         </div>
//                       </TooltipContent>
//                     </Tooltip>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TooltipProvider>
//           </div>

//           {/* Pagination */}
//           <div className="mt-6 flex justify-between items-center">
//             <div className="text-sm text-gray-500">
//               Showing {Math.min((currentPage - 1) * itemsPerPage + 1, filteredMessages.length)} to{" "}
//               {Math.min(currentPage * itemsPerPage, filteredMessages.length)} of {filteredMessages.length} messages
//             </div>
//             <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
//           </div>
//         </>
//       )}

//       {/* Delete Confirmation Dialog */}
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
import { AlertCircle, Trash2, AlertTriangle, Eye, FileText, Printer } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
import { Pagination } from "@/components/ui/pagination"
import { MessageToolbar, type MessageFilterParams } from "@/components/admin/message/message-toolbar"
import jsPDF from "jspdf"

interface Message {
  id: string
  name: string
  email: string
  message: string
  mobile: string
  createdAt: string
  status?: "read" | "unread" | "replied"
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function AdminMessagesPage() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [filteredMessages, setFilteredMessages] = useState<Message[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [messageToDelete, setMessageToDelete] = useState<string | null>(null)

  // Search filters state
  const [searchFilters, setSearchFilters] = useState<MessageFilterParams>({
    query: "",
    fromDate: undefined,
    toDate: undefined,
    status: "",
  })

  // Apply filters to messages (client-side filtering)
  const applyFilters = useCallback((messages: Message[], filters: MessageFilterParams): Message[] => {
    return messages.filter((message) => {
      // Text search filter
      if (filters.query && filters.query.trim() !== "") {
        const query = filters.query.toLowerCase()
        const matchesQuery =
          message.name.toLowerCase().includes(query) ||
          message.email.toLowerCase().includes(query) ||
          message.message.toLowerCase().includes(query)

        if (!matchesQuery) return false
      }

      // Date range filter
      if (filters.fromDate) {
        const fromDate = new Date(filters.fromDate)
        const messageDate = new Date(message.createdAt)
        if (messageDate < fromDate) return false
      }

      if (filters.toDate) {
        const toDate = new Date(filters.toDate)
        // Set to end of day
        toDate.setHours(23, 59, 59, 999)
        const messageDate = new Date(message.createdAt)
        if (messageDate > toDate) return false
      }

      // Status filter
      if (filters.status && filters.status !== "") {
        if (message.status !== filters.status) return false
      }

      return true
    })
  }, [])

  // Load messages with filters
  const loadMessages = useCallback(async (page: number, filters: MessageFilterParams) => {
    try {
      setLoading(true)
      setError(null)

      // In a real application, you would pass these filters to your API
      // For now, we'll fetch all messages and filter them client-side
      const response = await fetch(`${API_BASE_URL}/contact/?page=${page}&limit=${itemsPerPage}`, {
        cache: "no-store",
      })

      if (!response.ok) {
        throw new Error(`Failed to fetch messages: ${response.status}`)
      }

      const responseData = await response.json()

      if (responseData?.data?.data && Array.isArray(responseData.data.data)) {
        // Map API response to our Message interface
        const messages = responseData.data.data.map((item: any) => ({
          id: item.id || crypto.randomUUID(),
          name: item.name || "N/A",
          email: item.email || "N/A",
          mobile: item.mobile || "N/A",
          message: item.message || "N/A",
          createdAt: item.createdAt || new Date().toISOString(),
          // For demo purposes, randomly assign a status
          status: ["read", "unread", "replied"][Math.floor(Math.random() * 3)] as "read" | "unread" | "replied",
        }))

        // Apply filters (this would normally be done server-side)
        const filtered = applyFilters(messages, filters)

        setMessages(messages)
        setFilteredMessages(filtered)

        // Calculate total pages based on filtered results
        const total = Math.ceil(filtered.length / itemsPerPage)
        setTotalPages(total > 0 ? total : 1)
      } else {
        setMessages([])
        setFilteredMessages([])
        setTotalPages(1)
      }
    } catch (error) {
      console.error("Error loading messages:", error)
      setError(error instanceof Error ? error.message : "An unexpected error occurred")
    } finally {
      setLoading(false)
    }
  }, [itemsPerPage, applyFilters])

  // Initial load
  useEffect(() => {
    loadMessages(currentPage, searchFilters)
  }, [currentPage, itemsPerPage, loadMessages, searchFilters])

  // Handle search filter changes
  const handleSearchChange = (search: MessageFilterParams, page?: number) => {
    setSearchFilters(search)
    if (page !== undefined) {
      setCurrentPage(page)
    }
  }

  // Handle filter submission
  const handleFilterSubmit = (search: MessageFilterParams) => {
    setCurrentPage(1) // Reset to first page when applying new filters
    loadMessages(1, search)
  }

  // Handle filter reset
  const handleFilterReset = () => {
    const resetFilters = {
      query: "",
      fromDate: undefined,
      toDate: undefined,
      status: "",
    }
    setSearchFilters(resetFilters)
    setCurrentPage(1)
    loadMessages(1, resetFilters)
  }

  // Handle rows per page change
  const handleRowsPerPageChange = (rows: number) => {
    setItemsPerPage(rows)
    setCurrentPage(1) // Reset to first page when changing rows per page
  }

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  // Handle message deletion
  const handleDelete = (id: string) => {
    setMessageToDelete(id)
    setIsDeleteDialogOpen(true)
  }

  // Confirm message deletion
  const confirmDelete = async () => {
    if (!messageToDelete) return

    try {
      const response = await fetch(`${API_BASE_URL}/contact/${messageToDelete}/trash`, {
        method: "PATCH",
      })

      if (!response.ok) {
        throw new Error("Failed to move message to trash")
      }

      toast.success("Message moved to trash successfully")

      // Remove the deleted message from state
      setMessages((prevMessages) => prevMessages.filter((msg) => msg.id !== messageToDelete))
      setFilteredMessages((prevMessages) => prevMessages.filter((msg) => msg.id !== messageToDelete))

      // Recalculate total pages
      const newTotalPages = Math.ceil((filteredMessages.length - 1) / itemsPerPage)
      setTotalPages(newTotalPages > 0 ? newTotalPages : 1)

      // If current page is now empty and not the first page, go to previous page
      if (currentPage > 1 && (currentPage - 1) * itemsPerPage >= filteredMessages.length - 1) {
        setCurrentPage(currentPage - 1)
      }
    } catch (error) {
      console.error("Error moving message to trash:", error)
      setDeleteError(error instanceof Error ? error.message : "Failed to move message to trash")
    } finally {
      setIsDeleteDialogOpen(false)
      setMessageToDelete(null)
    }
  }

  // Handle message view
  const handleMessageClick = (id: string) => {
    router.push(`/admin/message/${id}`)
  }

  // Export single message to PDF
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
    addField("Status", message.status || "N/A", 85)

    // Add message content
    doc.setFont("helvetica", "bold")
    doc.text("Message:", 14, 100)
    doc.setFont("helvetica", "normal")
    const messageLines = doc.splitTextToSize(message.message, 180)
    doc.text(messageLines, 14, 110)

    doc.save(`contact_message_${message.id}.pdf`)
    toast.success("PDF exported successfully")
  }

  // Print message
  const handlePrint = (message: Message) => {
    const printWindow = window.open("", "_blank")
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Print Message</title>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; }
              h1 { color: #333; }
              p { margin-bottom: 10px; }
              .status { 
                display: inline-block; 
                padding: 3px 8px; 
                border-radius: 4px; 
                font-weight: bold;
                background-color: ${
                  message.status === "read" ? "#e2f2ff" : message.status === "replied" ? "#e6ffe6" : "#fff2e6"
                };
                color: ${message.status === "read" ? "#0066cc" : message.status === "replied" ? "#006600" : "#cc6600"};
              }
            </style>
          </head>
          <body>
            <h1>Message Details</h1>
            <p><strong>Name:</strong> ${message.name}</p>
            <p><strong>Email:</strong> ${message.email}</p>
            <p><strong>Mobile:</strong> ${message.mobile}</p>
            <p><strong>Date:</strong> ${new Date(message.createdAt).toLocaleString()}</p>
            <p><strong>Status:</strong> <span class="status">${message.status || "N/A"}</span></p>
            <p><strong>Message:</strong></p>
            <p>${message.message}</p>
          </body>
        </html>
      `)
      printWindow.document.close()
      printWindow.print()
    }
  }

  // Get current page items
  const getCurrentPageItems = () => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return filteredMessages.slice(startIndex, endIndex)
  }

  if (loading && messages.length === 0) {
    return <div className="flex justify-center items-center h-screen">Loading messages...</div>
  }

  if (error && messages.length === 0) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-4">Contact Messages</h1>

        {/* Message Toolbar */}
        <MessageToolbar
          search={searchFilters}
          onSearchChange={handleSearchChange}
          noOfRows={itemsPerPage}
          onNoOfRowsChange={handleRowsPerPageChange}
          onFilterSubmit={handleFilterSubmit}
          onReset={handleFilterReset}
        />
      </div>

      {filteredMessages.length === 0 ? (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>No messages found</AlertTitle>
         
        </Alert>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-md shadow">
            <TooltipProvider>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Contact Number</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {getCurrentPageItems().map((message) => (
                    <Tooltip key={message.id}>
                      <TooltipTrigger asChild>
                        <TableRow
                          className={`cursor-pointer hover:bg-gray-50 ${message.status === "unread" ? "bg-blue-50/30" : ""}`}
                          onClick={() => handleMessageClick(message.id)}
                        >
                          <TableCell>{new Date(message.createdAt).toLocaleString()}</TableCell>
                          <TableCell className="font-medium">{message.name}</TableCell>
                          <TableCell>{message.email}</TableCell>
                          <TableCell>{message.mobile}</TableCell>
                          <TableCell className="max-w-xs truncate">{message.message}</TableCell>
                          <TableCell>
                            <div className="flex space-x-2" onClick={(e) => e.stopPropagation()}>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" onClick={() => handleMessageClick(message.id)}>
                                    <span className="sr-only">View</span>
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>View</TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" onClick={() => exportSingleMessageToPDF(message)}>
                                    <span className="sr-only">Export PDF</span>
                                    <FileText className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Export PDF</TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" onClick={() => handlePrint(message)}>
                                    <span className="sr-only">Print</span>
                                    <Printer className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Print</TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" onClick={() => handleDelete(message.id)}>
                                    <span className="sr-only">Delete</span>
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Move to Trash</TooltipContent>
                              </Tooltip>
                            </div>
                          </TableCell>
                        </TableRow>
                      </TooltipTrigger>
                      <TooltipContent
                        side="top"
                        align="center"
                        className="w-96 p-4 bg-white border border-gray-200 rounded-lg shadow-lg"
                      >
                        <div className="space-y-2">
                          <div className="flex justify-between items-start">
                            <p className="text-sm text-gray-500">
                              Sent on: {new Date(message.createdAt).toLocaleString()}
                            </p>
                          </div>
                          <h3 className="font-bold text-lg">{message.name}</h3>
                          <p className="text-sm">{message.email}</p>
                          <p className="text-sm">{message.mobile}</p>
                          <p className="text-sm whitespace-pre-wrap break-words">{message.message}</p>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </TableBody>
              </Table>
            </TooltipProvider>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Showing {Math.min((currentPage - 1) * itemsPerPage + 1, filteredMessages.length)} to{" "}
              {Math.min(currentPage * itemsPerPage, filteredMessages.length)} of {filteredMessages.length} messages
            </div>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
          </div>
        </>
      )}

      {/* Delete Confirmation Dialog */}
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