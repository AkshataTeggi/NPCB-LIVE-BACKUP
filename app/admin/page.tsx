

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
//   const [rfqs, setRfqs] = useState<any[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     const loadRfqs = async () => {
//       try {
//         console.log("[RFQs Page] Attempting to fetch RFQs...")
//         const data = await fetchAllRfqs()
//         console.log("[RFQs Page] Fetched RFQs:", data)
//         if (Array.isArray(data.data)) {
//           setRfqs(data.data)
//         } else {
//           throw new Error("Unexpected response format")
//         }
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
//                       {/* Additional actions or details can be added here */}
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
import { useRouter } from "next/navigation"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, Eye, ChevronLeft, ChevronRight } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { DateRangePicker } from "@/components/ui/date-range-picker"
import type { DateRange } from "react-day-picker"

const ITEMS_PER_PAGE = 10

export default function RFQs() {
  const [rfqs, setRfqs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)
  const router = useRouter()

  useEffect(() => {
    const loadRfqs = async () => {
      try {
        console.log("[RFQs Page] Attempting to fetch RFQs...")
        const data = await fetchAllRfqs()
        console.log("[RFQs Page] Fetched RFQs:", data)
        if (Array.isArray(data)) {
          setRfqs(data)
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

  const handleViewRfq = (rfqId: string) => {
    console.log(`Viewing RFQ with ID: ${rfqId}`)
    router.push(`/admin/view/${rfqId}`)
  }

  const filteredRfqs = rfqs.filter((rfq) => {
    if (!dateRange?.from || !dateRange?.to) return true
    const rfqDate = new Date(rfq.createdAt)
    return rfqDate >= dateRange.from && rfqDate <= dateRange.to
  })

  const totalPages = Math.ceil(filteredRfqs.length / ITEMS_PER_PAGE)
  const paginatedRfqs = filteredRfqs.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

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
          <div className="flex justify-between items-center">
            <DateRangePicker dateRange={dateRange} onDateRangeChange={setDateRange} />
            <div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="mx-2">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {paginatedRfqs.length === 0 ? (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Info</AlertTitle>
              <AlertDescription>No RFQs found for the selected date range.</AlertDescription>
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
                  <TableHead>Created At</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedRfqs.map((rfq: any) => (
                  <TableRow key={rfq.id}>
                    <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
                    <TableCell>{rfq.name}</TableCell>
                    <TableCell>{rfq.projectName}</TableCell>
                    <TableCell>{rfq.company}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{rfq.status}</Badge>
                    </TableCell>
                    <TableCell>{new Date(rfq.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" onClick={() => handleViewRfq(rfq.id)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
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

