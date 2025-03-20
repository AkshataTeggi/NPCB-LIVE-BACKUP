// //rfq-list-page.tsx

// "use client"

// import { useState, useCallback, useEffect } from "react"
// import { AlertCircle, Loader2 } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { useRouter } from "next/navigation"
// import { Pagination } from "@/components/ui/pagination"
// import { RFQTable } from "./rfq-table"
// import { RFQToolbar } from "./rfq-toolbar"
// import type { RFQ, SearchParams } from "./rfq.type"
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
//   AlertDialogHeader,
//   AlertDialogFooter,
// } from "@/components/ui/alert-dialog"

// export function RFQListPage() {
//   const initFilter = {
//     toDate: new Date().toISOString(),
//     fromDate: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString(),
//     query: "",
//     service: undefined,
//   }

//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [limit, setLimit] = useState(10)
//   const [rfqToTrash, setRfqToTrash] = useState<string | null>(null)
//   const [rfqToArchive, setRfqToArchive] = useState<string | null>(null)
//   const [filters, setFilters] = useState<SearchParams>(initFilter)
//   const router = useRouter()

//   const loadRfqs = useCallback(
//     async (page: number = currentPage) => {
//       console.log("loadRfqs called with page:", page, "and filters:", JSON.stringify(filters, null, 2))
//       setLoading(true)
//       setError(null)
//       try {
//         const data = await fetchAllRfqs(page, limit, filters, false)
//         if (Array.isArray(data?.data?.data)) {
//           const filteredRfqs = data.data.data.filter((rfq: { archived: any }) => !rfq.archived)
//           setRfqs(filteredRfqs)
//           setTotalPages(Math.ceil(data.data.total / limit))
//           setCurrentPage(page)
//         } else {
//           throw new Error("Unexpected response format")
//         }
//       } catch (error) {
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//         toast.error(`Error fetching RFQs: ${error}`)
//       } finally {
//         setLoading(false)
//       }
//     },
//     [filters, limit, currentPage],
//   )

//   useEffect(() => {
//     loadRfqs(1)
//   }, [loadRfqs])

//   const handleFilterSubmit = useCallback(() => {
//     console.log("handleFilterSubmit called")
//     console.log("Current filters:", JSON.stringify(filters, null, 2))
//     setCurrentPage(1)
//     loadRfqs(1)
//   }, [loadRfqs, filters])

//   // Add this effect to trigger loadRfqs when filters change
//   useEffect(() => {
//     console.log("Filters changed, triggering loadRfqs")
//     loadRfqs(1)
//   }, [loadRfqs])

//   const handleViewRFQ = (id: string) => {
//     router.push(`/admin/rfq/${id}`)
//   }

//   const handleMoveToTrash = async (id: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to move RFQ to trash")
//       }

//       toast.success("RFQ moved to trash successfully")
//       loadRfqs(currentPage)
//     } catch (error) {
//       toast.error(`Failed to move RFQ to trash: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   const handleArchiveRFQ = async (id: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to archive RFQ")
//       }

//       toast.success("RFQ archived successfully")
//       setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
//     } catch (error) {
//       toast.error(`Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   const handleSearchChange = (newFilters: SearchParams) => {
//     console.log("handleSearchChange called with newFilters:", JSON.stringify(newFilters, null, 2))
//     setFilters(newFilters)
//   }

//   const handleFilterReset = () => {
//     console.log("Filter reset triggered in RFQListPage")
//     const resetFilters = {
//       ...initFilter,
//       toDate: new Date().toISOString(),
//       fromDate: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString(),
//       query: "",
//       service: undefined,
//     }
//     console.log("Reset filters:", JSON.stringify(resetFilters, null, 2))
//     setFilters(resetFilters)
//     setCurrentPage(1)
//     loadRfqs(1)
//   }

//   return (
//     <div className="space-y-4">
//       <RFQToolbar
//         noOfRows={limit}
//         onNoOfRowsChange={setLimit}
//         search={filters}
//         onSearchChange={handleSearchChange}
//         onFilterSubmit={handleFilterSubmit}
//         onReset={handleFilterReset}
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
//                 onMoveToTrash={setRfqToTrash}
//                 onArchiveRFQ={setRfqToArchive}
//               />
//               <div className="p-4">
//                 <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={loadRfqs} />
//               </div>
//             </>
//           )}
//         </CardContent>
//       </Card>

//       <AlertDialog open={!!rfqToTrash}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Move to Trash?</AlertDialogTitle>
//             <AlertDialogDescription>This action will move the RFQ to the trash.</AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel onClick={() => setRfqToTrash(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToTrash) handleMoveToTrash(rfqToTrash)
//                 setRfqToTrash(null)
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
//             <AlertDialogTitle>Archive RFQ?</AlertDialogTitle>
//             <AlertDialogDescription>This action will archive the RFQ.</AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel onClick={() => setRfqToArchive(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToArchive) handleArchiveRFQ(rfqToArchive)
//                 setRfqToArchive(null)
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

