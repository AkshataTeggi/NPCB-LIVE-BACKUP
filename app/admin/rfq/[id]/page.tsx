

// "use client"

// import { useState, useEffect, useRef } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AlertCircle } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Label } from "@/components/ui/label"
// import { Separator } from "@/components/ui/separator"
// import { jsPDF } from "jspdf"

// interface File {
//   id: string
//   filename: string
//   path: string
//   storageType: string
//   modelType: string
//   modelId: string
//   version: number
//   isActive: boolean
//   metadata: null | any
//   originalname: string
//   mimetype: string
//   size: number
//   createdAt: string
//   updatedAt: string
// }



// interface RFQ {
//   services: { id: string; name: string }[] 
//   id: string
//   rfqId: string
//   name: string
//   customerId: string | null
//   createdAt: string
//   projectName: string
//   company: string
//   mobile: string
//   email: string
//   address: string
//   description: string
//   partNumber: string
//   quantity: string
//   newsletter: boolean
//   updatedAt: string
//   deletedAt: string | null
//   createdBy: string | null
//   status: string
//   files: File[]
//   rfqSpecifications: {
//     id: string
//     value: string
//     specificationId: string
//     specification: { id: string; name: string }
//   }[]

// }

// export default function RFQDetails() {
//   const { id } = useParams()
//   const router = useRouter()
//   const [rfq, setRfq] = useState<RFQ | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const componentRef = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     const fetchRFQDetails = async () => {
//       try {
//         console.log(`Fetching RFQ details for ID: ${id}`)
//         const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`)
//         }
//         const data = await response.json()
//         console.log("Received data:", JSON.stringify(data, null, 2))

//         if (data?.status === "success" && data.data) {
//           setRfq(data.data)
//         } else {
//           throw new Error("No RFQ data received from the server")
//         }
//       } catch (error) {
//         console.error("Error fetching RFQ details:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchRFQDetails()
//   }, [id])

//   const handleExportPDF = () => {
//     if (rfq) {
//       const doc = new jsPDF()

//       // Add content to the PDF
//       doc.text(`RFQ Details for ${rfq.id}`, 10, 10)
//       doc.text(`Name: ${rfq.name}`, 10, 20)
//       doc.text(`Project Name: ${rfq.projectName}`, 10, 30)
//       doc.text(`Company: ${rfq.company}`, 10, 40)
//       doc.text(`Status: ${rfq.status}`, 10, 50)

//       // Add more details as needed

//       // Save the PDF
//       doc.save(`RFQ_${rfq.id}.pdf`)
//     }
//   }

//   const handlePrint = () => {
//     window.print()
//   }

//   if (loading) return <div>Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>
//           {error}
//           <br />
//           Please try refreshing the page or contact support if the problem persists.
//         </AlertDescription>
//       </Alert>
//     )
//   if (!rfq) return <div>RFQ not found</div>

//   return (
//     <div ref={componentRef}>
//       <Card className="w-full max-w-4xl mx-auto">
//         <CardHeader>
//           <div className="flex justify-between items-center border-b pb-8">
//             <div className="flex justify-between items-center">
//               <CardTitle>RFQ Details</CardTitle>
//               <Badge variant="outline" className="mt-2 mx-8">
//                 {rfq.status}
//               </Badge>
//             </div>
//             <div className="space-x-2">
//               <Button onClick={handlePrint}>Print</Button>
//               <Button onClick={handleExportPDF}>Export PDF</Button>
//               <Button onClick={() => router.back()}>Back to RFQ List</Button>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent>
//           <div className="space-y-6">
//             {/* RFQ Information */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//               <div className="space-y-1 col-span-full">
//                 <Label className="text-sm font-medium">RFQID</Label>
//                 <p className="text-sm ">{rfq.id}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Name</Label>
//                 <p className="text-sm">{rfq.name}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Project Name</Label>
//                 <p className="text-sm">{rfq.projectName}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Company</Label>
//                 <p className="text-sm">{rfq.company}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Customer ID</Label>
//                 <p className="text-sm">{rfq.customerId || "N/A"}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Mobile</Label>
//                 <p className="text-sm">{rfq.mobile}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Email</Label>
//                 <p className="text-sm">{rfq.email}</p>
//               </div>
//               <div className="space-y-1 col-span-full">
//                 <Label className="text-xs">Address</Label>
//                 <p className="text-sm">{rfq.address}</p>
//               </div>
//               <div className="space-y-1 col-span-full">
//                 <Label className="text-xs">Description</Label>
//                 <p className="text-sm whitespace-pre-wrap">{rfq.description}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Services</Label>
//                 <p className="text-sm">{rfq.services.map((s) => s.name).join(", ")}</p>

