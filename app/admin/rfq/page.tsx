

// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { AlertCircle, Download, FilterX, X } from "lucide-react"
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
//               <SelectItem value="CREATED">Created</SelectItem>
//               <SelectItem value="PENDING">Pending</SelectItem>
//               <SelectItem value="APPROVED">Approved</SelectItem>
//               <SelectItem value="PROGRESS">In Progress</SelectItem>
//               <SelectItem value="QUOTED">Quoted</SelectItem>
//               <SelectItem value="REJECTED">Rejected</SelectItem>
//               <SelectItem value="DELETED">Deleted</SelectItem>
//             </SelectContent>
//           </Select>
//           <Button
//             onClick={clearFilters}
//             className="w-full sm:w-auto bg-white text-black border-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
//             title="Clear Filters"
//           >
//             <FilterX className="h-4 w-4" />
//             <span className="sr-only">Clear Filters</span>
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

















// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { AlertCircle, FilterX } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Input } from "@/components/ui/input"
// import { useRouter } from "next/navigation"
// import { Pagination } from "@/components/ui/pagination"
// import React from "react"

// interface RFQ {
//   id: string
//   name: string
//   email?: string
//   company?: string
//   status?: string
//   createdAt: string
//   rfqAttachment?: string
//   files?: { id: string; originalname: string; filename: string }[]
//   services?: { name: string }[]
//   specification?: string
//   description?: string
// }

// export default function RFQs() {
//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [dateFilter, setDateFilter] = useState("")
//   const [statusFilter, setStatusFilter] = useState("")
//   const [searchQuery, setSearchQuery] = useState("")
//   const router = useRouter()

//   const itemsPerPage = 10

//   const loadRfqs = useCallback(async () => {
//     setLoading(true)
//     setError(null)
//     try {
//       console.log("Fetching RFQs with filters:", { dateFilter, statusFilter, searchQuery, currentPage })
//       const data = await fetchAllRfqs(currentPage, itemsPerPage, dateFilter, statusFilter, searchQuery)
//       console.log("Data returned from API:", data)
//       if (Array.isArray(data?.data?.data)) {
//         const filteredRfqs = data.data.data.filter(
//           (rfq) =>
//             rfq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//             rfq.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//             rfq.id.toLowerCase().includes(searchQuery.toLowerCase()),
//         )
//         setRfqs(filteredRfqs)
//         setTotalPages(Math.ceil(filteredRfqs.length / itemsPerPage))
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
//   }, [currentPage, dateFilter, statusFilter, searchQuery])

//   useEffect(() => {
//     loadRfqs()
//   }, [loadRfqs])

//   const handleViewRFQ = (id: string) => {
//     router.push(`/admin/rfq/${id}`)
//   }

//   const handleFilterChange = (filterType: string, value: string) => {
//     console.log(`Changing ${filterType} filter to:`, value)
//     switch (filterType) {
//       case "date":
//         setDateFilter(value)
//         break
//       case "status":
//         setStatusFilter(value)
//         break
//       case "search":
//         setSearchQuery(value)
//         break
//     }
//     setCurrentPage(1)
//   }

