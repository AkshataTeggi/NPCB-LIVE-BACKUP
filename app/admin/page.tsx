


// "use client"

// import { useState, useCallback, useEffect } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { AlertCircle, FilterX, Eye, Trash, Archive } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Input } from "@/components/ui/input"
// import { useRouter } from "next/navigation"
// import { Pagination } from "@/components/ui/pagination"
// import React from "react"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
// } from "@/components/ui/alert-dialog"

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
//   description ?:string
//   rfqSpecifications?: { id: string; specification: { name: string }; value: string }[]
// }

// export default function RFQs() {
//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [startDateFilter, setStartDateFilter] = useState("")
//   const [endDateFilter, setEndDateFilter] = useState("")
//   const [statusFilter, setStatusFilter] = useState("")
//   const [searchQuery, setSearchQuery] = useState("")
//   const router = useRouter()
//   const [rfqToDelete, setRfqToDelete] = useState<string | null>(null)
//   const [rfqToArchive, setRfqToArchive] = useState<string | null>(null)

//   const itemsPerPage = 10

//   const loadRfqs = useCallback(async () => {
//     setLoading(true)
//     setError(null)
//     try {
//       console.log("Fetching RFQs with filters:", {
//         startDateFilter,
//         endDateFilter,
//         statusFilter,
//         searchQuery,
//         currentPage,
//         showArchived: false,
//       })
//       const data = await fetchAllRfqs(
//         currentPage,
//         itemsPerPage,
//         startDateFilter,
//         endDateFilter,
//         statusFilter,
//         searchQuery,
//         false,
//       )
//       console.log("Data returned from API:", data)
//       if (Array.isArray(data?.data?.data)) {
//         setRfqs(data.data.data)
//         setTotalPages(Math.ceil(data.data.total / itemsPerPage))
//       } else {
//         throw new Error("Unexpected response format")
//       }
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       setError(errorMessage)
//       toast.error(`Error fetching RFQs: ${errorMessage}`)
//     } finally {
//       setLoading(false)
//     }
//   }, [currentPage, startDateFilter, endDateFilter, statusFilter, searchQuery])

//   useEffect(() => {
//     loadRfqs()
//   }, [loadRfqs])

//   const handleViewRFQ = (id: string) => {
//     router.push(`/admin/rfq/${id}`)
//   }