//               </div>
//              <div className="space-y-1 ">
//              <Label className="text-xs">Specifications</Label>
//              {rfq.rfqSpecifications.length > 0 ? (
//                <ul className="text-sm">
//                  {rfq.rfqSpecifications.map((spec) => (
//                    <li key={spec.id}>
//                      <p>{spec.specification.name}:{spec.value}</p> 
//                    </li>
//                  ))}
//                </ul>
//              ) : (
//                <p className="text-sm">N/A</p>
//              )}
//            </div>
           
//               <div className="space-y-1">
//                 <Label className="text-xs">Quantity</Label>
//                 <p className="text-sm">{rfq.quantity}</p>
//               </div>
              
//               <div className="space-y-1">
//                 <Label className="text-xs">Created At</Label>
//                 <p className="text-sm">{new Date(rfq.createdAt).toLocaleString()}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Updated At</Label>
//                 <p className="text-sm">{new Date(rfq.updatedAt).toLocaleString()}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Created By</Label>
//                 <p className="text-sm">{rfq.createdBy || "N/A"}</p>
//               </div>
//             </div>

//             <Separator />

//             {/* Uploaded Files */}
//             <div>
//               <h3 className="text-lg font-semibold mb-4">Uploaded Files</h3>
//               {rfq.files && rfq.files.length > 0 ? (
//                 <ul className="space-y-4">
//                   {rfq.files.map((file) => (
//                     <li key={file.id} className="flex items-center justify-between border-b pb-2">
//                       <div>
//                         <a
//                           href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
//                           className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//                           onClick={(e) => e.stopPropagation()}
//                           rel="noopener noreferrer"
//                         >
//                           {file.filename}
//                         </a>
//                         <p className="text-sm text-gray-600">
//                           {(file.size / 1024).toFixed(2)} KB | {file.mimetype}
//                         </p>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p>No files uploaded</p>
//               )}
//             </div>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }























// "use client"

// import { useState, useEffect, useRef } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AlertCircle, Download, Printer, ArrowLeft } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Label } from "@/components/ui/label"
// import { Separator } from "@/components/ui/separator"
// import { jsPDF } from "jspdf"

// interface File {
//   id: string
//   filename: string
//   path: string
//   storageType: string
//   modelType: string
//   modelId: string
//   version: number
//   isActive: boolean
//   metadata: null | any
//   originalname: string
//   mimetype: string
//   size: number
//   createdAt: string
//   updatedAt: string
// }

// interface RFQ {
//   services: { id: string; name: string }[]
//   id: string
//   rfqId: string
//   name: string
//   customerId: string | null
//   createdAt: string
//   projectName: string
//   company: string
//   mobile: string
//   email: string
//   address: string
//   description: string
//   partNumber: string
//   quantity: string
//   newsletter: boolean
//   updatedAt: string
//   deletedAt: string | null
//   createdBy: string | null
//   status: string
//   files: File[]
//   rfqSpecifications: {
//     id: string
//     value: string
//     specificationId: string
//     specification: { id: string; name: string }
//   }[]
// }

// export default function RFQDetails() {
//   const { id } = useParams()
//   const router = useRouter()
//   const [rfq, setRfq] = useState<RFQ | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const componentRef = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     const fetchRFQDetails = async () => {
//       try {
//         console.log(`Fetching RFQ details for ID: ${id}`)
//         const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`)
//         }
//         const data = await response.json()
//         console.log("Received data:", JSON.stringify(data, null, 2))

//         if (data?.status === "success" && data.data) {
//           setRfq(data.data)
//         } else {
//           throw new Error("No RFQ data received from the server")
//         }
//       } catch (error) {
//         console.error("Error fetching RFQ details:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchRFQDetails()
//   }, [id])

//   const handleExportPDF = () => {
//     if (rfq) {
//       const doc = new jsPDF()

