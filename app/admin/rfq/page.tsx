

// "use client"

// import { useState, useEffect } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { AlertCircle, ChevronLeft, ChevronRight } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Input } from "@/components/ui/input"
// import { useRouter } from "next/navigation"

// interface RFQ {
//   id: string
//   name: string
//   projectName?: string
//   company?: string
//   status?: string
//   createdAt: string
// }

// export default function RFQs() {
//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [dateFilter, setDateFilter] = useState("")
//   const router = useRouter()

//   const itemsPerPage = 10 // Adjust as needed

//   const loadRfqs = async () => {
//     try {
//       console.log("[RFQs Page] Attempting to fetch RFQs...")
//       const data = await fetchAllRfqs(currentPage, itemsPerPage, dateFilter)
//       console.log("[RFQs Page] Fetched RFQs:", data)

//       if (Array.isArray(data?.data?.data)) {
//         setRfqs(data.data.data)
//         setTotalPages(Math.ceil(data.data.total / itemsPerPage))
//       } else {
//         throw new Error("Unexpected response format")
//       }
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       console.log("[RFQs Page] Error loading RFQs:", errorMessage)
//       setError(errorMessage)
//       toast.error(errorMessage)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     loadRfqs()
//   }, [dateFilter, currentPage, loadRfqs]) // Added loadRfqs to dependencies

//   const handleViewRFQ = (id: string) => {
//     router.push(`/admin/rfq/${id}`)
//   }

//   const handleDateFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setDateFilter(e.target.value)
//     setCurrentPage(1) // Reset to first page when filter changes
//   }

//   const clearDateFilter = () => {
//     setDateFilter("")
//     setCurrentPage(1) // Reset to first page when filter is cleared
//   }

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
//           <div className="flex items-center space-x-2">
//             <Input type="date" value={dateFilter} onChange={handleDateFilterChange} className="w-auto" />
//             <Button onClick={clearDateFilter}>Clear Filter</Button>
//           </div>
//         </CardHeader>
//         <CardContent>
//           {rfqs.length === 0 ? (
//             <Alert>
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Info</AlertTitle>
//               <AlertDescription>No RFQs found for the selected criteria.</AlertDescription>
//             </Alert>
//           ) : (
//             <>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>ID</TableHead>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Project</TableHead>
//                     <TableHead>Company</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead>Created At</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {rfqs.map((rfq) => (
//                     <TableRow key={rfq.id}>
//                       <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
//                       <TableCell>{rfq.name}</TableCell>
//                       <TableCell>{rfq.projectName || "N/A"}</TableCell>
//                       <TableCell>{rfq.company || "Unknown"}</TableCell>
//                       <TableCell>
//                         <Badge variant="outline">{rfq.status || "Pending"}</Badge>
//                       </TableCell>
//                       <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//                       <TableCell>
//                         <Button onClick={() => handleViewRFQ(rfq.id)}>View</Button>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//               <div className="flex justify-between items-center mt-4">
//                 <Button onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} disabled={currentPage === 1}>
//                   <ChevronLeft className="h-4 w-4 mr-2" />
//                   Previous
//                 </Button>
//                 <span>
//                   Page {currentPage} of {totalPages}
//                 </span>
//                 <Button
//                   onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
//                   disabled={currentPage === totalPages}
//                 >
//                   Next
//                   <ChevronRight className="h-4 w-4 ml-2" />
//                 </Button>
//               </div>
//             </>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   )
// }

// async function fetchAllRfqs(page: number, limit: number, dateFilter: string) {
//   const url = new URL("https://server.networkpcb.com/rfq")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   // Remove the date filter from the URL params
//   // if (dateFilter) {
//   //   url.searchParams.append("date", dateFilter)
//   // }

//   const response = await fetch(url.toString())
//   if (!response.ok) {
//     throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
//   }
//   const data = await response.json()

//   // Apply client-side filtering if dateFilter is set
//   if (dateFilter && Array.isArray(data?.data?.data)) {
//     const filterDate = new Date(dateFilter)
//     filterDate.setHours(0, 0, 0, 0) // Set to start of day

//     data.data.data = data.data.data.filter((rfq: RFQ) => {
//       const rfqDate = new Date(rfq.createdAt)
//       rfqDate.setHours(0, 0, 0, 0) // Set to start of day
//       return rfqDate.getTime() === filterDate.getTime()
//     })

//     // Update total count for pagination
//     data.data.total = data.data.data.length
//   }

//   return data
// }




















"use client"

import { useState, useEffect, useCallback } from "react"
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
  createdAt: string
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

  // const loadRfqs = async () => {
  //   try {
  //     console.log("[RFQs Page] Attempting to fetch RFQs...")
  //     const data = await fetchAllRfqs(currentPage, itemsPerPage, dateFilter)
  //     console.log("[RFQs Page] Fetched RFQs:", data)

  //     if (Array.isArray(data?.data?.data)) {
  //       setRfqs(data.data.data)
  //       setTotalPages(Math.ceil(data.data.total / itemsPerPage))
  //     } else {
  //       throw new Error("Unexpected response format")
  //     }
  //   } catch (error) {
  //     const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
  //     console.log("[RFQs Page] Error loading RFQs:", errorMessage)
  //     setError(errorMessage)
  //     toast.error(errorMessage)
  //   } finally {
  //     setLoading(false)
  //   }
  // }




  const loadRfqs = useCallback(async () => {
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
  }, [currentPage, itemsPerPage, dateFilter]) //

  useEffect(() => {
    loadRfqs()
  }, [dateFilter, currentPage, loadRfqs]) // Added loadRfqs to dependencies

  const handleViewRFQ = (id: string) => {
    router.push(`/admin/rfq/${id}`)
  }

  const handleDateFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDateFilter(e.target.value)
    setCurrentPage(1) // Reset to first page when filter changes
  }

  const clearDateFilter = () => {
    setDateFilter("")
    setCurrentPage(1) // Reset to first page when filter is cleared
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
            <Input type="date" value={dateFilter} onChange={handleDateFilterChange} className="w-auto" />
            <Button onClick={clearDateFilter}>Clear Filter</Button>
          </div>
        </CardHeader>
        <CardContent>
          {rfqs.length === 0 ? (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Info</AlertTitle>
              <AlertDescription>No RFQs found for the selected criteria.</AlertDescription>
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
                    <TableHead>Created At</TableHead>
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
                      <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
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

async function fetchAllRfqs(page: number, limit: number, dateFilter: string) {
  const url = new URL("https://server.networkpcb.com/rfq")
  url.searchParams.append("page", page.toString())
  url.searchParams.append("limit", limit.toString())
  // Remove the date filter from the URL params
  // if (dateFilter) {
  //   url.searchParams.append("date", dateFilter)
  // }

  const response = await fetch(url.toString())
  if (!response.ok) {
    throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
  }
  const data = await response.json()

  // Apply client-side filtering if dateFilter is set
  if (dateFilter && Array.isArray(data?.data?.data)) {
    const filterDate = new Date(dateFilter)
    filterDate.setHours(0, 0, 0, 0) // Set to start of day

    data.data.data = data.data.data.filter((rfq: RFQ) => {
      const rfqDate = new Date(rfq.createdAt)
      rfqDate.setHours(0, 0, 0, 0) // Set to start of day
      return rfqDate.getTime() === filterDate.getTime()
    })

    // Update total count for pagination
    data.data.total = data.data.data.length
  }

  return data
}