// async function fetchAllRfqs(page: number, limit: number, filters: SearchParams, _showArchived: boolean) {
//   const url = new URL("https://server.networkpcb.com/rfq/search")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   url.searchParams.append("showArchived", "false")

//   console.log("Filters in fetchAllRfqs:", JSON.stringify(filters, null, 2))

//   if (filters?.fromDate) {
//     url.searchParams.append("fromDate", new Date(filters.fromDate).toISOString())
//   }

//   if (filters?.toDate) {
//     url.searchParams.append("toDate", new Date(filters.toDate).toISOString())
//   }

//   if (filters?.query) {
//     url.searchParams.append("query", filters.query)
//   }

//   if (filters?.service && filters.service !== "All") {
//     url.searchParams.append("service", filters.service)
//   }

//   console.log("Final API URL:", url.toString())
//   const response = await fetch(url.toString())

//   if (!response.ok) {
//     throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
//   }

//   const data = await response.json()
//   console.log("API Response:", data)

//   if (!data?.data?.data?.length) {
//     return {
//       data: {
//         data: [],
//         total: 0,
//       },
//     }
//   }

//   return data
// }





























// rfq-list-page.tsx

"use client"

import { useState, useCallback, useEffect } from "react"
import { AlertCircle, Loader2 } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { Card, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useRouter } from "next/navigation"
import { Pagination } from "@/components/ui/pagination"
import { RFQTable } from "./rfq-table"
import { RFQToolbar } from "./rfq-toolbar"
import type { RFQ, SearchParams } from "./rfq.type"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogHeader,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog"

