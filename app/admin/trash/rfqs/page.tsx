// "use client"

// import { useState, useCallback, useEffect } from "react"
// import { AlertCircle, Loader2, Trash2, RefreshCcw } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"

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

// export default function TrashedRFQsPage() {
//   const [rfqs, setRfqs] = useState<RFQ[]>([])
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const router = useRouter()
//   const [rfqToDelete, setRfqToDelete] = useState<string | null>(null)
//   const [rfqToRestore, setRfqToRestore] = useState<string | null>(null)

//   const loadTrashedRfqs = useCallback(
//     async (page: number = currentPage) => {
//       setLoading(true)
//       setError(null)
//       try {
//         const response = await fetch(`https://server.networkpcb.com/rfq/trash?page=${page}&limit=10`)
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`)
//         }
//         const data = await response.json()
//         if (Array.isArray(data?.data?.data)) {
//           setRfqs(data.data.data)
//           setTotalPages(Math.ceil(data.data.total / 10))
//           setCurrentPage(page)
//         } else {
//           throw new Error("Unexpected response format")
//         }
//       } catch (error) {
//         const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//         setError(errorMessage)
//         toast.error(`Error fetching trashed RFQs: ${errorMessage}`)
//       } finally {
//         setLoading(false)
//       }
//     },
//     [currentPage],
//   )

//   useEffect(() => {
//     loadTrashedRfqs(currentPage)
//   }, [loadTrashedRfqs, currentPage])

//   const handleRestoreRFQ = async (id: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/restore`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || "Failed to restore RFQ")
//       }

//       setRfqs((prevRfqs) => prevRfqs.filter((rfq) => rfq.id !== id))
//       toast.success("RFQ restored successfully")
//       loadTrashedRfqs(currentPage)
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       console.error("Error restoring RFQ:", errorMessage)
//       toast.error(`Failed to restore RFQ: ${errorMessage}`)
//     }
//   }

//   const handleDeleteRFQ = async (id: string) => {
//     try {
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
//       toast.success("RFQ permanently deleted")
//       loadTrashedRfqs(currentPage)
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       console.error("Error deleting RFQ:", errorMessage)
//       toast.error(`Failed to delete RFQ: ${errorMessage}`)
//     }
//   }

//   return (
//     <div className="space-y-4">
//       <Card>
//         <CardHeader>
//           <CardTitle>Trashed RFQs</CardTitle>
//         </CardHeader>
//         <CardContent>
//           {loading ? (
//             <div className="flex justify-center items-center h-32">
//               <Loader2 className="h-8 w-4 animate-spin" />
//             </div>
//           ) : error ? (
//             <Alert variant="destructive">
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Error</AlertTitle>
//               <AlertDescription>{error}</AlertDescription>
//             </Alert>
//           ) : rfqs.length === 0 ? (
//             <Alert>
//               <AlertCircle className="h-4 w-4" />
//               <AlertTitle>Info</AlertTitle>
//               <AlertDescription>No trashed RFQs found.</AlertDescription>
//             </Alert>
//           ) : (
//             <>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>ID</TableHead>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Email</TableHead>
//                     <TableHead>Created At</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {rfqs.map((rfq) => (
//                     <TableRow key={rfq.id}>
//                       <TableCell>{rfq.id}</TableCell>
//                       <TableCell>{rfq.name}</TableCell>
//                       <TableCell>{rfq.email}</TableCell>
//                       <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//                       <TableCell>
//                         <Button variant="outline" size="sm" onClick={() => setRfqToRestore(rfq.id)} className="mr-2">
//                           <RefreshCcw className="h-4 w-4 mr-2" />
//                           Restore
//                         </Button>
//                         <Button variant="destructive" size="sm" onClick={() => setRfqToDelete(rfq.id)}>
//                           <Trash2 className="h-4 w-4 mr-2" />
//                           Delete
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//               <div className="mt-4">
//                 <Pagination
//                   currentPage={currentPage}
//                   totalPages={totalPages}
//                   onPageChange={(page) => loadTrashedRfqs(page)}
//                 />
//               </div>
//             </>
//           )}
//         </CardContent>
//       </Card>