//   const handleDeleteRFQ = async (id: string) => {
//     try {
//       console.log(`Attempting to delete RFQ with id: ${id}`)
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}`, {
//         method: "DELETE",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to delete RFQ")
//       }

//       // Remove the deleted RFQ from the local state
//       setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
//       toast.success("RFQ deleted successfully")

//       // Reload the RFQs to ensure the list is up-to-date
//       loadRfqs()
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       console.error("Error deleting RFQ:", errorMessage)
//       toast.error(`Failed to delete RFQ: ${errorMessage}`)
//     }
//   }

//   const handleArchiveRFQ = async (id: string) => {
//     try {
//       console.log(`Attempting to archive RFQ with id: ${id}`)
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to archive RFQ")
//       }

//       const archivedRfq = await response.json()
//       console.log("Archived RFQ response:", archivedRfq)

//       // Remove the archived RFQ from the local state
//       setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
//       toast.success("RFQ archived successfully")

//       // No need to reload RFQs here, as we've already updated the local state
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast.error(`Failed to archive RFQ: ${(error as Error).message || "Unknown error"}`)
//     }
//   }

//   const handleFilterChange = (filterType: string, value: string) => {
//     console.log(`Changing ${filterType} filter to:`, value)
//     switch (filterType) {
//       case "startDate":
//         setStartDateFilter(value)
//         break
//       case "endDate":
//         setEndDateFilter(value)
//         break
//       case "status":
//         setStatusFilter(value)
//         break
//       case "search":
//         setSearchQuery(value)
//         break
//     }
//     setCurrentPage(1)
//     loadRfqs() // Trigger a new search immediately when the filter changes
//   }

//   const clearFilters = () => {
//     console.log("Clearing all filters")
//     setStartDateFilter("")
//     setEndDateFilter("")
//     setStatusFilter("")
//     setSearchQuery("")
//     setCurrentPage(1)
//     loadRfqs() // Reload RFQs after clearing filters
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
//     <>
//       <Card>
//         <CardHeader className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
//           <CardTitle className="mr-4">RFQ List</CardTitle>
//           <div className="flex flex-wrap items-center space-x-2 space-y-2 sm:space-y-0 w-full sm:w-auto">
//             <Input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => handleFilterChange("search", e.target.value)}
//               className="w-full sm:w-auto"
//               placeholder="Search by RFQ ID, Name, or Email"
//             />
//             <Input
//               type="date"
//               value={startDateFilter}
//               onChange={(e) => handleFilterChange("startDate", e.target.value)}
//               className="w-full sm:w-auto"
//               placeholder="Start Date"
//             />
//             <Input
//               type="date"
//               value={endDateFilter}
//               onChange={(e) => handleFilterChange("endDate", e.target.value)}
//               className="w-full sm:w-auto"
//               placeholder="End Date"
//             />
//             <Button
//               onClick={clearFilters}
//               className="w-full sm:w-auto bg-white text-black border-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
//               title="Clear Filters"
//             >
//               <FilterX className="h-4 w-4" />
//               <span className="sr-only">Clear Filters</span>
//             </Button>
//             <Button
//               onClick={() => router.push("/admin/archive")}
//               className="w-full sm:w-auto bg-white text-black border-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
//               title="View Archived RFQs"
//             >
//               View Archived RFQs
//             </Button>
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
//                     <TableHead>Email</TableHead>
//                     <TableHead>Services</TableHead>
//                     <TableHead>Specification</TableHead>
//                     <TableHead>Description</TableHead>
//                     <TableHead>Created At</TableHead>
//                     <TableHead>Files</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {rfqs.map((rfq) => (
//                     <TableRow key={rfq.id}>
//                       <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
//                       <TableCell>{rfq.name}</TableCell>
//                       <TableCell>{rfq.email || ""}</TableCell>
//                       <TableCell>{rfq.services?.map((service) => service.name).join(", ") || "N/A"}</TableCell>



//                       <TableCell>
//                         {(rfq.rfqSpecifications ?? []).length > 0 ? (
//                           (rfq.rfqSpecifications ?? []).map((spec, index) => (
//                             <React.Fragment key={spec.id}>
//                               {spec.specification.name}: {spec.value}
//                               {index < (rfq.rfqSpecifications ?? []).length - 1 && ", "}
//                             </React.Fragment>
//                           ))
//                         ) : (
//                           "N/A"
//                         )}
//                       </TableCell>


//                       <TableCell>{rfq.description || "N/A"}</TableCell>
//                       <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//                       <TableCell>
//                         {rfq.files?.length ? (
//                           <div className="flex flex-wrap">
//                             {rfq.files.map((file, index) => (
//                               <React.Fragment key={file.id}>
//                                 <a
//                                   href={`https://server.networkpcb.com/upload/download/${file.id}/${file.filename}`}
//                                   className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//                                   onClick={(e) => e.stopPropagation()}
//                                   target="_blank"
//                                   rel="noopener noreferrer"
//                                 >
//                                   {file.filename}
//                                 </a>
//                                 {index < (rfq.files?.length ?? 0) - 1 && <span className="mx-1">,</span>}
//                               </React.Fragment>
//                             ))}
//                           </div>
//                         ) : (
//                           "N/A"
//                         )}
//                       </TableCell>
//                       <TableCell>
//                         <TooltipProvider>
//                           <div className="flex space-x-2">
//                             <Tooltip>
//                               <TooltipTrigger asChild>
//                                 <Button
//                                   onClick={(e) => {
//                                     e.stopPropagation()
//                                     handleViewRFQ(rfq.id)
//                                   }}
//                                   variant="ghost"
//                                   size="icon"
//                                 >
//                                   <Eye className="h-4 w-4" />
//                                 </Button>
//                               </TooltipTrigger>
//                               <TooltipContent side="bottom">
//                                 <p>View</p>
//                               </TooltipContent>
//                             </Tooltip>
//                             <Tooltip>
//                               <TooltipTrigger asChild>
//                                 <Button
//                                   onClick={(e) => {
//                                     e.stopPropagation()
//                                     setRfqToDelete(rfq.id)
//                                   }}
//                                   variant="ghost"
//                                   size="icon"
//                                 >
//                                   <Trash className="h-4 w-4" />
//                                 </Button>
//                               </TooltipTrigger>
//                               <TooltipContent side="bottom">
//                                 <p>Delete</p>
//                               </TooltipContent>
//                             </Tooltip>
//                             <Tooltip>
//                               <TooltipTrigger asChild>
//                                 <Button
//                                   onClick={(e) => {
//                                     e.stopPropagation()
//                                     setRfqToArchive(rfq.id)
//                                   }}
//                                   variant="ghost"
//                                   size="icon"
//                                 >
//                                   <Archive className="h-4 w-4" />
//                                 </Button>
//                               </TooltipTrigger>
//                               <TooltipContent side="bottom">
//                                 <p>Archive</p>
//                               </TooltipContent>
//                             </Tooltip>
//                           </div>
//                         </TooltipProvider>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//               <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
//             </>
//           )}
//         </CardContent>
//       </Card>

