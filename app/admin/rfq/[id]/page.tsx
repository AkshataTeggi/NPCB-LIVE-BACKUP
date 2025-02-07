// "use client"

// import { useState, useEffect } from "react"
// import { useParams } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AlertCircle } from "lucide-react"
// import { Button } from "@/components/ui/button"

// interface RFQ {
//   id: string
//   name: string
//   projectName?: string
//   company?: string
//   status?: string
//   createdAt: string
//   // Add any other fields that are part of the RFQ details
// }

// export default function RFQDetails() {
//   const { id } = useParams()
//   const [rfq, setRfq] = useState<RFQ | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     const fetchRFQDetails = async () => {
//       try {
//         const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)
//         if (!response.ok) {
//           throw new Error("Failed to fetch RFQ details")
//         }
//         const data = await response.json()
//         setRfq(data.data)
//       } catch (error) {
//         setError("An error occurred while fetching RFQ details")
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
//         <AlertDescription>{error}</AlertDescription>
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
//             <dt className="font-semibold">Project</dt>
//             <dd>{rfq.projectName || "N/A"}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Company</dt>
//             <dd>{rfq.company || "Unknown"}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Status</dt>
//             <dd>{rfq.status || "Pending"}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold">Created At</dt>
//             <dd>{new Date(rfq.createdAt).toLocaleString()}</dd>
//           </div>
//         </dl>
//         <Button className="mt-4" onClick={() => window.history.back()}>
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

interface UploadedFile {
  id: string
  name: string
  url: string
}

interface RFQ {
  id: string
  name: string
  projectName?: string
  company?: string
  status?: string
  createdAt: string
  uploadedFiles: UploadedFile[]
}

export default function RFQDetails() {
  const { id } = useParams()
  const [rfq, setRfq] = useState<RFQ | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRFQDetails = async () => {
      try {
        const response = await fetch(`https://server.networkpcb.com/rfq/${id}`)
        if (!response.ok) {
          throw new Error("Failed to fetch RFQ details")
        }
        const data = await response.json()
        setRfq(data.data)
      } catch (error) {
        setError("An error occurred while fetching RFQ details")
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
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  if (!rfq) return <div>RFQ not found</div>

  return (
    <Card>
      <CardHeader>
        <CardTitle>RFQ Details</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-4">
          <div>
            <dt className="font-semibold">ID</dt>
            <dd>{rfq.id}</dd>
          </div>
          <div>
            <dt className="font-semibold">Name</dt>
            <dd>{rfq.name}</dd>
          </div>
          <div>
            <dt className="font-semibold">Project</dt>
            <dd>{rfq.projectName || "N/A"}</dd>
          </div>
          <div>
            <dt className="font-semibold">Company</dt>
            <dd>{rfq.company || "Unknown"}</dd>
          </div>
          <div>
            <dt className="font-semibold">Status</dt>
            <dd>{rfq.status || "Pending"}</dd>
          </div>
          <div>
            <dt className="font-semibold">Created At</dt>
            <dd>{new Date(rfq.createdAt).toLocaleString()}</dd>
          </div>
        </dl>

        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Uploaded Files</h3>
          {rfq.uploadedFiles && rfq.uploadedFiles.length > 0 ? (
            <ul className="space-y-2">
              {rfq.uploadedFiles.map((file) => (
                <li key={file.id} className="flex items-center justify-between">
                  <span>{file.name}</span>
                  <Button variant="outline" size="sm" onClick={() => window.open(file.url, "_blank")}>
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

        <Button className="mt-6" onClick={() => window.history.back()}>
          Back to RFQ List
        </Button>
      </CardContent>
    </Card>
  )
}