//   const clearFilters = () => {
//     console.log("Clearing all filters")
//     setDateFilter("")
//     setStatusFilter("")
//     setSearchQuery("")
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
//             type="text"
//             value={searchQuery}
//             onChange={(e) => handleFilterChange("search", e.target.value)}
//             className="w-full sm:w-auto"
//             placeholder="Search by RFQ ID, Name, or Email"
//           />
//           <Input
//             type="date"
//             value={dateFilter}
//             onChange={(e) => handleFilterChange("date", e.target.value)}
//             className="w-full sm:w-auto"
//             placeholder="Filter by date"
//           />
//           <Button
//             onClick={clearFilters}
//             className="w-full sm:w-auto bg-white text-black border-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
//             title="Clear Filters"
//           >
//             <FilterX className="h-4 w-4" />
//             <span className="sr-only">Clear Filters</span>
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
//                   <TableHead>Services</TableHead>
//                   <TableHead>Specification</TableHead>
//                   <TableHead>Description</TableHead>
//                   <TableHead>Created At</TableHead>
//                   <TableHead>Files</TableHead>
//                   <TableHead>Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {rfqs.map((rfq) => (
//                   <TableRow key={rfq.id} onClick={() => handleViewRFQ(rfq.id)} className="cursor-pointer">
//                     <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
//                     <TableCell>{rfq.name}</TableCell>
//                     <TableCell>{rfq.email || ""}</TableCell>
//                     <TableCell>{rfq.services?.map((service) => service.name).join(", ") || "N/A"}</TableCell>
//                     <TableCell>{rfq.specification || "N/A"}</TableCell>
//                     <TableCell>{rfq.description || "N/A"}</TableCell>
//                     <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//                     <TableCell>
//                       {rfq.files && rfq.files.length > 0 ? (
//                         <div className="flex flex-wrap">
//                           {rfq.files.map((file, index) => (
//                             <React.Fragment key={file.id}>
//                               <a
//                                 href={`https://server.networkpcb.com/upload/download/${file.id}/${file.filename}`}
//                                 className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//                                 onClick={(e) => e.stopPropagation()}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                               >
//                                 {file.originalname}
//                               </a>
//                               {index < rfq.files.length - 1 && <span className="mx-1">,</span>}
//                             </React.Fragment>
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
//   statusFilter: string,
//   searchQuery: string,
// ) {
//   const url = new URL("https://server.networkpcb.com/rfq")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   if (dateFilter) url.searchParams.append("date", dateFilter)
//   if (statusFilter) url.searchParams.append("status", statusFilter)
//   if (searchQuery) url.searchParams.append("search", searchQuery)

//   console.log("Fetching RFQs with URL:", url.toString())

//   const response = await fetch(url.toString())
//   if (!response.ok) {
//     throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
//   }
//   const data = await response.json()
//   console.log("API Response:", data)
//   return data
// }












// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { AlertCircle, FilterX } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Input } from "@/components/ui/input"
// import { useRouter } from "next/navigation"
// import { Pagination } from "@/components/ui/pagination"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import React from "react"

// interface RFQ {
//   id: string
//   name: string
//   email?: string
//   company?: string
//   status?: string
//   createdAt: string
//   rfqAttachment?: string
//   files?: { id: string; originalname: string; filename: string }[]
//   services?: { name: string }[]
//   specification?: string
//   description?: string
// }

// export default function RFQs() {
//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [dateFilter, setDateFilter] = useState("")
//   const [statusFilter, setStatusFilter] = useState("")
//   const [searchQuery, setSearchQuery] = useState("")
//   const router = useRouter()

//   const itemsPerPage = 10

//   const loadRfqs = useCallback(async () => {
//     setLoading(true)
//     setError(null)
//     try {
//       console.log("Fetching RFQs with filters:", { dateFilter, statusFilter, searchQuery, currentPage })
//       const data = await fetchAllRfqs(currentPage, itemsPerPage, dateFilter, statusFilter, searchQuery)
//       console.log("Data returned from API:", data)
//       if (Array.isArray(data?.data?.data)) {
//         const filteredRfqs = data.data.data.filter(
//           (rfq) =>
//             rfq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//             rfq.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//             rfq.id.toLowerCase().includes(searchQuery.toLowerCase()),
//         )
//         setRfqs(filteredRfqs)
//         setTotalPages(Math.ceil(filteredRfqs.length / itemsPerPage))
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
//   }, [currentPage, dateFilter, statusFilter, searchQuery])

//   useEffect(() => {
//     loadRfqs()
//   }, [loadRfqs])

//   const handleViewRFQ = (id: string) => {
//     router.push(`/admin/rfq/${id}`)
//   }

//   const handleFilterChange = (filterType: string, value: string) => {
//     console.log(`Changing ${filterType} filter to:`, value)
//     switch (filterType) {
//       case "date":
//         setDateFilter(value)
//         break
//       case "status":
//         setStatusFilter(value)
//         break
//       case "search":
//         setSearchQuery(value)
//         break
//     }
//     setCurrentPage(1)
//   }

