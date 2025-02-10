// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { AlertCircle, Download, Search } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Input } from "@/components/ui/input"
// import { useRouter } from "next/navigation"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Pagination } from "@/components/ui/pagination"

// interface RFQ {
//   id: string
//   name: string
//   email?: string
//   company?: string
//   status?: string
//   createdAt: string
//   rfqAttachment?: string
//   files?: { originalname: string }[]
//   services?: { name: string }[]
// }

// export default function RFQs() {
//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [dateFilter, setDateFilter] = useState("")
//   const [attachmentFilter, setAttachmentFilter] = useState("")
//   const [statusFilter, setStatusFilter] = useState("")
//   const router = useRouter()

//   const itemsPerPage = 10

//   const loadRfqs = useCallback(async () => {
//     try {
//       const data = await fetchAllRfqs(currentPage, itemsPerPage, dateFilter, attachmentFilter, statusFilter)
//       if (Array.isArray(data?.data?.data)) {
//         setRfqs(data.data.data)
//         setTotalPages(Math.ceil(data.data.total / itemsPerPage))
//       } else {
//         throw new Error("Unexpected response format")
//       }
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       setError(errorMessage)
//       toast.error(errorMessage)
//     } finally {
//       setLoading(false)
//     }
//   }, [currentPage, dateFilter, attachmentFilter, statusFilter])

//   useEffect(() => {
//     loadRfqs()
//   }, [loadRfqs])

//   const handleViewRFQ = (id: string) => {
//     router.push(`/admin/rfq/${id}`)
//   }

//   const handleFilterChange = (filterType: string, value: string) => {
//     switch (filterType) {
//       case "date":
//         setDateFilter(value)
//         break
//       case "attachment":
//         setAttachmentFilter(value)
//         break
//       case "status":
//         setStatusFilter(value)
//         break
//     }
//     setCurrentPage(1)
//   }

//   const clearFilters = () => {
//     setDateFilter("")
//     setAttachmentFilter("")
//     setStatusFilter("")
//     setCurrentPage(1)
//   }

//   if (loading) return <div>Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>{error}</AlertDescription>
//       </Alert>
//     )

//   return (
//     <Card>

//       <CardHeader className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
//         <CardTitle className="mr-4">RFQ List</CardTitle>
//         <div className="flex flex-wrap items-center space-x-2 space-y-2 sm:space-y-0 w-full sm:w-auto">
//           <Input
//             type="date"
//             value={dateFilter}
//             onChange={(e) => handleFilterChange("date", e.target.value)}
//             className="w-full sm:w-auto"
//             placeholder="Filter by date"
//           />
//           <Input
//             type="text"
//             value={attachmentFilter}
//             onChange={(e) => handleFilterChange("attachment", e.target.value)}
//             className="w-full sm:w-auto"
//             placeholder="Filter by attachment"
//           />
//           <Select value={statusFilter} onValueChange={(value) => handleFilterChange("status", value)}>
//             <SelectTrigger className="w-full sm:w-[180px]">
//               <SelectValue placeholder="Filter by status" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="All">All</SelectItem>
//               <SelectItem value="Pending">Pending</SelectItem>
//               <SelectItem value="Approved">Approved</SelectItem>
//               <SelectItem value="Rejected">Rejected</SelectItem>
//             </SelectContent>
//           </Select>
//           <Button onClick={clearFilters} className="w-full sm:w-auto">
//             Clear Filters
//           </Button>
//         </div>
//       </CardHeader>
//       <CardContent>
//         {rfqs.length === 0 ? (
//           <Alert>
//             <AlertCircle className="h-4 w-4" />
//             <AlertTitle>Info</AlertTitle>
//             <AlertDescription>No RFQs found for the selected criteria.</AlertDescription>
//           </Alert>
//         ) : (
//           <>
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>ID</TableHead>
//                   <TableHead>Name</TableHead>
//                   <TableHead>Email</TableHead>
//                   <TableHead>Company</TableHead>
//                   <TableHead>Services</TableHead>
//                   <TableHead>Status</TableHead>
//                   <TableHead>Created At</TableHead>
//                   <TableHead>Attachment</TableHead>
//                   <TableHead>Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {rfqs.map((rfq) => (
//                   <TableRow key={rfq.id} onClick={() => handleViewRFQ(rfq.id)} className="cursor-pointer">
//                     <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
//                     <TableCell>{rfq.name}</TableCell>
//                     <TableCell>{rfq.email || ""}</TableCell>
//                     <TableCell>{rfq.company || ""}</TableCell>
//                     <TableCell>{rfq.services?.map((service) => service.name).join(", ") || "N/A"}</TableCell>
//                     <TableCell>{rfq.status || "N/A"}</TableCell>
//                     <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//                     <TableCell>
//                       {rfq.files && rfq.files.length > 0 ? (
//                         <div className="flex flex-col space-y-2">
//                           {rfq.files.map((file: any) => (
//                             <div key={file.id} className="flex items-center justify-between">
//                               <span className="text-sm truncate max-w-[150px]">{file.originalname}</span>
//                               <Button
//                                 variant="outline"
//                                 size="sm"
//                                 onClick={(e) => {
//                                   e.stopPropagation()
//                                   const downloadUrl = `https://server.networkpcb.com/upload/download/${file.id}/${file.filename}`
//                                   const link = document.createElement("a")
//                                   link.href = downloadUrl
//                                   link.setAttribute("download", file.originalname)
//                                   document.body.appendChild(link)
//                                   link.click()
//                                   document.body.removeChild(link)
//                                 }}
//                               >
//                                 <Download className="h-2 w-2" />
//                               </Button>
//                             </div>
//                           ))}
//                         </div>
//                       ) : (
//                         "N/A"
//                       )}
//                     </TableCell>
//                     <TableCell>
//                       <Button
//                         onClick={(e) => {
//                           e.stopPropagation()
//                           handleViewRFQ(rfq.id)
//                         }}
//                       >
//                         View
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//             <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
//           </>
//         )}
//       </CardContent>
//     </Card>
//   )
// }