//       <AlertDialog open={!!rfqToDelete}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This action cannot be undone. This will permanently delete the RFQ.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel onClick={() => setRfqToDelete(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToDelete) {
//                   handleDeleteRFQ(rfqToDelete)
//                   setRfqToDelete(null)
//                 }
//               }}
//             >
//               Delete
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       <AlertDialog open={!!rfqToArchive}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This action will archive the RFQ. You can view it later in the archived RFQs section.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel onClick={() => setRfqToArchive(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToArchive) {
//                   handleArchiveRFQ(rfqToArchive)
//                   setRfqToArchive(null)
//                 }
//               }}
//             >
//               Archive
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </>
//   )
// }

// async function fetchAllRfqs(
//   page: number,
//   limit: number,
//   startDate: string,
//   endDate: string,
//   statusFilter: string,
//   searchQuery: string,
//   showArchived: boolean,
// ) {
//   const url = new URL("https://server.networkpcb.com/rfq")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   if (startDate) url.searchParams.append("startDate", startDate)
//   if (endDate) url.searchParams.append("endDate", endDate)
//   if (statusFilter) url.searchParams.append("status", statusFilter)
//   if (searchQuery) url.searchParams.append("search", searchQuery)
//   url.searchParams.append("showArchived", showArchived.toString())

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

// import { useState, useCallback, useEffect } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { AlertCircle, FilterX, Eye, Trash, Archive, Search } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Input } from "@/components/ui/input"
// import { useRouter } from "next/navigation"
// import { Pagination } from "@/components/ui/pagination"
// import React from "react"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
// } from "@/components/ui/alert-dialog"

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
//   rfqSpecifications?: { id: string; specification: { name: string }; value: string }[]
// }

// export default function RFQs() {
//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [startDateFilter, setStartDateFilter] = useState("")
//   const [endDateFilter, setEndDateFilter] = useState("")
//   const [statusFilter, setStatusFilter] = useState("")
//   const [searchQuery, setSearchQuery] = useState("")
//   const router = useRouter()
//   const [rfqToDelete, setRfqToDelete] = useState<string | null>(null)
//   const [rfqToArchive, setRfqToArchive] = useState<string | null>(null)

//   const itemsPerPage = 10

//   const loadRfqs = useCallback(async () => {
//     setLoading(true)
//     setError(null)
//     try {
//       console.log("Fetching RFQs with filters:", {
//         startDateFilter,
//         endDateFilter,
//         statusFilter,
//         searchQuery,
//         currentPage,
//         showArchived: false,
//       })
//       const data = await fetchAllRfqs(
//         currentPage,
//         itemsPerPage,
//         startDateFilter,
//         endDateFilter,
//         statusFilter,
//         searchQuery,
//         false,
//       )
//       console.log("Data returned from API:", data)
//       if (Array.isArray(data?.data?.data)) {
//         setRfqs(data.data.data)
//         setTotalPages(Math.ceil(data.data.total / itemsPerPage))
//       } else {
//         throw new Error("Unexpected response format")
//       }
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       setError(errorMessage)
//       toast.error(`Error fetching RFQs: ${errorMessage}`)
//     } finally {
//       setLoading(false)
//     }
//   }, [currentPage, startDateFilter, endDateFilter, statusFilter, searchQuery])

//   useEffect(() => {
//     loadRfqs()
//   }, [loadRfqs])

//   const handleViewRFQ = (id: string) => {
//     router.push(`/admin/rfq/${id}`)
//   }

//   const handleDeleteRFQ = async (id: string) => {
//     try {
//       console.log(`Attempting to delete RFQ with id: ${id}`)
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}`, {
//         method: "DELETE",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to delete RFQ")
//       }

//       // Remove the deleted RFQ from the local state
//       setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
//       toast.success("RFQ deleted successfully")

//       // Reload the RFQs to ensure the list is up-to-date
//       loadRfqs()
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       console.error("Error deleting RFQ:", errorMessage)
//       toast.error(`Failed to delete RFQ: ${errorMessage}`)
//     }
//   }

//   const handleArchiveRFQ = async (id: string) => {
//     try {
//       console.log(`Attempting to archive RFQ with id: ${id}`)
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to archive RFQ")
//       }

//       const archivedRfq = await response.json()
//       console.log("Archived RFQ response:", archivedRfq)

//       // Remove the archived RFQ from the local state
//       setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
//       toast.success("RFQ archived successfully")

//       // No need to reload RFQs here, as we've already updated the local state
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast.error(`Failed to archive RFQ: ${(error as Error).message || "Unknown error"}`)
//     }
//   }

//   const handleFilterChange = (filterType: string, value: string) => {
//     console.log(`Changing ${filterType} filter to:`, value)
//     switch (filterType) {
//       case "startDate":
//         setStartDateFilter(value)
//         break
//       case "endDate":
//         setEndDateFilter(value)
//         break
//       case "status":
//         setStatusFilter(value)
//         break
//       case "search":
//         setSearchQuery(value)
//         break
//     }
//   }

//   const handleSearch = () => {
//     setCurrentPage(1)
//     loadRfqs()
//   }

//   const clearFilters = () => {
//     console.log("Clearing all filters")
//     setStartDateFilter("")
//     setEndDateFilter("")
//     setStatusFilter("")
//     setSearchQuery("")
//     setCurrentPage(1)
//     loadRfqs() // Reload RFQs after clearing filters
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
//     <>
//       <Card>
//         <CardHeader className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
//           <CardTitle className="mr-4">RFQ List</CardTitle>
//           <div className="flex flex-wrap items-center space-x-2 space-y-2 sm:space-y-0 w-full sm:w-auto">
//             <div className="flex w-full sm:w-auto">
//               <Input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(e) => handleFilterChange("search", e.target.value)}
//                 onKeyPress={(e) => {
//                   if (e.key === "Enter") {
//                     handleSearch()
//                   }
//                 }}
//                 className="w-full sm:w-auto"
//                 placeholder="Search by RFQ ID, Name, or Email"
//               />
//               <Button onClick={handleSearch} className="ml-2 bg-primary text-primary-foreground hover:bg-primary/90">
//                 <Search className="h-4 w-4" />
//                 <span className="sr-only">Search</span>
//               </Button>
//             </div>
//             <Input
//               type="date"
//               value={startDateFilter}
//               onChange={(e) => handleFilterChange("startDate", e.target.value)}
//               className="w-full sm:w-auto"
//               placeholder="Start Date"
//             />
//             <Input
//               type="date"
//               value={endDateFilter}
//               onChange={(e) => handleFilterChange("endDate", e.target.value)}
//               className="w-full sm:w-auto"
//               placeholder="End Date"
//             />
//             <Button
//               onClick={clearFilters}
//               className="w-full sm:w-auto bg-white text-black border-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
//               title="Clear Filters"
//             >
//               <FilterX className="h-4 w-4" />
//               <span className="sr-only">Clear Filters</span>
//             </Button>
//             <Button
//               onClick={() => router.push("/admin/archive")}
//               className="w-full sm:w-auto bg-white text-black border-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
//               title="View Archived RFQs"
//             >
//               View Archived RFQs
//             </Button>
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
//                     <TableHead>Email</TableHead>
//                     <TableHead>Services</TableHead>
//                     <TableHead>Specification</TableHead>
//                     <TableHead>Description</TableHead>
//                     <TableHead>Created At</TableHead>
//                     <TableHead>Files</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {rfqs.map((rfq) => (
//                     <TableRow key={rfq.id}>
//                       <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
//                       <TableCell>{rfq.name}</TableCell>
//                       <TableCell>{rfq.email || ""}</TableCell>
//                       <TableCell>{rfq.services?.map((service) => service.name).join(", ") || "N/A"}</TableCell>
//                       <TableCell>
//                         {(rfq.rfqSpecifications ?? []).length > 0
//                           ? (rfq.rfqSpecifications ?? []).map((spec, index) => (
//                               <React.Fragment key={spec.id}>
//                                 {spec.specification.name}: {spec.value}
//                                 {index < (rfq.rfqSpecifications ?? []).length - 1 && ", "}
//                               </React.Fragment>
//                             ))
//                           : "N/A"}
//                       </TableCell>
//                       <TableCell>{rfq.description || "N/A"}</TableCell>
//                       <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//                       <TableCell>
//                         {rfq.files?.length ? (
//                           <div className="flex flex-wrap">
//                             {rfq.files.map((file, index) => (
//                               <React.Fragment key={file.id}>
//                                 <a
//                                   href={`https://server.networkpcb.com/upload/download/${file.id}/${file.filename}`}
//                                   className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//                                   onClick={(e) => e.stopPropagation()}
//                                   target="_blank"
//                                   rel="noopener noreferrer"
//                                 >
//                                   {file.filename}
//                                 </a>
//                                 {index < (rfq.files?.length ?? 0) - 1 && <span className="mx-1">,</span>}
//                               </React.Fragment>
//                             ))}
//                           </div>
//                         ) : (
//                           "N/A"
//                         )}
//                       </TableCell>
//                       <TableCell>
//                         <TooltipProvider>
//                           <div className="flex space-x-2">
//                             <Tooltip>
//                               <TooltipTrigger asChild>
//                                 <Button
//                                   onClick={(e) => {
//                                     e.stopPropagation()
//                                     handleViewRFQ(rfq.id)
//                                   }}
//                                   variant="ghost"
//                                   size="icon"
//                                 >
//                                   <Eye className="h-4 w-4" />
//                                 </Button>
//                               </TooltipTrigger>
//                               <TooltipContent side="bottom">
//                                 <p>View</p>
//                               </TooltipContent>
//                             </Tooltip>
//                             <Tooltip>
//                               <TooltipTrigger asChild>
//                                 <Button
//                                   onClick={(e) => {
//                                     e.stopPropagation()
//                                     setRfqToDelete(rfq.id)
//                                   }}
//                                   variant="ghost"
//                                   size="icon"
//                                 >
//                                   <Trash className="h-4 w-4" />
//                                 </Button>
//                               </TooltipTrigger>
//                               <TooltipContent side="bottom">
//                                 <p>Delete</p>
//                               </TooltipContent>
//                             </Tooltip>
//                             <Tooltip>
//                               <TooltipTrigger asChild>
//                                 <Button
//                                   onClick={(e) => {
//                                     e.stopPropagation()
//                                     setRfqToArchive(rfq.id)
//                                   }}
//                                   variant="ghost"
//                                   size="icon"
//                                 >
//                                   <Archive className="h-4 w-4" />
//                                 </Button>
//                               </TooltipTrigger>
//                               <TooltipContent side="bottom">
//                                 <p>Archive</p>
//                               </TooltipContent>
//                             </Tooltip>
//                           </div>
//                         </TooltipProvider>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//               <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
//             </>
//           )}
//         </CardContent>
//       </Card>

//       <AlertDialog open={!!rfqToDelete}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This action cannot be undone. This will permanently delete the RFQ.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel onClick={() => setRfqToDelete(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToDelete) {
//                   handleDeleteRFQ(rfqToDelete)
//                   setRfqToDelete(null)
//                 }
//               }}
//             >
//               Delete
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       <AlertDialog open={!!rfqToArchive}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This action will archive the RFQ. You can view it later in the archived RFQs section.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel onClick={() => setRfqToArchive(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToArchive) {
//                   handleArchiveRFQ(rfqToArchive)
//                   setRfqToArchive(null)
//                 }
//               }}
//             >
//               Archive
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </>
//   )
// }

// async function fetchAllRfqs(
//   page: number,
//   limit: number,
//   startDate: string,
//   endDate: string,
//   statusFilter: string,
//   searchQuery: string,
//   showArchived: boolean,
// ) {
//   const url = new URL("https://server.networkpcb.com/rfq")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   if (startDate) url.searchParams.append("startDate", startDate)
//   if (endDate) url.searchParams.append("endDate", endDate)
//   if (statusFilter) url.searchParams.append("status", statusFilter)
//   if (searchQuery) url.searchParams.append("search", searchQuery)
//   url.searchParams.append("showArchived", showArchived.toString())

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

// import { useState, useCallback } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { AlertCircle, FilterX, Eye, Trash, Archive, Search, Loader2 } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Input } from "@/components/ui/input"
// import { useRouter } from "next/navigation"
// import React, { useEffect } from "react"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
// } from "@/components/ui/alert-dialog"
// import { Pagination } from "@/components/ui/pagination"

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
//   rfqSpecifications?: { id: string; specification: { name: string }; value: string }[]
// }

// export default function RFQs() {
//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [startDateFilter, setStartDateFilter] = useState("")
//   const [endDateFilter, setEndDateFilter] = useState("")
//   const [statusFilter, setStatusFilter] = useState("")
//   const [searchQuery, setSearchQuery] = useState("")
//   const router = useRouter()
//   const [rfqToDelete, setRfqToDelete] = useState<string | null>(null)
//   const [rfqToArchive, setRfqToArchive] = useState<string | null>(null)

//   const itemsPerPage = 10

//   const loadRfqs = useCallback(
//     async (page: number = currentPage) => {
//       setLoading(true)
//       setError(null)
//       try {
//         console.log("Fetching RFQs with filters:", {
//           startDateFilter,
//           endDateFilter,
//           statusFilter,
//           searchQuery,
//           page,
//           showArchived: false,
//         })
//         const data = await fetchAllRfqs(
//           page,
//           itemsPerPage,
//           startDateFilter,
//           endDateFilter,
//           statusFilter,
//           searchQuery,
//           false,
//         )
//         console.log("Data returned from API:", data)
//         if (Array.isArray(data?.data?.data)) {
//           setRfqs(data.data.data) // Reset the RFQs list instead of appending
//           setTotalPages(Math.ceil(data.data.total / itemsPerPage))
//           setCurrentPage(page)
//         } else {
//           throw new Error("Unexpected response format")
//         }
//       } catch (error) {
//         const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//         setError(errorMessage)
//         toast.error(`Error fetching RFQs: ${errorMessage}`)
//       } finally {
//         setLoading(false)
//       }
//     },
//     [currentPage, startDateFilter, endDateFilter, statusFilter, searchQuery], // Added currentPage to dependencies
//   )

//   useEffect(() => {
//     loadRfqs(1)
//   }, [loadRfqs])

//   const handleFilterChange = (filterType: string, value: string) => {
//     console.log(`Changing ${filterType} filter to:`, value)
//     switch (filterType) {
//       case "startDate":
//         setStartDateFilter(value)
//         break
//       case "endDate":
//         setEndDateFilter(value)
//         break
//       case "status":
//         setStatusFilter(value)
//         break
//       case "search":
//         setSearchQuery(value)
//         break
//     }
//   }

//   const handleSearch = () => {
//     setRfqs([])
//     loadRfqs(1)
//   }

//   const clearFilters = () => {
//     console.log("Clearing all filters")
//     setStartDateFilter("")
//     setEndDateFilter("")
//     setStatusFilter("")
//     setSearchQuery("")
//     setRfqs([])
//     loadRfqs(1)
//   }

//   const handleViewRFQ = (id: string) => {
//     router.push(`/admin/rfq/${id}`)
//   }

//   const handleDeleteRFQ = async (id: string) => {
//     try {
//       console.log(`Attempting to delete RFQ with id: ${id}`)
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}`, {
//         method: "DELETE",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to delete RFQ")
//       }

//       // Remove the deleted RFQ from the local state
//       setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
//       toast.success("RFQ deleted successfully")
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       console.error("Error deleting RFQ:", errorMessage)
//       toast.error(`Failed to delete RFQ: ${errorMessage}`)
//     }
//   }

//   const handleArchiveRFQ = async (id: string) => {
//     try {
//       console.log(`Attempting to archive RFQ with id: ${id}`)
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to archive RFQ")
//       }

//       const archivedRfq = await response.json()
//       console.log("Archived RFQ response:", archivedRfq)

//       // Remove the archived RFQ from the local state
//       setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
//       toast.success("RFQ archived successfully")
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast.error(`Failed to archive RFQ: ${(error as Error).message || "Unknown error"}`)
//     }
//   }

//   return (
//     <>
//       <Card>
//         <CardHeader className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
//           <CardTitle className="mr-4">RFQ List</CardTitle>
//           <div className="flex flex-wrap items-center space-x-2 space-y-2 sm:space-y-0 w-full sm:w-auto">
//             <div className="flex w-full sm:w-auto relative">
//               <Input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(e) => handleFilterChange("search", e.target.value)}
//                 onKeyPress={(e) => {
//                   if (e.key === "Enter") {
//                     handleSearch()
//                   }
//                 }}
//                 className="w-full sm:w-auto pr-10"
//                 placeholder="Search by RFQ ID, Name, or Email"
//               />

//               <Button
//                 onClick={handleSearch}
//                 className="absolute right-0 top-0 bottom-0 bg-black h-8 mt-1 hover:bg-black p-2 rounded-md transition"
//                 type="button"
//               >
//                 <Search className="h-4 w-4 text-white" />
//                 <span className="sr-only">Search</span>
//               </Button>
//             </div>
//             <Input
//               type="date"
//               value={startDateFilter}
//               onChange={(e) => handleFilterChange("startDate", e.target.value)}
//               className="w-full sm:w-auto"
//               placeholder="Start Date"
//             />
//             <Input
//               type="date"
//               value={endDateFilter}
//               onChange={(e) => handleFilterChange("endDate", e.target.value)}
//               className="w-full sm:w-auto"
//               placeholder="End Date"
//             />
//             <Button
//               onClick={clearFilters}
//               className="w-full sm:w-auto bg-white text-black border-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
//               title="Clear Filters"
//             >
//               <FilterX className="h-4 w-4" />
//               <span className="sr-only">Clear Filters</span>
//             </Button>
//             <Button
//               onClick={() => router.push("/admin/archive")}
//               className="w-full sm:w-auto bg-white text-black border-gray-300 hover:bg-gray-800 hover:text-white transition-colors duration-200"
//               title="View Archived RFQs"
//             >
//               View Archived RFQs
//             </Button>
//           </div>
//         </CardHeader>
//         <CardContent>
//           {loading && rfqs.length === 0 ? (
//             <div className="flex justify-center items-center h-32">
//               <Loader2 className="h-8 w-8 animate-spin" />
//             </div>
//           ) : rfqs.length === 0 ? (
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
//                     <TableHead>Email</TableHead>
//                     <TableHead>Services</TableHead>
//                     <TableHead>Specification</TableHead>
//                     <TableHead>Description</TableHead>
//                     <TableHead>Created At</TableHead>
//                     <TableHead>Files</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {rfqs.map((rfq) => (
//                     <TableRow key={rfq.id}>
//                       <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
//                       <TableCell>{rfq.name}</TableCell>
//                       <TableCell>{rfq.email || ""}</TableCell>
//                       <TableCell>{rfq.services?.map((service) => service.name).join(", ") || "N/A"}</TableCell>
//                       <TableCell>
//                         {(rfq.rfqSpecifications ?? []).length > 0
//                           ? (rfq.rfqSpecifications ?? []).map((spec, index) => (
//                               <React.Fragment key={spec.id}>
//                                 {spec.specification.name}: {spec.value}
//                                 {index < (rfq.rfqSpecifications ?? []).length - 1 && ", "}
//                               </React.Fragment>
//                             ))
//                           : "N/A"}
//                       </TableCell>
//                       <TableCell>{rfq.description || "N/A"}</TableCell>
//                       <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//                       <TableCell>
//                         {rfq.files?.length ? (
//                           <div className="flex flex-wrap">
//                             {rfq.files.map((file, index) => (
//                               <React.Fragment key={file.id}>
//                                 <a
//                                   href={`https://server.networkpcb.com/upload/download/${file.id}/${file.filename}`}
//                                   className="text-blue-600 hover:text-blue-800 hover:underline text-sm"
//                                   onClick={(e) => e.stopPropagation()}
//                                   target="_blank"
//                                   rel="noopener noreferrer"
//                                 >
//                                   {file.filename}
//                                 </a>
//                                 {index < (rfq.files?.length ?? 0) - 1 && <span className="mx-1">,</span>}
//                               </React.Fragment>
//                             ))}
//                           </div>
//                         ) : (
//                           "N/A"
//                         )}
//                       </TableCell>
//                       <TableCell>
//                         <TooltipProvider>
//                           <div className="flex space-x-2">
//                             <Tooltip>
//                               <TooltipTrigger asChild>
//                                 <Button
//                                   onClick={(e) => {
//                                     e.stopPropagation()
//                                     handleViewRFQ(rfq.id)
//                                   }}
//                                   variant="ghost"
//                                   size="icon"
//                                 >
//                                   <Eye className="h-4 w-4" />
//                                 </Button>
//                               </TooltipTrigger>
//                               <TooltipContent side="bottom">
//                                 <p>View</p>
//                               </TooltipContent>
//                             </Tooltip>
//                             <Tooltip>
//                               <TooltipTrigger asChild>
//                                 <Button
//                                   onClick={(e) => {
//                                     e.stopPropagation()
//                                     setRfqToDelete(rfq.id)
//                                   }}
//                                   variant="ghost"
//                                   size="icon"
//                                 >
//                                   <Trash className="h-4 w-4" />
//                                 </Button>
//                               </TooltipTrigger>
//                               <TooltipContent side="bottom">
//                                 <p>Delete</p>
//                               </TooltipContent>
//                             </Tooltip>
//                             <Tooltip>
//                               <TooltipTrigger asChild>
//                                 <Button
//                                   onClick={(e) => {
//                                     e.stopPropagation()
//                                     setRfqToArchive(rfq.id)
//                                   }}
//                                   variant="ghost"
//                                   size="icon"
//                                 >
//                                   <Archive className="h-4 w-4" />
//                                 </Button>
//                               </TooltipTrigger>
//                               <TooltipContent side="bottom">
//                                 <p>Archive</p>
//                               </TooltipContent>
//                             </Tooltip>
//                           </div>
//                         </TooltipProvider>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//               {rfqs.length > 0 && (
//                 <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={(page) => loadRfqs(page)} />
//               )}
//             </>
//           )}
//         </CardContent>
//       </Card>

//       <AlertDialog open={!!rfqToDelete}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This action cannot be undone. This will permanently delete the RFQ.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel onClick={() => setRfqToDelete(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToDelete) {
//                   handleDeleteRFQ(rfqToDelete)
//                   setRfqToDelete(null)
//                 }
//               }}
//             >
//               Delete
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       <AlertDialog open={!!rfqToArchive}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This action will archive the RFQ. You can view it later in the archived RFQs section.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel onClick={() => setRfqToArchive(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToArchive) {
//                   handleArchiveRFQ(rfqToArchive)
//                   setRfqToArchive(null)
//                 }
//               }}
//             >
//               Archive
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </>
//   )
// }

// async function fetchAllRfqs(
//   page: number,
//   limit: number,
//   startDate: string,
//   endDate: string,
//   statusFilter: string,
//   searchQuery: string,
//   showArchived: boolean,
// ) {
//   const url = new URL("https://server.networkpcb.com/rfq")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   if (startDate) url.searchParams.append("startDate", startDate)
//   if (endDate) url.searchParams.append("endDate", endDate)
//   if (statusFilter) url.searchParams.append("status", statusFilter)
//   if (searchQuery) url.searchParams.append("search", searchQuery)
//   url.searchParams.append("showArchived", showArchived.toString())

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

import { useState, useCallback } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { AlertCircle, FilterX, Eye, Trash, Archive, Search, Loader2 } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import React, { useEffect } from "react"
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
} from "@/components/ui/alert-dialog"
import { Pagination } from "@/components/ui/pagination"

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
  rfqSpecifications?: { id: string; specification: { name: string }; value: string }[]
}

export default function RFQs() {
  const [rfqs, setRfqs] = useState<RFQ[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [dateFilter, setDateFilter] = useState<Date | null>(null)
  const [statusFilter, setStatusFilter] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  const [rfqToDelete, setRfqToDelete] = useState<string | null>(null)
  const [rfqToArchive, setRfqToArchive] = useState<string | null>(null)

  const itemsPerPage = 10

  const loadRfqs = useCallback(
    async (page: number = currentPage) => {
      setLoading(true)
      setError(null)
      try {
        console.log("Fetching RFQs with filters:", {
          dateFilter,
          statusFilter,
          searchQuery,
          page,
          showArchived: false,
        })
        const data = await fetchAllRfqs(
          page,
          itemsPerPage,
          dateFilter ? dateFilter.toISOString().split("T")[0] : "",
          statusFilter,
          searchQuery,
          false,
        )
        console.log("Data returned from API:", data)
        if (Array.isArray(data?.data?.data)) {
          setRfqs(data.data.data)
          setTotalPages(Math.ceil(data.data.total / itemsPerPage))
          setCurrentPage(page)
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
    },
    [currentPage, dateFilter, statusFilter, searchQuery],
  )

  useEffect(() => {
    loadRfqs(1)
  }, [loadRfqs])

  const handleFilterChange = (filterType: string, value: string | Date | null) => {
    console.log(`Changing ${filterType} filter to:`, value)
    switch (filterType) {
      case "date":
        setDateFilter(value as Date | null)
        loadRfqs(1) // Trigger a new search when the date changes
        break
      case "status":
        setStatusFilter(value as string)
        break
      case "search":
        setSearchQuery(value as string)
        break
    }
  }

  const handleSearch = () => {
    setRfqs([])
    loadRfqs(1)
  }

  const clearFilters = () => {
    console.log("Clearing all filters")
    setDateFilter(null)
    setStatusFilter("")
    setSearchQuery("")
    setRfqs([])
    loadRfqs(1)
  }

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
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
      console.error("Error deleting RFQ:", errorMessage)
      toast.error(`Failed to delete RFQ: ${errorMessage}`)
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

      // Remove the archived RFQ from the local state
      setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
      toast.success("RFQ archived successfully")
    } catch (error) {
      console.error("Error archiving RFQ:", error)
      toast.error(`Failed to archive RFQ: ${(error as Error).message || "Unknown error"}`)
    }
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
          <CardTitle className="mr-4">RFQ List</CardTitle>
          <div className="flex flex-wrap items-center space-x-2 space-y-2 sm:space-y-0 w-full sm:w-auto">
            <div className="flex w-full sm:w-auto relative">
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleSearch()
                  }
                }}
                className="w-full sm:w-auto pr-10"
                placeholder="Search by RFQ ID, Name, or Email"
              />
              <Button
                onClick={handleSearch}
                className="absolute right-0 top-0 bottom-0 bg-black h-8 mt-1 hover:bg-black p-2 rounded-md transition"
                type="button"
              >
                <Search className="h-4 w-4 text-white" />
                <span className="sr-only">Search</span>
              </Button>
            </div>
            <Input
              type="date"
              value={dateFilter ? dateFilter.toISOString().split("T")[0] : ""}
              onChange={(e) => handleFilterChange("date", e.target.value ? new Date(e.target.value) : null)}
              className="w-full sm:w-auto"
              placeholder="Filter by Date"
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
          {loading && rfqs.length === 0 ? (
            <div className="flex justify-center items-center h-32">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : rfqs.length === 0 ? (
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
                    <TooltipProvider key={rfq.id}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableRow className="cursor-pointer" onClick={() => handleViewRFQ(rfq.id)}>
                            <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
                            <TableCell>{rfq.name}</TableCell>
                            <TableCell>{rfq.email || ""}</TableCell>
                            <TableCell>{rfq.services?.map((service) => service.name).join(", ") || "N/A"}</TableCell>
                            <TableCell>
                              {(rfq.rfqSpecifications ?? []).length > 0
                                ? (rfq.rfqSpecifications ?? []).map((spec, index) => (
                                    <React.Fragment key={spec.id}>
                                      {spec.specification.name}: {spec.value}
                                      {index < (rfq.rfqSpecifications ?? []).length - 1 && ", "}
                                    </React.Fragment>
                                  ))
                                : "N/A"}
                            </TableCell>
                            <TableCell>{rfq.description || "N/A"}</TableCell>
                            <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
                            <TableCell>
                              {rfq.files?.length ? (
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
                                        {file.filename}
                                      </a>
                                      {index < (rfq.files?.length ?? 0) - 1 && <span className="mx-1">,</span>}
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
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent side="bottom">
                                      <p>View</p>
                                    </TooltipContent>
                                  </Tooltip>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          setRfqToDelete(rfq.id)
                                        }}
                                        variant="ghost"
                                        size="icon"
                                      >
                                        <Trash className="h-4 w-4" />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent side="bottom">
                                      <p>Delete</p>
                                    </TooltipContent>
                                  </Tooltip>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          setRfqToArchive(rfq.id)
                                        }}
                                        variant="ghost"
                                        size="icon"
                                      >
                                        <Archive className="h-4 w-4" />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent side="bottom">
                                      <p>Archive</p>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                              </TooltipProvider>
                            </TableCell>
                          </TableRow>
                        </TooltipTrigger>
                        <TooltipContent
                          side="top"
                          align="center"
                          className="w-96 p-4 fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        >
                          <div className="space-y-2">
                            <h3 className="font-bold">RFQ Details</h3>
                            <p>
                              <strong>Description:</strong> {rfq.description || "N/A"}
                            </p>
                            <p>
                              <strong>Services:</strong>{" "}
                              {rfq.services?.map((service) => service.name).join(", ") || "N/A"}
                            </p>
                            <p>
                              <strong>Specifications:</strong>
                            </p>
                            <ul className="list-disc list-inside">
                              {(rfq.rfqSpecifications ?? []).map((spec) => (
                                <li key={spec.id}>
                                  {spec.specification.name}: {spec.value}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
                </TableBody>
              </Table>
              {rfqs.length > 0 && (
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={(page) => loadRfqs(page)} />
              )}
            </>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!rfqToDelete}>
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

      <AlertDialog open={!!rfqToArchive}>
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
    </>
  )
}

async function fetchAllRfqs(
  page: number,
  limit: number,
  date: string,
  statusFilter: string,
  searchQuery: string,
  showArchived: boolean,
) {
  const url = new URL("https://server.networkpcb.com/rfq")
  url.searchParams.append("page", page.toString())
  url.searchParams.append("limit", limit.toString())
  if (date) url.searchParams.append("date", date)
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