//       // Add content to the PDF
//       doc.text(`RFQ Details for ${rfq.id}`, 10, 10)
//       doc.text(`Name: ${rfq.name}`, 10, 20)
//       doc.text(`Project Name: ${rfq.projectName}`, 10, 30)
//       doc.text(`Company: ${rfq.company}`, 10, 40)
//       doc.text(`Status: ${rfq.status}`, 10, 50)

//       // Add more details as needed

//       // Save the PDF
//       doc.save(`RFQ_${rfq.id}.pdf`)
//     }
//   }

//   const handlePrint = () => {
//     window.print()
//   }

//   if (loading) return <div>Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>
//           {error}
//           <br />
//           Please try refreshing the page or contact support if the problem persists.
//         </AlertDescription>
//       </Alert>
//     )
//   if (!rfq) return <div>RFQ not found</div>

//   return (
//     <div ref={componentRef}>
//       <Card className="w-full max-w-4xl mx-auto">
//         <CardHeader>
//           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 sm:pb-8 gap-4">
//             <div className="flex flex-col sm:flex-row sm:items-center">
//               <CardTitle className="text-lg sm:text-xl">RFQ Details</CardTitle>
//               <Badge variant="outline" className="mt-2 sm:mt-0 sm:mx-8 self-start">
//                 {rfq.status}
//               </Badge>
//             </div>
//             <div className="flex flex-wrap gap-2">
//               <Button size="sm" className="sm:size-default" onClick={handlePrint}>
//                 {/* <Printer className="h-4 w-4 mr-1 sm:mr-2" /> */}
//                 <span>Print</span>
//               </Button>
//               <Button size="sm" className="sm:size-default" onClick={handleExportPDF}>
//                 {/* <Download className="h-4 w-4 mr-1 sm:mr-2" /> */}
//                 <span>Export</span>
//               </Button>
//               <Button size="sm" className="sm:size-default" onClick={() => router.back()}>
//                 {/* <ArrowLeft className="h-4 w-4 mr-1 sm:mr-2" /> */}
//                 <span>Back</span>
//               </Button>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent>
//           <div className="space-y-6">
//             {/* RFQ Information */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//               <div className="space-y-1 col-span-full">
//                 <Label className="text-sm font-medium">RFQID</Label>
//                 <p className="text-sm break-words">{rfq.id}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Name</Label>
//                 <p className="text-sm break-words">{rfq.name}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Project Name</Label>
//                 <p className="text-sm break-words">{rfq.projectName}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Company</Label>
//                 <p className="text-sm break-words">{rfq.company}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Customer ID</Label>
//                 <p className="text-sm break-words">{rfq.customerId || "N/A"}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Mobile</Label>
//                 <p className="text-sm break-words">{rfq.mobile}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Email</Label>
//                 <p className="text-sm break-words">{rfq.email}</p>
//               </div>
//               <div className="space-y-1 col-span-full">
//                 <Label className="text-xs">Address</Label>
//                 <p className="text-sm break-words">{rfq.address}</p>
//               </div>
//               <div className="space-y-1 col-span-full">
//                 <Label className="text-xs">Description</Label>
//                 <p className="text-sm whitespace-pre-wrap break-words">{rfq.description}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Services</Label>
//                 <p className="text-sm break-words">{rfq.services.map((s) => s.name).join(", ")}</p>
//               </div>
//               <div className="space-y-1 ">
//                 <Label className="text-xs">Specifications</Label>
//                 {rfq.rfqSpecifications.length > 0 ? (
//                   <ul className="text-sm">
//                     {rfq.rfqSpecifications.map((spec) => (
//                       <li key={spec.id} className="break-words">
//                         <p>
//                           {spec.specification.name}:{spec.value}
//                         </p>
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p className="text-sm">N/A</p>
//                 )}
//               </div>

//               <div className="space-y-1">
//                 <Label className="text-xs">Quantity</Label>
//                 <p className="text-sm break-words">{rfq.quantity}</p>
//               </div>

//               <div className="space-y-1">
//                 <Label className="text-xs">Created At</Label>
//                 <p className="text-sm break-words">{new Date(rfq.createdAt).toLocaleString()}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Updated At</Label>
//                 <p className="text-sm break-words">{new Date(rfq.updatedAt).toLocaleString()}</p>
//               </div>
//               <div className="space-y-1">
//                 <Label className="text-xs">Created By</Label>
//                 <p className="text-sm break-words">{rfq.createdBy || "N/A"}</p>
//               </div>
//             </div>