//       <AlertDialog open={!!rfqToRestore}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Restore RFQ?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This action will restore the RFQ from the trash. It will be visible in the main RFQ list again.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel onClick={() => setRfqToRestore(null)}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={() => {
//                 if (rfqToRestore) {
//                   handleRestoreRFQ(rfqToRestore)
//                   setRfqToRestore(null)
//                 }
//               }}
//             >
//               Restore
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       <AlertDialog open={!!rfqToDelete}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Permanently Delete RFQ?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This action cannot be undone. The RFQ will be permanently deleted from the system.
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
//               Delete Permanently
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </div>
//   )
// }








// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Checkbox } from "@/components/ui/checkbox"
// import { toast } from "@/components/ui/toast"
// import { Loader2 } from "lucide-react"
// import { Pagination } from "@/components/ui/pagination"

// interface TrashedRFQ {
//   id: string
//   name: string
//   customerId: string | null
//   createdAt: string
//   projectName: string
//   email?: string
//   services?: { name: string }[]
//   specification?: string
//   description?: string
//   deletedAt?: string | null
// }

// export default function TrashedRFQsPage() {
//   const [rfqs, setRfqs] = useState<TrashedRFQ[]>([])
//   const [loading, setLoading] = useState(true)
//   const [selectedRfqs, setSelectedRfqs] = useState<string[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [totalRfqs, setTotalRfqs] = useState(0)
//   const router = useRouter()

//   const fetchTrashedRfqs = useCallback(async (page = 1, limit = 10) => {
//     setLoading(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/trashed?page=${page}&limit=${limit}`, {
//         cache: "no-store",
//       })

//       if (!response.ok) throw new Error("Failed to fetch trashed RFQs")

//       const result = await response.json()
//       console.log("Fetched Trashed RFQs:", result)

//       if (!result?.data?.data || !Array.isArray(result.data.data)) {
//         console.error("Unexpected API response format:", result)
//         return
//       }

//       setRfqs(result.data.data)
//       setTotalRfqs(result.data.total)
//       setTotalPages(Math.ceil(result.data.total / limit))
//       setCurrentPage(page)
//     } catch (error) {
//       console.error("Error fetching trashed RFQs:", error)
//       toast.error("Failed to load trashed RFQs")
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     fetchTrashedRfqs(currentPage)
//   }, [currentPage, fetchTrashedRfqs])

//   const handleSelectRfq = (rfqId: string) => {
//     setSelectedRfqs((prev) => (prev.includes(rfqId) ? prev.filter((id) => id !== rfqId) : [...prev, rfqId]))
//   }

//   const handleSelectAll = () => {
//     setSelectedRfqs(selectedRfqs.length === rfqs.length ? [] : rfqs.map((rfq) => rfq.id))
//   }

//   const handleRestore = async (id: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/restore`, {
//         method: "PATCH",
//       })
//       if (!response.ok) {
//         throw new Error(`Failed to restore RFQ with id ${id}`)
//       }
//       toast.success("RFQ restored successfully")
//       fetchTrashedRfqs(currentPage)
//     } catch (error) {
//       console.error("Error restoring RFQ:", error)
//       toast.error("Failed to restore RFQ")
//     }
//   }

//   const handleDelete = async (id: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/trash/${id}`, {
//         method: "DELETE",
//         headers: { "Content-Type": "application/json" },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to delete RFQ with id ${id}`)
//       }

//       toast.success("RFQ permanently deleted")
//       fetchTrashedRfqs(currentPage)
//     } catch (error) {
//       console.error("Error deleting RFQ:", error)
//       toast.error("Failed to delete RFQ")
//     }
//   }