// async function fetchAllRfqs(
//   page: number,
//   limit: number,
//   dateFilter: string,
//   attachmentFilter: string,
//   statusFilter: string,
// ) {
//   const url = new URL("https://server.networkpcb.com/rfq")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   if (dateFilter) url.searchParams.append("date", dateFilter)
//   if (attachmentFilter) url.searchParams.append("attachment", attachmentFilter)
//   if (statusFilter) url.searchParams.append("status", statusFilter)

//   const response = await fetch(url.toString())
//   if (!response.ok) {
//     throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
//   }
//   return await response.json()
// }








"use client"

import { useState, useEffect, useCallback } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { AlertCircle, Download } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Pagination } from "@/components/ui/pagination"

interface RFQ {
  id: string
  name: string
  email?: string
  company?: string
  status?: string
  createdAt: string
  rfqAttachment?: string
  files?: { originalname: string }[]
  services?: { name: string }[]
}

export default function RFQs() {
  const [rfqs, setRfqs] = useState<RFQ[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [dateFilter, setDateFilter] = useState("")
  const [attachmentFilter, setAttachmentFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const router = useRouter()

  const itemsPerPage = 10

  const loadRfqs = useCallback(async () => {
    try {
      const data = await fetchAllRfqs(currentPage, itemsPerPage, dateFilter, attachmentFilter, statusFilter)
      if (Array.isArray(data?.data?.data)) {
        setRfqs(data.data.data)
        setTotalPages(Math.ceil(data.data.total / itemsPerPage))
      } else {
        throw new Error("Unexpected response format")
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [currentPage, dateFilter, attachmentFilter, statusFilter])

  useEffect(() => {
    loadRfqs()
  }, [loadRfqs])

  const handleViewRFQ = (id: string) => {
    router.push(`/admin/rfq/${id}`)
  }

  const handleFilterChange = (filterType: string, value: string) => {
    switch (filterType) {
      case "date":
        setDateFilter(value)
        break
      case "attachment":
        setAttachmentFilter(value)
        break
      case "status":
        setStatusFilter(value)
        break
    }
    setCurrentPage(1)
  }

  const clearFilters = () => {
    setDateFilter("")
    setAttachmentFilter("")
    setStatusFilter("")
    setCurrentPage(1)
  }

  if (loading) return <div>Loading...</div>
  if (error)
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
        <CardTitle className="mr-4">RFQ List</CardTitle>
        <div className="flex flex-wrap items-center space-x-2 space-y-2 sm:space-y-0 w-full sm:w-auto">
          <Input
            type="date"
            value={dateFilter}
            onChange={(e) => handleFilterChange("date", e.target.value)}
            className="w-full sm:w-auto"
            placeholder="Filter by date"
          />
          <Input
            type="text"
            value={attachmentFilter}
            onChange={(e) => handleFilterChange("attachment", e.target.value)}
            className="w-full sm:w-auto"
            placeholder="Filter by attachment"
          />
          <Select value={statusFilter} onValueChange={(value) => handleFilterChange("status", value)}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Approved">Approved</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={clearFilters} className="w-full sm:w-auto bg-white text-black border-gray-300">
            X
          </Button>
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
                  <TableHead>Email</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Services</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead>Attachment</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rfqs.map((rfq) => (
                  <TableRow key={rfq.id} onClick={() => handleViewRFQ(rfq.id)} className="cursor-pointer">
                    <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
                    <TableCell>{rfq.name}</TableCell>
                    <TableCell>{rfq.email || ""}</TableCell>
                    <TableCell>{rfq.company || ""}</TableCell>
                    <TableCell>{rfq.services?.map((service) => service.name).join(", ") || "N/A"}</TableCell>
                    <TableCell>{rfq.status || "N/A"}</TableCell>

                    <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
                    <TableCell>
                      {rfq.files && rfq.files.length > 0 ? (
                        <div className="flex flex-col space-y-2">
                          {rfq.files.map((file: any) => (
                            <div key={file.id} className="flex items-center justify-between">
                              <span className="text-sm truncate max-w-[150px]">{file.originalname}</span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  const downloadUrl = `https://server.networkpcb.com/upload/download/${file.id}/${file.filename}`
                                  const link = document.createElement("a")
                                  link.href = downloadUrl
                                  link.setAttribute("download", file.originalname)
                                  document.body.appendChild(link)
                                  link.click()
                                  document.body.removeChild(link)
                                }}
                              >
                                <Download className="h-2 w-2" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        "N/A"
                      )}
                    </TableCell>
                    <TableCell>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleViewRFQ(rfq.id)
                        }}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </>
        )}
      </CardContent>
    </Card>
  )
}

async function fetchAllRfqs(
  page: number,
  limit: number,
  dateFilter: string,
  attachmentFilter: string,
  statusFilter: string,
) {
  const url = new URL("https://server.networkpcb.com/rfq")
  url.searchParams.append("page", page.toString())
  url.searchParams.append("limit", limit.toString())
  if (dateFilter) url.searchParams.append("date", dateFilter)
  if (attachmentFilter) url.searchParams.append("attachment", attachmentFilter)
  if (statusFilter && statusFilter !== "All") url.searchParams.append("status", statusFilter)

  const response = await fetch(url.toString())
  if (!response.ok) {
    throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
  }
  return await response.json()
}







