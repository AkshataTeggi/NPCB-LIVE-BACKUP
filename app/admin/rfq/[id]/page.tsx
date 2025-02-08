

// "use client"

// import { useState, useEffect } from "react"
// import { useParams } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AlertCircle, Download } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"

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
//   id: string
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
// }

// export default function RFQDetails() {
//   const { id } = useParams()
//   const [rfq, setRfq] = useState<RFQ | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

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
//           setRfq(data.data) // ✅ Extracting the actual RFQ object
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
//     <Card>
//       <CardHeader>
//         <CardTitle>RFQ Details</CardTitle>
//       </CardHeader>
//       <CardContent>
//         <dl className="grid grid-cols-2 gap-4">
//           <div>
//             <dt className="font-semibold">ID</dt>
//             <dd>{rfq.id}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Name</dt>
//             <dd>{rfq.name}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Customer ID</dt>
//             <dd>{rfq.customerId || "N/A"}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Created At</dt>
//             <dd>{new Date(rfq.createdAt).toLocaleString()}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Project Name</dt>
//             <dd>{rfq.projectName}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Company</dt>
//             <dd>{rfq.company}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Mobile</dt>
//             <dd>{rfq.mobile}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Email</dt>
//             <dd>{rfq.email}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Address</dt>
//             <dd>{rfq.address}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Description</dt>
//             <dd>{rfq.description}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Part Number</dt>
//             <dd>{rfq.partNumber}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Quantity</dt>
//             <dd>{rfq.quantity}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Newsletter Subscription</dt>
//             <dd>{rfq.newsletter ? "Yes" : "No"}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Updated At</dt>
//             <dd>{new Date(rfq.updatedAt).toLocaleString()}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Deleted At</dt>
//             <dd>{rfq.deletedAt ? new Date(rfq.deletedAt).toLocaleString() : "N/A"}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Created By</dt>
//             <dd>{rfq.createdBy || "N/A"}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Status</dt>
//             <dd>
//               <Badge variant="outline">{rfq.status}</Badge>
//             </dd>
//           </div>
//         </dl>

//         <div className="mt-6">
//           <h3 className="text-lg font-semibold mb-2">Uploaded Files</h3>
//           {rfq.files && rfq.files.length > 0 ? (
//             <ul className="space-y-2">
//               {rfq.files.map((file) => (
//                 <li key={file.id} className="flex items-center justify-between">
//                   <div>
//                     <p>
//                       <strong>Original Name:</strong> {file.originalname}
//                     </p>
//                     <p>
//                       <strong>File Name:</strong> {file.filename}
//                     </p>
//                     <p>
//                       <strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB
//                     </p>
//                     <p>
//                       <strong>Type:</strong> {file.mimetype}
//                     </p>
//                   </div>
//                   <Button
//                     variant="outline"
//                     size="sm"
//                     onClick={() => {
//                       const downloadUrl = `https://server.networkpcb.com/download/${rfq.id}/${file.filename}`
//                       window.open(downloadUrl, "_blank")
//                     }}
//                   >
//                     <Download className="h-4 w-4 mr-2" />
//                     Download
//                   </Button>
//                 </li>
//               ))}
//             </ul>
//           ) : (
//             <p>No files uploaded</p>
//           )}
//         </div>

//         <Button className="mt-6" onClick={() => window.history.back()}>
//           Back to RFQ List
//         </Button>
//       </CardContent>
//     </Card>
//   )
// }






"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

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
  id: string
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
}

export default function RFQDetails() {
  const { id } = useParams()
  const [rfq, setRfq] = useState<RFQ | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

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
    <Card>
      <CardHeader>
        <CardTitle>RFQ Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="id">ID</Label>
              <Input id="id" value={rfq.id} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={rfq.name} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customerId">Customer ID</Label>
              <Input id="customerId" value={rfq.customerId || "N/A"} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="createdAt">Created At</Label>
              <Input id="createdAt" value={new Date(rfq.createdAt).toLocaleString()} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="projectName">Project Name</Label>
              <Input id="projectName" value={rfq.projectName} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" value={rfq.company} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mobile">Mobile</Label>
              <Input id="mobile" value={rfq.mobile} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" value={rfq.email} readOnly />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Textarea id="address" value={rfq.address} readOnly />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={rfq.description} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="partNumber">Part Number</Label>
              <Input id="partNumber" value={rfq.partNumber} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input id="quantity" value={rfq.quantity} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newsletter">Newsletter Subscription</Label>
              <Input id="newsletter" value={rfq.newsletter ? "Yes" : "No"} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="updatedAt">Updated At</Label>
              <Input id="updatedAt" value={new Date(rfq.updatedAt).toLocaleString()} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deletedAt">Deleted At</Label>
              <Input id="deletedAt" value={rfq.deletedAt ? new Date(rfq.deletedAt).toLocaleString() : "N/A"} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="createdBy">Created By</Label>
              <Input id="createdBy" value={rfq.createdBy || "N/A"} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <div className="pt-2">
                <Badge variant="outline">{rfq.status}</Badge>
              </div>
            </div>
          </div>
        </form>

        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4">Uploaded Files</h3>
          {rfq.files && rfq.files.length > 0 ? (
            <ul className="space-y-4">
              {rfq.files.map((file) => (
                <li
                  key={file.id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-4"
                >
                  <div className="mb-2 sm:mb-0">
                    <p className="font-semibold">{file.originalname}</p>
                    <p className="text-sm text-gray-600">
                      {file.filename} | {(file.size / 1024).toFixed(2)} KB | {file.mimetype}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="self-start sm:self-auto mt-2 sm:mt-0"
                    onClick={() => {
                      const downloadUrl = `https://server.networkpcb.com/upload/download/${rfq.id}/${file.filename}`
                      // Create a temporary anchor element
                      const link = document.createElement("a")
                      link.href = downloadUrl
                      link.setAttribute("download", file.originalname)
                      // Append to the document body and trigger the download
                      document.body.appendChild(link)
                      link.click()
                      // Clean up
                      document.body.removeChild(link)
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p>No files uploaded</p>
          )}
        </div>

        <Button className="mt-8" onClick={() => window.history.back()}>
          Back to RFQ List
        </Button>
      </CardContent>
    </Card>
  )
}

