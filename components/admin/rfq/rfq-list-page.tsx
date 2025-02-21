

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

// interface Filters {
//   date: string
//   search: string
//   serviceId: string
//   limit: number
// }

// export function RFQListPage() {
//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [filters, setFilters] = useState<Filters>({
//     date: "",
//     search: "",
//     serviceId: "all",
//     limit: 10,
//   })
//   const router = useRouter()
//   const [rfqToTrash, setRfqToTrash] = useState<string | null>(null)
//   const [rfqToArchive, setRfqToArchive] = useState<string | null>(null)

//   const loadRfqs = useCallback(
//     async (page: number = currentPage, newLimit?: number) => {
//       setLoading(true)
//       setError(null)
//       try {
//         const limitToUse = newLimit || filters.limit
//         console.log("Fetching RFQs with filters:", { ...filters, page, limit: limitToUse, showArchived: false })
//         const data = await fetchAllRfqs(page, limitToUse, filters, false)
//         console.log("Data returned from API:", data)
//         if (Array.isArray(data?.data?.data)) {
//           setRfqs(data.data.data)
//           setTotalPages(Math.ceil(data.data.total / limitToUse))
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
//     [filters, currentPage],
//   )

//   useEffect(() => {
//     loadRfqs(currentPage)
//   }, [loadRfqs, currentPage])

//   const handleFilterChange = (filterType: keyof Filters, value: string | number) => {
//     console.log(`Changing ${filterType} filter to:`, value)
//     setFilters((prevFilters) => {
//       const newFilters = { ...prevFilters, [filterType]: value }
//       if (filterType === "limit") {
//         loadRfqs(1, value as number)
//       }
//       return newFilters
//     })
//     if (filterType !== "limit") {
//       setCurrentPage(1)
//       loadRfqs(1)
//     }
//   }

//   const handleSearch = () => {
//     loadRfqs(1)
//   }

//   const clearFilters = () => {
//     console.log("Clearing all filters")
//     setFilters({ date: "", search: "", serviceId: "all", limit: 10 })
//     setCurrentPage(1)
//     loadRfqs(1, 10)
//   }

//   const handleViewRFQ = (id: string) => {
//     router.push(`/admin/rfq/${id}`)
//   }

//   const handleMoveToTrash = async (id: string) => {
//     try {
//       console.log(`Attempting to move RFQ with id: ${id} to trash`)
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to move RFQ to trash")
//       }

//       setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
//       toast.success("RFQ moved to trash successfully")
//       loadRfqs(currentPage)
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       console.error("Error moving RFQ to trash:", errorMessage)
//       toast.error(`Failed to move RFQ to trash: ${errorMessage}`)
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
//       loadRfqs(currentPage)
//     } catch (error) {
//       console.error("Error archiving RFQ:", error)
//       toast.error(`Failed to archive RFQ: ${(error as Error).message || "Unknown error"}`)
//     }
//   }

//   return (
//     <div className="space-y-4">
//       <RFQToolbar
//         filters={filters}
//         onFilterChange={handleFilterChange}
//         onSearch={handleSearch}
//         onClearFilters={clearFilters}
//         onViewArchived={() => router.push("/admin/archive")}
//       />

//       <Card>
//         <CardContent className="p-0">
//           {loading ? (
//             <div className="flex justify-center items-center h-32">
//               <Loader2 className="h-8 w-4 animate-spin" />
//             </div>
//           ) : error ? (
//             <Alert variant="destructive" className="m-4">
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Error</AlertTitle>
//               <AlertDescription>{error}</AlertDescription>
//             </Alert>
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
//                 onMoveToTrash={(id: string) => setRfqToTrash(id)}
//                 onArchiveRFQ={(id: string) => setRfqToArchive(id)}
//               />
//               <div className="p-4">
//                 <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={(page) => loadRfqs(page)} />
//               </div>
//             </>
//           )}
//         </CardContent>
//       </Card>

//       <AlertDialog open={!!rfqToTrash}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Move to Trash?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This action will move the RFQ to the trash. You can restore it later if needed.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel onClick={() => setRfqToTrash(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToTrash) {
//                   handleMoveToTrash(rfqToTrash)
//                   setRfqToTrash(null)
//                 }
//               }}
//             >
//               Move to Trash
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

// async function fetchAllRfqs(page: number, limit: number, filters: Filters, showArchived: boolean) {
//   const url = new URL("https://server.networkpcb.com/rfq")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   if (filters.date) url.searchParams.append("date", filters.date)
//   if (filters.search) url.searchParams.append("search", filters.search)
//   if (filters.serviceId && filters.serviceId !== "all") url.searchParams.append("serviceId", filters.serviceId)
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

