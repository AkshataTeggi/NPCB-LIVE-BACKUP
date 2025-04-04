
// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { ChevronLeft, ChevronRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react"

// // Import the dialog components
// import EditSpecificationDialog from "@/components/dialogs/edit-specification-dialog"
// import NewSpecificationDialog from "@/components/dialogs/new-specification-dialog"
// import SubSpecificationDialog from "@/components/dialogs/sub-specification-dialog"

// // Define interfaces
// interface Specification {
//   specificationGroupName: any
//   units: any
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   suggestions: string[]
//   createdAt: string
//   updatedAt: string
//   isDeleted: boolean
//   unit: string[] | string | null
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   hasSubSpecification?: boolean
//   parentId?: string | null
//   subSpecifications?: string[] | Specification[]
//   selectedUnits?: string[]
//   specificationGroupId?: string
//   linkedSubSpecs?: string[]
//   allowedUnits?: string[]
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   // Dialog state
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   const [isSubSpecDialogOpen, setIsSubSpecDialogOpen] = useState(false)
//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)

//   // Units and groups state
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1)
//   const itemsPerPage = 10 // Fixed at 10 items per page

//   // Add this useEffect to fetch available units
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`)
//         if (!response.ok) throw new Error("Failed to fetch units")

//         const data = await response.json()
//         const units = data.data || []
//         setAvailableUnits(units)
//       } catch (error) {
//         console.error("Error fetching units:", error)
//       }
//     }

//     fetchUnits()
//   }, [])

//   useEffect(() => {
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`)
//         if (!response.ok) throw new Error("Failed to fetch specification groups")

//         const data = await response.json()
//         console.log("Fetched Specification Groups:", data)
//         setSpecGroups(data.data || [])
//       } catch (error) {
//         console.error("Error fetching specification groups:", error)
//       }
//     }

//     fetchSpecificationGroups()
//   }, [])

//   // Wrap fetchSpecifications in useCallback to stabilize its reference
//   const fetchSpecifications = useCallback(async () => {
//     try {
//       setIsLoading(true)
//       const timestamp = new Date().getTime()
//       const response = await fetch(`${API_BASE_URL}/specifications?_t=${timestamp}`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const data = await response.json()
//       console.log("Fetched specifications:", data)

//       if (!Array.isArray(data) && !Array.isArray(data.data)) {
//         console.error("Unexpected API response format:", data)
//         throw new Error("Unexpected API response format")
//       }

//       const specificationsArray = Array.isArray(data) ? data : data.data

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
//         const hasDimension = spec.hasDimension || false
//         let selectedUnits: string[] = []

//         // Ensure unit selection is correctly parsed
//         if (Array.isArray(spec.units) && spec.units.length > 0) {
//           selectedUnits = spec.units
//         } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//           selectedUnits = [spec.unit]
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits:
//             selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
//         }
//       })

//       // Sort specifications: priorities 1-4 first (in ascending order), then others
//       const sortedSpecifications = specificationsWithHasDimension.sort(
//         (a: { priority: number }, b: { priority: number }) => {
//           const priorityA = a.priority || 0
//           const priorityB = b.priority || 0

//           // If both priorities are between 1-4, sort them in ascending order
//           if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//             return priorityA - priorityB
//           }
//           // If only A's priority is between 1-4, A comes first
//           else if (priorityA >= 1 && priorityA <= 4) {
//             return -1
//           }
//           // If only B's priority is between 1-4, B comes first
//           else if (priorityB >= 1 && priorityB <= 4) {
//             return 1
//           }
//           // For all other cases (like 0 or other values), sort by priority as usual
//           else {
//             return priorityA - priorityB
//           }
//         },
//       )

//       setSpecifications(sortedSpecifications)
//       console.log("Specifications set in state:", sortedSpecifications)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }, [availableUnits])

//   useEffect(() => {
//     fetchSpecifications()
//   }, [fetchSpecifications])

//   // Handler for edit button
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     setEditingSpecification(spec)
//     setIsEditDialogOpen(true)
//   }