//             <Separator />

//             {/* Uploaded Files */}
//             <div>
//               <h3 className="text-lg font-semibold mb-4">Uploaded Files</h3>
//               {rfq.files && rfq.files.length > 0 ? (
//                 <ul className="space-y-4">
//                   {rfq.files.map((file) => (
//                     <li
//                       key={file.id}
//                       className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-2"
//                     >
//                       <div className="break-words">
//                         <a
//                           href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
//                           className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//                           onClick={(e) => e.stopPropagation()}
//                           rel="noopener noreferrer"
//                         >
//                           {file.filename}
//                         </a>
//                         <p className="text-sm text-gray-600">
//                           {(file.size / 1024).toFixed(2)} KB | {file.mimetype}
//                         </p>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p>No files uploaded</p>
//               )}
//             </div>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }












// "use client"

// import { useState, useEffect, useRef } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AlertCircle, Download, Printer, ArrowLeft, Archive, Trash2 } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Label } from "@/components/ui/label"
// import { Separator } from "@/components/ui/separator"
// import { jsPDF } from "jspdf"
// import { toast } from "@/components/ui/toast"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"

// interface File {
//   id: string
//   filename: string
//   path: string
//   storageType: string
//   modelType: string
//   modelId: string
//   version: number
//   isActive: boolean
//   metadata: null | any
//   originalname: string
//   mimetype: string
//   size: number
//   createdAt: string
//   updatedAt: string
// }

// interface RFQ {
//   services: { id: string; name: string }[]
//   id: string
//   rfqId: string
//   name: string
//   customerId: string | null
//   createdAt: string
//   projectName: string
//   company: string
//   mobile: string
//   email: string
//   address: string
//   description: string
//   partNumber: string
//   quantity: string
//   newsletter: boolean
//   updatedAt: string
//   deletedAt: string | null
//   createdBy: string | null
//   status: string
//   files: File[]
//   rfqSpecifications: {
//     id: string
//     value: string
//     specificationId: string
//     specification: { id: string; name: string }
//   }[]
// }

// export default function RFQDetails() {
//   const { id } = useParams()
//   const router = useRouter()
//   const [rfq, setRfq] = useState<RFQ | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const componentRef = useRef<HTMLDivElement>(null)

//   // Add state variables for dialog visibility
//   const [archiveDialogOpen, setArchiveDialogOpen] = useState(false)
//   const [trashDialogOpen, setTrashDialogOpen] = useState(false)
//   const [isProcessing, setIsProcessing] = useState(false)

//   useEffect(() => {
//     const fetchRFQDetails = async () => {
//       try {
//         console.log(`Fetching RFQ details for ID: ${id}`)
//         const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`)
//         }
//         const data = await response.json()
//         console.log("Received data:", JSON.stringify(data, null, 2))

//         if (data?.status === "success" && data.data) {
//           setRfq(data.data)
//         } else {
//           throw new Error("No RFQ data received from the server")
//         }
//       } catch (error) {
//         console.error("Error fetching RFQ details:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchRFQDetails()
//   }, [id])

//   const handleExportPDF = () => {
//     if (rfq) {
//       const doc = new jsPDF()

//       // Add content to the PDF
//       doc.text(`RFQ Details for ${rfq.id}`, 10, 10)
//       doc.text(`Name: ${rfq.name}`, 10, 20)
//       doc.text(`Project Name: ${rfq.projectName}`, 10, 30)
//       doc.text(`Company: ${rfq.company}`, 10, 40)
//       doc.text(`Status: ${rfq.status}`, 10, 50)

//       // Add more details as needed

//       // Save the PDF
//       doc.save(`RFQ_${rfq.id}.pdf`)
//     }
//   }

//   const handlePrint = () => {
//     window.print()
//   }

//   // Add functions to handle archive and trash operations
//   const handleArchiveRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to archive RFQ: ${response.statusText}`)
//       }

//       toast.success("RFQ archived successfully")
//       setArchiveDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast.error(`Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   const handleTrashRFQ = async () => {
//     setIsProcessing(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to trash RFQ: ${response.statusText}`)
//       }

