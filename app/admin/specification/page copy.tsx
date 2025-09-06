


// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { useToast } from "@/app/hooks/use-toast"
// import { ChevronLeft, ChevronRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
// import { useRouter } from "next/navigation"

// // Import the dialog components from the correct paths
// import EditSpecificationDialog from "@/components/dialogs/edit-specification-dialog"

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
//   level?: number // Add level for tree indentation
//   children?: Specification[] // Add children for tree structure
//   options?: Array<{ name: string; type: "TEXT" | "CHECKBOX" | "DROPDOWN"; required: boolean }>
//   defaultUnit?: string
// }

// // You can use an environment variable for the API base URL
// // Add NEXT_PUBLIC_API_BASE_URL to your environment variables
// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   console.log("[PCBSpecifications] Component rendering")
//   const { toast } = useToast()
//   const router = useRouter()

//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   // Dialog state
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)

//   // Units and groups state
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1)
//   const itemsPerPage = 10 // Fixed at 10 items per page

//   // Add this useEffect to fetch available units
//   useEffect(() => {
//     console.log("[PCBSpecifications] Fetching available units")
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`)
//         if (!response.ok) throw new Error("Failed to fetch units")

//         const data = await response.json()
//         const units = data.data || []
//         console.log("[PCBSpecifications] Fetched units:", units)
//         setAvailableUnits(units)
//       } catch (error) {
//         console.error("[PCBSpecifications] Error fetching units:", error)
//       }
//     }

//     fetchUnits()
//   }, [])

//   useEffect(() => {
//     console.log("[PCBSpecifications] Fetching specification groups")
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`)
//         if (!response.ok) throw new Error("Failed to fetch specification groups")

//         const data = await response.json()
//         console.log("[PCBSpecifications] Fetched Specification Groups:", data)
//         setSpecGroups(data.data || [])
//       } catch (error) {
//         console.error("[PCBSpecifications] Error fetching specification groups:", error)
//       }
//     }

//     fetchSpecificationGroups()
//   }, [])

//   // Update the fetchSpecifications function to sort specifications by updatedAt/createdAt
//   const fetchSpecifications = useCallback(async () => {
//     console.log("[PCBSpecifications] Fetching specifications")
//     try {
//       setIsLoading(true)
//       const timestamp = new Date().getTime()
//       const response = await fetch(`${API_BASE_URL}/specifications?_t=${timestamp}`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const data = await response.json()
//       console.log("[PCBSpecifications] Fetched specifications:", data)

//       // Check if data is empty
//       if (
//         !data ||
//         (Array.isArray(data) && data.length === 0) ||
//         (data.data && Array.isArray(data.data) && data.data.length === 0)
//       ) {
//         console.log("[PCBSpecifications] No specifications found in API response")
//         setSpecifications([])
//         return
//       }

//       // Handle different response formats
//       if (!Array.isArray(data) && !Array.isArray(data.data)) {
//         console.error("[PCBSpecifications] Unexpected API response format:", data)
//         throw new Error("Unexpected API response format")
//       }

//       const specificationsArray = Array.isArray(data) ? data : data.data

//       // Process the specifications to create a flattened list with proper level information
//       const processedSpecs = processSpecificationsHierarchy(specificationsArray)

//       // Sort specifications by priority in ascending order (lowest priority number first)
//       // Put specifications with priority > 0 first, then those with priority = 0
//       const sortedSpecs = processedSpecs.sort((a, b) => {
//         // If both have priority 0 or both have priority > 0, sort normally
//         if ((a.priority === 0 && b.priority === 0) || (a.priority > 0 && b.priority > 0)) {
//           return a.priority - b.priority
//         }
//         // If a has priority 0 but b doesn't, b comes first
//         if (a.priority === 0 && b.priority > 0) {
//           return 1
//         }
//         // If b has priority 0 but a doesn't, a comes first
//         if (a.priority > 0 && b.priority === 0) {
//           return -1
//         }
//         return 0
//       })

//       console.log("[PCBSpecifications] Processed and sorted specifications:", sortedSpecs)
//       setSpecifications(sortedSpecs)
//     } catch (error) {
//       console.error("[PCBSpecifications] Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }, [])

//   // Add a new function to process the specifications hierarchy
//   const processSpecificationsHierarchy = (specs: Specification[]): Specification[] => {
//     const result: Specification[] = []

//     // Process each top-level specification
//     specs.forEach((spec) => {
//       // Add the top-level specification
//       result.push(spec)

//       // Process subspecifications if they exist
//       if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
//         processSubSpecifications(spec.subSpecifications, result)
//       }
//     })

//     return result
//   }

//   // Add a helper function to recursively process subspecifications
//   const processSubSpecifications = (subSpecs: any[], result: Specification[]) => {
//     subSpecs.forEach((subSpec) => {
//       // Add the subspecification
//       result.push(subSpec)

//       // Process nested subspecifications if they exist
//       if (
//         subSpec.subSpecifications &&
//         Array.isArray(subSpec.subSpecifications) &&
//         subSpec.subSpecifications.length > 0
//       ) {
//         processSubSpecifications(subSpec.subSpecifications, result)
//       }
//     })
//   }

//   useEffect(() => {
//     fetchSpecifications()
//   }, [fetchSpecifications])

//   // Add event listener to handle opening the new specification dialog from the edit dialog
//   useEffect(() => {
//     console.log("[PCBSpecifications] Setting up event listeners")
//     const handleOpenNewSpecDialog = (event: CustomEvent) => {
//       console.log("[PCBSpecifications] openNewSpecDialog event received:", event.detail)
//       // Close the edit dialog if it's open
//       setIsEditDialogOpen(false)

//       // Open the new dialog
//       //setIsAddDialogOpen(true)
//     }

//     // Add event listener
//     document.addEventListener("openNewSpecDialog", handleOpenNewSpecDialog as EventListener)

//     // Clean up
//     return () => {
//       document.removeEventListener("openNewSpecDialog", handleOpenNewSpecDialog as EventListener)
//     }
//   }, [])

//   // Handler for edit button
//   const handleEdit = (spec: Specification) => {
//     console.log("[PCBSpecifications] Editing specification:", spec)
//     setEditingSpecification(spec)
//     setIsEditDialogOpen(true)
//   }