interface FilterParams {
  date: string
  search: string
  serviceId: string

}

export function RFQListPage() {
  const [rfqs, setRfqs] = useState<RFQ[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const[limit,setLimit]=useState(10)
  const [filters, setFilters] = useState<FilterParams>({
    date: "",
    search: "",
    serviceId: "all",
  })
  const router = useRouter()
  const [rfqToTrash, setRfqToTrash] = useState<string | null>(null)
  const [rfqToArchive, setRfqToArchive] = useState<string | null>(null)

  const loadRfqs = useCallback(
    async (page: number = currentPage) => {
      setLoading(true)
      setError(null)
      try {
        const limitToUse = limit
        console.log("Fetching RFQs with filters:", { ...filters, page, limit: limitToUse, showArchived: false })
        const data = await fetchAllRfqs(page, limitToUse, filters, false)
        console.log("Data returned from API:", data)
        if (Array.isArray(data?.data?.data)) {
          setRfqs(data.data.data)
          setTotalPages(Math.ceil(data.data.total / limitToUse))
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
    [filters, currentPage],
  )

  useEffect(() => {
    loadRfqs(currentPage)
  }, [loadRfqs, currentPage])

  const handleFilterChange = (filterType: keyof Filters, value: string | number) => {
    console.log(`Changing ${filterType} filter to:`, value)
    setFilters((prevFilters) => {
      const newFilters = { ...prevFilters, [filterType]: value }
      if (filterType === "limit") {
        loadRfqs(1, value as number)
      }
      return newFilters
    })
    if (filterType !== "limit") {
      setCurrentPage(1)
      loadRfqs(1)
    }
  }

  const handleSearch = () => {
    loadRfqs(1)
  }

  const clearFilters = () => {
    console.log("Clearing all filters")
    setFilters({ date: "", search: "", serviceId: "all", limit: 10 })
    setCurrentPage(1)
    loadRfqs(1, 10)
  }

  const handleViewRFQ = (id: string) => {
    router.push(`/admin/rfq/${id}`)
  }

  const handleMoveToTrash = async (id: string) => {
    try {
      console.log(`Attempting to move RFQ with id: ${id} to trash`)
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || "Failed to move RFQ to trash")
      }

      setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
      toast.success("RFQ moved to trash successfully")
      loadRfqs(currentPage)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
      console.error("Error moving RFQ to trash:", errorMessage)
      toast.error(`Failed to move RFQ to trash: ${errorMessage}`)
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
      loadRfqs(currentPage)
    } catch (error) {
      console.error("Error archiving RFQ:", error)
      toast.error(`Failed to archive RFQ: ${(error as Error).message || "Unknown error"}`)
    }
  }

  return (
    <div className="space-y-4">
      <RFQToolbar
        filters={filters}
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        onClearFilters={clearFilters}
        onViewArchived={() => router.push("/admin/archive")}
      />

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex justify-center items-center h-32">
              <Loader2 className="h-8 w-4 animate-spin" />
            </div>
          ) : error ? (
            <Alert variant="destructive" className="m-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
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
                onMoveToTrash={(id: string) => setRfqToTrash(id)}
                onArchiveRFQ={(id: string) => setRfqToArchive(id)}
              />
              <div className="p-4">
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={(page) => loadRfqs(page)} />
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!rfqToTrash}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Move to Trash?</AlertDialogTitle>
            <AlertDialogDescription>
              This action will move the RFQ to the trash. You can restore it later if needed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setRfqToTrash(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (rfqToTrash) {
                  handleMoveToTrash(rfqToTrash)
                  setRfqToTrash(null)
                }
              }}
            >
              Move to Trash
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

async function fetchAllRfqs(page: number, limit: number, filters: Filters, showArchived: boolean) {
  const url = new URL("https://server.networkpcb.com/rfq")
  url.searchParams.append("page", page.toString())
  url.searchParams.append("limit", limit.toString())
  if (filters.date) url.searchParams.append("date", filters.date)
  if (filters.search) {
    // Use a single 'search' parameter for both email and other fields
    url.searchParams.append("search", filters.search)
  }
  if (filters.serviceId && filters.serviceId !== "all") url.searchParams.append("serviceId", filters.serviceId)
    console.log("service filter applied:",filters.serviceId)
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