//       toast.success("RFQ moved to trash successfully")
//       setTrashDialogOpen(false)
//       // Redirect back to RFQ list
//       router.push("/admin/rfq")
//     } catch (error) {
//       console.error("Error trashing RFQ:", error)
//       toast.error(`Failed to trash RFQ: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   if (loading) return <div>Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>
//           {error}
//           <br />
//           Please try refreshing the page or contact support if the problem persists.
//         </AlertDescription>
//       </Alert>
//     )
//   if (!rfq) return <div>RFQ not found</div>

//   return (
//     <div className="container mx-auto py-6">
//       {/* Navigation and action buttons above the card */}
//       <div className="flex justify-between items-center mb-4">
//         <Button variant="outline" onClick={() => router.back()} className="flex items-center gap-2 ml-48">
//           <ArrowLeft className="h-4 w-4" />
//           <span>Back</span>
//         </Button>

//         <div className="flex gap-2 mr-48">
//           <Button size="sm" onClick={handlePrint} className="flex items-center gap-2">
//             <Printer className="h-4 w-4" />
//             <span>Print</span>
//           </Button>
//           <Button size="sm" onClick={handleExportPDF} className="flex items-center gap-2">
//             <Download className="h-4 w-4" />
//             <span>Export</span>
//           </Button>
//         </div>
//       </div>

//       <div ref={componentRef}>
//         <Card className="w-full max-w-4xl mx-auto">
//           <CardHeader>
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 sm:pb-8 gap-4">
//               <div className="flex flex-col sm:flex-row sm:items-center">
//                 <CardTitle className="text-lg sm:text-xl">RFQ Details</CardTitle>
//                 <Badge variant="outline" className="mt-2 sm:mt-0 sm:mx-8 self-start">
//                   {rfq.status}
//                 </Badge>
//               </div>
//               <div className="flex flex-wrap gap-2">
//                 <Dialog open={archiveDialogOpen} onOpenChange={setArchiveDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default" variant="outline">
//                       <Archive className="h-4 w-4 mr-1 sm:mr-2" />
//                       <span>Archive</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Archive RFQ</DialogTitle>
//                       <DialogDescription>
//                         Are you sure you want to archive this RFQ? Archived RFQs can be accessed from the archive
//                         section.
//                       </DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="outline" onClick={() => setArchiveDialogOpen(false)} disabled={isProcessing}>
//                         Cancel
//                       </Button>
//                       <Button onClick={handleArchiveRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Archiving..." : "Archive RFQ"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>

//                 <Dialog open={trashDialogOpen} onOpenChange={setTrashDialogOpen}>
//                   <DialogTrigger asChild>
//                     <Button size="sm" className="sm:size-default bg-white text-black" variant="outline">
//                       <Trash2 className="h-4 w-4 mr-1 sm:mr-2 " />
//                       <span>Trash</span>
//                     </Button>
//                   </DialogTrigger>
//                   <DialogContent>
//                     <DialogHeader>
//                       <DialogTitle>Move to Trash</DialogTitle>
//                       <DialogDescription>
//                         Are you sure you want to move this RFQ to trash? You can restore it later from the trash
//                         section.
//                       </DialogDescription>
//                     </DialogHeader>
//                     <DialogFooter>
//                       <Button variant="outline" onClick={() => setTrashDialogOpen(false)} disabled={isProcessing}>
//                         Cancel
//                       </Button>
//                       <Button variant="destructive" onClick={handleTrashRFQ} disabled={isProcessing}>
//                         {isProcessing ? "Moving to trash..." : "Move to Trash"}
//                       </Button>
//                     </DialogFooter>
//                   </DialogContent>
//                 </Dialog>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-6">
//               {/* RFQ Information */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-sm font-medium">RFQID</Label>
//                   <p className="text-sm break-words">{rfq.id}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Name</Label>
//                   <p className="text-sm break-words">{rfq.name}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Project Name</Label>
//                   <p className="text-sm break-words">{rfq.projectName}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Company</Label>
//                   <p className="text-sm break-words">{rfq.company}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Customer ID</Label>
//                   <p className="text-sm break-words">{rfq.customerId || "N/A"}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Mobile</Label>
//                   <p className="text-sm break-words">{rfq.mobile}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Email</Label>
//                   <p className="text-sm break-words">{rfq.email}</p>
//                 </div>
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-xs">Address</Label>
//                   <p className="text-sm break-words">{rfq.address}</p>
//                 </div>
//                 <div className="space-y-1 col-span-full">
//                   <Label className="text-xs">Description</Label>
//                   <p className="text-sm whitespace-pre-wrap break-words">{rfq.description}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Services</Label>
//                   <p className="text-sm break-words">{rfq.services.map((s) => s.name).join(", ")}</p>
//                 </div>
//                 <div className="space-y-1 ">
//                   <Label className="text-xs">Specifications</Label>
//                   {rfq.rfqSpecifications.length > 0 ? (
//                     <ul className="text-sm">
//                       {rfq.rfqSpecifications.map((spec) => (
//                         <li key={spec.id} className="break-words">
//                           <p>
//                             {spec.specification.name}:{spec.value}
//                           </p>
//                         </li>
//                       ))}
//                     </ul>
//                   ) : (
//                     <p className="text-sm">N/A</p>
//                   )}
//                 </div>

