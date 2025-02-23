
"use client"

import { useState, useCallback, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { AlertCircle, FilterX } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { Pagination } from "@/components/ui/pagination"
import { TooltipProvider } from "@/components/ui/tooltip"

interface ArchivedRFQ {
  id: string
  name: string
  email?: string
  company?: string
  status?: string
  createdAt: string
  updatedAt: string
  archivedAt: string
  specification?: string
  description?: string
}

export default function ArchivedRFQs() {
  const [archivedRfqs, setArchivedRfqs] = useState<ArchivedRFQ[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [dateFilter, setDateFilter] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const itemsPerPage = 10

  // const loadArchivedRfqs = useCallback(async () => {
  //   setLoading(true)
  //   setError(null)
  //   try {
  //     console.log("Fetching Archived RFQs with filters:", { dateFilter, searchQuery, currentPage })
  //     const data = await fetchArchivedRfqs(currentPage, itemsPerPage, dateFilter, searchQuery)
  //     console.log("Data returned from API:", data)
  //     if (Array.isArray(data?.data)) {
  //       setArchivedRfqs(data.data)
  //       setTotalPages(Math.ceil(data.total / itemsPerPage))
  //     } else {
  //       throw new Error("Unexpected response format")
  //     }
  //   } catch (error) {
  //     const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
  //     setError(errorMessage)
  //     toast.error(`Error fetching Archived RFQs: ${errorMessage}`)
  //   } finally {
  //     setLoading(false)
  //   }
  // }, [currentPage, dateFilter, searchQuery])









  const loadArchivedRfqs = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      console.log("Fetching Archived RFQs with filters:", { dateFilter, searchQuery, currentPage })
      
      const response = await fetchArchivedRfqs(currentPage, itemsPerPage, dateFilter, searchQuery)
  
      console.log("Data returned from API:", response)
  
      if (response?.data?.data && Array.isArray(response.data.data)) {
        setArchivedRfqs(response.data.data)
        setTotalPages(Math.ceil(response.data.total / itemsPerPage))
      } else {
        throw new Error("Unexpected response format")
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
      setError(errorMessage)
      toast.error(`Error fetching Archived RFQs: ${errorMessage}`)
    } finally {
      setLoading(false)
    }
  }, [currentPage, dateFilter, searchQuery])
  

  useEffect(() => {
    loadArchivedRfqs()
  }, [loadArchivedRfqs])

  const handleViewRFQ = (id: string) => {
    router.push(`/admin/rfq/${id}`)
  }

  const handleRestoreRFQ = async (id: string) => {
    try {
      console.log(`Attempting to restore RFQ with id: ${id}`)
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}/unarchive`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || "Failed to restore RFQ")
      }

      const restoredRfq = await response.json()
      console.log("Restored RFQ response:", restoredRfq)

      // Remove the restored RFQ from the archived list
      setArchivedRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
      toast.success("RFQ restored successfully")

      // Reload the archived RFQs list
      loadArchivedRfqs()
    } catch (error) {
      console.error("Error restoring RFQ:", error)
      toast.error(`Failed to restore RFQ: ${(error as Error).message || "Unknown error"}`)
    }
  }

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
    setCurrentPage(1)
  }

  const clearFilters = () => {
    console.log("Clearing all filters")
    setDateFilter("")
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
        <CardTitle className="mr-4">Archived RFQ List</CardTitle>
        <div className="flex flex-wrap items-center space-x-2 space-y-2 sm:space-y-0 w-full sm:w-auto">
          {/* <Input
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
          </Button> */}
        </div>
      </CardHeader>
      <CardContent>
        {archivedRfqs.length === 0 ? (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Info</AlertTitle>
            <AlertDescription>No Archived RFQs found for the selected criteria.</AlertDescription>
          </Alert>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Specification</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead>Archived At</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {archivedRfqs.map((rfq) => (
                  <TableRow key={rfq.id}>
                    <TableCell className="font-medium">{rfq.id.slice(0, 8)}...</TableCell>
                    <TableCell>{rfq.name}</TableCell>
                    <TableCell>{rfq.email || ""}</TableCell>
                    <TableCell>{rfq.specification || "N/A"}</TableCell>
                    <TableCell>{rfq.description || "N/A"}</TableCell>
                    <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
                    <TableCell>{new Date(rfq.updatedAt).toLocaleString()}</TableCell>
                    <TableCell>
                      <TooltipProvider>
                        <div className="flex space-x-2">
                          <Button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleRestoreRFQ(rfq.id)
                            }}
                            variant="ghost"
                            className="bg-black text-white hover:bg-white hover:text-black w-24"
                          >
                            Unarchive
                          </Button>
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

// async function fetchArchivedRfqs(page: number, limit: number, dateFilter: string, searchQuery: string) {
//   const url = new URL("https://server.networkpcb.com/rfq/archived")
//   url.searchParams.append("page", page.toString())
//   url.searchParams.append("limit", limit.toString())
//   if (dateFilter) url.searchParams.append("date", dateFilter)
//   if (searchQuery) url.searchParams.append("search", searchQuery)

//   console.log("Fetching Archived RFQs with URL:", url.toString())

//   const response = await fetch(url.toString())
//   if (!response.ok) {
//     throw new Error(`Failed to fetch Archived RFQs: ${response.statusText}`)
//   }
//   const data = await response.json()
//   console.log("API Response:", data)
//   return data
// }

async function fetchArchivedRfqs(page: number, limit: number, dateFilter: string, searchQuery: string) {
  const url = new URL("https://server.networkpcb.com/rfq/archived")
  url.searchParams.append("page", page.toString())
  url.searchParams.append("limit", limit.toString())

  if (dateFilter) {
    const formattedDate = new Date(dateFilter).toISOString().split("T")[0] // Ensure correct format
    url.searchParams.append("fromDate", formattedDate) // Check with backend if `fromDate` is correct
  }

  if (searchQuery) {
    url.searchParams.append("query", searchQuery) // Adjust based on API expectations
  }

  console.log("Fetching Archived RFQs with URL:", url.toString())

  const response = await fetch(url.toString())

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || `Failed to fetch Archived RFQs: ${response.statusText}`)
  }

  const data = await response.json()
  console.log("API Response:", JSON.stringify(data, null, 2))
  return data
}