//   return (
//     <div className="container mx-auto p-4 min-h-screen">
//       <Card className="w-full">
//         <CardHeader className="flex flex-row items-center justify-between">
//           <CardTitle className="text-2xl font-bold">Trashed RFQs</CardTitle>
//           <Button onClick={() => router.push("/admin/rfq")} variant="outline">
//             Back to RFQs
//           </Button>
//         </CardHeader>
//         <CardContent>
//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <Loader2 className="h-8 w-8 animate-spin" />
//             </div>
//           ) : (
//             <>
//               <div className="mb-4 flex justify-between items-center">
//                 <Button onClick={() => fetchTrashedRfqs(currentPage)} variant="outline">
//                   Refresh
//                 </Button>
//               </div>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead className="w-[50px]">
//                       <Checkbox checked={selectedRfqs.length === rfqs.length} onCheckedChange={handleSelectAll} />
//                     </TableHead>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Project Name</TableHead>
//                     <TableHead>Created At</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {rfqs.map((rfq) => (
//                     <TableRow key={rfq.id}>
//                       <TableCell>
//                         <Checkbox
//                           checked={selectedRfqs.includes(rfq.id)}
//                           onCheckedChange={() => handleSelectRfq(rfq.id)}
//                         />
//                       </TableCell>
//                       <TableCell>{rfq.name}</TableCell>
//                       <TableCell>{rfq.projectName}</TableCell>
//                       <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//                       <TableCell>
//                         <Button
//                           onClick={() => handleRestore(rfq.id)}
//                           className="mr-2 bg-green-600 hover:bg-green-700 text-white"
//                           size="sm"
//                         >
//                           Restore
//                         </Button>
//                         <Button
//                           onClick={() => handleDelete(rfq.id)}
//                           className="bg-red-600 hover:bg-red-700 text-white"
//                           size="sm"
//                         >
//                           Delete
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//               <div className="mt-4 flex justify-center">
//                 <Pagination
//                   currentPage={currentPage}
//                   totalPages={totalPages}
//                   onPageChange={(page) => fetchTrashedRfqs(page)}
//                 />
//               </div>
//             </>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   )
// }













// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Checkbox } from "@/components/ui/checkbox"
// import { toast } from "@/components/ui/toast"
// import { Loader2, RefreshCw, Trash2 } from "lucide-react"
// import { Pagination } from "@/components/ui/pagination"

// interface TrashedRFQ {
//   id: string
//   name: string
//   customerId: string | null
//   createdAt: string
//   projectName: string
//   email?: string
//   services?: { name: string }[]
//   specification?: string
//   description?: string
//   deletedAt?: string | null
// }

// export default function TrashedRFQsPage() {
//   const [rfqs, setRfqs] = useState<TrashedRFQ[]>([])
//   const [loading, setLoading] = useState(true)
//   const [selectedRfqs, setSelectedRfqs] = useState<string[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [totalRfqs, setTotalRfqs] = useState(0)
//   const router = useRouter()