//   const clearFilters = () => {
//     console.log("Clearing all filters")
//     setDateFilter("")
//     setStatusFilter("")
//     setSearchQuery("")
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
//             type="text"
//             value={searchQuery}
//             onChange={(e) => handleFilterChange("search", e.target.value)}
//             className="w-full sm:w-auto"
//             placeholder="Search by RFQ ID, Name, or Email"
//           />
//           <Input
//             type="date"
//             value={dateFilter}
//             onChange={(e) => handleFilterChange("date", e.target.value)}
//             className="w-full sm:w-auto"
//             placeholder="Filter by date"
//           />
//           <Button
//             onClick={clearFilters}
//             className="w-full sm:w-auto bg-white text-black border-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
//             title="Clear Filters"
//           >
//             <FilterX className="h-4 w-4" />
//             <span className="sr-only">Clear Filters</span>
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
//             <div className="overflow-x-auto">
//               <TooltipProvider>
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>ID</TableHead>
//                       <TableHead>Created At</TableHead>
//                       <TableHead>Name</TableHead>
//                       <TableHead>Email</TableHead>
//                       <TableHead>Services</TableHead>
//                       <TableHead>Specification</TableHead>
//                       <TableHead>Description</TableHead>
//                       <TableHead>Files</TableHead>
//                       <TableHead>Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {rfqs.map((rfq) => (
//                       <TableRow key={rfq.id} onClick={() => handleViewRFQ(rfq.id)} className="cursor-pointer">
//                         <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
//                         <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//                         <TableCell>{rfq.name}</TableCell>
//                         <TableCell>{rfq.email || ""}</TableCell>
//                         <TableCell>{rfq.services?.map((service) => service.name).join(", ") || "N/A"}</TableCell>
//                         <TableCell>{rfq.specification || "N/A"}</TableCell>
//                         <TableCell>
//                           <Tooltip>
//                             <TooltipTrigger asChild>
//                               <span className="cursor-help">
//                                 {rfq.description
//                                   ? rfq.description.length > 50
//                                     ? rfq.description.slice(0, 50) + "..."
//                                     : rfq.description
//                                   : "N/A"}
//                               </span>
//                             </TooltipTrigger>
//                             <TooltipContent
//                               side="top"
//                               align="center"
//                               className="w-96 p-4 bg-white border border-gray-200 rounded-lg shadow-lg"
//                             >
//                               <div className="space-y-2">
//                                 <h3 className="font-bold text-lg">Full Description</h3>
//                                 <p className="text-sm whitespace-pre-wrap break-words">
//                                   {rfq.description || "No description available"}
//                                 </p>
//                               </div>
//                             </TooltipContent>
//                           </Tooltip>
//                         </TableCell>
//                         <TableCell>
//                           {rfq.files && rfq.files.length > 0 ? (
//                             <div className="flex flex-wrap">
//                               {rfq.files.map((file, index) => (
//                                 <React.Fragment key={file.id}>
//                                   <a
//                                     href={`https://server.networkpcb.com/upload/download/${file.id}/${file.filename}`}
//                                     className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//                                     onClick={(e) => e.stopPropagation()}
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                   >
//                                     {file.originalname}
//                                   </a>
//                                   {index < rfq.files.length - 1 && <span className="mx-1">,</span>}
//                                 </React.Fragment>
//                               ))}
//                             </div>
//                           ) : (
//                             "N/A"
//                           )}
//                         </TableCell>
//                         <TableCell>
//                           <Button
//                             onClick={(e) => {
//                               e.stopPropagation()
//                               handleViewRFQ(rfq.id)
//                             }}
//                           >
//                             View
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </TooltipProvider>
//             </div>
//             <div className="mt-4">
//               <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
//             </div>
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
//   statusFilter: string,
//   searchQuery: string,
// ) {
//   const url = new URL("https://server.networkpcb.com/rfq")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   if (dateFilter) url.searchParams.append("date", dateFilter)
//   if (statusFilter) url.searchParams.append("status", statusFilter)
//   if (searchQuery) url.searchParams.append("search", searchQuery)

