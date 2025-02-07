

// "use client"

// import { useState, useEffect } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { AlertCircle } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

// interface RFQ {
//   id: string
//   name: string
//   projectName?: string
//   company?: string
//   status?: string
// }

// export default function RFQs() {
//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     const loadRfqs = async () => {
//       try {
//         console.log("[RFQs Page] Attempting to fetch RFQs...")
//         const data = await fetchAllRfqs()
//         console.log("[RFQs Page] Fetched RFQs:", data)

//         if (Array.isArray(data?.data?.data)) {
//           setRfqs(data.data.data) // Corrected response extraction
//         } else {
//           throw new Error("Unexpected response format")
//         }
//       } catch (error) {
//         const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//         console.log("[RFQs Page] Error loading RFQs:", errorMessage)
//         setError(errorMessage)
//         toast.error(errorMessage)
//       } finally {
//         setLoading(false)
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
//                 {rfqs.map((rfq) => (
//                   <TableRow key={rfq.id}>
//                     <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
//                     <TableCell>{rfq.name}</TableCell>
//                     <TableCell>{rfq.projectName || "N/A"}</TableCell>
//                     <TableCell>{rfq.company || "Unknown"}</TableCell>
//                     <TableCell>
//                       <Badge variant="outline">{rfq.status || "Pending"}</Badge>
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
//     throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
//   }
//   return await response.json()
// }






"use client"

import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, ChevronLeft, ChevronRight } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"

interface RFQ {
  id: string
  name: string
  projectName?: string
  company?: string
  status?: string
  createdAt: string // Add this field for date filtering
}

export default function RFQs() {
  const [rfqs, setRfqs] = useState<RFQ[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [dateFilter, setDateFilter] = useState("")
  const router = useRouter()

  const itemsPerPage = 10 // Adjust as needed

  useEffect(() => {
    loadRfqs()
  }, [currentPage, dateFilter]) //This line was already correct.  No changes needed.

  const loadRfqs = async () => {
    try {
      console.log("[RFQs Page] Attempting to fetch RFQs...")
      const data = await fetchAllRfqs(currentPage, itemsPerPage, dateFilter)
      console.log("[RFQs Page] Fetched RFQs:", data)

      if (Array.isArray(data?.data?.data)) {
        setRfqs(data.data.data)
        setTotalPages(Math.ceil(data.data.total / itemsPerPage))
      } else {
        throw new Error("Unexpected response format")
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
      console.log("[RFQs Page] Error loading RFQs:", errorMessage)
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleViewRFQ = (id: string) => {
    router.push(`/admin/rfq/${id}`)
  }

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
          <div className="flex items-center space-x-2">
            <Input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="w-auto" />
            <Button onClick={() => setDateFilter("")}>Clear Filter</Button>
          </div>
        </CardHeader>
        <CardContent>
          {rfqs.length === 0 ? (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Info</AlertTitle>
              <AlertDescription>No RFQs found. Create a new RFQ to get started.</AlertDescription>
            </Alert>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rfqs.map((rfq) => (
                    <TableRow key={rfq.id}>
                      <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
                      <TableCell>{rfq.name}</TableCell>
                      <TableCell>{rfq.projectName || "N/A"}</TableCell>
                      <TableCell>{rfq.company || "Unknown"}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{rfq.status || "Pending"}</Badge>
                      </TableCell>
                      <TableCell>
                        <Button onClick={() => handleViewRFQ(rfq.id)}>View</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="flex justify-between items-center mt-4">
                <Button onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} disabled={currentPage === 1}>
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                <span>
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

// Function to fetch all RFQs from the API
async function fetchAllRfqs(page: number, limit: number, dateFilter: string) {
  const url = new URL("https://server.networkpcb.com/rfq")
  url.searchParams.append("page", page.toString())
  url.searchParams.append("limit", limit.toString())
  if (dateFilter) {
    url.searchParams.append("date", dateFilter)
  }

  const response = await fetch(url.toString())
  if (!response.ok) {
    throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
  }
  return await response.json()
}