//   const fetchTrashedRfqs = useCallback(async (page = 1, limit = 10) => {
//     setLoading(true)
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/trashed?page=${page}&limit=${limit}`, {
//         cache: "no-store",
//       })

//       if (!response.ok) throw new Error("Failed to fetch trashed RFQs")

//       const result = await response.json()
//       console.log("Fetched Trashed RFQs:", result)

//       if (!result?.data?.data || !Array.isArray(result.data.data)) {
//         console.error("Unexpected API response format:", result)
//         return
//       }

//       setRfqs(result.data.data)
//       setTotalRfqs(result.data.total)
//       setTotalPages(Math.ceil(result.data.total / limit))
//       setCurrentPage(page)
//     } catch (error) {
//       console.error("Error fetching trashed RFQs:", error)
//       toast.error("Failed to load trashed RFQs")
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     fetchTrashedRfqs(currentPage)
//   }, [currentPage, fetchTrashedRfqs])

//   const handleSelectRfq = (rfqId: string) => {
//     setSelectedRfqs((prev) => (prev.includes(rfqId) ? prev.filter((id) => id !== rfqId) : [...prev, rfqId]))
//   }

//   const handleSelectAll = () => {
//     setSelectedRfqs(selectedRfqs.length === rfqs.length ? [] : rfqs.map((rfq) => rfq.id))
//   }

//   const handleRestore = async (id: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/${id}/restore`, {
//         method: "PATCH",
//       })
//       if (!response.ok) {
//         throw new Error(`Failed to restore RFQ with id ${id}`)
//       }
//       toast.success("RFQ restored successfully")
//       setSelectedRfqs((prev) => prev.filter((rfqId) => rfqId !== id))
//       fetchTrashedRfqs(currentPage)
//     } catch (error) {
//       console.error("Error restoring RFQ:", error)
//       toast.error("Failed to restore RFQ")
//     }
//   }

//   const handleDelete = async (id: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/rfq/trash/${id}`, {
//         method: "DELETE",
//         headers: { "Content-Type": "application/json" },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to delete RFQ with id ${id}`)
//       }

//       toast.success("RFQ permanently deleted")
//       setSelectedRfqs((prev) => prev.filter((rfqId) => rfqId !== id))
//       fetchTrashedRfqs(currentPage)
//     } catch (error) {
//       console.error("Error deleting RFQ:", error)
//       toast.error("Failed to delete RFQ")
//     }
//   }

//   return (
//     <div className="container mx-auto p-4 min-h-screen">
//       <Card className="w-full">
//         <CardHeader className="flex flex-row items-center justify-between">
//           <CardTitle className="text-2xl font-bold">Trashed RFQs</CardTitle>
//           <Button onClick={() => router.push("/admin/rfq")} variant="outline">
//             Back to RFQs
//           </Button>
//         </CardHeader>
//         <CardContent>
//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <Loader2 className="h-8 w-8 animate-spin" />
//             </div>
//           ) : (
//             <>
//               <div className="mb-4 flex justify-between items-center">
//                 <div className="space-x-2">
//                   <Button
//                     onClick={() => {
//                       const selectedIds = selectedRfqs
//                       selectedIds.forEach((id) => handleRestore(id))
//                     }}
//                     disabled={selectedRfqs.length === 0}
//                     className="bg-green-600 hover:bg-green-700 text-white"
//                   >
//                     <RefreshCw className="mr-2 h-4 w-4" />
//                      Restore Selected
//                   </Button>
//                   <Button
//                     onClick={() => {
//                       const selectedIds = selectedRfqs
//                       selectedIds.forEach((id) => handleDelete(id))
//                     }}
//                     disabled={selectedRfqs.length === 0}
//                     className="bg-red-600 hover:bg-red-700 text-white"
//                   >
//                     <Trash2 className="mr-2 h-4 w-4" />
//                      Delete Selected
//                   </Button>
//                 </div>
//                 <Button onClick={() => fetchTrashedRfqs(currentPage)} variant="outline">
//                   Refresh
//                 </Button>
//               </div>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead className="w-[50px]">
//                       <Checkbox checked={selectedRfqs.length === rfqs.length} onCheckedChange={handleSelectAll} />
//                     </TableHead>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Project Name</TableHead>
//                     <TableHead>Created At</TableHead>
//                     <TableHead>ID</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {rfqs.map((rfq) => (
//                     <TableRow key={rfq.id}>
//                       <TableCell>
//                         <Checkbox
//                           checked={selectedRfqs.includes(rfq.id)}
//                           onCheckedChange={() => handleSelectRfq(rfq.id)}
//                         />
//                       </TableCell>
//                       <TableCell>{rfq.name}</TableCell>
//                       <TableCell>{rfq.projectName}</TableCell>
//                       <TableCell>{new Date(rfq.createdAt).toLocaleString()}</TableCell>
//                       <TableCell>{rfq.id}</TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//               <div className="mt-4 flex justify-center">
//                 <Pagination
//                   currentPage={currentPage}
//                   totalPages={totalPages}
//                   onPageChange={(page) => fetchTrashedRfqs(page)}
//                 />
//               </div>
//             </>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   )
// }



















"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "@/components/ui/toast"
import { Loader2, RefreshCw, Trash2, ArrowLeft } from "lucide-react"
import { Pagination } from "@/components/ui/pagination"

interface TrashedRFQ {
  id: string
  name: string
  customerId: string | null
  createdAt: string
  projectName: string
  email?: string
  services?: { name: string }[]
  specification?: string
  description?: string
  deletedAt?: string | null
}

export default function TrashedRFQsPage() {
  const [rfqs, setRfqs] = useState<TrashedRFQ[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedRfqs, setSelectedRfqs] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalRfqs, setTotalRfqs] = useState(0)
  const router = useRouter()

  const fetchTrashedRfqs = useCallback(async (page = 1, limit = 10) => {
    setLoading(true)
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/trashed?page=${page}&limit=${limit}`, {
        cache: "no-store",
      })

      if (!response.ok) throw new Error("Failed to fetch trashed RFQs")

      const result = await response.json()
      console.log("Fetched Trashed RFQs:", result)

      if (!result?.data?.data || !Array.isArray(result.data.data)) {
        console.error("Unexpected API response format:", result)
        return
      }

      setRfqs(result.data.data)
      setTotalRfqs(result.data.total)
      setTotalPages(Math.ceil(result.data.total / limit))
      setCurrentPage(page)
    } catch (error) {
      console.error("Error fetching trashed RFQs:", error)
      toast.error("Failed to load trashed RFQs")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTrashedRfqs(currentPage)
  }, [currentPage, fetchTrashedRfqs])

  const handleSelectRfq = (rfqId: string) => {
    setSelectedRfqs((prev) => (prev.includes(rfqId) ? prev.filter((id) => id !== rfqId) : [...prev, rfqId]))
  }

  const handleSelectAll = () => {
    setSelectedRfqs(selectedRfqs.length === rfqs.length ? [] : rfqs.map((rfq) => rfq.id))
  }

  const handleRestore = async (id: string) => {
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/${id}/restore`, {
        method: "PATCH",
      })
      if (!response.ok) {
        throw new Error(`Failed to restore RFQ with id ${id}`)
      }
      toast.success("RFQ restored successfully")
      setSelectedRfqs((prev) => prev.filter((rfqId) => rfqId !== id))
      fetchTrashedRfqs(currentPage)
    } catch (error) {
      console.error("Error restoring RFQ:", error)
      toast.error("Failed to restore RFQ")
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/trash/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      })

      if (!response.ok) {
        throw new Error(`Failed to delete RFQ with id ${id}`)
      }

      toast.success("RFQ permanently deleted")
      setSelectedRfqs((prev) => prev.filter((rfqId) => rfqId !== id))
      fetchTrashedRfqs(currentPage)
    } catch (error) {
      console.error("Error deleting RFQ:", error)
      toast.error("Failed to delete RFQ")
    }
  }

  return (
    <div className="container mx-auto p-4 min-h-screen">
      <Card className="w-full shadow-sm">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <CardTitle className="text-xl sm:text-2xl font-bold">Trashed RFQs</CardTitle>
          <Button onClick={() => router.push("/admin/rfq")} variant="outline" size="sm" className="sm:px-4">
            <ArrowLeft className="h-4 w-4 mr-2 hidden sm:inline" />
            Back to RFQs
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <>
              <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-2">
                <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                  <Button
                    onClick={() => {
                      const selectedIds = selectedRfqs
                      selectedIds.forEach((id) => handleRestore(id))
                    }}
                    disabled={selectedRfqs.length === 0}
                    className="bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm"
                    size="sm"
                  >
                    <RefreshCw className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                    Restore Selected
                  </Button>
                  <Button
                    onClick={() => {
                      const selectedIds = selectedRfqs
                      selectedIds.forEach((id) => handleDelete(id))
                    }}
                    disabled={selectedRfqs.length === 0}
                    className="bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm"
                    size="sm"
                  >
                    <Trash2 className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                    Delete Selected
                  </Button>
                </div>
                <Button onClick={() => fetchTrashedRfqs(currentPage)} variant="outline" size="sm" className="ml-auto hidden">
                  Refresh
                </Button>
              </div>
              <div className="rounded-md border overflow-x-auto">
                <Table className="min-w-full">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">
                        <Checkbox checked={selectedRfqs.length === rfqs.length} onCheckedChange={handleSelectAll} />
                      </TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead >Project Name</TableHead>
                      <TableHead >Created At</TableHead>
                      <TableHead>ID</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rfqs.map((rfq) => (
                      <TableRow key={rfq.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedRfqs.includes(rfq.id)}
                            onCheckedChange={() => handleSelectRfq(rfq.id)}
                          />
                        </TableCell>
                        <TableCell>
                          <div>
                            <div>{rfq.name}</div>
                            <div className="text-xs text-muted-foreground sm:hidden mt-1">{rfq.projectName}</div>
                          </div>
                        </TableCell>
                        <TableCell >{rfq.projectName}</TableCell>
                        <TableCell >
                          {new Date(rfq.createdAt).toLocaleString()}
                        </TableCell>
                        <TableCell >{rfq.id}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => fetchTrashedRfqs(page)}
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