//   // Handler for delete button
//   const handleDelete = async (id: string) => {
//     if (window.confirm("Are you sure you want to delete this specification?")) {
//       try {
//         console.log("Deleting specification with ID:", id)
//         const response = await fetch(`${API_BASE_URL}/specifications/${id}`, {
//           method: "DELETE",
//         })

//         if (!response.ok) {
//           const errorData = await response.json()
//           console.log("Error response from server:", errorData)
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }

//         console.log("Specification deleted successfully")
//         toast.success("Specification deleted successfully.")

//         // Fetch specifications again to ensure we have the latest data
//         await fetchSpecifications()
//       } catch (error) {
//         console.log("Error deleting specification:", error)
//         toast.error(`Failed to delete specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//       }
//     }
//   }

//   // Utility function to format type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Get unit display name
//   const getUnitDisplayName = (unit: string) => {
//     switch (unit) {
//       case "MM":
//         return "millimeters (MM)"
//       case "CM":
//         return "centimeters (CM)"
//       case "INCH":
//         return "inches (INCH)"
//       default:
//         return unit
//     }
//   }

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage
//   const currentItems = specifications.slice(indexOfFirstItem, indexOfLastItem)
//   const totalPages = Math.ceil(specifications.length / itemsPerPage)

//   const getPageNumbers = () => {
//     const pagesPerGroup = 4 // Number of pages to show in a group
//     const result = []

//     // When clicking on page 4, we want to show pages 4, 5, 6, 7
//     // So we need to make the current page the first page of its group
//     let startPage

//     // If current page is a multiple of pagesPerGroup, it should be the first page of the next group
//     if (currentPage % pagesPerGroup === 0) {
//       startPage = currentPage
//     } else {
//       // Otherwise, find the first page of the current group
//       startPage = Math.floor((currentPage - 1) / pagesPerGroup) * pagesPerGroup + 1
//     }

//     const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages)

//     // Add first page if we're not in the first group
//     if (startPage > 1) {
//       result.push(1)
//       // Add ellipsis if there's a gap
//       if (startPage > 2) {
//         result.push("ellipsis-start")
//       }
//     }

//     // Add pages for the current group
//     for (let i = startPage; i <= endPage; i++) {
//       result.push(i)
//     }

//     // Add ellipsis and last page if there are more groups after this one
//     if (endPage < totalPages) {
//       if (endPage < totalPages - 1) {
//         result.push("ellipsis-end")
//       }
//       if (endPage !== totalPages) {
//         result.push(totalPages)
//       }
//     }

//     return result
//   }

//   // Update the paginate function to ensure it updates the page correctly
//   const paginate = (pageNumber: number) => {
//     if (pageNumber > 0 && pageNumber <= totalPages) {
//       setCurrentPage(pageNumber)
//     }
//   }

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }

//   // Check if specifications are available
//   const hasSpecifications = specifications.length > 0

//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       {specifications.length === 0 && (
//         <div className="text-center py-10">
//           <p className="text-lg font-medium">No specifications found.</p>
//           <p className="text-sm text-muted-foreground">Click "New" to add your first specification.</p>
//         </div>
//       )}
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold ">Specifications</h1>
//         <Button
//           className="bg-primary text-white  -mr-[500px] ml-[180px]"
//           onClick={() => (window.location.href = "/admin/specification/group")}
//         >
//           services
//         </Button>

//         <Button className="-mr-[620px] -ml-28" onClick={() => setIsAddDialogOpen(true)}>
//           New
//         </Button>

