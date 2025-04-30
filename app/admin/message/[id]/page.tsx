
// "use client"

// import { useState, useEffect } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { AlertCircle, ArrowLeft } from "lucide-react"

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: {
//     id: string
//     name: string
//     email: string
//     message: string
//     createdAt: string
//     mobile: string
//     deletedAt: string | null
//     isDeleted: boolean
//   }
//   error: null | string
// }

// async function getMessage(id: string): Promise<ApiResponse> {
//   console.log(`Fetching message with id: ${id}`)
//   const res = await fetch(`https://server.networkpcb.com/contact/message/${id}`)
//   if (!res.ok) {
//     throw new Error(`Failed to fetch message: ${res.status}`)
//   }
//   const data = await res.json()
//   console.log("API Response:", data)
//   return data
// }

// export default function MessageDetailsPage() {
//   const params = useParams()
//   const router = useRouter()
//   const [messageData, setMessageData] = useState<ApiResponse | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     const fetchMessage = async () => {
//       if (!params.id || params.id === "[id]") {
//         setError("Invalid message ID")
//         setLoading(false)
//         return
//       }

//       try {
//         console.log("Fetching message...")
//         const data = await getMessage(params.id as string)
//         console.log("Message data:", data)
//         setMessageData(data)
//       } catch (error) {
//         console.error("Error fetching message:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchMessage()
//   }, [params.id])

//   if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>{error}</AlertDescription>
//         <p className="mt-2 text-sm">Please try refreshing the page or contact support if the problem persists.</p>
//       </Alert>
//     )

//   if (!messageData) return <div>Message not found</div>

//   const { data } = messageData

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <Button variant="outline" onClick={() => router.back()} className="mb-4">
//         <ArrowLeft className="mr-2 h-4 w-4" /> Back to Messages
//       </Button>
//       <Card>
//         <CardHeader>
//           <CardTitle>Message Details</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <h3 className="font-semibold">ID:</h3>
//               <p>{data.id}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Name:</h3>
//               <p>{data.name}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Email:</h3>
//               <p>{data.email}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Mobile:</h3>
//               <p>{data.mobile}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Created At:</h3>
//               <p>{new Date(data.createdAt).toLocaleString()}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Is Deleted:</h3>
//               <p>{data.isDeleted ? "Yes" : "No"}</p>
//             </div>
//             {data.deletedAt && (
//               <div>
//                 <h3 className="font-semibold">Deleted At:</h3>
//                 <p>{new Date(data.deletedAt).toLocaleString()}</p>
//               </div>
//             )}
//           </div>
//           <div className="mt-4">
//             <h3 className="font-semibold">Message:</h3>
//             <p className="whitespace-pre-wrap">{data.message}</p>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }






















// "use client"

// import { useState, useEffect } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { AlertCircle, ArrowLeft, Printer, FileText } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import jsPDF from "jspdf"

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: {
//     id: string
//     name: string
//     email: string
//     message: string
//     createdAt: string
//     mobile: string
//     deletedAt: string | null
//     isDeleted: boolean
//   }
//   error: null | string
// }

// async function getMessage(id: string): Promise<ApiResponse> {
//   console.log(`Fetching message with id: ${id}`)
//   const res = await fetch(`https://server.networkpcb.com/contact/message/${id}`)
//   if (!res.ok) {
//     throw new Error(`Failed to fetch message: ${res.status}`)
//   }
//   const data = await res.json()
//   console.log("API Response:", data)
//   return data
// }

// const exportToPDF = (data: ApiResponse["data"]) => {
//   const doc = new jsPDF()

//   doc.setFontSize(18)
//   doc.text("Message Details", 20, 20)

//   doc.setFontSize(12)
//   doc.text(`ID: ${data.id}`, 20, 40)
//   doc.text(`Name: ${data.name}`, 20, 50)
//   doc.text(`Email: ${data.email}`, 20, 60)
//   doc.text(`Mobile: ${data.mobile}`, 20, 70)
//   doc.text(`Created At: ${new Date(data.createdAt).toLocaleString()}`, 20, 80)
//   doc.text(`Is Deleted: ${data.isDeleted ? "Yes" : "No"}`, 20, 90)
//   if (data.deletedAt) {
//     doc.text(`Deleted At: ${new Date(data.deletedAt).toLocaleString()}`, 20, 100)
//   }

//   doc.text("Message:", 20, 120)
//   const splitMessage = doc.splitTextToSize(data.message, 170)
//   doc.text(splitMessage, 20, 130)

//   doc.save(`message_${data.id}.pdf`)
//   toast.success("PDF exported successfully")
// }

// const handlePrint = (data: ApiResponse["data"]) => {
//   const printWindow = window.open("", "_blank")
//   if (printWindow) {
//     printWindow.document.write(`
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
//           <p><strong>ID:</strong> ${data.id}</p>
//           <p><strong>Name:</strong> ${data.name}</p>
//           <p><strong>Email:</strong> ${data.email}</p>
//           <p><strong>Mobile:</strong> ${data.mobile}</p>
//           <p><strong>Created At:</strong> ${new Date(data.createdAt).toLocaleString()}</p>
//           <p><strong>Is Deleted:</strong> ${data.isDeleted ? "Yes" : "No"}</p>
//           ${data.deletedAt ? `<p><strong>Deleted At:</strong> ${new Date(data.deletedAt).toLocaleString()}</p>` : ""}
//           <p><strong>Message:</strong></p>
//           <p>${data.message}</p>
//         </body>
//       </html>
//     `)
//     printWindow.document.close()
//     printWindow.print()
//   }
// }

// export default function MessageDetailsPage() {
//   const params = useParams()
//   const router = useRouter()
//   const [messageData, setMessageData] = useState<ApiResponse | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     const fetchMessage = async () => {
//       if (!params.id || params.id === "[id]") {
//         setError("Invalid message ID")
//         setLoading(false)
//         return
//       }

//       try {
//         console.log("Fetching message...")
//         const data = await getMessage(params.id as string)
//         console.log("Message data:", data)
//         setMessageData(data)
//       } catch (error) {
//         console.error("Error fetching message:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchMessage()
//   }, [params.id])

//   if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>{error}</AlertDescription>
//         <p className="mt-2 text-sm">Please try refreshing the page or contact support if the problem persists.</p>
//       </Alert>
//     )

//   if (!messageData) return <div>Message not found</div>

//   const { data } = messageData

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="flex justify-between items-center mb-4">
//         <Button variant="outline" onClick={() => router.back()} className="flex items-center">
//           <ArrowLeft className="mr-2 h-4 w-4" /> Back to Messages
//         </Button>
//         <div className="space-x-2">
//           <Button variant="outline" onClick={() => exportToPDF(data)}>
//             <FileText className="mr-2 h-4 w-4" />
//              Export PDF
//           </Button>
//           <Button variant="outline" onClick={() => handlePrint(data)}>
//             <Printer className="mr-2 h-4 w-4" /> 
//             Print
//           </Button>
//         </div>
//       </div>
//       <Card>
//         <CardHeader>
//           <CardTitle>Message Details</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <h3 className="font-semibold">ID:</h3>
//               <p>{data.id}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Name:</h3>
//               <p>{data.name}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Email:</h3>
//               <p>{data.email}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Mobile:</h3>
//               <p>{data.mobile}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Created At:</h3>
//               <p>{new Date(data.createdAt).toLocaleString()}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Is Deleted:</h3>
//               <p>{data.isDeleted ? "Yes" : "No"}</p>
//             </div>
//             {data.deletedAt && (
//               <div>
//                 <h3 className="font-semibold">Deleted At:</h3>
//                 <p>{new Date(data.deletedAt).toLocaleString()}</p>
//               </div>
//             )}
//           </div>
//           <div className="mt-4">
//             <h3 className="font-semibold">Message:</h3>
//             <p className="whitespace-pre-wrap">{data.message}</p>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }



















// "use client"

// import { useState, useEffect } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { AlertCircle, ArrowLeft, Printer, FileText, Archive, Badge, Trash2 } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import jsPDF from "jspdf"

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: {
//     isArchived: any
//     id: string
//     name: string
//     email: string
//     message: string
//     createdAt: string
//     mobile: string
//     deletedAt: string | null
//     isDeleted: boolean
//   }
//   error: null | string
// }

// async function getMessage(id: string): Promise<ApiResponse> {
//   console.log(`Fetching message with id: ${id}`)
//   const res = await fetch(`https://server.networkpcb.com/contact/message/${id}`)
//   if (!res.ok) {
//     throw new Error(`Failed to fetch message: ${res.status}`)
//   }
//   const data = await res.json()
//   console.log("API Response:", data)
//   return data
// }

// const exportToPDF = (data: ApiResponse["data"]) => {
//   const doc = new jsPDF()

//   doc.setFontSize(18)
//   doc.text("Message Details", 20, 20)

//   doc.setFontSize(12)
//   doc.text(`ID: ${data.id}`, 20, 40)
//   doc.text(`Name: ${data.name}`, 20, 50)
//   doc.text(`Email: ${data.email}`, 20, 60)
//   doc.text(`Mobile: ${data.mobile}`, 20, 70)
//   doc.text(`Created At: ${new Date(data.createdAt).toLocaleString()}`, 20, 80)
//   doc.text(`Is Deleted: ${data.isDeleted ? "Yes" : "No"}`, 20, 90)
//   if (data.deletedAt) {
//     doc.text(`Deleted At: ${new Date(data.deletedAt).toLocaleString()}`, 20, 100)
//   }

//   doc.text("Message:", 20, 120)
//   const splitMessage = doc.splitTextToSize(data.message, 170)
//   doc.text(splitMessage, 20, 130)

//   doc.save(`message_${data.id}.pdf`)
//   toast.success("PDF exported successfully")
// }

// const handlePrint = (data: ApiResponse["data"]) => {
//   const printWindow = window.open("", "_blank")
//   if (printWindow) {
//     printWindow.document.write(`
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
//           <p><strong>ID:</strong> ${data.id}</p>
//           <p><strong>Name:</strong> ${data.name}</p>
//           <p><strong>Email:</strong> ${data.email}</p>
//           <p><strong>Mobile:</strong> ${data.mobile}</p>
//           <p><strong>Created At:</strong> ${new Date(data.createdAt).toLocaleString()}</p>
//           <p><strong>Is Deleted:</strong> ${data.isDeleted ? "Yes" : "No"}</p>
//           ${data.deletedAt ? `<p><strong>Deleted At:</strong> ${new Date(data.deletedAt).toLocaleString()}</p>` : ""}
//           <p><strong>Message:</strong></p>
//           <p>${data.message}</p>
//         </body>
//       </html>
//     `)
//     printWindow.document.close()
//     printWindow.print()
//   }
// }

// export default function MessageDetailsPage() {
//   const params = useParams()
//   const router = useRouter()
//   const [messageData, setMessageData] = useState<ApiResponse | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     const fetchMessage = async () => {
//       if (!params.id || params.id === "[id]") {
//         setError("Invalid message ID")
//         setLoading(false)
//         return
//       }

//       try {
//         console.log("Fetching message...")
//         const data = await getMessage(params.id as string)
//         console.log("Message data:", data)
//         setMessageData(data)
//       } catch (error) {
//         console.error("Error fetching message:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchMessage()
//   }, [params.id])

//   if (loading) return <div className="flex justify-center items-center h-[80vh] px-4">Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive" className=" max-w-md mt-8 mx-2">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>{error}</AlertDescription>
//         <p className="mt-2 text-sm">Please try refreshing the page or contact support if the problem persists.</p>
//       </Alert>
//     )

//   if (!messageData) return <div>Message not found</div>

//   const { data } = messageData

//   function setIsArchiveDialogOpen(arg0: boolean): void {
//     throw new Error("Function not implemented.")
//   }

//   function setIsTrashDialogOpen(arg0: boolean): void {
//     throw new Error("Function not implemented.")
//   }

//   return (
//     <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
//         <Button variant="outline" onClick={() => router.back()} className="flex items-center">
//           <ArrowLeft className="mr-2 h-4 w-4" /> Back to Messages
//         </Button>
//         <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto mr-32">
//           <Button variant="outline" onClick={() => exportToPDF(data)} className="">
//             <FileText className="mr-2 h-4 w-4" />
//             Export PDF
//           </Button>
//           <Button variant="outline" onClick={() => handlePrint(data)} className="flex items-center justify-center">
//             <Printer className="mr-2 h-4 w-4" />
//             Print
//           </Button>
//         </div>
//       </div>
//       <Card>
//       <CardHeader className="flex flex-row items-start justify-between">
//           <div>
//             <CardTitle className="text-xl">Message Details</CardTitle>
//             <div className="flex flex-wrap items-center gap-2 mt-2">
//               {data.isDeleted && <Badge variant="destructive">Deleted</Badge>}
//               {data.isArchived && (
//                 <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-300">
//                   Archived
//                 </Badge>
//               )}
//               <span className="text-sm text-muted-foreground">
//                 Created: {new Date(data.createdAt).toLocaleString()}
//               </span>
//             </div>
//           </div>
//           <div className="flex gap-2">
//             <Button
//               variant="outline"
//               onClick={() => setIsArchiveDialogOpen(true)}
//               className="text-amber-600 border-amber-600 hover:bg-amber-50"
//             >
//               <Archive className="mr-2 h-4 w-4" />
//               Archive
//             </Button>
//             <Button
//               variant="outline"
//               onClick={() => setIsTrashDialogOpen(true)}
//               className="text-red-600 border-red-600 hover:bg-red-50"
//             >
//               <Trash2 className="mr-2 h-4 w-4" />
//               Trash
//             </Button>
//           </div>
//         </CardHeader>
//         <CardContent className="p-3 sm:p-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
//             <div>
//               <h3 className="font-semibold">ID:</h3>
//               <p>{data.id}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Name:</h3>
//               <p>{data.name}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Email:</h3>
//               <p>{data.email}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Mobile:</h3>
//               <p>{data.mobile}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Created At:</h3>
//               <p>{new Date(data.createdAt).toLocaleString()}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Is Deleted:</h3>
//               <p>{data.isDeleted ? "Yes" : "No"}</p>
//             </div>
//             {data.deletedAt && (
//               <div>
//                 <h3 className="font-semibold">Deleted At:</h3>
//                 <p>{new Date(data.deletedAt).toLocaleString()}</p>
//               </div>
//             )}
//           </div>
//           <div className="mt-3 sm:mt-4">
//             <h3 className="font-semibold mb-1">Message:</h3>
//             <p className="whitespace-pre-wrap text-sm sm:text-base">{data.message}</p>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }

























// "use client"

// import { useState, useEffect } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { AlertCircle, ArrowLeft, Printer, FileText, Archive, AlertTriangle, Trash2 } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import jsPDF from "jspdf"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
// import { Badge } from "@/components/ui/badge"

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: {
//     isArchived: any
//     id: string
//     name: string
//     email: string
//     message: string
//     createdAt: string
//     mobile: string
//     deletedAt: string | null
//     isDeleted: boolean
//   }
//   error: null | string
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// async function getMessage(id: string): Promise<ApiResponse> {
//   console.log(`Fetching message with id: ${id}`)
//   const res = await fetch(`${API_BASE_URL}/contact/message/${id}`)
//   if (!res.ok) {
//     throw new Error(`Failed to fetch message: ${res.status}`)
//   }
//   const data = await res.json()
//   console.log("API Response:", data)
//   return data
// }

// async function archiveMessage(id: string): Promise<boolean> {
//   try {
//     const response = await fetch(`${API_BASE_URL}/contact/message/${id}/archive`, {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json",
//       },
//     })

//     if (!response.ok) {
//       throw new Error(`Failed to archive message: ${response.status}`)
//     }

//     return true
//   } catch (error) {
//     console.error("Error archiving message:", error)
//     throw error
//   }
// }

// async function trashMessage(id: string): Promise<boolean> {
//   try {
//     const response = await fetch(`${API_BASE_URL}/contact/${id}/trash`, {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json",
//       },
//     })

//     if (!response.ok) {
//       throw new Error(`Failed to trash message: ${response.status}`)
//     }

//     return true
//   } catch (error) {
//     console.error("Error trashing message:", error)
//     throw error
//   }
// }

// const exportToPDF = (data: ApiResponse["data"]) => {
//   const doc = new jsPDF()

//   doc.setFontSize(18)
//   doc.text("Message Details", 20, 20)

//   doc.setFontSize(12)
//   doc.text(`ID: ${data.id}`, 20, 40)
//   doc.text(`Name: ${data.name}`, 20, 50)
//   doc.text(`Email: ${data.email}`, 20, 60)
//   doc.text(`Mobile: ${data.mobile}`, 20, 70)
//   doc.text(`Created At: ${new Date(data.createdAt).toLocaleString()}`, 20, 80)
//   doc.text(`Is Deleted: ${data.isDeleted ? "Yes" : "No"}`, 20, 90)
//   if (data.deletedAt) {
//     doc.text(`Deleted At: ${new Date(data.deletedAt).toLocaleString()}`, 20, 100)
//   }

//   doc.text("Message:", 20, 120)
//   const splitMessage = doc.splitTextToSize(data.message, 170)
//   doc.text(splitMessage, 20, 130)

//   doc.save(`message_${data.id}.pdf`)
//   toast.success("PDF exported successfully")
// }

// const handlePrint = (data: ApiResponse["data"]) => {
//   const printWindow = window.open("", "_blank")
//   if (printWindow) {
//     printWindow.document.write(`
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
//           <p><strong>ID:</strong> ${data.id}</p>
//           <p><strong>Name:</strong> ${data.name}</p>
//           <p><strong>Email:</strong> ${data.email}</p>
//           <p><strong>Mobile:</strong> ${data.mobile}</p>
//           <p><strong>Created At:</strong> ${new Date(data.createdAt).toLocaleString()}</p>
//           <p><strong>Is Deleted:</strong> ${data.isDeleted ? "Yes" : "No"}</p>
//           ${data.deletedAt ? `<p><strong>Deleted At:</strong> ${new Date(data.deletedAt).toLocaleString()}</p>` : ""}
//           <p><strong>Message:</strong></p>
//           <p>${data.message}</p>
//         </body>
//       </html>
//     `)
//     printWindow.document.close()
//     printWindow.print()
//   }
// }

// export default function MessageDetailsPage() {
//   const params = useParams()
//   const router = useRouter()
//   const [messageData, setMessageData] = useState<ApiResponse | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false)
//   const [isTrashDialogOpen, setIsTrashDialogOpen] = useState(false)
//   const [isProcessing, setIsProcessing] = useState(false)

//   useEffect(() => {
//     const fetchMessage = async () => {
//       if (!params.id || params.id === "[id]") {
//         setError("Invalid message ID")
//         setLoading(false)
//         return
//       }

//       try {
//         console.log("Fetching message...")
//         const data = await getMessage(params.id as string)
//         console.log("Message data:", data)
//         setMessageData(data)
//       } catch (error) {
//         console.error("Error fetching message:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchMessage()
//   }, [params.id])

//   const handleArchive = async () => {
//     if (!messageData?.data.id) return

//     setIsProcessing(true)
//     try {
//       await archiveMessage(messageData.data.id)
//       toast.success("Message archived successfully")
//       router.push("/admin/message")
//     } catch (error) {
//       toast.error(error instanceof Error ? error.message : "Failed to archive message")
//     } finally {
//       setIsProcessing(false)
//       setIsArchiveDialogOpen(false)
//     }
//   }

//   const handleTrash = async () => {
//     if (!messageData?.data.id) return

//     setIsProcessing(true)
//     try {
//       await trashMessage(messageData.data.id)
//       toast.success("Message moved to trash successfully")
//       router.push("/admin/message")
//     } catch (error) {
//       toast.error(error instanceof Error ? error.message : "Failed to move message to trash")
//     } finally {
//       setIsProcessing(false)
//       setIsTrashDialogOpen(false)
//     }
//   }

//   if (loading) return <div className="flex justify-center items-center h-[80vh] px-4">Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive" className=" max-w-md mt-8 mx-2">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>{error}</AlertDescription>
//         <p className="mt-2 text-sm">Please try refreshing the page or contact support if the problem persists.</p>
//       </Alert>
//     )

//   if (!messageData) return <div>Message not found</div>

//   const { data } = messageData

//   return (
//     <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
//         <Button variant="outline" onClick={() => router.back()} className="flex items-center">
//           <ArrowLeft className="mr-2 h-4 w-4" /> Back to Messages
//         </Button>
//         <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto mr-32">
//         <Button
//               variant="outline"
//               onClick={() => setIsTrashDialogOpen(true)}
//             >
//               <Trash2 className="mr-2 h-4 w-4" />
//               Trash
//             </Button>
//           <Button variant="outline" onClick={() => exportToPDF(data)} className="">
//             <FileText className="mr-2 h-4 w-4" />
//             Export PDF
//           </Button>
//           <Button variant="outline" onClick={() => handlePrint(data)} className="flex items-center justify-center">
//             <Printer className="mr-2 h-4 w-4" />
//             Print
//           </Button>
//         </div>
//       </div>
//       <Card>
//         <CardHeader className="flex flex-row items-start justify-between">
//           <div>
//             <CardTitle className="text-xl">Message Details</CardTitle>
//             <div className="flex flex-wrap items-center gap-2 mt-2">
//               {data.isDeleted && <Badge variant="destructive">Deleted</Badge>}
//               {data.isArchived && (
//                 <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-300">
//                   Archived
//                 </Badge>
//               )}
//               <span className="text-sm text-muted-foreground">
//                 Created: {new Date(data.createdAt).toLocaleString()}
//               </span>
//             </div>
//           </div>
          
//         </CardHeader>
//         <CardContent className="p-3 sm:p-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
//             <div>
//               <h3 className="font-semibold">ID:</h3>
//               <p>{data.id}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Name:</h3>
//               <p>{data.name}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Email:</h3>
//               <p>{data.email}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Mobile:</h3>
//               <p>{data.mobile}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Created At:</h3>
//               <p>{new Date(data.createdAt).toLocaleString()}</p>
//             </div>
//             <div>
//               <h3 className="font-semibold">Is Deleted:</h3>
//               <p>{data.isDeleted ? "Yes" : "No"}</p>
//             </div>
//             {data.deletedAt && (
//               <div>
//                 <h3 className="font-semibold">Deleted At:</h3>
//                 <p>{new Date(data.deletedAt).toLocaleString()}</p>
//               </div>
//             )}
//           </div>
//           <div className="mt-3 sm:mt-4">
//             <h3 className="font-semibold mb-1">Message:</h3>
//             <p className="whitespace-pre-wrap text-sm sm:text-base">{data.message}</p>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Archive Confirmation Dialog */}
//       <Dialog open={isArchiveDialogOpen} onOpenChange={setIsArchiveDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle className="flex items-center">
//               <AlertTriangle className="h-5 w-5 text-amber-500 mr-2" />
//               Archive Message
//             </DialogTitle>
//             <DialogDescription>
//               Are you sure you want to archive this message? Archived messages can be accessed from the archive section.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsArchiveDialogOpen(false)} disabled={isProcessing}>
//               Cancel
//             </Button>
//             <Button
//               variant="default"
//               onClick={handleArchive}
//               disabled={isProcessing}
//               className="bg-amber-600 hover:bg-amber-700"
//             >
//               {isProcessing ? "Archiving..." : "Archive Message"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Trash Confirmation Dialog */}
//       <Dialog open={isTrashDialogOpen} onOpenChange={setIsTrashDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle className="flex items-center">
//               <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
//               Move to Trash
//             </DialogTitle>
//             <DialogDescription>
//               Are you sure you want to move this message to trash? You can restore it from the trash section later.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsTrashDialogOpen(false)} disabled={isProcessing}>
//               Cancel
//             </Button>
//             <Button variant="destructive" onClick={handleTrash} disabled={isProcessing}>
//               {isProcessing ? "Moving to Trash..." : "Move to Trash"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }











"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, ArrowLeft, Printer, FileText, AlertTriangle, Trash2 } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { jsPDF } from "jspdf"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

interface ApiResponse {
  statusCode: number
  status: string
  timestamp: string
  version: {
    appVersion: string
    apiVersion: string
  }
  data: {
    isArchived: any
    id: string
    name: string
    email: string
    message: string
    createdAt: string
    mobile: string
    deletedAt: string | null
    isDeleted: boolean
  }
  error: null | string
}

const API_BASE_URL = "https://server.networkpcb.com"

async function getMessage(id: string): Promise<ApiResponse> {
  console.log(`Fetching message with id: ${id}`)
  const res = await fetch(`${API_BASE_URL}/contact/message/${id}`)
  if (!res.ok) {
    throw new Error(`Failed to fetch message: ${res.status}`)
  }
  const data = await res.json()
  console.log("API Response:", data)
  return data
}

async function archiveMessage(id: string): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/contact/message/${id}/archive`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to archive message: ${response.status}`)
    }

    return true
  } catch (error) {
    console.error("Error archiving message:", error)
    throw error
  }
}

