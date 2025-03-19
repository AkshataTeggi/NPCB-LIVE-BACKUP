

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























"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, Download, Printer, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { jsPDF } from "jspdf"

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

  useEffect(() => {
    const fetchRFQDetails = async () => {
      try {
        console.log(`Fetching RFQ details for ID: ${id}`)
        const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)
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

  if (loading) return <div>Loading...</div>
  if (error)
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {error}
          <br />
          Please try refreshing the page or contact support if the problem persists.
        </AlertDescription>
      </Alert>
    )
  if (!rfq) return <div>RFQ not found</div>

  return (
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
              <Button size="sm" className="sm:size-default" onClick={handlePrint}>
                {/* <Printer className="h-4 w-4 mr-1 sm:mr-2" /> */}
                <span>Print</span>
              </Button>
              <Button size="sm" className="sm:size-default" onClick={handleExportPDF}>
                {/* <Download className="h-4 w-4 mr-1 sm:mr-2" /> */}
                <span>Export</span>
              </Button>
              <Button size="sm" className="sm:size-default" onClick={() => router.back()}>
                {/* <ArrowLeft className="h-4 w-4 mr-1 sm:mr-2" /> */}
                <span>Back</span>
              </Button>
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
              <div className="space-y-1">
                <Label className="text-xs">Services</Label>
                <p className="text-sm break-words">{rfq.services.map((s) => s.name).join(", ")}</p>
              </div>
              <div className="space-y-1 ">
                <Label className="text-xs">Specifications</Label>
                {rfq.rfqSpecifications.length > 0 ? (
                  <ul className="text-sm">
                    {rfq.rfqSpecifications.map((spec) => (
                      <li key={spec.id} className="break-words">
                        <p>
                          {spec.specification.name}:{spec.value}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm">N/A</p>
                )}
              </div>

              <div className="space-y-1">
                <Label className="text-xs">Quantity</Label>
                <p className="text-sm break-words">{rfq.quantity}</p>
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
            <div>
              <h3 className="text-lg font-semibold mb-4">Uploaded Files</h3>
              {rfq.files && rfq.files.length > 0 ? (
                <ul className="space-y-4">
                  {rfq.files.map((file) => (
                    <li
                      key={file.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-2"
                    >
                      <div className="break-words">
                        <a
                          href={`https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`}
                          className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
                          onClick={(e) => e.stopPropagation()}
                          rel="noopener noreferrer"
                        >
                          {file.filename}
                        </a>
                        <p className="text-sm text-gray-600">
                          {(file.size / 1024).toFixed(2)} KB | {file.mimetype}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No files uploaded</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