//   // Handler for delete button - UPDATED with improved error handling
//   const handleDelete = async (id: string) => {
//     if (window.confirm("Are you sure you want to delete this specification?")) {
//       console.log("[PCBSpecifications] Deleting specification with ID:", id)
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/${id}`, {
//           method: "DELETE",
//         })

//         // Get the response data even for error cases
//         let responseData
//         try {
//           responseData = await response.json()
//           console.log("[PCBSpecifications] Response from server:", responseData)
//         } catch (e) {
//           console.error("[PCBSpecifications] Error parsing response:", e)
//           responseData = { error: { message: "Unknown error" } }
//         }

//         if (!response.ok) {
//           // Check for Prisma foreign key constraint violation (P2003)
//           if (
//             responseData?.error?.code === "P2003" ||
//             responseData?.error?.message?.includes("P2003") ||
//             responseData?.error?.message?.includes("Foreign key constraint violated") ||
//             responseData?.error?.message?.includes("RfqSpecification_specificationId_fkey")
//           ) {
//             toast({
//               title: "Cannot Delete Specification",
//               description:
//                 "This specification is being used in one or more RFQs. Please deactivate it instead of deleting it.",
//               variant: "destructive",
//             })
//             return
//           }

//           // Handle other errors
//           throw new Error(responseData?.error?.message || `HTTP error! Status: ${response.status}`)
//         }

//         console.log("[PCBSpecifications] Specification deleted successfully")
//         toast({
//           title: "Success",
//           description: "Specification deleted successfully.",
//         })

//         // Fetch specifications again to ensure we have the latest data
//         await fetchSpecifications()
//       } catch (error) {
//         console.error("[PCBSpecifications] Error deleting specification:", error)

//         // Check if the error message contains the foreign key constraint information
//         const errorMessage = error instanceof Error ? error.message : "Unknown error"
//         if (
//           errorMessage.includes("P2003") ||
//           errorMessage.includes("Foreign key constraint violated") ||
//           errorMessage.includes("RfqSpecification_specificationId_fkey")
//         ) {
//           toast({
//             title: "Cannot Delete Specification",
//             description:
//               "This specification is being used in one or more RFQs. Please deactivate it instead of deleting it.",
//             variant: "destructive",
//           })
//         } else {
//           toast({
//             title: "Error",
//             description: `Failed to delete specification: ${errorMessage}`,
//             variant: "destructive",
//           })
//         }
//       }
//     }
//   }

//   // Utility function to format type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Get unit symbol only
//   const getUnitSymbol = (unit: string) => {
//     return unit || ""
//   }

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage
//   const currentItems = specifications.slice(indexOfFirstItem, indexOfLastItem)
//   const totalPages = Math.ceil(specifications.length / itemsPerPage)

//   const getPageNumbers = () => {
//     console.log("[PCBSpecifications] Calculating page numbers. Current page:", currentPage, "Total pages:", totalPages)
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

//     console.log("[PCBSpecifications] Page numbers:", result)
//     return result
//   }

//   // Update the paginate function to ensure it updates the page correctly
//   const paginate = (pageNumber: number) => {
//     console.log("[PCBSpecifications] Paginating to page:", pageNumber)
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

//   // Update the onUpdate handler in the EditSpecificationDialog to ensure proper refresh
//   const handleEditDialogClose = (updated: boolean) => {
//     console.log("[PCBSpecifications] Edit dialog closed, updated:", updated)
//     setIsEditDialogOpen(false)
//     if (updated) {
//       // Add a small delay to ensure the server has processed the update
//       setTimeout(() => {
//         fetchSpecifications()
//       }, 500)
//     }
//   }

//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       {specifications.length === 0 && (
//         <div className="text-center py-10">
//           <p className="text-lg font-medium">No specifications found.</p>
//           <p className="text-sm text-muted-foreground">
//             Click <strong>New Specification</strong> to add your first specification.
//           </p>
//         </div>
//       )}
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold">Specifications</h1>
//         <div className="flex items-center gap-4">
//           <Button
//             className="bg-primary text-white"
//             onClick={() => {
//               console.log("[PCBSpecifications] Navigating to services page")
//               window.location.href = "/admin/specification/group"
//             }}
//           >
//             Services
//           </Button>
//           <Button
//             onClick={() => {
//               console.log("[PCBSpecifications] Navigating to add specification page")
//               router.push("/admin/specification/add")
//             }}
//             className="flex items-center"
//           >
//             New
//           </Button>
//         </div>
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
//                 <TableCell>
//                   <div className="flex items-center">
//                     <span className="flex items-center">
//                       {spec.name}
//                       {spec.parentId && <span className="ml-2 text-xs text-gray-500">(Subspecification)</span>}
//                     </span>
//                   </div>
//                 </TableCell>
//                 <TableCell>{formatSpecificationType(spec.type)}</TableCell>
//                 <TableCell>{spec.specificationGroupName} </TableCell>
//                 <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div className="text-sm">
//                       {spec.allowedUnits && spec.allowedUnits.length > 0 ? (
//                         <div>
//                           {spec.allowedUnits.map((unit, index) => (
//                             <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
//                               {getUnitSymbol(unit)}
//                               {index < spec.allowedUnits.length - 1 ? ", " : ""}
//                             </span>
//                           ))}
//                         </div>
//                       ) : spec.selectedUnits && spec.selectedUnits.length > 0 ? (
//                         <div>
//                           {spec.selectedUnits.map((unit, index) => (
//                             <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
//                               {getUnitSymbol(unit)}
//                               {index < spec.selectedUnits.length - 1 ? ", " : ""}
//                             </span>
//                           ))}
//                         </div>
//                       ) : Array.isArray(spec.unit) ? (
//                         <div>
//                           {spec.unit.map((unit, index) => (
//                             <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
//                               {getUnitSymbol(unit)}
//                               {index < spec.unit.length - 1 ? ", " : ""}
//                             </span>
//                           ))}
//                         </div>
//                       ) : spec.unit ? (
//                         <div>{getUnitSymbol(spec.unit)}</div>
//                       ) : (
//                         <div>{availableUnits.length > 0 ? getUnitSymbol(availableUnits[0]) : "None"}</div>
//                       )}
//                     </div>
//                   ) : (
//                     <span className="text-gray-500">N/A</span>
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {spec.hasSubSpecification ||
//                   (spec.children && spec.children.length > 0) ||
//                   (spec.subSpecifications && spec.subSpecifications.length > 0) ? (
//                     <div className="max-w-[200px] overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: "thin" }}>
//                       <span className="">
//                         {spec.children && spec.children.length > 0
//                           ? spec.children.map((child) => child.name).join(", ")
//                           : spec.subSpecifications && Array.isArray(spec.subSpecifications)
//                             ? spec.subSpecifications
//                                 .map((subSpec) => {
//                                   if (typeof subSpec === "string") return subSpec
//                                   if (typeof subSpec === "object" && subSpec !== null) {
//                                     const subSpecName = subSpec.name
//                                     const subSpecUnits =
//                                       subSpec.allowedUnits && subSpec.allowedUnits.length > 0
//                                         ? ` (${subSpec.allowedUnits.join(", ")})`
//                                         : ""
//                                     return subSpecName + subSpecUnits
//                                   }
//                                   return ""
//                                 })
//                                 .filter((name) => name) // Filter out empty names
//                                 .join(", ")
//                             : "Has sub specifications"}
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
//             onClick={() => {
//               console.log("[PCBSpecifications] Going to previous page")
//               paginate(currentPage - 1)
//             }}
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
//                 onClick={() => {
//                   console.log("[PCBSpecifications] Going to page:", number)
//                   paginate(number as number)
//                 }}
//                 className="px-3"
//               >
//                 {number}
//               </Button>
//             ),
//           )}

//           <Button
//             variant="outline"
//             size="sm"
//             onClick={() => {
//               console.log("[PCBSpecifications] Going to next page")
//               paginate(currentPage + 1)
//             }}
//             disabled={currentPage === totalPages}
//             className="px-2"
//           >
//             <ChevronRight className="h-4 w-4" />
//           </Button>
//         </div>
//       )}

//       {/* Dialog Components */}
//       <EditSpecificationDialog
//         isOpen={isEditDialogOpen}
//         onOpenChange={(open) => {
//           console.log("[PCBSpecifications] Edit dialog open state changed:", open)
//           if (!open) handleEditDialogClose(false)
//         }}
//         specification={editingSpecification}
//         specGroups={specGroups}
//         availableUnits={availableUnits}
//         onUpdate={() => handleEditDialogClose(true)}
//       />
//     </div>
//   )
// }




















// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { useToast } from "@/app/hooks/use-toast"
// import { ChevronLeft, ChevronRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
// import { useRouter } from "next/navigation"
// import {
//   DndContext,
//   closestCenter,
//   KeyboardSensor,
//   PointerSensor,
//   useSensor,
//   useSensors,
//   type DragEndEvent,
// } from "@dnd-kit/core"
// import {
//   arrayMove,
//   SortableContext,
//   sortableKeyboardCoordinates,
//   useSortable,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable"
// import { CSS } from "@dnd-kit/utilities"

// // Import the dialog components from the correct paths
// import EditSpecificationDialog from "@/components/dialogs/edit-specification-dialog"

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
//   level?: number // Add level for tree indentation
//   children?: Specification[] // Add children for tree structure
//   options?: Array<{ name: string; type: "TEXT" | "CHECKBOX" | "DROPDOWN"; required: boolean }>
//   defaultUnit?: string
// }

// // Sortable table row component
// function SortableTableRow({
//   specification,
//   onEdit,
//   onDelete,
//   formatSpecificationType,
//   getUnitSymbol,
//   availableUnits,
// }: {
//   specification: Specification
//   onEdit: () => void
//   onDelete: () => void
//   formatSpecificationType: (type: string) => string
//   getUnitSymbol: (unit: string) => string
//   availableUnits: string[]
// }) {
//   const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
//     id: specification.id,
//   })

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     opacity: isDragging ? 0.5 : 1,
//     zIndex: isDragging ? 1000 : 1,
//     position: isDragging ? "relative" : "static",
//     backgroundColor: isDragging ? "#f3f4f6" : "transparent",
//   }

//   return (
//     <TableRow
//       ref={setNodeRef}
//       style={style}
//       {...attributes}
//       {...listeners}
//       className={`cursor-grab active:cursor-grabbing ${isDragging ? "border border-primary shadow-md" : ""}`}
//     >
//       <TableCell>{specification.priority}</TableCell>
//       <TableCell>
//         <div className="flex items-center">
//           <span className="flex items-center">
//             {specification.name}
//             {specification.parentId && <span className="ml-2 text-xs text-gray-500">(Subspecification)</span>}
//           </span>
//         </div>
//       </TableCell>
//       <TableCell>{formatSpecificationType(specification.type)}</TableCell>
//       <TableCell>{specification.specificationGroupName} </TableCell>
//       <TableCell>{specification.isRequired ? "Yes" : "No"}</TableCell>
//       <TableCell>{specification.isActive ? "Yes" : "No"}</TableCell>
//       <TableCell>
//         {specification.hasDimension ? (
//           <div className="text-sm">
//             {specification.allowedUnits && specification.allowedUnits.length > 0 ? (
//               <div>
//                 {specification.allowedUnits.map((unit, index) => (
//                   <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
//                     {getUnitSymbol(unit)}
//                     {index < specification.allowedUnits.length - 1 ? ", " : ""}
//                   </span>
//                 ))}
//               </div>
//             ) : specification.selectedUnits && specification.selectedUnits.length > 0 ? (
//               <div>
//                 {specification.selectedUnits.map((unit, index) => (
//                   <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
//                     {getUnitSymbol(unit)}
//                     {index < specification.selectedUnits.length - 1 ? ", " : ""}
//                   </span>
//                 ))}
//               </div>
//             ) : Array.isArray(specification.unit) ? (
//               <div>
//                 {specification.unit.map((unit, index) => (
//                   <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
//                     {getUnitSymbol(unit)}
//                     {index < specification.unit.length - 1 ? ", " : ""}
//                   </span>
//                 ))}
//               </div>
//             ) : specification.unit ? (
//               <div>{getUnitSymbol(specification.unit)}</div>
//             ) : (
//               <div>{availableUnits.length > 0 ? getUnitSymbol(availableUnits[0]) : "None"}</div>
//             )}
//           </div>
//         ) : (
//           <span className="text-gray-500">N/A</span>
//         )}
//       </TableCell>
//       <TableCell>
//         {specification.hasSubSpecification ||
//         (specification.children && specification.children.length > 0) ||
//         (specification.subSpecifications && specification.subSpecifications.length > 0) ? (
//           <div className="max-w-[200px] overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: "thin" }}>
//             <span className="">
//               {specification.children && specification.children.length > 0
//                 ? specification.children.map((child) => child.name).join(", ")
//                 : specification.subSpecifications && Array.isArray(specification.subSpecifications)
//                   ? specification.subSpecifications
//                       .map((subSpec) => {
//                         if (typeof subSpec === "string") return subSpec
//                         if (typeof subSpec === "object" && subSpec !== null) {
//                           const subSpecName = subSpec.name
//                           const subSpecUnits =
//                             subSpec.allowedUnits && subSpec.allowedUnits.length > 0
//                               ? ` (${subSpec.allowedUnits.join(", ")})`
//                               : ""
//                           return subSpecName + subSpecUnits
//                         }
//                         return ""
//                       })
//                       .filter((name) => name) // Filter out empty names
//                       .join(", ")
//                   : "Has sub specifications"}
//             </span>
//           </div>
//         ) : (
//           "No"
//         )}
//       </TableCell>

//       <TableCell>
//         {specification.type === "DROPDOWN" && (
//           <div
//             className={`${specification.suggestions.length > 2 ? "max-w-[200px] overflow-x-auto whitespace-nowrap" : ""}`}
//             style={{ scrollbarWidth: "thin" }}
//           >
//             <span className="text-sm text-gray-600">{specification.suggestions.join(", ")}</span>
//           </div>
//         )}
//       </TableCell>
//       <TableCell>
//         {specification.type === "DROPDOWN" && (
//           <p className="text-sm">
//             {specification.allowCustom ? (
//               <span className="text-green-600 font-medium">Allowed</span>
//             ) : (
//               <span className="text-red-600 font-medium">Not allowed</span>
//             )}
//           </p>
//         )}
//       </TableCell>
//       <TableCell>
//         <div className="flex space-x-2">
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={(e) => {
//               e.stopPropagation()
//               onEdit()
//             }}
//           >
//             <Pencil className="h-4 w-4" />
//             <span className="sr-only">Edit</span>
//           </Button>
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={(e) => {
//               e.stopPropagation()
//               onDelete()
//             }}
//           >
//             <Trash2 className="h-4 w-4" />
//             <span className="sr-only">Delete</span>
//           </Button>
//         </div>
//       </TableCell>
//     </TableRow>
//   )
// }

// // You can use an environment variable for the API base URL
// // Add NEXT_PUBLIC_API_BASE_URL to your environment variables
// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   console.log("[PCBSpecifications] Component rendering")
//   const { toast } = useToast()
//   const router = useRouter()

//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isUpdatingPriorities, setIsUpdatingPriorities] = useState(false)

//   // Dialog state
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)

//   // Units and groups state
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1)
//   const itemsPerPage = 10 // Fixed at 10 items per page

//   // Set up sensors for drag and drop
//   const sensors = useSensors(
//     useSensor(PointerSensor, {
//       activationConstraint: {
//         distance: 5, // 5px movement required before drag starts
//       },
//     }),
//     useSensor(KeyboardSensor, {
//       coordinateGetter: sortableKeyboardCoordinates,
//     }),
//   )

//   // Add this useEffect to fetch available units
//   useEffect(() => {
//     console.log("[PCBSpecifications] Fetching available units")
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`)
//         if (!response.ok) throw new Error("Failed to fetch units")