async function trashMessage(id: string): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/contact/${id}/trash`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to trash message: ${response.status}`)
    }

    return true
  } catch (error) {
    console.error("Error trashing message:", error)
    throw error
  }
}

const exportToPDF = async (data: ApiResponse["data"]) => {
  try {
    // Create a new PDF document with A4 size
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    })

    // Define constants for page layout
    const pageWidth = 210 // A4 width in mm
    const pageHeight = 297 // A4 height in mm
    const margin = 10 // Margin on each side
    const contentWidth = pageWidth - 2 * margin
    const leftColumnX = margin
    const rightColumnX = pageWidth / 2 + 5
    const columnWidth = contentWidth / 2 - 5

    // Set default font
    doc.setFont("helvetica")

    // Function to check if we need a new page
    const checkForNewPage = (currentY: number, requiredSpace: number) => {
      if (currentY + requiredSpace > pageHeight - margin) {
        doc.addPage()
        return margin + 10 // Reset Y position on new page with some padding
      }
      return currentY
    }

    // Function to add a section header
    const addSectionHeader = (text: string, y: number) => {
      y = checkForNewPage(y, 15)
      doc.setFontSize(14)
      doc.setTextColor(0, 0, 0)
      doc.text(text, leftColumnX, y)
      return y + 8 // Return new Y position after header
    }

    // Function to add a field with label and value
    const addField = (x: number, y: number, label: string, value: string, maxWidth = columnWidth) => {
      y = checkForNewPage(y, 15) // Check if we need a new page

      doc.setFontSize(10)
      doc.setTextColor(100, 100, 100)
      doc.text(label, x, y)

      doc.setFontSize(11)
      doc.setTextColor(0, 0, 0)

      // Handle multi-line text for long values
      const splitValue = doc.splitTextToSize(value || "N/A", maxWidth)
      doc.text(splitValue, x, y + 5)

      // Return the new Y position after this field
      return y + 5 + splitValue.length * 5
    }

    // Start building the PDF
    let currentY = margin

    // Add company logo or header
    const logoUrl = "/npcb_logo.png"
    try {
      // Create an image element to load the logo
      const img = new Image()
      img.crossOrigin = "anonymous" // Handle CORS

      // Wait for the image to load
      await new Promise((resolve, reject) => {
        img.onload = resolve
        img.onerror = reject
        img.src = logoUrl
      })

      // Add the logo to the PDF
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      canvas.width = img.width
      canvas.height = img.height
      ctx?.drawImage(img, 0, 0)
      const imgData = canvas.toDataURL("image/png")

      // Calculate dimensions to maintain aspect ratio
      const maxHeight = 15 // mm
      const aspectRatio = img.width / img.height
      const height = Math.min(maxHeight, 15) // mm
      const width = height * aspectRatio

      // Center the logo horizontally
      const xPosition = (pageWidth - width) / 2

      doc.addImage(imgData, "PNG", xPosition, currentY, width, height)
      currentY += height + 10 // Update Y position after logo
    } catch (error) {
      console.error("Error loading logo:", error)
      // Fallback: just add text if logo fails to load
      doc.setFontSize(20)
      doc.setTextColor(0, 0, 0)
      doc.text("Network PCB", pageWidth / 2, currentY + 10, { align: "center" })
      currentY += 20
    }

    // Add Message title
    doc.setFontSize(16)
    doc.text("Message Details", pageWidth / 2, currentY, { align: "center" })
    currentY += 7

    // Add status badges if applicable
    let statusText = ""
    if (data.isDeleted) statusText += "Deleted "
    if (data.isArchived) statusText += statusText ? "& Archived" : "Archived"

    if (statusText) {
      doc.setFontSize(12)
      doc.setTextColor(100, 100, 100)
      doc.text(`Status: ${statusText}`, pageWidth / 2, currentY, { align: "center" })
      currentY += 7
    }

    // Add horizontal line
    doc.setDrawColor(200, 200, 200)
    doc.line(margin, currentY, pageWidth - margin, currentY)
    currentY += 10

    // Contact Information section
    currentY = addSectionHeader("Contact Information", currentY)
    currentY += 5

    // Create a two-column layout for contact info
    let leftColumnY = currentY
    let rightColumnY = currentY

    // Left column fields
    leftColumnY = addField(leftColumnX, leftColumnY, "ID:", data.id)
    leftColumnY = addField(leftColumnX, leftColumnY + 5, "Name:", data.name)
    leftColumnY = addField(leftColumnX, leftColumnY + 5, "Email:", data.email)

    // Right column fields
    rightColumnY = addField(rightColumnX, rightColumnY, "Mobile:", data.mobile)
    rightColumnY = addField(rightColumnX, rightColumnY + 5, "Created At:", new Date(data.createdAt).toLocaleString())

    if (data.isDeleted) {
      rightColumnY = addField(
        rightColumnX,
        rightColumnY + 5,
        "Deleted At:",
        data.deletedAt ? new Date(data.deletedAt).toLocaleString() : "N/A",
      )
    }

    // Use the higher of the two columns as the current Y
    currentY = Math.max(leftColumnY, rightColumnY) + 10

    // Check for new page before message content
    currentY = checkForNewPage(currentY, 30)

    // Message section
    currentY = addSectionHeader("Message", currentY)
    currentY += 5

    // Split the message into lines that fit within the page width
    const messageLines = doc.splitTextToSize(data.message, contentWidth)

    // Check if we need a new page for the message content
    const messageHeight = messageLines.length * 5 // Approximate height based on number of lines
    currentY = checkForNewPage(currentY, messageHeight + 10)

    // Add the message content
    doc.setFontSize(10)
    doc.text(messageLines, margin, currentY)
    currentY += messageHeight + 10

    // Add page number at the bottom of each page
    const pageCount = doc.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      doc.setFontSize(8)
      doc.setTextColor(100, 100, 100)
      doc.text(`Page ${i} of ${pageCount}`, pageWidth / 2, pageHeight - 10, { align: "center" })
    }

    // Save the PDF with a meaningful filename
    doc.save(`Message_${data.id}_${data.name.replace(/\s+/g, "_")}.pdf`)

    // Show success message
    toast.success("PDF exported successfully")
  } catch (error) {
    console.error("Error exporting PDF:", error)
    toast.error(`Failed to export PDF: ${error instanceof Error ? error.message : "Unknown error"}`)
  }
}