//         <Button className="ml-2" onClick={() => setIsSubSpecDialogOpen(true)}>
//           Subspecification
//         </Button>
//       </div>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead>Priority</TableHead>
//             <TableHead>Name</TableHead>
//             <TableHead>Type</TableHead>
//             <TableHead>Services</TableHead>
//             <TableHead>Required</TableHead>
//             <TableHead>Active</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Sub Specs</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         {Array.isArray(currentItems) && currentItems.length > 0 ? (
//           <TableBody>
//             {currentItems.map((spec) => (
//               <TableRow key={spec.id}>
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>{spec.name}</TableCell>
//                 <TableCell>{formatSpecificationType(spec.type)}</TableCell>
//                 <TableCell>{spec.specificationGroupName} </TableCell>
//                 <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.allowedUnits && spec.allowedUnits.length > 0
//                         ? spec.allowedUnits.join(", ")
//                         : spec.selectedUnits && spec.selectedUnits.length > 0
//                           ? spec.selectedUnits.join(", ")
//                           : Array.isArray(spec.unit)
//                             ? spec.unit.join(", ")
//                             : spec.unit || (availableUnits.length > 0 ? availableUnits[0] : "")}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {spec.hasSubSpecification || (spec.subSpecifications && spec.subSpecifications.length > 0) ? (
//                     <div className="max-w-[200px] overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: "thin" }}>
//                       <span className="">
//                         {spec.subSpecifications && Array.isArray(spec.subSpecifications)
//                           ? spec.subSpecifications
//                               .map((subSpec) => {
//                                 if (typeof subSpec === "string") return subSpec
//                                 if (typeof subSpec === "object" && subSpec !== null) {
//                                   return subSpec.name
//                                 }
//                                 return ""
//                               })
//                               .filter((name) => name) // Filter out empty names
//                               .join(", ")
//                           : "Has sub specifications"}
//                       </span>
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {spec.type === "DROPDOWN" && (
//                     <div
//                       className={`${spec.suggestions.length > 2 ? "max-w-[200px] overflow-x-auto whitespace-nowrap" : ""}`}
//                       style={{ scrollbarWidth: "thin" }}
//                     >
//                       <span className="text-sm text-gray-600">{spec.suggestions.join(", ")}</span>
//                     </div>
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {spec.type === "DROPDOWN" && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   <div className="flex space-x-2">
//                     <Button variant="ghost" size="icon" onClick={() => handleEdit(spec)}>
//                       <Pencil className="h-4 w-4" />
//                       <span className="sr-only">Edit</span>
//                     </Button>
//                     <Button variant="ghost" size="icon" onClick={() => handleDelete(spec.id)}>
//                       <Trash2 className="h-4 w-4" />
//                       <span className="sr-only">Delete</span>
//                     </Button>
//                   </div>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         ) : (
//           <TableBody>
//             <TableRow>
//               <TableCell colSpan={11} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>

//       {/* Pagination info */}
//       {specifications.length > 0 && (
//         <div className="text-sm text-muted-foreground text-center mt-2 mb-1">
//           Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, specifications.length)} of {specifications.length}{" "}
//           specifications
//         </div>
//       )}

//       {/* Pagination */}
//       {specifications.length > 0 && (
//         <div className="flex items-center justify-center space-x-2 mt-4">
//           <Button
//             variant="outline"
//             size="sm"
//             onClick={() => paginate(currentPage - 1)}
//             disabled={currentPage === 1}
//             className="px-2"
//           >
//             <ChevronLeft className="h-4 w-4" />
//           </Button>

//           {getPageNumbers().map((number, index) =>
//             number === "ellipsis-start" || number === "ellipsis-end" ? (
//               <div key={`ellipsis-${index}`} className="px-3 py-1">
//                 <MoreHorizontal className="h-4 w-4 text-gray-400" />
//               </div>
//             ) : (
//               <Button
//                 key={number}
//                 variant={currentPage === number ? "default" : "outline"}
//                 size="sm"
//                 onClick={() => paginate(number as number)}
//                 className="px-3"
//               >
//                 {number}
//               </Button>
//             ),
//           )}

//           <Button
//             variant="outline"
//             size="sm"
//             onClick={() => paginate(currentPage + 1)}
//             disabled={currentPage === totalPages}
//             className="px-2"
//           >
//             <ChevronRight className="h-4 w-4" />
//           </Button>
//         </div>
//       )}

//       {/* Dialog Components */}
//       <NewSpecificationDialog
//         isOpen={isAddDialogOpen}
//         onOpenChange={setIsAddDialogOpen}
//         specGroups={specGroups}
//         availableUnits={availableUnits}
//         onAdd={fetchSpecifications}
//       />

//       <EditSpecificationDialog
//         isOpen={isEditDialogOpen}
//         onOpenChange={setIsEditDialogOpen}
//         specification={editingSpecification}
//         specGroups={specGroups}
//         availableUnits={availableUnits}
//         onUpdate={fetchSpecifications}
//       />

//       <SubSpecificationDialog
//         isOpen={isSubSpecDialogOpen}
//         onOpenChange={setIsSubSpecDialogOpen}
//         specGroups={specGroups}
//         availableUnits={availableUnits}
//         hasSpecifications={hasSpecifications}
//         onAdd={fetchSpecifications}
//         onOpenNewDialog={() => {
//           setIsAddDialogOpen(true)
//           setTimeout(() => setIsAddDialogOpen(true), 100)
//         }}
//       />
//     </div>
//   )
// }









"use client"

import { useState, useEffect, useCallback } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { ChevronLeft, ChevronRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react"

// Import the dialog components
import EditSpecificationDialog from "@/components/dialogs/edit-specification-dialog"
import TabsDialog from "@/components/dialogs/tabs-dialog"

// Define interfaces
interface Specification {
  specificationGroupName: any
  units: any
  id: string
  name: string
  slug: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN"
  isRequired: boolean
  isActive: boolean
  serviceId: string | null
  suggestions: string[]
  createdAt: string
  updatedAt: string
  isDeleted: boolean
  unit: string[] | string | null
  priority: number
  allowCustom: boolean
  hasDimension?: boolean
  hasSubSpecification?: boolean
  parentId?: string | null
  subSpecifications?: string[] | Specification[]
  selectedUnits?: string[]
  specificationGroupId?: string
  linkedSubSpecs?: string[]
  allowedUnits?: string[]
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function PCBSpecifications() {
  const [specifications, setSpecifications] = useState<Specification[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Dialog state
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isSubSpecDialogOpen, setIsSubSpecDialogOpen] = useState(false)
  const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)

  // Units and groups state
  const [availableUnits, setAvailableUnits] = useState<string[]>([])
  const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10 // Fixed at 10 items per page

  // Add this useEffect to fetch available units
  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/units`)
        if (!response.ok) throw new Error("Failed to fetch units")

        const data = await response.json()
        const units = data.data || []
        setAvailableUnits(units)
      } catch (error) {
        console.error("Error fetching units:", error)
      }
    }

    fetchUnits()
  }, [])

  useEffect(() => {
    const fetchSpecificationGroups = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/groups`)
        if (!response.ok) throw new Error("Failed to fetch specification groups")

        const data = await response.json()
        console.log("Fetched Specification Groups:", data)
        setSpecGroups(data.data || [])
      } catch (error) {
        console.error("Error fetching specification groups:", error)
      }
    }

    fetchSpecificationGroups()
  }, [])

  // Wrap fetchSpecifications in useCallback to stabilize its reference
  const fetchSpecifications = useCallback(async () => {
    try {
      setIsLoading(true)
      const timestamp = new Date().getTime()
      const response = await fetch(`${API_BASE_URL}/specifications?_t=${timestamp}`)
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      const data = await response.json()
      console.log("Fetched specifications:", data)

      if (!Array.isArray(data) && !Array.isArray(data.data)) {
        console.error("Unexpected API response format:", data)
        throw new Error("Unexpected API response format")
      }

      const specificationsArray = Array.isArray(data) ? data : data.data

      // Add hasDimension property and parse unit into selectedUnits array
      const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
        const hasDimension = spec.hasDimension || false
        let selectedUnits: string[] = []

        // Ensure unit selection is correctly parsed
        if (Array.isArray(spec.units) && spec.units.length > 0) {
          selectedUnits = spec.units
        } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
          selectedUnits = [spec.unit]
        }

        return {
          ...spec,
          hasDimension,
          selectedUnits:
            selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
        }
      })

      // Sort specifications: priorities 1-4 first (in ascending order), then others
      const sortedSpecifications = specificationsWithHasDimension.sort(
        (a: { priority: number }, b: { priority: number }) => {
          const priorityA = a.priority || 0
          const priorityB = b.priority || 0

          // If both priorities are between 1-4, sort them in ascending order
          if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
            return priorityA - priorityB
          }
          // If only A's priority is between 1-4, A comes first
          else if (priorityA >= 1 && priorityA <= 4) {
            return -1
          }
          // If only B's priority is between 1-4, B comes first
          else if (priorityB >= 1 && priorityB <= 4) {
            return 1
          }
          // For all other cases (like 0 or other values), sort by priority as usual
          else {
            return priorityA - priorityB
          }
        },
      )

      setSpecifications(sortedSpecifications)
      console.log("Specifications set in state:", sortedSpecifications)
    } catch (error) {
      console.error("Error fetching specifications:", error)
      setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsLoading(false)
    }
  }, [availableUnits])

  useEffect(() => {
    fetchSpecifications()
  }, [fetchSpecifications])

  // Handler for edit button
  const handleEdit = (spec: Specification) => {
    console.log("Editing specification:", spec)
    setEditingSpecification(spec)
    setIsEditDialogOpen(true)
  }

  // Handler for delete button
  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this specification?")) {
      try {
        console.log("Deleting specification with ID:", id)
        const response = await fetch(`${API_BASE_URL}/specifications/${id}`, {
          method: "DELETE",
        })

        if (!response.ok) {
          const errorData = await response.json()
          console.log("Error response from server:", errorData)
          throw new Error(`HTTP error! Status: ${response.status}`)
        }

        console.log("Specification deleted successfully")
        toast.success("Specification deleted successfully.")

        // Fetch specifications again to ensure we have the latest data
        await fetchSpecifications()
      } catch (error) {
        console.log("Error deleting specification:", error)
        toast.error(`Failed to delete specification: ${error instanceof Error ? error.message : "Unknown error"}`)
      }
    }
  }

  // Utility function to format type display
  const formatSpecificationType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  // Get unit display name
  const getUnitDisplayName = (unit: string) => {
    switch (unit) {
      case "MM":
        return "millimeters (MM)"
      case "CM":
        return "centimeters (CM)"
      case "INCH":
        return "inches (INCH)"
      default:
        return unit
    }
  }

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = specifications.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(specifications.length / itemsPerPage)

  const getPageNumbers = () => {
    const pagesPerGroup = 4 // Number of pages to show in a group
    const result = []

    // When clicking on page 4, we want to show pages 4, 5, 6, 7
    // So we need to make the current page the first page of its group
    let startPage

    // If current page is a multiple of pagesPerGroup, it should be the first page of the next group
    if (currentPage % pagesPerGroup === 0) {
      startPage = currentPage
    } else {
      // Otherwise, find the first page of the current group
      startPage = Math.floor((currentPage - 1) / pagesPerGroup) * pagesPerGroup + 1
    }

    const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages)

    // Add first page if we're not in the first group
    if (startPage > 1) {
      result.push(1)
      // Add ellipsis if there's a gap
      if (startPage > 2) {
        result.push("ellipsis-start")
      }
    }

    // Add pages for the current group
    for (let i = startPage; i <= endPage; i++) {
      result.push(i)
    }

    // Add ellipsis and last page if there are more groups after this one
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        result.push("ellipsis-end")
      }
      if (endPage !== totalPages) {
        result.push(totalPages)
      }
    }

    return result
  }

  // Update the paginate function to ensure it updates the page correctly
  const paginate = (pageNumber: number) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber)
    }
  }

  if (isLoading) {
    return <div>Loading specifications...</div>
  }

  if (error) {
    return <div className="text-red-500">{error}</div>
  }

  // Check if specifications are available
  const hasSpecifications = specifications.length > 0

  return (
    <div className="container mx-auto py-10 overflow-hidden">
      {specifications.length === 0 && (
        <div className="text-center py-10">
          <p className="text-lg font-medium">No specifications found.</p>
          <p className="text-sm text-muted-foreground">Click New to add your first specification.</p>
        </div>
      )}
      <div className="flex justify-between items-center mb-5">
        <h1 className="md:text-2xl text-lg font-bold">Specifications</h1>
        <div className="flex items-center gap-4">
          <Button
            className="bg-primary text-white"
            onClick={() => (window.location.href = "/admin/specification/group")}
          >
            Services
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)}>New</Button>
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Priority</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Services</TableHead>
            <TableHead>Required</TableHead>
            <TableHead>Active</TableHead>
            <TableHead>Unit</TableHead>
            <TableHead>Sub Specs</TableHead>
            <TableHead>Suggestions</TableHead>
            <TableHead>Custom Input</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        {Array.isArray(currentItems) && currentItems.length > 0 ? (
          <TableBody>
            {currentItems.map((spec) => (
              <TableRow key={spec.id}>
                <TableCell>{spec.priority}</TableCell>
                <TableCell>{spec.name}</TableCell>
                <TableCell>{formatSpecificationType(spec.type)}</TableCell>
                <TableCell>{spec.specificationGroupName} </TableCell>
                <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
                <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
                <TableCell>
                  {spec.hasDimension ? (
                    <div>
                      {spec.allowedUnits && spec.allowedUnits.length > 0
                        ? spec.allowedUnits.join(", ")
                        : spec.selectedUnits && spec.selectedUnits.length > 0
                          ? spec.selectedUnits.join(", ")
                          : Array.isArray(spec.unit)
                            ? spec.unit.join(", ")
                            : spec.unit || (availableUnits.length > 0 ? availableUnits[0] : "")}
                    </div>
                  ) : (
                    "No"
                  )}
                </TableCell>
                <TableCell>
                  {spec.hasSubSpecification || (spec.subSpecifications && spec.subSpecifications.length > 0) ? (
                    <div className="max-w-[200px] overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: "thin" }}>
                      <span className="">
                        {spec.subSpecifications && Array.isArray(spec.subSpecifications)
                          ? spec.subSpecifications
                              .map((subSpec) => {
                                if (typeof subSpec === "string") return subSpec
                                if (typeof subSpec === "object" && subSpec !== null) {
                                  return subSpec.name
                                }
                                return ""
                              })
                              .filter((name) => name) // Filter out empty names
                              .join(", ")
                          : "Has sub specifications"}
                      </span>
                    </div>
                  ) : (
                    "No"
                  )}
                </TableCell>
                <TableCell>
                  {spec.type === "DROPDOWN" && (
                    <div
                      className={`${spec.suggestions.length > 2 ? "max-w-[200px] overflow-x-auto whitespace-nowrap" : ""}`}
                      style={{ scrollbarWidth: "thin" }}
                    >
                      <span className="text-sm text-gray-600">{spec.suggestions.join(", ")}</span>
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  {spec.type === "DROPDOWN" && (
                    <p className="text-sm">
                      {spec.allowCustom ? (
                        <span className="text-green-600 font-medium">Allowed</span>
                      ) : (
                        <span className="text-red-600 font-medium">Not allowed</span>
                      )}
                    </p>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(spec)}>
                      <Pencil className="h-4 w-4" />
                      <span className="sr-only">Edit</span>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(spec.id)}>
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Delete</span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        ) : (
          <TableBody>
            <TableRow>
              <TableCell colSpan={11} className="text-center">
                No specifications found.
              </TableCell>
            </TableRow>
          </TableBody>
        )}
      </Table>

      {/* Pagination info */}
      {specifications.length > 0 && (
        <div className="text-sm text-muted-foreground text-center mt-2 mb-1">
          Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, specifications.length)} of {specifications.length}{" "}
          specifications
        </div>
      )}

      {/* Pagination */}
      {specifications.length > 0 && (
        <div className="flex items-center justify-center space-x-2 mt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-2"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {getPageNumbers().map((number, index) =>
            number === "ellipsis-start" || number === "ellipsis-end" ? (
              <div key={`ellipsis-${index}`} className="px-3 py-1">
                <MoreHorizontal className="h-4 w-4 text-gray-400" />
              </div>
            ) : (
              <Button
                key={number}
                variant={currentPage === number ? "default" : "outline"}
                size="sm"
                onClick={() => paginate(number as number)}
                className="px-3"
              >
                {number}
              </Button>
            ),
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={() => paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-2"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Dialog Components */}
      <TabsDialog
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        specGroups={specGroups}
        availableUnits={availableUnits}
        hasSpecifications={hasSpecifications}
        onAdd={fetchSpecifications}
      />

      <EditSpecificationDialog
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        specification={editingSpecification}
        specGroups={specGroups}
        availableUnits={availableUnits}
        onUpdate={fetchSpecifications}
      />
    </div>
  )
}

