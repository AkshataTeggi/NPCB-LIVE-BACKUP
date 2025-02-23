//rfq-list-page.tsx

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
import { RFQ, SearchParams } from "./rfq.type"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogHeader,
  AlertDialogFooter
} from "@/components/ui/alert-dialog"





export function RFQListPage() {


  const initFilter = {
    toDate: new Date(),
    fromDate: new Date(new Date().setMonth(new Date().getMonth() - 1)), // One month back
    query: "",
    service: undefined,
  }

  const [rfqs, setRfqs] = useState<RFQ[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [limit, setLimit] = useState(10)
  const [rfqToTrash, setRfqToTrash] = useState<string | null>(null);
  const [rfqToArchive, setRfqToArchive] = useState<string | null>(null);


  const [filters, setFilters] = useState<SearchParams>(initFilter)
  const router = useRouter()





  const loadRfqs = useCallback(
    async (page: number = currentPage) => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchAllRfqs(page, limit, filters, false)
        if (Array.isArray(data?.data?.data)) {
          // Filter out archived RFQs if needed
          const filteredRfqs = data.data.data.filter((rfq: { archived: any }) => !rfq.archived)

          setRfqs(filteredRfqs) // Fix: Only show unarchived RFQs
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
    [filters, limit, currentPage]
  )


  useEffect(() => {
    loadRfqs(currentPage)
  }, [limit])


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
      console.log(`Attempting to archive RFQ with id: ${id}`);
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}/archive`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to archive RFQ");
      }
  
      toast.success("RFQ archived successfully");
  
      // ✅ Reload RFQ list to reflect the change
      setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id));
    } catch (error) {
      console.log("Error archiving RFQ:", error);
      toast.error(`Failed to archive RFQ: ${(error as Error).message || "Unknown error"}`);
    }
  };
  

  function onSearchChange(key: string, value: any) {


    setFilters((prevFilters) => {
      console.log("Previous Filters:", prevFilters);
      const updatedFilters = { ...prevFilters, [key]: value };
      console.log("New Filters:", updatedFilters);
      return updatedFilters;
    });
  }


  function onFilterSubmit() {

    loadRfqs(currentPage)

  }

  function onFilerReset() {
    setFilters(initFilter)
    loadRfqs(currentPage)
  }




  return (
    <div className="space-y-4">
      <RFQToolbar
        noOfRows={limit}
        onNoOfRowsChange={setLimit}
        search={filters}
        onSearchChange={onSearchChange}
        onFilterSubmit={onFilterSubmit}
        onReset={onFilerReset}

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

                onMoveToTrash={(id) => setRfqToTrash(id)}
                onArchiveRFQ={(id) => setRfqToArchive(id)}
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

async function fetchAllRfqs(page: number, limit: number, filters: SearchParams, showArchived: boolean) {
  const url = new URL("https://server.networkpcb.com/rfq/search");
  url.searchParams.append("page", page.toString());
  url.searchParams.append("limit", limit.toString());
  url.searchParams.append("showArchived", "false");

  console.log("Filters before sending to API:", JSON.stringify(filters, null, 2)); // Debugging

  // ✅ Ensure proper UTC date-time format
  const formatDate = (date: Date, isEndOfDay = false) => {
    const adjustedDate = new Date(date);
    if (isEndOfDay) {
      adjustedDate.setUTCHours(23, 59, 59, 999); // End of the day in UTC
    } else {
      adjustedDate.setUTCHours(0, 0, 0, 0); // Start of the day in UTC
    }
    return adjustedDate.toISOString(); // Converts to YYYY-MM-DDTHH:mm:ss.sssZ format
  };

  if (filters?.fromDate) {
    const fromDate = formatDate(new Date(filters.fromDate));
    url.searchParams.append("fromDate", fromDate);
  }

  if (filters?.toDate) {
    const toDate = formatDate(new Date(filters.toDate), true);
    url.searchParams.append("toDate", toDate);
  }

  if (filters?.query) {
    url.searchParams.append("query", filters.query);
  }

  if (filters?.service) {
    url.searchParams.append("service", filters.service);
  }

  console.log("Final API URL:", url.toString()); // Debugging
  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Failed to fetch RFQs: ${response.statusText}`);
  }

  const data = await response.json();
  console.log("API Response:", data);

  // ✅ Handle empty response gracefully
  if (!data?.data?.data?.length) {
    return {
      data: {
        data: [],
        total: 0,
      },
    };
  }

  return data;
}