const handlePrint = (data: ApiResponse["data"]) => {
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
          </style>
        </head>
        <body>
          <h1>Message Details</h1>
          <p><strong>ID:</strong> ${data.id}</p>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Mobile:</strong> ${data.mobile}</p>
          <p><strong>Created At:</strong> ${new Date(data.createdAt).toLocaleString()}</p>
          <p><strong>Is Deleted:</strong> ${data.isDeleted ? "Yes" : "No"}</p>
          ${data.deletedAt ? `<p><strong>Deleted At:</strong> ${new Date(data.deletedAt).toLocaleString()}</p>` : ""}
          <p><strong>Message:</strong></p>
          <p>${data.message}</p>
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.print()
  }
}

export default function MessageDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [messageData, setMessageData] = useState<ApiResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false)
  const [isTrashDialogOpen, setIsTrashDialogOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    const fetchMessage = async () => {
      if (!params.id || params.id === "[id]") {
        setError("Invalid message ID")
        setLoading(false)
        return
      }

      try {
        console.log("Fetching message...")
        const data = await getMessage(params.id as string)
        console.log("Message data:", data)
        setMessageData(data)
      } catch (error) {
        console.error("Error fetching message:", error)
        setError(error instanceof Error ? error.message : "An unexpected error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchMessage()
  }, [params.id])

  const handleArchive = async () => {
    if (!messageData?.data.id) return

    setIsProcessing(true)
    try {
      await archiveMessage(messageData.data.id)
      toast.success("Message archived successfully")
      router.push("/admin/message")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to archive message")
    } finally {
      setIsProcessing(false)
      setIsArchiveDialogOpen(false)
    }
  }

  const handleTrash = async () => {
    if (!messageData?.data.id) return

    setIsProcessing(true)
    try {
      await trashMessage(messageData.data.id)
      toast.success("Message moved to trash successfully")
      router.push("/admin/message")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to move message to trash")
    } finally {
      setIsProcessing(false)
      setIsTrashDialogOpen(false)
    }
  }

  if (loading) return <div className="flex justify-center items-center h-[80vh] px-4">Loading...</div>
  if (error)
    return (
      <Alert variant="destructive" className=" max-w-md mt-8 mx-2">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
        <p className="mt-2 text-sm">Please try refreshing the page or contact support if the problem persists.</p>
      </Alert>
    )

  if (!messageData) return <div>Message not found</div>

  const { data } = messageData

  return (
    <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
        <Button variant="outline" onClick={() => router.back()} className="flex items-center">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Messages
        </Button>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto mr-32">
          <Button variant="outline" onClick={() => setIsTrashDialogOpen(true)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Trash
          </Button>
          <Button variant="outline" onClick={() => exportToPDF(data)} className="">
            <FileText className="mr-2 h-4 w-4" />
            Export PDF
          </Button>
          <Button variant="outline" onClick={() => handlePrint(data)} className="flex items-center justify-center">
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
        </div>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle className="text-xl">Message Details</CardTitle>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              {data.isDeleted && <Badge variant="destructive">Deleted</Badge>}
              {data.isArchived && (
                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-300">
                  Archived
                </Badge>
              )}
              <span className="text-sm text-muted-foreground">
                Created: {new Date(data.createdAt).toLocaleString()}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-3 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <h3 className="font-semibold">ID:</h3>
              <p>{data.id}</p>
            </div>
            <div>
              <h3 className="font-semibold">Name:</h3>
              <p>{data.name}</p>
            </div>
            <div>
              <h3 className="font-semibold">Email:</h3>
              <p>{data.email}</p>
            </div>
            <div>
              <h3 className="font-semibold">Mobile:</h3>
              <p>{data.mobile}</p>
            </div>
            <div>
              <h3 className="font-semibold">Created At:</h3>
              <p>{new Date(data.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <h3 className="font-semibold">Is Deleted:</h3>
              <p>{data.isDeleted ? "Yes" : "No"}</p>
            </div>
            {data.deletedAt && (
              <div>
                <h3 className="font-semibold">Deleted At:</h3>
                <p>{new Date(data.deletedAt).toLocaleString()}</p>
              </div>
            )}
          </div>
          <div className="mt-3 sm:mt-4">
            <h3 className="font-semibold mb-1">Message:</h3>
            <p className="whitespace-pre-wrap text-sm sm:text-base">{data.message}</p>
          </div>
        </CardContent>
      </Card>

      {/* Archive Confirmation Dialog */}
      <Dialog open={isArchiveDialogOpen} onOpenChange={setIsArchiveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-amber-500 mr-2" />
              Archive Message
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to archive this message? Archived messages can be accessed from the archive section.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsArchiveDialogOpen(false)} disabled={isProcessing}>
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={handleArchive}
              disabled={isProcessing}
              className="bg-amber-600 hover:bg-amber-700"
            >
              {isProcessing ? "Archiving..." : "Archive Message"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Trash Confirmation Dialog */}
      <Dialog open={isTrashDialogOpen} onOpenChange={setIsTrashDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
              Move to Trash
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to move this message to trash? You can restore it from the trash section later.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsTrashDialogOpen(false)} disabled={isProcessing}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleTrash} disabled={isProcessing}>
              {isProcessing ? "Moving to Trash..." : "Move to Trash"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