export function RFQListPage() {
  const initFilter = {
    toDate: new Date().toISOString(),
    fromDate: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString(),
    query: "",
    service: undefined,
  }

  const [rfqs, setRfqs] = useState<RFQ[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [limit, setLimit] = useState(10)
  const [rfqToTrash, setRfqToTrash] = useState<string | null>(null)
  const [rfqToArchive, setRfqToArchive] = useState<string | null>(null)
  const [filters, setFilters] = useState<SearchParams>(initFilter)
  const router = useRouter()

  const loadRfqs = useCallback(
    async (page: number) => {
      console.log("loadRfqs called with page:", page, "and filters:", JSON.stringify(filters, null, 2))
      setLoading(true)
      setError(null)
      try {
        const data = await fetchAllRfqs(page, limit, filters, false)
        if (Array.isArray(data?.data?.data)) {
          const filteredRfqs = data.data.data.filter((rfq: { archived: any }) => !rfq.archived)
          setRfqs(filteredRfqs)
          setTotalPages(Math.ceil(data.data.total / limit))
          setCurrentPage(page)
        } else {
          throw new Error("Unexpected response format")
        }
      } catch (error) {
        setError(error instanceof Error ? error.message : "An unexpected error occurred")
        toast.error(`Error fetching RFQs: ${error}`)
      } finally {
        setLoading(false)
      }
    },
    [filters, limit],
  )

  useEffect(() => {
    loadRfqs(1)
  }, [filters,limit])

  const handleFilterSubmit = useCallback(() => {
    console.log("handleFilterSubmit called")
    console.log("Current filters:", JSON.stringify(filters, null, 2))
    setCurrentPage(1)
    loadRfqs(1)
  }, [loadRfqs, filters])

  // Add this effect to trigger loadRfqs when filters change
  useEffect(() => {
    console.log("Filters changed, triggering loadRfqs")
    loadRfqs(1)
  }, [loadRfqs])

  const handleViewRFQ = (id: string) => {
    router.push(`/admin/rfq/${id}`)
  }

  const handleMoveToTrash = async (id: string) => {
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || "Failed to move RFQ to trash")
      }

      toast.success("RFQ moved to trash successfully")
      loadRfqs(currentPage)
    } catch (error) {
      toast.error(`Failed to move RFQ to trash: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  const handleArchiveRFQ = async (id: string) => {
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || "Failed to archive RFQ")
      }

      toast.success("RFQ archived successfully")
      setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
    } catch (error) {
      toast.error(`Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  const handleSearchChange = (newFilters: SearchParams) => {
    console.log("handleSearchChange called with newFilters:", JSON.stringify(newFilters, null, 2))
    setFilters(newFilters)
  }

  const handleFilterReset = () => {
    console.log("Filter reset triggered in RFQListPage")
    const resetFilters = {
      ...initFilter,
      toDate: new Date().toISOString(),
      fromDate: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString(),
      query: "",
      service: undefined,
    }
    console.log("Reset filters:", JSON.stringify(resetFilters, null, 2))
    setFilters(resetFilters)
    setCurrentPage(1)
    loadRfqs(1)
  }

  return (
    <div className="space-y-4">
      <RFQToolbar
        noOfRows={limit}
        onNoOfRowsChange={setLimit}
        search={filters}
        onSearchChange={handleSearchChange}
        onFilterSubmit={handleFilterSubmit}
        onReset={handleFilterReset}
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
                onMoveToTrash={setRfqToTrash}
                onArchiveRFQ={setRfqToArchive}
              />
              <div className="p-4">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => {
                    console.log("Changing to page:", page);
                    loadRfqs(page);
                  }}
                />

              </div>
            </>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!rfqToTrash}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Move to Trash?</AlertDialogTitle>
            <AlertDialogDescription>This action will move the RFQ to the trash.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setRfqToTrash(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (rfqToTrash) handleMoveToTrash(rfqToTrash)
                setRfqToTrash(null)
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
            <AlertDialogTitle>Archive RFQ?</AlertDialogTitle>
            <AlertDialogDescription>This action will archive the RFQ.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setRfqToArchive(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (rfqToArchive) handleArchiveRFQ(rfqToArchive)
                setRfqToArchive(null)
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

async function fetchAllRfqs(page: number, limit: number, filters: SearchParams, _showArchived: boolean) {
  const url = new URL("https://server.networkpcb.com/rfq/search")
  url.searchParams.append("page", page.toString())
  url.searchParams.append("limit", limit.toString())
  url.searchParams.append("showArchived", "false")

  console.log("Filters in fetchAllRfqs:", JSON.stringify(filters, null, 2))

  if (filters?.fromDate) {
    url.searchParams.append("fromDate", new Date(filters.fromDate).toISOString())
  }

  if (filters?.toDate) {
    url.searchParams.append("toDate", new Date(filters.toDate).toISOString())
  }

  if (filters?.query) {
    url.searchParams.append("query", filters.query)
  }

  if (filters?.service && filters.service !== "All") {
    url.searchParams.append("service", filters.service)
  }

  console.log("Final API URL:", url.toString())
  const response = await fetch(url.toString())

  if (!response.ok) {
    throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
  }

  const data = await response.json()
  console.log("API Response:", data)

  if (!data?.data?.data?.length) {
    return {
      data: {
        data: [],
        total: 0,
      },
    }
  }

  return data
}
















// "use client"

// import { useState, useCallback, useEffect } from "react"
// import { AlertCircle, Loader2 } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { useRouter } from "next/navigation"
// import { Pagination } from "@/components/ui/pagination"
// import { RFQTable } from "./rfq-table"
// import { RFQToolbar } from "./rfq-toolbar"
// import type { RFQ, SearchParams } from "./rfq.type"
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
//   AlertDialogHeader,
//   AlertDialogFooter,
// } from "@/components/ui/alert-dialog"

// export function RFQListPage() {
//   const initFilter = {
//     toDate: new Date().toISOString(),
//     fromDate: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString(),
//     query: "",
//     service: undefined,
//   }

//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [limit, setLimit] = useState(10)
//   const [rfqToTrash, setRfqToTrash] = useState<string | null>(null)
//   const [rfqToArchive, setRfqToArchive] = useState<string | null>(null)
//   const [filters, setFilters] = useState<SearchParams>(initFilter)
//   const router = useRouter()

//   const loadRfqs = useCallback(
//     async (page: number) => {
//       console.log("loadRfqs called with page:", page, "and filters:", JSON.stringify(filters, null, 2))
//       setLoading(true)
//       setError(null)
//       try {
//         const data = await fetchAllRfqs(page, limit, filters, false)
//         if (Array.isArray(data?.data?.data)) {
//           const filteredRfqs = data.data.data.filter((rfq: { archived: any }) => !rfq.archived)
//           setRfqs(filteredRfqs)
//           setTotalPages(Math.ceil(data.data.total / limit))
//           setCurrentPage(page)
//         } else {
//           throw new Error("Unexpected response format")
//         }
//       } catch (error) {
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//         toast.error(`Error fetching RFQs: ${error}`)
//       } finally {
//         setLoading(false)
//       }
//     },
//     [filters, limit],
//   )

//   useEffect(() => {
//     loadRfqs(1)
//   }, [filters, limit])

//   const handleFilterSubmit = useCallback(() => {
//     console.log("handleFilterSubmit called")
//     console.log("Current filters:", JSON.stringify(filters, null, 2))
//     setCurrentPage(1)
//     loadRfqs(1)
//   }, [loadRfqs, filters])

//   // Add this effect to trigger loadRfqs when filters change
//   useEffect(() => {
//     console.log("Filters changed, triggering loadRfqs")
//     loadRfqs(1)
//   }, [loadRfqs])

//   const handleViewRFQ = (id: string) => {
//     router.push(`/admin/rfq/${id}`)
//   }

//   const handleMoveToTrash = async (id: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/trash`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to move RFQ to trash")
//       }

//       toast.success("RFQ moved to trash successfully")
//       loadRfqs(currentPage)
//     } catch (error) {
//       toast.error(`Failed to move RFQ to trash: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   const handleArchiveRFQ = async (id: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to archive RFQ")
//       }

//       toast.success("RFQ archived successfully")
//       setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
//     } catch (error) {
//       toast.error(`Failed to archive RFQ: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   const handleSearchChange = (newFilters: SearchParams) => {
//     console.log("handleSearchChange called with newFilters:", JSON.stringify(newFilters, null, 2))
//     setFilters(newFilters)
//   }

//   const handleFilterReset = () => {
//     console.log("Filter reset triggered in RFQListPage")
//     const resetFilters = {
//       ...initFilter,
//       toDate: new Date().toISOString(),
//       fromDate: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString(),
//       query: "",
//       service: undefined,
//     }
//     console.log("Reset filters:", JSON.stringify(resetFilters, null, 2))
//     setFilters(resetFilters)
//     setCurrentPage(1)
//     loadRfqs(1)
//   }

//   return (
//     <div className="space-y-4">
//       <RFQToolbar
//         noOfRows={limit}
//         onNoOfRowsChange={setLimit}
//         search={filters}
//         onSearchChange={handleSearchChange}
//         onFilterSubmit={handleFilterSubmit}
//         onReset={handleFilterReset}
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
//               <div className="overflow-x-auto">
//                 <RFQTable
//                   rfqs={rfqs}
//                   onViewRFQ={handleViewRFQ}
//                   onMoveToTrash={setRfqToTrash}
//                   onArchiveRFQ={setRfqToArchive}
//                 />
//               </div>
//               <div className="p-4">
//                 <Pagination
//                   currentPage={currentPage}
//                   totalPages={totalPages}
//                   onPageChange={(page) => {
//                     console.log("Changing to page:", page)
//                     loadRfqs(page)
//                   }}
//                 />
//               </div>
//             </>
//           )}
//         </CardContent>
//       </Card>

//       <AlertDialog open={!!rfqToTrash}>
//         <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md mx-auto sm:w-auto">
//           <AlertDialogHeader>
//             <AlertDialogTitle>Move to Trash?</AlertDialogTitle>
//             <AlertDialogDescription>This action will move the RFQ to the trash.</AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
//             <AlertDialogCancel onClick={() => setRfqToTrash(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToTrash) handleMoveToTrash(rfqToTrash)
//                 setRfqToTrash(null)
//               }}
//             >
//               Move to Trash
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       <AlertDialog open={!!rfqToArchive}>
//         <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md mx-auto sm:w-auto">
//           <AlertDialogHeader>
//             <AlertDialogTitle>Archive RFQ?</AlertDialogTitle>
//             <AlertDialogDescription>This action will archive the RFQ.</AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
//             <AlertDialogCancel onClick={() => setRfqToArchive(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToArchive) handleArchiveRFQ(rfqToArchive)
//                 setRfqToArchive(null)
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

// async function fetchAllRfqs(page: number, limit: number, filters: SearchParams, _showArchived: boolean) {
//   const url = new URL("https://server.networkpcb.com/rfq/search")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   url.searchParams.append("showArchived", "false")

//   console.log("Filters in fetchAllRfqs:", JSON.stringify(filters, null, 2))

//   if (filters?.fromDate) {
//     url.searchParams.append("fromDate", new Date(filters.fromDate).toISOString())
//   }

//   if (filters?.toDate) {
//     url.searchParams.append("toDate", new Date(filters.toDate).toISOString())
//   }

//   if (filters?.query) {
//     url.searchParams.append("query", filters.query)
//   }

//   if (filters?.service && filters.service !== "All") {
//     url.searchParams.append("service", filters.service)
//   }

//   console.log("Final API URL:", url.toString())
//   const response = await fetch(url.toString())

//   if (!response.ok) {
//     throw new Error(`Failed to fetch RFQs: ${response.statusText}`)
//   }

//   const data = await response.json()
//   console.log("API Response:", data)

//   if (!data?.data?.data?.length) {
//     return {
//       data: {
//         data: [],
//         total: 0,
//       },
//     }
//   }

//   return data
// }

