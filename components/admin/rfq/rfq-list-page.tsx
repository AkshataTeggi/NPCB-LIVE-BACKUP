// "use client"

// import { useState, useCallback, useEffect } from "react"
// import { AlertCircle, Loader2 } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { useRouter } from "next/navigation"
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
// import { RFQTable } from "./rfq-table"
// import { RFQToolbar } from "./rfq-toolbar"
 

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

// export function RFQListPage() {
//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [startDateFilter, setStartDateFilter] = useState("")
//   const [endDateFilter, setEndDateFilter] = useState("")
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
//           searchQuery,
//           page,
//           showArchived: false,
//         })
//         const data = await fetchAllRfqs(page, itemsPerPage, startDateFilter, endDateFilter, searchQuery, false)
//         console.log("Data returned from API:", data)
//         if (Array.isArray(data?.data?.data)) {
//           setRfqs(data.data.data)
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
//     [currentPage, startDateFilter, endDateFilter, searchQuery],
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
//       case "search":
//         setSearchQuery(value)
//         break
//     }
//   }

//   const handleSearch = () => {
//     setCurrentPage(1)
//     loadRfqs(1)
//   }

//   const clearFilters = () => {
//     console.log("Clearing all filters")
//     setStartDateFilter("")
//     setEndDateFilter("")
//     setSearchQuery("")
//     setCurrentPage(1)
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

//       setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
//       toast.success("RFQ archived successfully")
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast.error(`Failed to archive RFQ: ${(error as Error).message || "Unknown error"}`)
//     }
//   }

//   return (
//     <div className="space-y-4">
//       <RFQToolbar
//         searchQuery={searchQuery}
//         startDateFilter={startDateFilter}
//         endDateFilter={endDateFilter}
//         onFilterChange={handleFilterChange}
//         onSearch={handleSearch}
//         onClearFilters={clearFilters}
//         onViewArchived={() => router.push("/admin/archive")}
//       />

//       <Card>
//         <CardContent className="p-0">
//           {loading && rfqs.length === 0 ? (
//             <div className="flex justify-center items-center h-32">
//               <Loader2 className="h-8 w-8 animate-spin" />
//             </div>
//           ) : rfqs.length === 0 ? (
//             <Alert className="m-4">
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Info</AlertTitle>
//               <AlertDescription>No RFQs found for the selected criteria.</AlertDescription>
//             </Alert>
//           ) : (
//             <>
//               <RFQTable
//                 rfqs={rfqs}
//                 onViewRFQ={handleViewRFQ}
//                 onDeleteRFQ={(id:any) => setRfqToDelete(id)}
//                 onArchiveRFQ={(id:any) => setRfqToArchive(id)}
//               />
//               {rfqs.length > 0 && (
//                 <div className="p-4">
//                   <Pagination
//                     currentPage={currentPage}
//                     totalPages={totalPages}
//                     onPageChange={(page) => loadRfqs(page)}
//                   />
//                 </div>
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
//     </div>
//   )
// }

// async function fetchAllRfqs(
//   page: number,
//   limit: number,
//   startDate: string,
//   endDate: string,
//   searchQuery: string,
//   showArchived: boolean,
// ) {
//   const url = new URL("https://server.networkpcb.com/rfq")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   if (startDate) url.searchParams.append("startDate", startDate)
//   if (endDate) url.searchParams.append("endDate", endDate)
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

import { useState, useCallback, useEffect } from "react"
import { AlertCircle, Loader2 } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { Card, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useRouter } from "next/navigation"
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
import { RFQTable } from "./rfq-table"
import { RFQToolbar } from "./rfq-toolbar"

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

export function RFQListPage() {
  const [rfqs, setRfqs] = useState<RFQ[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [dateFilter, setDateFilter] = useState("")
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
          searchQuery,
          page,
          showArchived: false,
        })
        const data = await fetchAllRfqs(page, itemsPerPage, dateFilter, searchQuery, false)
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
    [currentPage, dateFilter, searchQuery],
  )

  useEffect(() => {
    loadRfqs(1)
  }, [loadRfqs])

  const handleFilterChange = (filterType: string, value: string) => {
    console.log(`Changing ${filterType} filter to:`, value)
    switch (filterType) {
      case "date":
        setDateFilter(value)
        break
      case "search":
        setSearchQuery(value)
        break
    }
  }

  const handleSearch = () => {
    setCurrentPage(1)
    loadRfqs(1)
  }

  const clearFilters = () => {
    console.log("Clearing all filters")
    setDateFilter("")
    setSearchQuery("")
    setCurrentPage(1)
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

      setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
      toast.success("RFQ archived successfully")
    } catch (error) {
      console.error("Error archiving RFQ:", error)
      toast.error(`Failed to archive RFQ: ${(error as Error).message || "Unknown error"}`)
    }
  }

  return (
    <div className="space-y-4">
      <RFQToolbar
        searchQuery={searchQuery}
        dateFilter={dateFilter}
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        onClearFilters={clearFilters}
        onViewArchived={() => router.push("/admin/archive")}
      />

      <Card>
        <CardContent className="p-0">
          {loading && rfqs.length === 0 ? (
            <div className="flex justify-center items-center h-32">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : rfqs.length === 0 ? (
            <Alert className="m-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Info</AlertTitle>
              <AlertDescription>No RFQs found for the selected criteria.</AlertDescription>
            </Alert>
          ) : (
            <>
              <RFQTable
                rfqs={rfqs}
                onViewRFQ={handleViewRFQ}
                onDeleteRFQ={(id: any) => setRfqToDelete(id)}
                onArchiveRFQ={(id: any) => setRfqToArchive(id)}
              />
              {rfqs.length > 0 && (
                <div className="p-4">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => loadRfqs(page)}
                  />
                </div>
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
    </div>
  )
}

async function fetchAllRfqs(page: number, limit: number, date: string, searchQuery: string, showArchived: boolean) {
  const url = new URL("https://server.networkpcb.com/rfq")
  url.searchParams.append("page", page.toString())
  url.searchParams.append("limit", limit.toString())
  if (date) url.searchParams.append("date", date)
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