//   console.log("Fetching RFQs with URL:", url.toString())

//   const response = await fetch(url.toString())
//   if (!response.ok) {
//     throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
//   }
//   const data = await response.json()
//   console.log("API Response:", data)
//   return data
// }
















"use client"

import { useState, useCallback, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { AlertCircle, FilterX, Eye, Trash, Archive } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { Pagination } from "@/components/ui/pagination"
import React from "react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface RFQ {
  id: string
  name: string
  email?: string
  company?: string
  status?: string
  createdAt: string
  rfqAttachment?: string
  files?: { id: string; originalname: string; filename: string }[]
  services?: { name: string }[]
  specification?: string
  description?: string
}

export default function RFQs() {
  const [rfqs, setRfqs] = useState<RFQ[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [dateFilter, setDateFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  const [rfqToDelete, setRfqToDelete] = useState<string | null>(null)
  const [rfqToArchive, setRfqToArchive] = useState<string | null>(null)
  //const [showArchived, setShowArchived] = useState(false) //Removed

  const itemsPerPage = 10

  const loadRfqs = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      console.log("Fetching RFQs with filters:", { dateFilter, statusFilter, searchQuery, currentPage }) //Removed showArchived
      const data = await fetchAllRfqs(currentPage, itemsPerPage, dateFilter, statusFilter, searchQuery, false) //Removed showArchived
      console.log("Data returned from API:", data)
      if (Array.isArray(data?.data?.data)) {
        const filteredRfqs = data.data.data.filter(
          (rfq) =>
            rfq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            rfq.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            rfq.id.toLowerCase().includes(searchQuery.toLowerCase()),
        )
        setRfqs(filteredRfqs)
        setTotalPages(Math.ceil(filteredRfqs.length / itemsPerPage))
      } else {
        throw new Error("Unexpected response format")
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
      setError(errorMessage)
      toast.error(`Error fetching RFQs: ${errorMessage}`)
    } finally {
      setLoading(false)
    }
  }, [currentPage, dateFilter, statusFilter, searchQuery]) //Removed showArchived

  useEffect(() => {
    loadRfqs()
  }, [loadRfqs])

  const handleViewRFQ = (id: string) => {
    router.push(`/admin/rfq/${id}`)
  }

  const handleDeleteRFQ = async (id: string) => {
    try {
      console.log(`Attempting to delete RFQ with id: ${id}`)
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || "Failed to delete RFQ")
      }

      // Remove the deleted RFQ from the local state
      setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
      toast.success("RFQ deleted successfully")
    } catch (error) {
      console.error("Error deleting RFQ:", error)
      toast.error(`Failed to delete RFQ: ${error.message}`)
    }
  }

  const handleArchiveRFQ = async (id: string) => {
    try {
      console.log(`Attempting to archive RFQ with id: ${id}`)
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || "Failed to archive RFQ")
      }

      const archivedRfq = await response.json()
      console.log("Archived RFQ response:", archivedRfq)

      // Remove the archived RFQ from the list
      setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
      toast.success("RFQ archived successfully")
    } catch (error) {
      console.error("Error archiving RFQ:", error)
      toast.error(`Failed to archive RFQ: ${error.message}`)
    }
  }

  const handleFilterChange = (filterType: string, value: string) => {
    console.log(`Changing ${filterType} filter to:`, value)
    switch (filterType) {
      case "date":
        setDateFilter(value)
        break
      case "status":
        setStatusFilter(value)
        break
      case "search":
        setSearchQuery(value)
        break
    }
    setCurrentPage(1)
  }

  const clearFilters = () => {
    console.log("Clearing all filters")
    setDateFilter("")
    setStatusFilter("")
    setSearchQuery("")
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
            type="text"
            value={searchQuery}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="w-full sm:w-auto"
            placeholder="Search by RFQ ID, Name, or Email"
          />
          <Input
            type="date"
            value={dateFilter}
            onChange={(e) => handleFilterChange("date", e.target.value)}
            className="w-full sm:w-auto"
            placeholder="Filter by date"
          />
          <Button
            onClick={clearFilters}
            className="w-full sm:w-auto bg-white text-black border-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
            title="Clear Filters"
          >
            <FilterX className="h-4 w-4" />
            <span className="sr-only">Clear Filters</span>
          </Button>
          <Button
            onClick={() => router.push("/admin/archive")}
            className="w-full sm:w-auto bg-white text-black border-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
            title="View Archived RFQs"
          >
            View Archived RFQs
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
                  <TableHead>Services</TableHead>
                  <TableHead>Specification</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead>Files</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rfqs.map((rfq) => (
                  <TableRow key={rfq.id}>
                    <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
                    <TableCell>{rfq.name}</TableCell>
                    <TableCell>{rfq.email || ""}</TableCell>
                    <TableCell>{rfq.services?.map((service) => service.name).join(", ") || "N/A"}</TableCell>
                    <TableCell>{rfq.specification || "N/A"}</TableCell>
                    <TableCell>{rfq.description || "N/A"}</TableCell>
                    <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
                    <TableCell>
                      {rfq.files && rfq.files.length > 0 ? (
                        <div className="flex flex-wrap">
                          {rfq.files.map((file, index) => (
                            <React.Fragment key={file.id}>
                              <a
                                href={`https://server.networkpcb.com/upload/download/${file.id}/${file.filename}`}
                                className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
                                onClick={(e) => e.stopPropagation()}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {file.originalname}
                              </a>
                              {index < rfq.files.length - 1 && <span className="mx-1">,</span>}
                            </React.Fragment>
                          ))}
                        </div>
                      ) : (
                        "N/A"
                      )}
                    </TableCell>
                    <TableCell>
                      <TooltipProvider>
                        <div className="flex space-x-2">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleViewRFQ(rfq.id)
                                }}
                                variant="ghost"
                                size="icon"
                              >
                                <Eye className="h-4 w-4" />
                                <span className="sr-only">View</span>
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>View</p>
                            </TooltipContent>
                          </Tooltip>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setRfqToDelete(rfq.id)
                                }}
                                variant="ghost"
                                size="icon"
                              >
                                <Trash className="h-4 w-4" />
                                <span className="sr-only">Delete</span>
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action cannot be undone. This will permanently delete the RFQ.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel onClick={() => setRfqToDelete(null)}>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => {
                                    if (rfqToDelete) {
                                      handleDeleteRFQ(rfqToDelete)
                                      setRfqToDelete(null)
                                    }
                                  }}
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setRfqToArchive(rfq.id)
                                }}
                                variant="ghost"
                                size="icon"
                              >
                                <Archive className="h-4 w-4" />
                                <span className="sr-only">Archive</span>
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action will archive the RFQ. You can view it later in the archived RFQs section.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel onClick={() => setRfqToArchive(null)}>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => {
                                    if (rfqToArchive) {
                                      handleArchiveRFQ(rfqToArchive)
                                      setRfqToArchive(null)
                                    }
                                  }}
                                >
                                  Archive
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TooltipProvider>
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
  statusFilter: string,
  searchQuery: string,
  showArchived: boolean,
) {
  const url = new URL("https://server.networkpcb.com/rfq")
  url.searchParams.append("page", page.toString())
  url.searchParams.append("limit", limit.toString())
  if (dateFilter) url.searchParams.append("date", dateFilter)
  if (statusFilter) url.searchParams.append("status", statusFilter)
  if (searchQuery) url.searchParams.append("search", searchQuery)
  url.searchParams.append("showArchived", showArchived.toString())

  console.log("Fetching RFQs with URL:", url.toString())

  const response = await fetch(url.toString())
  if (!response.ok) {
    throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
  }
  const data = await response.json()
  console.log("API Response:", data)
  return data
}