//         const data = await response.json()
//         const units = data.data || []
//         console.log("[PCBSpecifications] Fetched units:", units)
//         setAvailableUnits(units)
//       } catch (error) {
//         console.error("[PCBSpecifications] Error fetching units:", error)
//       }
//     }

//     fetchUnits()
//   }, [])

//   useEffect(() => {
//     console.log("[PCBSpecifications] Fetching specification groups")
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`)
//         if (!response.ok) throw new Error("Failed to fetch specification groups")

//         const data = await response.json()
//         console.log("[PCBSpecifications] Fetched Specification Groups:", data)
//         setSpecGroups(data.data || [])
//       } catch (error) {
//         console.error("[PCBSpecifications] Error fetching specification groups:", error)
//       }
//     }

//     fetchSpecificationGroups()
//   }, [])

//   // Update the fetchSpecifications function to sort specifications by updatedAt/createdAt
//   const fetchSpecifications = useCallback(async () => {
//     console.log("[PCBSpecifications] Fetching specifications")
//     try {
//       setIsLoading(true)
//       const timestamp = new Date().getTime()
//       const response = await fetch(`${API_BASE_URL}/specifications?_t=${timestamp}`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const data = await response.json()
//       console.log("[PCBSpecifications] Fetched specifications:", data)

//       // Check if data is empty
//       if (
//         !data ||
//         (Array.isArray(data) && data.length === 0) ||
//         (data.data && Array.isArray(data.data) && data.data.length === 0)
//       ) {
//         console.log("[PCBSpecifications] No specifications found in API response")
//         setSpecifications([])
//         return
//       }

//       // Handle different response formats
//       if (!Array.isArray(data) && !Array.isArray(data.data)) {
//         console.error("[PCBSpecifications] Unexpected API response format:", data)
//         throw new Error("Unexpected API response format")
//       }

//       const specificationsArray = Array.isArray(data) ? data : data.data

//       // Process the specifications to create a flattened list with proper level information
//       const processedSpecs = processSpecificationsHierarchy(specificationsArray)

//       // Sort specifications by priority in ascending order (lowest priority number first)
//       // Put specifications with priority > 0 first, then those with priority = 0
//       const sortedSpecs = processedSpecs.sort((a, b) => {
//         // If both have priority 0 or both have priority > 0, sort normally
//         if ((a.priority === 0 && b.priority === 0) || (a.priority > 0 && b.priority > 0)) {
//           return a.priority - b.priority
//         }
//         // If a has priority 0 but b doesn't, b comes first
//         if (a.priority === 0 && b.priority > 0) {
//           return 1
//         }
//         // If b has priority 0 but a doesn't, a comes first
//         if (a.priority > 0 && b.priority === 0) {
//           return -1
//         }
//         return 0
//       })

//       console.log("[PCBSpecifications] Processed and sorted specifications:", sortedSpecs)
//       setSpecifications(sortedSpecs)
//     } catch (error) {
//       console.error("[PCBSpecifications] Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }, [])

//   // Add a new function to process the specifications hierarchy
//   const processSpecificationsHierarchy = (specs: Specification[]): Specification[] => {
//     const result: Specification[] = []

//     // Process each top-level specification
//     specs.forEach((spec) => {
//       // Add the top-level specification
//       result.push(spec)

//       // Process subspecifications if they exist
//       if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
//         processSubSpecifications(spec.subSpecifications, result)
//       }
//     })

//     return result
//   }

//   // Add a helper function to recursively process subspecifications
//   const processSubSpecifications = (subSpecs: any[], result: Specification[]) => {
//     subSpecs.forEach((subSpec) => {
//       // Add the subspecification
//       result.push(subSpec)

//       // Process nested subspecifications if they exist
//       if (
//         subSpec.subSpecifications &&
//         Array.isArray(subSpec.subSpecifications) &&
//         subSpec.subSpecifications.length > 0
//       ) {
//         processSubSpecifications(subSpec.subSpecifications, result)
//       }
//     })
//   }

//   useEffect(() => {
//     fetchSpecifications()
//   }, [fetchSpecifications])

//   // Add event listener to handle opening the new specification dialog from the edit dialog
//   useEffect(() => {
//     console.log("[PCBSpecifications] Setting up event listeners")
//     const handleOpenNewSpecDialog = (event: CustomEvent) => {
//       console.log("[PCBSpecifications] openNewSpecDialog event received:", event.detail)
//       // Close the edit dialog if it's open
//       setIsEditDialogOpen(false)

//       // Open the new dialog
//       //setIsAddDialogOpen(true)
//     }

//     // Add event listener
//     document.addEventListener("openNewSpecDialog", handleOpenNewSpecDialog as EventListener)

//     // Clean up
//     return () => {
//       document.removeEventListener("openNewSpecDialog", handleOpenNewSpecDialog as EventListener)
//     }
//   }, [])

//   // Handler for drag end to update priorities
//   const handleDragEnd = async (event: DragEndEvent) => {
//     const { active, over } = event

//     if (over && active.id !== over.id) {
//       setIsUpdatingPriorities(true)

//       // Find the dragged item and the target item
//       const activeSpec = specifications.find((spec) => spec.id === active.id)
//       const overSpec = specifications.find((spec) => spec.id === over.id)

//       if (!activeSpec || !overSpec) {
//         setIsUpdatingPriorities(false)
//         return
//       }

//       // Create a new array with the updated order
//       const oldIndex = specifications.findIndex((spec) => spec.id === active.id)
//       const newIndex = specifications.findIndex((spec) => spec.id === over.id)

//       const newSpecifications = arrayMove(specifications, oldIndex, newIndex)

//       // Update the UI immediately for better user experience
//       setSpecifications(newSpecifications)

//       try {
//         // Update priorities based on new positions
//         const updatedPriorities = newSpecifications.map((spec, index) => ({
//           id: spec.id,
//           priority: index + 1, // Start from 1 for better readability
//         }))

//         // Update priorities in the backend
//         const updatePromises = updatedPriorities.map((item) =>
//           fetch(`${API_BASE_URL}/specifications/${item.id}`, {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({ priority: item.priority }),
//           }),
//         )

//         await Promise.all(updatePromises)

//         toast({
//           title: "Success",
//           description: "Specification priorities updated successfully.",
//         })

//         // Refresh the specifications to get the updated priorities
//         await fetchSpecifications()
//       } catch (error) {
//         console.error("[PCBSpecifications] Error updating priorities:", error)
//         toast({
//           title: "Error",
//           description: `Failed to update priorities: ${error instanceof Error ? error.message : "Unknown error"}`,
//           variant: "destructive",
//         })

//         // Revert to original order if there was an error
//         await fetchSpecifications()
//       } finally {
//         setIsUpdatingPriorities(false)
//       }
//     }
//   }

//   // Handler for edit button
//   const handleEdit = (spec: Specification) => {
//     console.log("[PCBSpecifications] Editing specification:", spec)
//     setEditingSpecification(spec)
//     setIsEditDialogOpen(true)
//   }

//   // Handler for delete button - UPDATED with improved error handling
//   const handleDelete = async (id: string) => {
//     if (window.confirm("Are you sure you want to delete this specification?")) {
//       console.log("[PCBSpecifications] Deleting specification with ID:", id)
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/${id}`, {
//           method: "DELETE",
//         })

//         // Get the response data even for error cases
//         let responseData
//         try {
//           responseData = await response.json()
//           console.log("[PCBSpecifications] Response from server:", responseData)
//         } catch (e) {
//           console.error("[PCBSpecifications] Error parsing response:", e)
//           responseData = { error: { message: "Unknown error" } }
//         }

//         if (!response.ok) {
//           // Check for Prisma foreign key constraint violation (P2003)
//           if (
//             responseData?.error?.code === "P2003" ||
//             responseData?.error?.message?.includes("P2003") ||
//             responseData?.error?.message?.includes("Foreign key constraint violated") ||
//             responseData?.error?.message?.includes("RfqSpecification_specificationId_fkey")
//           ) {
//             toast({
//               title: "Cannot Delete Specification",
//               description:
//                 "This specification is being used in one or more RFQs. Please deactivate it instead of deleting it.",
//               variant: "destructive",
//             })
//             return
//           }

//           // Handle other errors
//           throw new Error(responseData?.error?.message || `HTTP error! Status: ${response.status}`)
//         }

//         console.log("[PCBSpecifications] Specification deleted successfully")
//         toast({
//           title: "Success",
//           description: "Specification deleted successfully.",
//         })

//         // Fetch specifications again to ensure we have the latest data
//         await fetchSpecifications()
//       } catch (error) {
//         console.error("[PCBSpecifications] Error deleting specification:", error)

//         // Check if the error message contains the foreign key constraint information
//         const errorMessage = error instanceof Error ? error.message : "Unknown error"
//         if (
//           errorMessage.includes("P2003") ||
//           errorMessage.includes("Foreign key constraint violated") ||
//           errorMessage.includes("RfqSpecification_specificationId_fkey")
//         ) {
//           toast({
//             title: "Cannot Delete Specification",
//             description:
//               "This specification is being used in one or more RFQs. Please deactivate it instead of deleting it.",
//             variant: "destructive",
//           })
//         } else {
//           toast({
//             title: "Error",
//             description: `Failed to delete specification: ${errorMessage}`,
//             variant: "destructive",
//           })
//         }
//       }
//     }
//   }

//   // Utility function to format type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Get unit symbol only
//   const getUnitSymbol = (unit: string) => {
//     return unit || ""
//   }

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage
//   const currentItems = specifications.slice(indexOfFirstItem, indexOfLastItem)
//   const totalPages = Math.ceil(specifications.length / itemsPerPage)

//   const getPageNumbers = () => {
//     console.log("[PCBSpecifications] Calculating page numbers. Current page:", currentPage, "Total pages:", totalPages)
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

//     console.log("[PCBSpecifications] Page numbers:", result)
//     return result
//   }

//   // Update the paginate function to ensure it updates the page correctly
//   const paginate = (pageNumber: number) => {
//     console.log("[PCBSpecifications] Paginating to page:", pageNumber)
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

//   // Update the onUpdate handler in the EditSpecificationDialog to ensure proper refresh
//   const handleEditDialogClose = (updated: boolean) => {
//     console.log("[PCBSpecifications] Edit dialog closed, updated:", updated)
//     setIsEditDialogOpen(false)
//     if (updated) {
//       // Add a small delay to ensure the server has processed the update
//       setTimeout(() => {
//         fetchSpecifications()
//       }, 500)
//     }
//   }

//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       {specifications.length === 0 && (
//         <div className="text-center py-10">
//           <p className="text-lg font-medium">No specifications found.</p>
//           <p className="text-sm text-muted-foreground">
//             Click <strong>New Specification</strong> to add your first specification.
//           </p>
//         </div>
//       )}
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold">Specifications</h1>
//         <div className="flex items-center gap-4">
//           <Button
//             className="bg-primary text-white"
//             onClick={() => {
//               console.log("[PCBSpecifications] Navigating to services page")
//               window.location.href = "/admin/specification/group"
//             }}
//           >
//             Services
//           </Button>
//           <Button
//             onClick={() => {
//               console.log("[PCBSpecifications] Navigating to add specification page")
//               router.push("/admin/specification/add")
//             }}
//             className="flex items-center"
//           >
//             New
//           </Button>
//         </div>
//       </div>

//       {isUpdatingPriorities && (
//         <div className="text-center py-2 text-sm text-blue-600 font-medium">Updating priorities...</div>
//       )}

//       <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead>Priority</TableHead>
//               <TableHead>Name</TableHead>
//               <TableHead>Type</TableHead>
//               <TableHead>Services</TableHead>
//               <TableHead>Required</TableHead>
//               <TableHead>Active</TableHead>
//               <TableHead>Unit</TableHead>
//               <TableHead>Sub Specs</TableHead>
//               <TableHead>Suggestions</TableHead>
//               <TableHead>Custom Input</TableHead>
//               <TableHead>Actions</TableHead>
//             </TableRow>
//           </TableHeader>
//           {Array.isArray(currentItems) && currentItems.length > 0 ? (
//             <TableBody>
//               <SortableContext items={currentItems.map((spec) => spec.id)} strategy={verticalListSortingStrategy}>
//                 {currentItems.map((spec) => (
//                   <SortableTableRow
//                     key={spec.id}
//                     specification={spec}
//                     onEdit={() => handleEdit(spec)}
//                     onDelete={() => handleDelete(spec.id)}
//                     formatSpecificationType={formatSpecificationType}
//                     getUnitSymbol={getUnitSymbol}
//                     availableUnits={availableUnits}
//                   />
//                 ))}
//               </SortableContext>
//             </TableBody>
//           ) : (
//             <TableBody>
//               <TableRow>
//                 <TableCell colSpan={11} className="text-center">
//                   No specifications found.
//                 </TableCell>
//               </TableRow>
//             </TableBody>
//           )}
//         </Table>
//       </DndContext>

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
//             onClick={() => {
//               console.log("[PCBSpecifications] Going to previous page")
//               paginate(currentPage - 1)
//             }}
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
//                 onClick={() => {
//                   console.log("[PCBSpecifications] Going to page:", number)
//                   paginate(number as number)
//                 }}
//                 className="px-3"
//               >
//                 {number}
//               </Button>
//             ),
//           )}

//           <Button
//             variant="outline"
//             size="sm"
//             onClick={() => {
//               console.log("[PCBSpecifications] Going to next page")
//               paginate(currentPage + 1)
//             }}
//             disabled={currentPage === totalPages}
//             className="px-2"
//           >
//             <ChevronRight className="h-4 w-4" />
//           </Button>
//         </div>
//       )}

//       {/* Dialog Components */}
//       <EditSpecificationDialog
//         isOpen={isEditDialogOpen}
//         onOpenChange={(open) => {
//           console.log("[PCBSpecifications] Edit dialog open state changed:", open)
//           if (!open) handleEditDialogClose(false)
//         }}
//         specification={editingSpecification}
//         specGroups={specGroups}
//         availableUnits={availableUnits}
//         onUpdate={() => handleEditDialogClose(true)}
//       />
//     </div>
//   )
// }















// "use client"

// import { useState, useEffect, useCallback } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { useToast } from "@/app/hooks/use-toast"
// import { ChevronLeft, ChevronRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
// import { useRouter } from "next/navigation"
// import {
//   DndContext,
//   closestCenter,
//   KeyboardSensor,
//   PointerSensor,
//   useSensor,
//   useSensors,
//   type DragEndEvent,
// } from "@dnd-kit/core"
// import {
//   arrayMove,
//   SortableContext,
//   sortableKeyboardCoordinates,
//   useSortable,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable"
// import { CSS } from "@dnd-kit/utilities"

// // Import the dialog components from the correct paths
// import EditSpecificationDialog from "@/components/dialogs/edit-specification-dialog"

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
//   level?: number // Add level for tree indentation
//   children?: Specification[] // Add children for tree structure
//   options?: Array<{ name: string; type: "TEXT" | "CHECKBOX" | "DROPDOWN"; required: boolean }>
//   defaultUnit?: string
// }

// // Sortable table row component
// function SortableTableRow({
//   specification,
//   onEdit,
//   onDelete,
//   formatSpecificationType,
//   getUnitSymbol,
//   availableUnits,
// }: {
//   specification: Specification
//   onEdit: () => void
//   onDelete: () => void
//   formatSpecificationType: (type: string) => string
//   getUnitSymbol: (unit: string) => string
//   availableUnits: string[]
// }) {
//   const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
//     id: specification.id,
//   })

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     opacity: isDragging ? 0.5 : 1,
//     zIndex: isDragging ? 1000 : 1,
//     position: isDragging ? "relative" : "static",
//     backgroundColor: isDragging ? "#f3f4f6" : "transparent",
//   }

//   return (
//     <TableRow
//       ref={setNodeRef}
//       style={style}
//       {...attributes}
//       {...listeners}
//       className={`cursor-grab active:cursor-grabbing ${isDragging ? "border border-primary shadow-md" : ""}`}
//     >
//       <TableCell>{specification.priority}</TableCell>
//       <TableCell>
//         <div className="flex items-center">
//           <span>{specification.name}</span>
//         </div>
//       </TableCell>
//       <TableCell>{formatSpecificationType(specification.type)}</TableCell>
//       <TableCell>{specification.specificationGroupName} </TableCell>
//       <TableCell>{specification.isRequired ? "Yes" : "No"}</TableCell>
//       <TableCell>{specification.isActive ? "Yes" : "No"}</TableCell>
//       <TableCell>
//         {specification.hasDimension ? (
//           <div className="text-sm">
//             {specification.allowedUnits && specification.allowedUnits.length > 0 ? (
//               <div>
//                 {specification.allowedUnits.map((unit, index) => (
//                   <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
//                     {getUnitSymbol(unit)}
//                     {index < specification.allowedUnits.length - 1 ? ", " : ""}
//                   </span>
//                 ))}
//               </div>
//             ) : specification.selectedUnits && specification.selectedUnits.length > 0 ? (
//               <div>
//                 {specification.selectedUnits.map((unit, index) => (
//                   <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
//                     {getUnitSymbol(unit)}
//                     {index < specification.selectedUnits.length - 1 ? ", " : ""}
//                   </span>
//                 ))}
//               </div>
//             ) : Array.isArray(specification.unit) ? (
//               <div>
//                 {specification.unit.map((unit, index) => (
//                   <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
//                     {getUnitSymbol(unit)}
//                     {index < specification.unit.length - 1 ? ", " : ""}
//                   </span>
//                 ))}
//               </div>
//             ) : specification.unit ? (
//               <div>{getUnitSymbol(specification.unit)}</div>
//             ) : (
//               <div>{availableUnits.length > 0 ? getUnitSymbol(availableUnits[0]) : "None"}</div>
//             )}
//           </div>
//         ) : (
//           <span className="text-gray-500">N/A</span>
//         )}
//       </TableCell>
//       <TableCell>
//         {specification.hasSubSpecification ||
//         (specification.children && specification.children.length > 0) ||
//         (specification.subSpecifications && specification.subSpecifications.length > 0) ? (
//           <div className="max-w-[200px] overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: "thin" }}>
//             <span className="">
//               {specification.children && specification.children.length > 0
//                 ? specification.children.map((child) => child.name).join(", ")
//                 : specification.subSpecifications && Array.isArray(specification.subSpecifications)
//                   ? specification.subSpecifications
//                       .map((subSpec) => {
//                         if (typeof subSpec === "string") return subSpec
//                         if (typeof subSpec === "object" && subSpec !== null) {
//                           const subSpecName = subSpec.name
//                           const subSpecUnits =
//                             subSpec.allowedUnits && subSpec.allowedUnits.length > 0
//                               ? ` (${subSpec.allowedUnits.join(", ")})`
//                               : ""
//                           return subSpecName + subSpecUnits
//                         }
//                         return ""
//                       })
//                       .filter((name) => name) // Filter out empty names
//                       .join(", ")
//                   : "Has sub specifications"}
//             </span>
//           </div>
//         ) : (
//           "No"
//         )}
//       </TableCell>

//       <TableCell>
//         {specification.type === "DROPDOWN" && (
//           <div
//             className={`${specification.suggestions.length > 2 ? "max-w-[200px] overflow-x-auto whitespace-nowrap" : ""}`}
//             style={{ scrollbarWidth: "thin" }}
//           >
//             <span className="text-sm text-gray-600">{specification.suggestions.join(", ")}</span>
//           </div>
//         )}
//       </TableCell>
//       <TableCell>
//         {specification.type === "DROPDOWN" && (
//           <p className="text-sm">
//             {specification.allowCustom ? (
//               <span className="text-green-600 font-medium">Allowed</span>
//             ) : (
//               <span className="text-red-600 font-medium">Not allowed</span>
//             )}
//           </p>
//         )}
//       </TableCell>
//       <TableCell>
//         <div className="flex space-x-2">
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={(e) => {
//               e.stopPropagation()
//               onEdit()
//             }}
//           >
//             <Pencil className="h-4 w-4" />
//             <span className="sr-only">Edit</span>
//           </Button>
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={(e) => {
//               e.stopPropagation()
//               onDelete()
//             }}
//           >
//             <Trash2 className="h-4 w-4" />
//             <span className="sr-only">Delete</span>
//           </Button>
//         </div>
//       </TableCell>
//     </TableRow>
//   )
// }

// // You can use an environment variable for the API base URL
// // Add NEXT_PUBLIC_API_BASE_URL to your environment variables
// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   console.log("[PCBSpecifications] Component rendering")
//   const { toast } = useToast()
//   const router = useRouter()

//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isUpdatingPriorities, setIsUpdatingPriorities] = useState(false)

//   // Dialog state
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)

//   // Units and groups state
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1)
//   const itemsPerPage = 10 // Fixed at 10 items per page

//   // Set up sensors for drag and drop
//   const sensors = useSensors(
//     useSensor(PointerSensor, {
//       activationConstraint: {
//         distance: 5, // 5px movement required before drag starts
//       },
//     }),
//     useSensor(KeyboardSensor, {
//       coordinateGetter: sortableKeyboardCoordinates,
//     }),
//   )

//   // Add this useEffect to fetch available units
//   useEffect(() => {
//     console.log("[PCBSpecifications] Fetching available units")
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`)
//         if (!response.ok) throw new Error("Failed to fetch units")

//         const data = await response.json()
//         const units = data.data || []
//         console.log("[PCBSpecifications] Fetched units:", units)
//         setAvailableUnits(units)
//       } catch (error) {
//         console.error("[PCBSpecifications] Error fetching units:", error)
//       }
//     }

//     fetchUnits()
//   }, [])

//   useEffect(() => {
//     console.log("[PCBSpecifications] Fetching specification groups")
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`)
//         if (!response.ok) throw new Error("Failed to fetch specification groups")

//         const data = await response.json()
//         console.log("[PCBSpecifications] Fetched Specification Groups:", data)
//         setSpecGroups(data.data || [])
//       } catch (error) {
//         console.error("[PCBSpecifications] Error fetching specification groups:", error)
//       }
//     }

//     fetchSpecificationGroups()
//   }, [])

//   // Update the fetchSpecifications function to sort specifications by updatedAt/createdAt
//   const fetchSpecifications = useCallback(async () => {
//     console.log("[PCBSpecifications] Fetching specifications")
//     try {
//       setIsLoading(true)
//       const timestamp = new Date().getTime()
//       const response = await fetch(`${API_BASE_URL}/specifications?_t=${timestamp}`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const data = await response.json()
//       console.log("[PCBSpecifications] Fetched specifications:", data)

//       // Check if data is empty
//       if (
//         !data ||
//         (Array.isArray(data) && data.length === 0) ||
//         (data.data && Array.isArray(data.data) && data.data.length === 0)
//       ) {
//         console.log("[PCBSpecifications] No specifications found in API response")
//         setSpecifications([])
//         return
//       }

//       // Handle different response formats
//       if (!Array.isArray(data) && !Array.isArray(data.data)) {
//         console.error("[PCBSpecifications] Unexpected API response format:", data)
//         throw new Error("Unexpected API response format")
//       }

//       const specificationsArray = Array.isArray(data) ? data : data.data

//       // Process the specifications to create a flattened list with proper level information
//       const processedSpecs = processSpecificationsHierarchy(specificationsArray)

//       // Sort specifications by priority in ascending order (lowest priority number first)
//       // Put specifications with priority > 0 first, then those with priority = 0
//       const sortedSpecs = processedSpecs.sort((a, b) => {
//         // If both have priority 0 or both have priority > 0, sort normally
//         if ((a.priority === 0 && b.priority === 0) || (a.priority > 0 && b.priority > 0)) {
//           return a.priority - b.priority
//         }
//         // If a has priority 0 but b doesn't, b comes first
//         if (a.priority === 0 && b.priority > 0) {
//           return 1
//         }
//         // If b has priority 0 but a doesn't, a comes first
//         if (a.priority > 0 && b.priority === 0) {
//           return -1
//         }
//         return 0
//       })

//       console.log("[PCBSpecifications] Processed and sorted specifications:", sortedSpecs)
//       setSpecifications(sortedSpecs)
//     } catch (error) {
//       console.error("[PCBSpecifications] Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }, [])

//   // Add a new function to process the specifications hierarchy
//   const processSpecificationsHierarchy = (specs: Specification[]): Specification[] => {
//     const result: Specification[] = []

//     // Process each top-level specification
//     specs.forEach((spec) => {
//       // Add the top-level specification
//       result.push(spec)

//       // Process subspecifications if they exist
//       if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
//         processSubSpecifications(spec.subSpecifications, result)
//       }
//     })

//     return result
//   }

//   // Add a helper function to recursively process subspecifications
//   const processSubSpecifications = (subSpecs: any[], result: Specification[]) => {
//     subSpecs.forEach((subSpec) => {
//       // Add the subspecification
//       result.push(subSpec)

//       // Process nested subspecifications if they exist
//       if (
//         subSpec.subSpecifications &&
//         Array.isArray(subSpec.subSpecifications) &&
//         subSpec.subSpecifications.length > 0
//       ) {
//         processSubSpecifications(subSpec.subSpecifications, result)
//       }
//     })
//   }

//   useEffect(() => {
//     fetchSpecifications()
//   }, [fetchSpecifications])

//   // Add event listener to handle opening the new specification dialog from the edit dialog
//   useEffect(() => {
//     console.log("[PCBSpecifications] Setting up event listeners")
//     const handleOpenNewSpecDialog = (event: CustomEvent) => {
//       console.log("[PCBSpecifications] openNewSpecDialog event received:", event.detail)
//       // Close the edit dialog if it's open
//       setIsEditDialogOpen(false)

//       // Open the new dialog
//       //setIsAddDialogOpen(true)
//     }

//     // Add event listener
//     document.addEventListener("openNewSpecDialog", handleOpenNewSpecDialog as EventListener)

//     // Clean up
//     return () => {
//       document.removeEventListener("openNewSpecDialog", handleOpenNewSpecDialog as EventListener)
//     }
//   }, [])

//   // Handler for drag end to update priorities
//   const handleDragEnd = async (event: DragEndEvent) => {
//     const { active, over } = event

//     if (over && active.id !== over.id) {
//       setIsUpdatingPriorities(true)

//       // Find the dragged item and the target item
//       const activeSpec = specifications.find((spec) => spec.id === active.id)
//       const overSpec = specifications.find((spec) => spec.id === over.id)

//       if (!activeSpec || !overSpec) {
//         setIsUpdatingPriorities(false)
//         return
//       }

//       // Create a new array with the updated order
//       const oldIndex = specifications.findIndex((spec) => spec.id === active.id)
//       const newIndex = specifications.findIndex((spec) => spec.id === over.id)

//       const newSpecifications = arrayMove(specifications, oldIndex, newIndex)

//       // Update the UI immediately for better user experience
//       setSpecifications(newSpecifications)

//       try {
//         // Update priorities based on new positions
//         const updatedPriorities = newSpecifications.map((spec, index) => ({
//           id: spec.id,
//           priority: index + 1, // Start from 1 for better readability
//         }))

//         // Update priorities in the backend
//         const updatePromises = updatedPriorities.map((item) =>
//           fetch(`${API_BASE_URL}/specifications/${item.id}`, {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({ priority: item.priority }),
//           }),
//         )

//         await Promise.all(updatePromises)

//         toast({
//           title: "Success",
//           description: "Specification priorities updated successfully.",
//         })

//         // Refresh the specifications to get the updated priorities
//         await fetchSpecifications()
//       } catch (error) {
//         console.error("[PCBSpecifications] Error updating priorities:", error)
//         toast({
//           title: "Error",
//           description: `Failed to update priorities: ${error instanceof Error ? error.message : "Unknown error"}`,
//           variant: "destructive",
//         })

//         // Revert to original order if there was an error
//         await fetchSpecifications()
//       } finally {
//         setIsUpdatingPriorities(false)
//       }
//     }
//   }

//   // Handler for edit button
//   const handleEdit = (spec: Specification) => {
//     console.log("[PCBSpecifications] Editing specification:", spec)
//     setEditingSpecification(spec)
//     setIsEditDialogOpen(true)
//   }

//   // Handler for delete button - UPDATED with improved error handling
//   const handleDelete = async (id: string) => {
//     if (window.confirm("Are you sure you want to delete this specification?")) {
//       console.log("[PCBSpecifications] Deleting specification with ID:", id)
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/${id}`, {
//           method: "DELETE",
//         })

//         // Get the response data even for error cases
//         let responseData
//         try {
//           responseData = await response.json()
//           console.log("[PCBSpecifications] Response from server:", responseData)
//         } catch (e) {
//           console.error("[PCBSpecifications] Error parsing response:", e)
//           responseData = { error: { message: "Unknown error" } }
//         }

//         if (!response.ok) {
//           // Check for Prisma foreign key constraint violation (P2003)
//           if (
//             responseData?.error?.code === "P2003" ||
//             responseData?.error?.message?.includes("P2003") ||
//             responseData?.error?.message?.includes("Foreign key constraint violated") ||
//             responseData?.error?.message?.includes("RfqSpecification_specificationId_fkey")
//           ) {
//             toast({
//               title: "Cannot Delete Specification",
//               description:
//                 "This specification is being used in one or more RFQs. Please deactivate it instead of deleting it.",
//               variant: "destructive",
//             })
//             return
//           }

//           // Handle other errors
//           throw new Error(responseData?.error?.message || `HTTP error! Status: ${response.status}`)
//         }

//         console.log("[PCBSpecifications] Specification deleted successfully")
//         toast({
//           title: "Success",
//           description: "Specification deleted successfully.",
//         })

//         // Fetch specifications again to ensure we have the latest data
//         await fetchSpecifications()
//       } catch (error) {
//         console.error("[PCBSpecifications] Error deleting specification:", error)

//         // Check if the error message contains the foreign key constraint information
//         const errorMessage = error instanceof Error ? error.message : "Unknown error"
//         if (
//           errorMessage.includes("P2003") ||
//           errorMessage.includes("Foreign key constraint violated") ||
//           errorMessage.includes("RfqSpecification_specificationId_fkey")
//         ) {
//           toast({
//             title: "Cannot Delete Specification",
//             description:
//               "This specification is being used in one or more RFQs. Please deactivate it instead of deleting it.",
//             variant: "destructive",
//           })
//         } else {
//           toast({
//             title: "Error",
//             description: `Failed to delete specification: ${errorMessage}`,
//             variant: "destructive",
//           })
//         }
//       }
//     }
//   }

//   // Utility function to format type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Get unit symbol only
//   const getUnitSymbol = (unit: string) => {
//     return unit || ""
//   }

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage
//   const currentItems = specifications.slice(indexOfFirstItem, indexOfLastItem)
//   const totalPages = Math.ceil(specifications.length / itemsPerPage)

//   const getPageNumbers = () => {
//     console.log("[PCBSpecifications] Calculating page numbers. Current page:", currentPage, "Total pages:", totalPages)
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

//     console.log("[PCBSpecifications] Page numbers:", result)
//     return result
//   }

//   // Update the paginate function to ensure it updates the page correctly
//   const paginate = (pageNumber: number) => {
//     console.log("[PCBSpecifications] Paginating to page:", pageNumber)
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

//   // Update the onUpdate handler in the EditSpecificationDialog to ensure proper refresh
//   const handleEditDialogClose = (updated: boolean) => {
//     console.log("[PCBSpecifications] Edit dialog closed, updated:", updated)
//     setIsEditDialogOpen(false)
//     if (updated) {
//       // Add a small delay to ensure the server has processed the update
//       setTimeout(() => {
//         fetchSpecifications()
//       }, 500)
//     }
//   }

//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       {specifications.length === 0 && (
//         <div className="text-center py-10">
//           <p className="text-lg font-medium">No specifications found.</p>
//           <p className="text-sm text-muted-foreground">
//             Click <strong>New Specification</strong> to add your first specification.
//           </p>
//         </div>
//       )}
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold">Specifications</h1>
//         <div className="flex items-center gap-4">
//           <Button
//             className="bg-primary text-white"
//             onClick={() => {
//               console.log("[PCBSpecifications] Navigating to services page")
//               window.location.href = "/admin/specification/group"
//             }}
//           >
//             Services
//           </Button>
//           <Button
//             onClick={() => {
//               console.log("[PCBSpecifications] Navigating to add specification page")
//               router.push("/admin/specification/add")
//             }}
//             className="flex items-center"
//           >
//             New
//           </Button>
//         </div>
//       </div>

//       {isUpdatingPriorities && (
//         <div className="text-center py-2 text-sm text-blue-600 font-medium">Updating priorities...</div>
//       )}

//       <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead>Priority</TableHead>
//               <TableHead>Name</TableHead>
//               <TableHead>Type</TableHead>
//               <TableHead>Services</TableHead>
//               <TableHead>Required</TableHead>
//               <TableHead>Active</TableHead>
//               <TableHead>Unit</TableHead>
//               <TableHead>Sub Specs</TableHead>
//               <TableHead>Suggestions</TableHead>
//               <TableHead>Custom Input</TableHead>
//               <TableHead>Actions</TableHead>
//             </TableRow>
//           </TableHeader>
//           {Array.isArray(currentItems) && currentItems.length > 0 ? (
//             <TableBody>
//               <SortableContext items={currentItems.map((spec) => spec.id)} strategy={verticalListSortingStrategy}>
//                 {currentItems.map((spec) => (
//                   <SortableTableRow
//                     key={spec.id}
//                     specification={spec}
//                     onEdit={() => handleEdit(spec)}
//                     onDelete={() => handleDelete(spec.id)}
//                     formatSpecificationType={formatSpecificationType}
//                     getUnitSymbol={getUnitSymbol}
//                     availableUnits={availableUnits}
//                   />
//                 ))}
//               </SortableContext>
//             </TableBody>
//           ) : (
//             <TableBody>
//               <TableRow>
//                 <TableCell colSpan={11} className="text-center">
//                   No specifications found.
//                 </TableCell>
//               </TableRow>
//             </TableBody>
//           )}
//         </Table>
//       </DndContext>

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
//             onClick={() => {
//               console.log("[PCBSpecifications] Going to previous page")
//               paginate(currentPage - 1)
//             }}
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
//                 onClick={() => {
//                   console.log("[PCBSpecifications] Going to page:", number)
//                   paginate(number as number)
//                 }}
//                 className="px-3"
//               >
//                 {number}
//               </Button>
//             ),
//           )}

//           <Button
//             variant="outline"
//             size="sm"
//             onClick={() => {
//               console.log("[PCBSpecifications] Going to next page")
//               paginate(currentPage + 1)
//             }}
//             disabled={currentPage === totalPages}
//             className="px-2"
//           >
//             <ChevronRight className="h-4 w-4" />
//           </Button>
//         </div>
//       )}

//       {/* Dialog Components */}
//       <EditSpecificationDialog
//         isOpen={isEditDialogOpen}
//         onOpenChange={(open) => {
//           console.log("[PCBSpecifications] Edit dialog open state changed:", open)
//           if (!open) handleEditDialogClose(false)
//         }}
//         specification={editingSpecification}
//         specGroups={specGroups}
//         availableUnits={availableUnits}
//         onUpdate={() => handleEditDialogClose(true)}
//       />
//     </div>
//   )
// }

















"use client"

import { useState, useEffect, useCallback } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { useToast } from "@/app/hooks/use-toast"
import { ChevronLeft, ChevronRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

// Import the dialog components from the correct paths
import EditSpecificationDialog from "@/components/dialogs/edit-specification-dialog"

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
  level?: number // Add level for tree indentation
  children?: Specification[] // Add children for tree structure
  options?: Array<{ name: string; type: "TEXT" | "CHECKBOX" | "DROPDOWN"; required: boolean }>
  defaultUnit?: string
}

// Sortable table row component
function SortableTableRow({
  specification,
  onEdit,
  onDelete,
  formatSpecificationType,
  getUnitSymbol,
  availableUnits,
}: {
  specification: Specification
  onEdit: () => void
  onDelete: () => void
  formatSpecificationType: (type: string) => string
  getUnitSymbol: (unit: string) => string
  availableUnits: string[]
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: specification.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1000 : 1,
    position: isDragging ? "relative" : "static",
    backgroundColor: isDragging ? "#f3f4f6" : "transparent",
  }

  return (
    <TableRow
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`cursor-grab active:cursor-grabbing ${isDragging ? "border border-primary shadow-md" : ""}`}
    >
      <TableCell>{specification.priority}</TableCell>
      <TableCell>
        <div className="flex items-center">
          <span>{specification.name}</span>
        </div>
      </TableCell>
      <TableCell>{formatSpecificationType(specification.type)}</TableCell>
      <TableCell>{specification.specificationGroupName} </TableCell>
      <TableCell>{specification.isRequired ? "Yes" : "No"}</TableCell>
      <TableCell>{specification.isActive ? "Yes" : "No"}</TableCell>
      <TableCell>
        {specification.hasDimension || (specification.allowedUnits && specification.allowedUnits.length > 0) ? (
          <div className="text-sm">
            {specification.allowedUnits && specification.allowedUnits.length > 0 ? (
              <div>
                {specification.allowedUnits.map((unit, index) => (
                  <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
                    {getUnitSymbol(unit)}
                    {index < specification.allowedUnits.length - 1 ? ", " : ""}
                  </span>
                ))}
              </div>
            ) : specification.selectedUnits && specification.selectedUnits.length > 0 ? (
              <div>
                {specification.selectedUnits.map((unit, index) => (
                  <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
                    {getUnitSymbol(unit)}
                    {index < specification.selectedUnits.length - 1 ? ", " : ""}
                  </span>
                ))}
              </div>
            ) : Array.isArray(specification.unit) ? (
              <div>
                {specification.unit.map((unit, index) => (
                  <span key={unit} className="inline-flex items-center mr-1 last:mr-0">
                    {getUnitSymbol(unit)}
                    {index < specification.unit.length - 1 ? ", " : ""}
                  </span>
                ))}
              </div>
            ) : specification.unit ? (
              <div>{getUnitSymbol(specification.unit)}</div>
            ) : specification.defaultUnit ? (
              <div>{getUnitSymbol(specification.defaultUnit)}</div>
            ) : (
              <div>{availableUnits.length > 0 ? getUnitSymbol(availableUnits[0]) : "None"}</div>
            )}
          </div>
        ) : (
          <span className="text-gray-500">N/A</span>
        )}
      </TableCell>
      <TableCell>
        {specification.hasSubSpecification ||
        (specification.children && specification.children.length > 0) ||
        (specification.subSpecifications && specification.subSpecifications.length > 0) ? (
          <div className="max-w-[200px] overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: "thin" }}>
            <span className="">
              {specification.children && specification.children.length > 0
                ? specification.children.map((child) => child.name).join(", ")
                : specification.subSpecifications && Array.isArray(specification.subSpecifications)
                  ? specification.subSpecifications
                      .map((subSpec) => {
                        if (typeof subSpec === "string") return subSpec
                        if (typeof subSpec === "object" && subSpec !== null) {
                          const subSpecName = subSpec.name
                          const subSpecUnits =
                            subSpec.allowedUnits && subSpec.allowedUnits.length > 0
                              ? ` (${subSpec.allowedUnits.join(", ")})`
                              : ""
                          return subSpecName + subSpecUnits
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
        {specification.type === "DROPDOWN" && (
          <div className={`max-w-[200px] overflow-x-auto whitespace-nowrap`} style={{ scrollbarWidth: "thin" }}>
            {Array.isArray(specification.suggestions) && specification.suggestions.length > 0 ? (
              <span className="text-sm text-gray-600">{specification.suggestions.join(", ")}</span>
            ) : specification.parentId ? (
              // For subspecifications, try to show a message that suggestions might be available in the edit view
              <span className="text-sm text-gray-400">Edit to view/add suggestions</span>
            ) : (
              <span className="text-sm text-gray-400">No suggestions</span>
            )}
          </div>
        )}
      </TableCell>
      <TableCell>
        {specification.type === "DROPDOWN" && (
          <p className="text-sm">
            {specification.allowCustom ? (
              <span className="text-green-600 font-medium">Allowed</span>
            ) : (
              <span className="text-red-600 font-medium">Not allowed</span>
            )}
          </p>
        )}
      </TableCell>
      <TableCell>
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              onEdit()
            }}
          >
            <Pencil className="h-4 w-4" />
            <span className="sr-only">Edit</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
          >
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Delete</span>
          </Button>
        </div>
      </TableCell>
    </TableRow>
  )
}

// You can use an environment variable for the API base URL
// Add NEXT_PUBLIC_API_BASE_URL to your environment variables
const API_BASE_URL = "https://server.networkpcb.com"

export default function PCBSpecifications() {
  console.log("[PCBSpecifications] Component rendering")
  const { toast } = useToast()
  const router = useRouter()

  const [specifications, setSpecifications] = useState<Specification[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isUpdatingPriorities, setIsUpdatingPriorities] = useState(false)

  // Dialog state
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)

  // Units and groups state
  const [availableUnits, setAvailableUnits] = useState<string[]>([])
  const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10 // Fixed at 10 items per page

  // Set up sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // 5px movement required before drag starts
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  // Add this useEffect to fetch available units
  useEffect(() => {
    console.log("[PCBSpecifications] Fetching available units")
    const fetchUnits = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/units`)
        if (!response.ok) throw new Error("Failed to fetch units")

        const data = await response.json()
        const units = data.data || []
        console.log("[PCBSpecifications] Fetched units:", units)
        setAvailableUnits(units)
      } catch (error) {
        console.error("[PCBSpecifications] Error fetching units:", error)
      }
    }

    fetchUnits()
  }, [])

  useEffect(() => {
    console.log("[PCBSpecifications] Fetching specification groups")
    const fetchSpecificationGroups = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/groups`)
        if (!response.ok) throw new Error("Failed to fetch specification groups")

        const data = await response.json()
        console.log("[PCBSpecifications] Fetched Specification Groups:", data)
        setSpecGroups(data.data || [])
      } catch (error) {
        console.error("[PCBSpecifications] Error fetching specification groups:", error)
      }
    }

    fetchSpecificationGroups()
  }, [])

  // Update the fetchSpecifications function to sort specifications by updatedAt/createdAt
  const fetchSpecifications = useCallback(async () => {
    console.log("[PCBSpecifications] Fetching specifications")
    try {
      setIsLoading(true)
      const timestamp = new Date().getTime()
      const response = await fetch(`${API_BASE_URL}/specifications?_t=${timestamp}`)
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      const data = await response.json()
      console.log("[PCBSpecifications] Fetched specifications:", data)

      // Check if data is empty
      if (
        !data ||
        (Array.isArray(data) && data.length === 0) ||
        (data.data && Array.isArray(data.data) && data.data.length === 0)
      ) {
        console.log("[PCBSpecifications] No specifications found in API response")
        setSpecifications([])
        return
      }

      // Handle different response formats
      if (!Array.isArray(data) && !Array.isArray(data.data)) {
        console.error("[PCBSpecifications] Unexpected API response format:", data)
        throw new Error("Unexpected API response format")
      }

      const specificationsArray = Array.isArray(data) ? data : data.data

      // Process the specifications to create a flattened list with proper level information
      const processedSpecs = processSpecificationsHierarchy(specificationsArray)

      // Sort specifications by priority in ascending order (lowest priority number first)
      // Put specifications with priority > 0 first, then those with priority = 0
      const sortedSpecs = processedSpecs.sort((a, b) => {
        // If both have priority 0 or both have priority > 0, sort normally
        if ((a.priority === 0 && b.priority === 0) || (a.priority > 0 && b.priority > 0)) {
          return a.priority - b.priority
        }
        // If a has priority 0 but b doesn't, b comes first
        if (a.priority === 0 && b.priority > 0) {
          return 1
        }
        // If b has priority 0 but a doesn't, a comes first
        if (a.priority > 0 && b.priority === 0) {
          return -1
        }
        return 0
      })

      console.log("[PCBSpecifications] Processed and sorted specifications:", sortedSpecs)
      setSpecifications(sortedSpecs)
    } catch (error) {
      console.error("[PCBSpecifications] Error fetching specifications:", error)
      setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Add a new function to process the specifications hierarchy
  const processSpecificationsHierarchy = (specs: Specification[]): Specification[] => {
    const result: Specification[] = []

    // Process each top-level specification
    specs.forEach((spec) => {
      // Ensure hasDimension is set correctly based on allowedUnits
      if (!spec.hasDimension && spec.allowedUnits && spec.allowedUnits.length > 0) {
        spec.hasDimension = true
      }

      // Add the top-level specification
      result.push(spec)

      // Process subspecifications if they exist
      if (spec.subSpecifications && Array.isArray(spec.subSpecifications) && spec.subSpecifications.length > 0) {
        processSubSpecifications(spec.subSpecifications, result)
      }
    })

    return result
  }

  // Add a helper function to recursively process subspecifications
  const processSubSpecifications = (subSpecs: any[], result: Specification[]) => {
    subSpecs.forEach((subSpec) => {
      // Ensure hasDimension is set correctly for subspecifications too
      if (!subSpec.hasDimension && subSpec.allowedUnits && subSpec.allowedUnits.length > 0) {
        subSpec.hasDimension = true
      }

      // Add the subspecification
      result.push(subSpec)

      // Process nested subspecifications if they exist
      if (
        subSpec.subSpecifications &&
        Array.isArray(subSpec.subSpecifications) &&
        subSpec.subSpecifications.length > 0
      ) {
        processSubSpecifications(subSpec.subSpecifications, result)
      }
    })
  }

  useEffect(() => {
    fetchSpecifications()
  }, [fetchSpecifications])

  // Add event listener to handle opening the new specification dialog from the edit dialog
  useEffect(() => {
    console.log("[PCBSpecifications] Setting up event listeners")
    const handleOpenNewSpecDialog = (event: CustomEvent) => {
      console.log("[PCBSpecifications] openNewSpecDialog event received:", event.detail)
      // Close the edit dialog if it's open
      setIsEditDialogOpen(false)

      // Open the new dialog
      //setIsAddDialogOpen(true)
    }

    // Add event listener
    document.addEventListener("openNewSpecDialog", handleOpenNewSpecDialog as EventListener)

    // Clean up
    return () => {
      document.removeEventListener("openNewSpecDialog", handleOpenNewSpecDialog as EventListener)
    }
  }, [])

  // Handler for drag end to update priorities
  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      setIsUpdatingPriorities(true)

      // Find the dragged item and the target item
      const activeSpec = specifications.find((spec) => spec.id === active.id)
      const overSpec = specifications.find((spec) => spec.id === over.id)

      if (!activeSpec || !overSpec) {
        setIsUpdatingPriorities(false)
        return
      }

      // Create a new array with the updated order
      const oldIndex = specifications.findIndex((spec) => spec.id === active.id)
      const newIndex = specifications.findIndex((spec) => spec.id === over.id)

      const newSpecifications = arrayMove(specifications, oldIndex, newIndex)

      // Update the UI immediately for better user experience
      setSpecifications(newSpecifications)

      try {
        // Update priorities based on new positions
        const updatedPriorities = newSpecifications.map((spec, index) => ({
          id: spec.id,
          priority: index + 1, // Start from 1 for better readability
        }))

        // Update priorities in the backend
        const updatePromises = updatedPriorities.map((item) =>
          fetch(`${API_BASE_URL}/specifications/${item.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ priority: item.priority }),
          }),
        )

        await Promise.all(updatePromises)

        toast({
          title: "Success",
          description: "Specification priorities updated successfully.",
        })

        // Refresh the specifications to get the updated priorities
        await fetchSpecifications()
      } catch (error) {
        console.error("[PCBSpecifications] Error updating priorities:", error)
        toast({
          title: "Error",
          description: `Failed to update priorities: ${error instanceof Error ? error.message : "Unknown error"}`,
          variant: "destructive",
        })

        // Revert to original order if there was an error
        await fetchSpecifications()
      } finally {
        setIsUpdatingPriorities(false)
      }
    }
  }

  // Handler for edit button
  const handleEdit = (spec: Specification) => {
    console.log("[PCBSpecifications] Editing specification:", spec)
    setEditingSpecification(spec)
    setIsEditDialogOpen(true)
  }

  // Handler for delete button - UPDATED with improved error handling
  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this specification?")) {
      console.log("[PCBSpecifications] Deleting specification with ID:", id)
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/${id}`, {
          method: "DELETE",
        })

        // Get the response data even for error cases
        let responseData
        try {
          responseData = await response.json()
          console.log("[PCBSpecifications] Response from server:", responseData)
        } catch (e) {
          console.error("[PCBSpecifications] Error parsing response:", e)
          responseData = { error: { message: "Unknown error" } }
        }

        if (!response.ok) {
          // Check for Prisma foreign key constraint violation (P2003)
          if (
            responseData?.error?.code === "P2003" ||
            responseData?.error?.message?.includes("P2003") ||
            responseData?.error?.message?.includes("Foreign key constraint violated") ||
            responseData?.error?.message?.includes("RfqSpecification_specificationId_fkey")
          ) {
            toast({
              title: "Cannot Delete Specification",
              description:
                "This specification is being used in one or more RFQs. Please deactivate it instead of deleting it.",
              variant: "destructive",
            })
            return
          }

          // Handle other errors
          throw new Error(responseData?.error?.message || `HTTP error! Status: ${response.status}`)
        }

        console.log("[PCBSpecifications] Specification deleted successfully")
        toast({
          title: "Success",
          description: "Specification deleted successfully.",
        })

        // Fetch specifications again to ensure we have the latest data
        await fetchSpecifications()
      } catch (error) {
        console.error("[PCBSpecifications] Error deleting specification:", error)

        // Check if the error message contains the foreign key constraint information
        const errorMessage = error instanceof Error ? error.message : "Unknown error"
        if (
          errorMessage.includes("P2003") ||
          errorMessage.includes("Foreign key constraint violated") ||
          errorMessage.includes("RfqSpecification_specificationId_fkey")
        ) {
          toast({
            title: "Cannot Delete Specification",
            description:
              "This specification is being used in one or more RFQs. Please deactivate it instead of deleting it.",
            variant: "destructive",
          })
        } else {
          toast({
            title: "Error",
            description: `Failed to delete specification: ${errorMessage}`,
            variant: "destructive",
          })
        }
      }
    }
  }

  // Utility function to format type display
  const formatSpecificationType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  // Get unit symbol only
  const getUnitSymbol = (unit: string) => {
    return unit || ""
  }

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = specifications.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(specifications.length / itemsPerPage)

  const getPageNumbers = () => {
    console.log("[PCBSpecifications] Calculating page numbers. Current page:", currentPage, "Total pages:", totalPages)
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

    console.log("[PCBSpecifications] Page numbers:", result)
    return result
  }

  // Update the paginate function to ensure it updates the page correctly
  const paginate = (pageNumber: number) => {
    console.log("[PCBSpecifications] Paginating to page:", pageNumber)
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

  // Update the onUpdate handler in the EditSpecificationDialog to ensure proper refresh
  const handleEditDialogClose = (updated: boolean) => {
    console.log("[PCBSpecifications] Edit dialog closed, updated:", updated)
    setIsEditDialogOpen(false)
    if (updated) {
      // Add a small delay to ensure the server has processed the update
      setTimeout(() => {
        fetchSpecifications()
      }, 500)
    }
  }

  return (
    <div className="container mx-auto py-10 overflow-hidden">
      {specifications.length === 0 && (
        <div className="text-center py-10">
          <p className="text-lg font-medium">No specifications found.</p>
          <p className="text-sm text-muted-foreground">
            Click <strong>New Specification</strong> to add your first specification.
          </p>
        </div>
      )}
      <div className="flex justify-between items-center mb-5">
        <h1 className="md:text-2xl text-lg font-bold">Specifications</h1>
        <div className="flex items-center gap-4">
          <Button
            className="bg-primary text-white"
            onClick={() => {
              console.log("[PCBSpecifications] Navigating to services page")
              window.location.href = "/admin/specification/group"
            }}
          >
            Services
          </Button>
          <Button
            onClick={() => {
              console.log("[PCBSpecifications] Navigating to add specification page")
              router.push("/admin/specification/add")
            }}
            className="flex items-center"
          >
            New
          </Button>
        </div>
      </div>

      {isUpdatingPriorities && (
        <div className="text-center py-2 text-sm text-blue-600 font-medium">Updating priorities...</div>
      )}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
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
              <SortableContext items={currentItems.map((spec) => spec.id)} strategy={verticalListSortingStrategy}>
                {currentItems.map((spec) => (
                  <SortableTableRow
                    key={spec.id}
                    specification={spec}
                    onEdit={() => handleEdit(spec)}
                    onDelete={() => handleDelete(spec.id)}
                    formatSpecificationType={formatSpecificationType}
                    getUnitSymbol={getUnitSymbol}
                    availableUnits={availableUnits}
                  />
                ))}
              </SortableContext>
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
      </DndContext>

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
            onClick={() => {
              console.log("[PCBSpecifications] Going to previous page")
              paginate(currentPage - 1)
            }}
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
                onClick={() => {
                  console.log("[PCBSpecifications] Going to page:", number)
                  paginate(number as number)
                }}
                className="px-3"
              >
                {number}
              </Button>
            ),
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              console.log("[PCBSpecifications] Going to next page")
              paginate(currentPage + 1)
            }}
            disabled={currentPage === totalPages}
            className="px-2"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Dialog Components */}
      <EditSpecificationDialog
        isOpen={isEditDialogOpen}
        onOpenChange={(open) => {
          console.log("[PCBSpecifications] Edit dialog open state changed:", open)
          if (!open) handleEditDialogClose(false)
        }}
        specification={editingSpecification}
        specGroups={specGroups}
        availableUnits={availableUnits}
        onUpdate={() => handleEditDialogClose(true)}
      />
    </div>
  )
}