//                 <div className="space-y-1">
//                   <Label className="text-xs">Quantity</Label>
//                   <p className="text-sm break-words">{rfq.quantity}</p>
//                 </div>

//                 <div className="space-y-1">
//                   <Label className="text-xs">Created At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.createdAt).toLocaleString()}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Updated At</Label>
//                   <p className="text-sm break-words">{new Date(rfq.updatedAt).toLocaleString()}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Created By</Label>
//                   <p className="text-sm break-words">{rfq.createdBy || "N/A"}</p>
//                 </div>
//               </div>

//               <Separator />

//               {/* Uploaded Files */}
//               <div>
//                 <h3 className="text-lg font-semibold mb-4">Uploaded Files</h3>
//                 {rfq.files && rfq.files.length > 0 ? (
//                   <ul className="space-y-4">
//                     {rfq.files.map((file) => (
//                       <li
//                         key={file.id}
//                         className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-2"
//                       >
//                         <div className="break-words">
//                           <a
//                             href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
//                             className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//                             onClick={(e) => e.stopPropagation()}
//                             rel="noopener noreferrer"
//                           >
//                             {file.filename}
//                           </a>
//                           <p className="text-sm text-gray-600">
//                             {(file.size / 1024).toFixed(2)} KB | {file.mimetype}
//                           </p>
//                         </div>
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p>No files uploaded</p>
//                 )}
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }













"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, Download, Printer, ArrowLeft, Archive, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { jsPDF } from "jspdf"
import { toast } from "@/components/ui/toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface File {
  id: string
  filename: string
  path: string
  storageType: string
  modelType: string
  modelId: string
  version: number
  isActive: boolean
  metadata: null | any
  originalname: string
  mimetype: string
  size: number
  createdAt: string
  updatedAt: string
}

interface RFQ {
  services: { id: string; name: string }[]
  id: string
  rfqId: string
  name: string
  customerId: string | null
  createdAt: string
  projectName: string
  company: string
  mobile: string
  email: string
  address: string
  description: string
  partNumber: string
  quantity: string
  newsletter: boolean
  updatedAt: string
  deletedAt: string | null
  createdBy: string | null
  status: string
  files: File[]
  rfqSpecifications: {
    id: string
    value: string
    specificationId: string
    specification: { id: string; name: string }
  }[]
}

