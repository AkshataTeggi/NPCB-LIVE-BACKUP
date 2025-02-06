// "use client"

// import { useState, useEffect } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { AlertCircle } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

// export default function RFQs() {
//   const [rfqs, setRfqs] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     const loadRfqs = async () => {
//       try {
//         console.log("[RFQs Page] Attempting to fetch RFQs...")
//         const data = await fetchAllRfqs()
//         console.log("[RFQs Page] Fetched RFQs:", data)
//         setRfqs(data)
//         setLoading(false)
//       } catch (error) {
//         const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//         console.log("[RFQs Page] Error loading RFQs:", errorMessage)
//         setError(errorMessage)
//         setLoading(false)
//         toast.error(errorMessage)
//       }
//     }

//     loadRfqs()
//   }, [])

  
//   if (loading) return <div>Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>
//           {error}
//           <Button className="mt-4" onClick={() => window.location.reload()}>
//             Retry
//           </Button>
//         </AlertDescription>
//       </Alert>
//     )

//   return (
//     <div>
//       <Card>
//         <CardHeader>
//           <CardTitle>RFQ List</CardTitle>
//         </CardHeader>
//         <CardContent>
//           {rfqs.length === 0 ? (
//             <Alert>
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Info</AlertTitle>
//               <AlertDescription>No RFQs found. Create a new RFQ to get started.</AlertDescription>
//             </Alert>
//           ) : (
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>ID</TableHead>
//                   <TableHead>Name</TableHead>
//                   <TableHead>Project</TableHead>
//                   <TableHead>Company</TableHead>
//                   <TableHead>Status</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {rfqs.map((rfq: any) => (
//                   <TableRow key={rfq.id}>
//                     <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
//                     <TableCell>{rfq.name}</TableCell>
//                     <TableCell>{rfq.projectName}</TableCell>
//                     <TableCell>{rfq.company}</TableCell>
//                     <TableCell>
//                       <Badge variant="outline">{rfq.status}</Badge>
//                     </TableCell>
//                     <TableCell>
                      
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   )
// }

// // Function to fetch all RFQs from the API
// async function fetchAllRfqs() {
//   const response = await fetch("https://server.networkpcb.com/rfq")
//   if (!response.ok) {
//     throw new Error("Failed to fetch RFQs")
//   }
//   return await response.json()
// }







"use client"

import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function RFQs() {
  const [rfqs, setRfqs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadRfqs = async () => {
      try {
        console.log("[RFQs Page] Attempting to fetch RFQs...")
        const data = await fetchAllRfqs()
        console.log("[RFQs Page] Fetched RFQs:", data)
        if (Array.isArray(data.data)) {
          setRfqs(data.data)
        } else {
          throw new Error("Unexpected response format")
        }
        setLoading(false)
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
        console.log("[RFQs Page] Error loading RFQs:", errorMessage)
        setError(errorMessage)
        setLoading(false)
        toast.error(errorMessage)
      }
    }

    loadRfqs()
  }, [])

  if (loading) return <div>Loading...</div>
  if (error)
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {error}
          <Button className="mt-4" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </AlertDescription>
      </Alert>
    )

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>RFQ List</CardTitle>
        </CardHeader>
        <CardContent>
          {rfqs.length === 0 ? (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Info</AlertTitle>
              <AlertDescription>No RFQs found. Create a new RFQ to get started.</AlertDescription>
            </Alert>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rfqs.map((rfq: any) => (
                  <TableRow key={rfq.id}>
                    <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
                    <TableCell>{rfq.name}</TableCell>
                    <TableCell>{rfq.projectName}</TableCell>
                    <TableCell>{rfq.company}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{rfq.status}</Badge>
                    </TableCell>
                    <TableCell>
                      {/* Additional actions or details can be added here */}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

// Function to fetch all RFQs from the API
async function fetchAllRfqs() {
  const response = await fetch("https://server.networkpcb.com/rfq")
  if (!response.ok) {
    throw new Error("Failed to fetch RFQs")
  }
  return await response.json()
}