export default function RFQDetails() {
  const { id } = useParams()
  const router = useRouter()
  const [rfq, setRfq] = useState<RFQ | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const componentRef = useRef<HTMLDivElement>(null)

  // Add state variables for dialog visibility
  const [archiveDialogOpen, setArchiveDialogOpen] = useState(false)
  const [trashDialogOpen, setTrashDialogOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  // Modify the useEffect hook to handle missing ID and 404 errors better
  useEffect(() => {
    const fetchRFQDetails = async () => {
      try {
        // Check if ID is available and valid
        if (!id || id === "") {
          setError("No RFQ ID provided. Please select an RFQ to view details.")
          setLoading(false)
          return
        }

        console.log(`Fetching RFQ details for ID: ${id}`)
        const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)

        if (response.status === 404) {
          setError(`RFQ with ID ${id} not found. It may have been deleted or you may not have permission to view it.`)
          setLoading(false)
          return
        }

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        console.log("Received data:", JSON.stringify(data, null, 2))

        if (data?.status === "success" && data.data) {
          setRfq(data.data)
        } else {
          throw new Error("No RFQ data received from the server")
        }
      } catch (error) {
        console.error("Error fetching RFQ details:", error)
        setError(error instanceof Error ? error.message : "An unexpected error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchRFQDetails()
  }, [id])

  const handleExportPDF = () => {
    if (rfq) {
      const doc = new jsPDF()

      // Add content to the PDF
      doc.text(`RFQ Details for ${rfq.id}`, 10, 10)
      doc.text(`Name: ${rfq.name}`, 10, 20)
      doc.text(`Project Name: ${rfq.projectName}`, 10, 30)
      doc.text(`Company: ${rfq.company}`, 10, 40)
      doc.text(`Status: ${rfq.status}`, 10, 50)

      // Add more details as needed

      // Save the PDF
      doc.save(`RFQ_${rfq.id}.pdf`)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  // Add functions to handle archive and trash operations
  const handleArchiveRFQ = async () => {
    setIsProcessing(true)
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`Failed to archive RFQ: ${response.statusText}`)
      }

      toast.success("RFQ archived successfully")
      setArchiveDialogOpen(false)
      // Redirect back to RFQ list
      router.push("/admin/rfq")
    } catch (error) {
      console.error("Error archiving RFQ:", error)
      toast.error(`Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleTrashRFQ = async () => {
    setIsProcessing(true)
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`Failed to trash RFQ: ${response.statusText}`)
      }

      toast.success("RFQ moved to trash successfully")
      setTrashDialogOpen(false)
      // Redirect back to RFQ list
      router.push("/admin/rfq")
    } catch (error) {
      console.error("Error trashing RFQ:", error)
      toast.error(`Failed to trash RFQ: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsProcessing(false)
    }
  }

  // Modify the error display to be more user-friendly
  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4">Loading RFQ details...</p>
        </div>
      </div>
    )

  if (error)
    return (
      <div className="container mx-auto py-6">
        <Card className="w-full max-w-4xl mx-auto">
          <CardContent className="pt-6">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error Loading RFQ Details</AlertTitle>
              <AlertDescription>
                {error}
                <div className="mt-4">
                  <Button
                    variant="outline"
                    onClick={() => router.push("/admin/rfq")}
                    className="flex items-center gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to RFQ List</span>
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    )
  if (!rfq) return <div>RFQ not found</div>

  return (
    <div className="container mx-auto py-6">
      {/* Navigation and action buttons above the card */}
      <div className="flex justify-between items-center mb-4">
        <Button variant="outline" onClick={() => router.back()} className="flex items-center gap-2 ml-48">
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </Button>

        <div className="flex gap-2 mr-48">
          <Button size="sm" onClick={handlePrint} className="flex items-center gap-2">
            <Printer className="h-4 w-4" />
            <span>Print</span>
          </Button>
          <Button size="sm" onClick={handleExportPDF} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </Button>
        </div>
      </div>

      <div ref={componentRef}>
        <Card className="w-full max-w-4xl mx-auto">
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 sm:pb-8 gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center">
                <CardTitle className="text-lg sm:text-xl">RFQ Details</CardTitle>
                <Badge variant="outline" className="mt-2 sm:mt-0 sm:mx-8 self-start">
                  {rfq.status}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                <Dialog open={archiveDialogOpen} onOpenChange={setArchiveDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="sm:size-default" variant="outline">
                      <Archive className="h-4 w-4 mr-1 sm:mr-2" />
                      <span>Archive</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Archive RFQ</DialogTitle>
                      <DialogDescription>
                        Are you sure you want to archive this RFQ? Archived RFQs can be accessed from the archive
                        section.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setArchiveDialogOpen(false)} disabled={isProcessing}>
                        Cancel
                      </Button>
                      <Button onClick={handleArchiveRFQ} disabled={isProcessing}>
                        {isProcessing ? "Archiving..." : "Archive RFQ"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Dialog open={trashDialogOpen} onOpenChange={setTrashDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="sm:size-default bg-white text-black" variant="outline">
                      <Trash2 className="h-4 w-4 mr-1 sm:mr-2 " />
                      <span>Trash</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Move to Trash</DialogTitle>
                      <DialogDescription>
                        Are you sure you want to move this RFQ to trash? You can restore it later from the trash
                        section.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setTrashDialogOpen(false)} disabled={isProcessing}>
                        Cancel
                      </Button>
                      <Button variant="destructive" onClick={handleTrashRFQ} disabled={isProcessing}>
                        {isProcessing ? "Moving to trash..." : "Move to Trash"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* RFQ Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-1 col-span-full">
                  <Label className="text-sm font-medium">RFQID</Label>
                  <p className="text-sm break-words">{rfq.id}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Name</Label>
                  <p className="text-sm break-words">{rfq.name}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Project Name</Label>
                  <p className="text-sm break-words">{rfq.projectName}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Company</Label>
                  <p className="text-sm break-words">{rfq.company}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Customer ID</Label>
                  <p className="text-sm break-words">{rfq.customerId || "N/A"}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Mobile</Label>
                  <p className="text-sm break-words">{rfq.mobile}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Email</Label>
                  <p className="text-sm break-words">{rfq.email}</p>
                </div>
                <div className="space-y-1 col-span-full">
                  <Label className="text-xs">Address</Label>
                  <p className="text-sm break-words">{rfq.address}</p>
                </div>
                <div className="space-y-1 col-span-full">
                  <Label className="text-xs">Description</Label>
                  <p className="text-sm whitespace-pre-wrap break-words">{rfq.description}</p>
                </div>

                <Separator className="col-span-full" />

                {/* Services and Quantity in the same row */}
                <div className="col-span-full mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Services Section */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Services</h3>
                      <div className="">
                        <p className="text-sm">{rfq.services.map((service) => service.name).join(", ")}</p>
                      </div>
                    </div>

                    {/* Quantity Section */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Quantity</h3>
                      <div className="">
                        <p className="text-sm font-medium">{rfq.quantity}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specifications Section as a table */}
                <div className="col-span-full mt-6">
                  <h3 className="text-lg font-semibold mb-3">Specifications</h3>
                  {rfq.rfqSpecifications.length > 0 ? (
                    <div className="overflow-x-auto ">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tl-md">
                              Specification
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium border border-gray-200 rounded-tr-md">
                              Value
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {rfq.rfqSpecifications.map((spec, index) => (
                            <tr key={spec.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                              <td className="py-3 px-4 text-sm border border-gray-200">{spec.specification.name}</td>
                              <td className="py-3 px-4 text-sm border border-gray-200">{spec.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-sm">No specifications available</p>
                  )}
                </div>

                {/* Uploaded Files Section */}
                <div className="col-span-full mt-6">
                  <h3 className="text-lg font-semibold mb-3">Uploaded Files</h3>
                  {rfq.files && rfq.files.length > 0 ? (
                    <div className="overflow-x-auto bg-gray-50 p-4 rounded-md">
                      <table className="w-full">
                        <thead>
                          <tr>
                            <th className="text-left py-2 px-4 text-sm font-medium border-b">Filename</th>
                            <th className="text-left py-2 px-4 text-sm font-medium border-b">Size</th>
                            <th className="text-left py-2 px-4 text-sm font-medium border-b">Type</th>
                            <th className="text-left py-2 px-4 text-sm font-medium border-b">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {rfq.files.map((file) => (
                            <tr key={file.id}>
                              <td className="py-2 px-4 text-sm border-b">{file.filename}</td>
                              <td className="py-2 px-4 text-sm border-b">{(file.size / 1024).toFixed(2)} KB</td>
                              <td className="py-2 px-4 text-sm border-b">{file.mimetype}</td>
                              <td className="py-2 px-4 text-sm border-b">
                                <a
                                  href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
                                  className="text-blue-600 hover:text-blue-800 hover:underline"
                                  onClick={(e) => e.stopPropagation()}
                                  rel="noopener noreferrer"
                                >
                                  Download
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-sm">No files uploaded</p>
                  )}
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Created At</Label>
                  <p className="text-sm break-words">{new Date(rfq.createdAt).toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Updated At</Label>
                  <p className="text-sm break-words">{new Date(rfq.updatedAt).toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Created By</Label>
                  <p className="text-sm break-words">{rfq.createdBy || "N/A"}</p>
                </div>
              </div>

              <Separator />

              {/* Uploaded Files */}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

