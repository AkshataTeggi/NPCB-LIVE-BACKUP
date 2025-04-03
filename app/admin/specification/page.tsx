


// "use client"

// import { type ReactNode, useEffect, useState } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { ChevronLeft, ChevronRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react"

// // Update the Specification interface to correctly handle subSpecifications as a relationship
// interface Specification {
//   specificationGroupName: ReactNode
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
//   // subSpecifications is a relationship to other specifications, not an array of strings
//   subSpecifications?: string[] | Specification[] // Store IDs of linked subspecs
//   selectedUnits?: string[]
//   specificationGroupId?: string
//   linkedSubSpecs?: string[] // Add this property to store IDs of linked subspecs
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null
//   priority?: number
//   hasDimension?: boolean
//   hasSubSpecification?: boolean
//   parentId?: string | null
//   // We'll use this for UI purposes only
//   newSubSpecifications?: string[]
//   subSpecifications?: string[] // Store IDs of linked subspecs
//   selectedUnits?: string[]
//   groupId?: string
//   linkedSubSpecs?: string[] // Add this property to store IDs of linked subspecs
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Add these state variables inside the PCBSpecifications component, near the other useState declarations
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   // Add state for new sub specification input
//   const [newSubSpec, setNewSubSpec] = useState("")
//   // Add these state variables near the other useState declarations
//   const [searchSubSpecTerm, setSearchSubSpecTerm] = useState("")
//   const [searchSubSpecResults, setSearchSubSpecResults] = useState<Specification[]>([])
//   const [isSearchingSubSpecs, setIsSearchingSubSpecs] = useState(false)
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     hasSubSpecification: false,
//     newSubSpecifications: [], // For UI display only
//     subSpecifications: [], // Initialize with the provided ID
//     parentId: null,
//     selectedUnits: [], // Will be populated with first unit from API
//     linkedSubSpecs: [], // Initialize as empty array
//     groupId: "",
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")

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

//         // Set default unit for new specification if units are available
//         if (units.length > 0) {
//           setNewSpecification((prev) => ({
//             ...prev,
//             selectedUnits: [units[0]],
//           }))
//         }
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
//         console.log("Fetched Specification Groups:", data) // Log response to debug
//         setSpecGroups(data.data || [])
//       } catch (error) {
//         console.error("Error fetching specification groups:", error)
//       }
//     }

//     fetchSpecificationGroups()
//   }, [])

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
//   const fetchSpecifications = async () => {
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
//   }

//   const [editTempSubSpecNames, setEditTempSubSpecNames] = useState<string[]>([])

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)

//     // Parse units correctly
//     const hasDimension = spec.hasDimension || false
//     let selectedUnits: string[] = []

//     if (hasDimension) {
//       if (Array.isArray(spec.units) && spec.units.length > 0) {
//         selectedUnits = [...spec.units]
//       } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//         selectedUnits = [spec.unit]
//       }
//     }

//     // If hasDimension is true and no units are selected, use the first available unit
//     if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
//       selectedUnits = [availableUnits[0]]
//     }

//     // Extract sub specification names if they exist
//     const subSpecNames =
//       spec.subSpecifications && Array.isArray(spec.subSpecifications)
//         ? spec.subSpecifications.map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.name))
//         : []

//     // Set the editing specification with properly parsed units
//     setEditingSpecification({
//       ...spec,
//       selectedUnits: selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
//       specificationGroupId: spec.specificationGroupId || undefined,
//     })

//     // Set the temporary sub spec names for editing
//     setEditTempSubSpecNames(subSpecNames)

//     setIsEditDialogOpen(true)
//   }

//   // Add these functions for editing suggestions
//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

//   const handleSaveSuggestionEdit = () => {
//     if (editingSuggestionIndex !== null && editingSuggestionValue.trim() !== "" && editingSpecification) {
//       setEditingSpecification((prev) => {
//         if (!prev) return prev
//         return {
//           ...prev,
//           suggestions: prev.suggestions.map((suggestion, i) =>
//             i === editingSuggestionIndex ? editingSuggestionValue.trim() : suggestion,
//           ),
//         }
//       })
//       setEditingSuggestionIndex(null)
//       setEditingSuggestionValue("")
//     }
//   }

//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

//   const handleAddSuggestion = () => {
//     if (newSuggestion.trim() !== "" && editingSpecification) {
//       setEditingSpecification((prev) => {
//         if (!prev) return prev
//         return {
//           ...prev,
//           suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
//         }
//       })
//       setNewSuggestion("")
//     }
//   }

//   // Add this function to toggle unit selection
//   const toggleUnitSelection = (unit: string) => {
//     if (!editingSpecification) return

//     setEditingSpecification((prev) => {
//       if (!prev) return prev

//       const currentUnits = prev.selectedUnits || []
//       let updatedUnits: string[]

//       if (currentUnits.includes(unit)) {
//         updatedUnits = currentUnits.filter((u) => u !== unit)
//       } else {
//         updatedUnits = [...currentUnits, unit]
//       }

//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits.length > 0 ? updatedUnits : null,
//       }
//     })
//   }

//   // Add function to handle adding a sub specification
//   const handleAddSubSpec = () => {
//     if (newSubSpec.trim() !== "" && editingSpecification) {
//       setEditTempSubSpecNames((prev) => [...prev, newSubSpec.trim()])
//       setNewSubSpec("")
//     }
//   }

//   // Add function to handle adding a sub specification for new specifications
//   const handleAddNewSubSpec = () => {
//     if (newSubSpec.trim() !== "") {
//       setNewSpecification((prev) => ({
//         ...prev,
//         newSubSpecifications: [...(prev.newSubSpecifications || []), newSubSpec.trim()],
//       }))
//       setNewSubSpec("")
//     }
//   }

//   // Add function to remove a sub specification
//   const handleRemoveSubSpec = (index: number) => {
//     setEditTempSubSpecNames((prev) => prev.filter((_, i) => i !== index))
//   }

//   // Add function to remove a sub specification from new specification
//   const handleRemoveNewSubSpec = (index: number) => {
//     setNewSpecification((prev) => ({
//       ...prev,
//       newSubSpecifications: (prev.newSubSpecifications || []).filter((_, i) => i !== index),
//     }))
//   }

//   // Add this function to search for existing subspecifications
//   const searchForSubSpecs = async (term: string) => {
//     if (!term.trim()) {
//       setSearchSubSpecResults([])
//       return
//     }

//     setIsSearchingSubSpecs(true)
//     try {
//       // Search for specifications that could be used as subspecs
//       const response = await fetch(`${API_BASE_URL}/specifications?search=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Filter out specifications that already have subspecs (to avoid nesting issues)
//       // and specifications that are already subspecs of something else
//       const filteredResults = results.filter((spec: Specification) => !spec.hasSubSpecification && !spec.parentId)

//       setSearchSubSpecResults(filteredResults)
//     } catch (error) {
//       console.error("Error searching for subspecifications:", error)
//       toast.error("Failed to search for specifications")
//     } finally {
//       setIsSearchingSubSpecs(false)
//     }
//   }

//   // Add function to link an existing specification as a subspec
//   // Fix the linkExistingSubSpec function to properly update linkedSubSpecs in edit mode
//   const linkExistingSubSpec = (spec: Specification) => {
//     console.log("Linking existing subspec:", spec)

//     if (editingSpecification) {
//       // For editing mode
//       if (!editTempSubSpecNames.includes(spec.name)) {
//         console.log("Adding to edit mode:", spec.name)
//         setEditTempSubSpecNames((prev) => [...prev, spec.name])
//         // Store the ID for API calls
//         setEditingSpecification((prev) => {
//           if (!prev) return prev
//           const currentSubSpecs = Array.isArray(prev.subSpecifications)
//             ? typeof prev.subSpecifications[0] === "string"
//               ? prev.subSpecifications
//               : prev.subSpecifications.map((s) => typeof s === "object" && "id" in s ? s.id : s)
//             : []
//           return {
//             ...prev,
//             subSpecifications: [...currentSubSpecs, spec.id],
//           }
//         })
//       }
//     } else {
//       // For new specification mode
//       if (!(newSpecification.newSubSpecifications || []).includes(spec.name)) {
//         console.log("Adding to new mode:", spec.name)
//         setNewSpecification((prev) => ({
//           ...prev,
//           newSubSpecifications: [...(prev.newSubSpecifications || []), spec.name],
//           // Store the linked subspecs for API calls
//           subSpecifications: [...(prev.subSpecifications || []), spec.id],
//         }))
//       }
//     }

//     // Clear search after linking
//     setSearchSubSpecTerm("")
//     setSearchSubSpecResults([])
//   }

//   // Add this function to update the specification
//   // Update the handleUpdateSpecification function to include subSpecs
//   // Also fix the handleUpdateSpecification function to better handle existing subspecs
//   const handleUpdateSpecification = async () => {
//     if (!editingSpecification) return

//     try {
//       console.log("Updating specification:", editingSpecification)

//       // Ensure `unit` (single string) & `units` (array) are sent correctly
//       const updateData = {
//         name: editingSpecification.name,
//         type: editingSpecification.type,
//         isRequired: editingSpecification.isRequired,
//         isActive: editingSpecification.isActive,
//         suggestions: editingSpecification.suggestions,
//         specificationGroupId: editingSpecification.specificationGroupId || null,
//         allowCustom: editingSpecification.allowCustom,
//         priority: editingSpecification.priority || 0,
//         hasDimension: editingSpecification.hasDimension,
//         hasSubSpecification: editingSpecification.hasSubSpecification,
//         // Don't include subSpecifications in the update
//         parentId: editingSpecification.parentId || null,
//         unit: editingSpecification.hasDimension
//           ? (editingSpecification.selectedUnits ?? []).length > 0
//             ? (editingSpecification.selectedUnits?.[0] ?? null)
//             : null
//           : null,
//         units: editingSpecification.hasDimension ? editingSpecification.selectedUnits : [],
//       }

//       console.log("Sending update data:", updateData)

//       const response = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(updateData),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("Error response from server:", errorData)
//         throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//       }

//       const updatedSpec = await response.json()
//       console.log("Update response from server:", updatedSpec)

//       // Handle sub specifications separately
//       if (editingSpecification.hasSubSpecification) {
//         // First, fetch existing sub specs to compare
//         const subSpecsResponse = await fetch(`${API_BASE_URL}/specifications?parentId=${editingSpecification.id}`)
//         const subSpecsData = await subSpecsResponse.json()
//         const existingSubSpecs = Array.isArray(subSpecsData) ? subSpecsData : subSpecsData.data || []
//         console.log("Existing subspecs:", existingSubSpecs)

//         // Get existing names and IDs
//         const existingNames = existingSubSpecs.map((spec: Specification) => spec.name)
//         const existingIds = existingSubSpecs.map((spec: Specification) => spec.id)

//         // Find names to add (in editTempSubSpecNames but not in existingNames)
//         const namesToAdd = editTempSubSpecNames.filter((name) => !existingNames.includes(name))
//         console.log("Names to add:", namesToAdd)

//         // Handle linked subspecs (update their parentId)
//         if (editingSpecification.subSpecifications && editingSpecification.subSpecifications.length > 0) {
//           console.log("Linking subspecs with IDs:", editingSpecification.subSpecifications)

//           // Only link specs that aren't already linked
//           const specsToLink = editingSpecification.subSpecifications.filter((id) => !existingIds.includes(id))
//           console.log("Specs to link:", specsToLink)

//           for (const subSpecId of specsToLink) {
//             try {
//               console.log(`Linking subspec ${subSpecId} to parent ${editingSpecification.id}`)
//               const linkResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecId}`, {
//                 method: "PUT",
//                 headers: {
//                   "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                   parentId: editingSpecification.id,
//                 }),
//               })

//               if (!linkResponse.ok) {
//                 const linkErrorData = await linkResponse.json()
//                 console.error(`Error linking subspec ${subSpecId}:`, linkErrorData)
//               } else {
//                 console.log(`Successfully linked subspec ${subSpecId}`)
//               }
//             } catch (linkError) {
//               console.error(`Error during linking of subspec ${subSpecId}:`, linkError)
//             }
//           }
//         }

//         // Create new sub specs (only for names that aren't linked)
//         // Get names of specs that are being linked
//         const linkedSpecNames = searchSubSpecResults
//           .filter((spec) =>
//             editingSpecification.subSpecifications?.some(
//               (subSpec) => typeof subSpec === "string" ? subSpec === spec.id : subSpec.id === spec.id
//             )
//           )
//           .map((spec) => spec.name)
//         console.log("Linked spec names:", linkedSpecNames)

//         // Filter out names that are already linked
//         const newSubSpecNames = namesToAdd.filter((name) => !linkedSpecNames.includes(name))
//         console.log("New subspec names to create:", newSubSpecNames)

//         for (const name of newSubSpecNames) {
//           const subSpecData = {
//             name,
//             type: "TEXT",
//             isRequired: false,
//             isActive: true,
//             suggestions: [],
//             allowCustom: true,
//             priority: 0,
//             parentId: editingSpecification.id,
//             specificationGroupId: editingSpecification.specificationGroupId || null,
//           }

//           console.log(`Creating new subspec with name: ${name}`)
//           await fetch(`${API_BASE_URL}/specifications`, {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify(subSpecData),
//           })
//         }

//         // Find specs to delete (in existingSubSpecs but name not in editTempSubSpecNames)
//         const specsToDelete = existingSubSpecs.filter(
//           (spec: Specification) => !editTempSubSpecNames.includes(spec.name),
//         )
//         console.log("Specs to delete:", specsToDelete)

//         // Delete removed sub specs
//         for (const spec of specsToDelete) {
//           console.log(`Deleting subspec with ID: ${spec.id}`)
//           await fetch(`${API_BASE_URL}/specifications/${spec.id}`, {
//             method: "DELETE",
//           })
//         }
//       }

//       toast.success("Specification updated successfully.")
//       setIsEditDialogOpen(false)
//       fetchSpecifications() // Refresh the list
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Function to toggle a unit selection
//   const toggleUnitSelectionNew = (unit: string) => {
//     setNewSpecification((prev) => {
//       const currentUnits = prev.selectedUnits || []
//       let updatedUnits: string[]

//       if (currentUnits.includes(unit)) {
//         // Remove the unit if it's already selected
//         updatedUnits = currentUnits.filter((u) => u !== unit)
//       } else {
//         // Add the unit if it's not already selected
//         updatedUnits = [...currentUnits, unit]
//       }

//       // Ensure at least one unit is selected
//       if (updatedUnits.length === 0 && availableUnits.length > 0) {
//         updatedUnits = [availableUnits[0]] // Default to first available unit if no units are selected
//       }

//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits, // Store as array directly
//       }
//     })
//   }

//   // Update the handleAddSpecification function to include subSpecs
//   const handleAddSpecification = async () => {
//     try {
//       console.log("Adding new specification with data:", newSpecification);
//       console.log("Linked subspecs:", newSpecification.subSpecifications);
//       console.log("New subspec names:", newSpecification.newSubSpecifications);
      
//       // Check if the name is empty
//       if (!newSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty");
//         return;
//       }
      
//       // We don't send subSpecifications directly in the API call
//       // The backend will handle creating child specifications separately
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//         hasSubSpecification: newSpecification.hasSubSpecification,
//         // Don't include subSpecifications in the API call
//         parentId: newSpecification.parentId || null,
//         specificationGroupId: newSpecification.groupId || null,
//       };

//       console.log("SPEC ID:", newSpecification.groupId);
//       console.log("Sending specification data:", specData);

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       });

//       const responseData = await response.json();
//       console.log("API RESPONSE:", responseData);

//       if (!response.ok) {
//         // Check if it's a unique constraint error
//         if (responseData.code === 'P2002' || responseData.message?.includes('Unique constraint failed')) {
//           throw new Error(`A specification with the name "${newSpecification.name}" already exists. Please use a different name.`);
//         }
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`);
//       }

//       // If we have sub specifications to create and the main spec was created successfully
//       if (newSpecification.hasSubSpecification && responseData.data && responseData.data.id) {
//         const parentId = responseData.data.id;
//         console.log("Created parent specification with ID:", parentId);

//         // Handle linked subspecs (update their parentId)
//         if (newSpecification.subSpecifications && newSpecification.subSpecifications.length > 0) {
//           console.log("Linking subspecs with IDs:", newSpecification.subSpecifications);
          
//           for (const subSpecId of newSpecification.subSpecifications) {
//             try {
//               console.log(`Linking subspec ${subSpecId} to parent ${parentId}`);
//               const linkResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecId}`, {
//                 method: "PUT",
//                 headers: {
//                   "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                   parentId: parentId,
//                 }),
//               });
              
//               if (!linkResponse.ok) {
//                 const linkErrorData = await linkResponse.json();
//                 console.error(`Error linking subspec ${subSpecId}:`, linkErrorData);
//               } else {
//                 console.log(`Successfully linked subspec ${subSpecId}`);
//               }
//             } catch (linkError) {
//               console.error(`Error during linking of subspec ${subSpecId}:`, linkError);
//             }
//           }
//         }

//         // Handle new subspecs (create them)
//         if (newSpecification.newSubSpecifications) {
//           // Filter out names that are already linked (to avoid duplicates)
//           const linkedNames = searchSubSpecResults
//             .filter((spec) => newSpecification.subSpecifications?.includes(spec.id))
//             .map((spec) => spec.name);

//           console.log("Linked spec names:", linkedNames);

//           const newSubSpecNames = newSpecification.newSubSpecifications.filter((name) => !linkedNames.includes(name));
//           console.log("New subspec names to create:", newSubSpecNames);

//           for (const subSpecName of newSubSpecNames) {
//             const subSpecData = {
//               name: subSpecName,
//               type: "TEXT",
//               isRequired: false,
//               isActive: true,
//               suggestions: [],
//               allowCustom: true,
//               priority: 0,
//               parentId: parentId,
//               specificationGroupId: newSpecification.groupId || null,
//             };

//             console.log(`Creating new subspec with name: ${subSpecName}`);
//             try {
//               const subSpecResponse = await fetch(`${API_BASE_URL}/specifications`, {
//                 method: "POST",
//                 headers: {
//                   "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(subSpecData),
//               });
              
//               if (!subSpecResponse.ok) {
//                 const subSpecErrorData = await subSpecResponse.json();
//                 console.error(`Error creating subspec ${subSpecName}:`, subSpecErrorData);
//               }
//             } catch (subSpecError) {
//               console.error(`Error during creation of subspec ${subSpecName}:`, subSpecError);
//             }
//           }
//         }
//       }

//       toast.success("New specification added successfully.");
//       setIsAddDialogOpen(false);

//       // Reset form with default unit from available units
//       setNewSpecification({
//         name: "",
//         type: "TEXT",
//         isRequired: false,
//         isActive: true,
//         suggestions: [],
//         allowCustom: true,
//         unit: null,
//         priority: 0,
//         hasDimension: false,
//         hasSubSpecification: false,
//         newSubSpecifications: [],
//         subSpecifications: [],
//         parentId: null,
//         selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
//         groupId: "",
//       });

//       fetchSpecifications(); // Refresh the list
//     } catch (error) {
//       console.error("Error adding specification:", error);
//       toast.error(`Failed to add new specification: ${error instanceof Error ? error.message : "Unknown error"}`);
//     }
//   };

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

//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Get unit display name (for showing in UI)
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

//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold ">Specifications</h1>
//         <Button
//           className="bg-primary text-white  -mr-[930px]"
//           onClick={() => (window.location.href = "/admin/specification/group")}
//         >
//           services
//         </Button>

//         <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
//           <DialogTrigger asChild>
//             <Button>New</Button>
//           </DialogTrigger>
//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>Add Board Specification</DialogTitle>
//             </DialogHeader>
//             <div className="grid gap-4 py-4">
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="name" className="text-right">
//                   Name
//                 </Label>
//                 <Input
//                   id="name"
//                   value={newSpecification.name}
//                   onChange={(e) => setNewSpecification({ ...newSpecification, name: e.target.value })}
//                   className="col-span-3"
//                 />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={newSpecification.type}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                     setNewSpecification({ ...newSpecification, type: value })
//                   }
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               {newSpecification.type === "DROPDOWN" && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="new-allow-custom" className="text-right">
//                       Allow Custom Input
//                     </Label>
//                     <div className="col-span-3 flex items-center gap-2">
//                       <Checkbox
//                         id="new-allow-custom"
//                         checked={newSpecification.allowCustom || false}
//                         onCheckedChange={(checked) =>
//                           setNewSpecification({ ...newSpecification, allowCustom: checked as boolean })
//                         }
//                       />
//                       <span className="text-sm text-muted-foreground">
//                         Allow users to enter custom values not in the suggestions list
//                       </span>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="group" className="text-right">
//                   Specification service
//                 </Label>
//                 <Select
//                   value={newSpecification.groupId || ""}
//                   onValueChange={(value) => setNewSpecification({ ...newSpecification, groupId: value })}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select a service" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {specGroups && specGroups.length > 0 ? (
//                       specGroups.map((group) => (
//                         <SelectItem key={group.id} value={group.id}>
//                           {group.name}
//                         </SelectItem>
//                       ))
//                     ) : (
//                       <div className="p-2 text-muted-foreground">No groups available</div>
//                     )}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="priority" className="text-right">
//                   Priority
//                 </Label>
//                 <Input
//                   id="priority"
//                   type="number"
//                   value={newSpecification.priority || 0}
//                   onChange={(e) =>
//                     setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
//                   }
//                   className="col-span-3"
//                   min="0"
//                 />
//               </div>
//               {/* Has Dimension option */}
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <Checkbox
//                   id="has-dimension"
//                   checked={newSpecification.hasDimension || false}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({
//                       ...newSpecification,
//                       hasDimension: checked as boolean,
//                       // If hasDimension is unchecked, clear the unit
//                       unit: checked ? newSpecification.unit : null,
//                     })
//                   }
//                 />
//               </div>
//               {/* Add the "Has Sub Spec" checkbox to the Add Dialog form
//               Find the Has Dimension option in the Add Dialog and add this after it */}
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="has-sub-spec" className="text-right">
//                   Has Sub Spec
//                 </Label>
//                 <Checkbox
//                   id="has-sub-spec"
//                   checked={newSpecification.hasSubSpecification || false}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({
//                       ...newSpecification,
//                       hasSubSpecification: checked as boolean,
//                       // If hasSubSpecification is unchecked, clear the subSpecifications
//                     })
//                   }
//                 />
//               </div>

//               {/* Now add the UI elements for searching and linking subspecs */}
//               {/* Find the section in the Add Dialog where the Sub Specs input field is added */}
//               {/* Replace it with this enhanced version that includes search functionality */}

//               {newSpecification.hasSubSpecification && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <Label className="text-right pt-2">Sub Specs</Label>
//                   <div className="col-span-3 space-y-2">
//                     {/* Search for existing subspecs */}
//                     <div className="space-y-2">
//                       <Label htmlFor="search-subspec">Search Existing Specifications</Label>
//                       <div className="flex space-x-2">
//                         <Input
//                           id="search-subspec"
//                           value={searchSubSpecTerm}
//                           onChange={(e) => {
//                             setSearchSubSpecTerm(e.target.value)
//                             if (e.target.value.trim().length > 2) {
//                               searchForSubSpecs(e.target.value)
//                             } else {
//                               setSearchSubSpecResults([])
//                             }
//                           }}
//                           placeholder="Search for existing specifications to link"
//                         />
//                       </div>

//                       {/* Search results */}
//                       {isSearchingSubSpecs && <div className="text-sm text-muted-foreground">Searching...</div>}

//                       {searchSubSpecResults.length > 0 && (
//                         <div className="border rounded-md p-2 max-h-[150px] overflow-y-auto">
//                           {searchSubSpecResults.map((spec) => (
//                             <div
//                               key={spec.id}
//                               className="flex items-center justify-between py-1 border-b last:border-b-0"
//                             >
//                               <span className="truncate">{spec.name}</span>
//                               <Button
//                                 onClick={() => linkExistingSubSpec(spec)}
//                                 size="sm"
//                                 variant="outline"
//                                 className="h-8 px-2"
//                                 disabled={(newSpecification.newSubSpecifications || []).includes(spec.name)}
//                               >
//                                 {(newSpecification.newSubSpecifications || []).includes(spec.name) ? "Linked" : "Link"}
//                               </Button>
//                             </div>
//                           ))}
//                         </div>
//                       )}

//                       {searchSubSpecTerm.trim().length > 2 &&
//                         searchSubSpecResults.length === 0 &&
//                         !isSearchingSubSpecs && (
//                           <div className="text-sm text-muted-foreground">
//                             No matching specifications found. You can add a new one below.
//                           </div>
//                         )}
//                     </div>

//                     <div className="pt-2">
//                       <Label htmlFor="new-subspec">Add New Sub Specification</Label>
//                       <div className="flex space-x-2 mt-1">
//                         <Input
//                           id="new-subspec"
//                           value={newSubSpec}
//                           onChange={(e) => setNewSubSpec(e.target.value)}
//                           placeholder="Enter a new sub specification name"
//                           onKeyPress={(e) => {
//                             if (e.key === "Enter") {
//                               e.preventDefault()
//                               handleAddNewSubSpec()
//                             }
//                           }}
//                         />
//                         <Button onClick={handleAddNewSubSpec} type="button">
//                           Add
//                         </Button>
//                       </div>
//                     </div>

//                     {(newSpecification.newSubSpecifications || []).length > 0 && (
//                       <div className="border rounded-md p-2 max-h-[150px] overflow-y-auto mt-2">
//                         <Label className="text-sm font-medium mb-1 block">Selected Sub Specifications</Label>
//                         {(newSpecification.newSubSpecifications || []).map((subSpec, index) => (
//                           <div key={index} className="flex items-center justify-between py-1 border-b last:border-b-0">
//                             <span className="truncate">{subSpec}</span>
//                             <Button
//                               onClick={() => handleRemoveNewSubSpec(index)}
//                               size="sm"
//                               variant="ghost"
//                               className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                             >
//                               <Trash2 className="h-4 w-4" />
//                               <span className="sr-only">Remove</span>
//                             </Button>
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               )}
//               {newSpecification.hasDimension && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <Label className="text-right pt-2">Units</Label>
//                   <div className="col-span-3">
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${getUnitDisplayName(newSpecification.selectedUnits[0])})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           {availableUnits.map((unit) => (
//                             <div key={unit} className="flex items-center space-x-2">
//                               <Checkbox
//                                 id={`unit-${unit}`}
//                                 checked={(newSpecification.selectedUnits || []).includes(unit)}
//                                 onCheckedChange={() => toggleUnitSelectionNew(unit)}
//                               />
//                               <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
//                     </div>
//                   </div>
//                 </div>
//               )}
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="isRequired" className="text-right">
//                   Required
//                 </Label>
//                 <Checkbox
//                   id="isRequired"
//                   checked={newSpecification.isRequired}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
//                   }
//                 />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="isActive" className="text-right">
//                   Active
//                 </Label>
//                 <Checkbox
//                   id="isActive"
//                   checked={newSpecification.isActive}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({ ...newSpecification, isActive: checked as boolean })
//                   }
//                 />
//               </div>
//             </div>
//             <Button onClick={handleAddSpecification}>Save</Button>
//           </DialogContent>
//         </Dialog>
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
//             {/* Add a column for Sub Specs in the table header */}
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
//                 {/* Add a cell for Sub Specs in the table row */}
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || (availableUnits.length > 0 ? availableUnits[0] : "")}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {spec.hasSubSpecification ? (
//                     <div className="max-w-[200px] overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: "thin" }}>
//                       <span className="text-sm text-gray-600">
//                         {spec.subSpecifications && Array.isArray(spec.subSpecifications)
//                           ? spec.subSpecifications
//                               .map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.name))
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
//               <TableCell colSpan={9} className="text-center">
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

//       {/* Edit Specification Dialog */}
//       {editingSpecification && (
//         <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
//           <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//             <DialogHeader>
//               <DialogTitle>Edit Specification</DialogTitle>
//             </DialogHeader>
//             <div className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="space-y-4">
//                   <div>
//                     <Label htmlFor="edit-name">Name</Label>
//                     <Input
//                       id="edit-name"
//                       value={editingSpecification.name}
//                       onChange={(e) => setEditingSpecification({ ...editingSpecification, name: e.target.value })}
//                       className="mt-1"
//                     />
//                   </div>

//                   <div className="space-y-4">
//                     <div>
//                       <Label htmlFor="edit-type">Type</Label>
//                       <Select
//                         value={editingSpecification.type}
//                         onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                           setEditingSpecification({ ...editingSpecification, type: value })
//                         }
//                       >
//                         <SelectTrigger id="edit-type" className="mt-1">
//                           <SelectValue placeholder="Select type" />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value="TEXT">Text</SelectItem>
//                           <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                           <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     {editingSpecification.type === "DROPDOWN" && (
//                       <div className="space-y-4">
//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="edit-allow-custom"
//                             checked={editingSpecification.allowCustom || false}
//                             onCheckedChange={(checked) =>
//                               setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                             }
//                           />
//                           <Label htmlFor="edit-allow-custom" className="font-medium">
//                             Allow Custom Input
//                             <span className="block text-sm text-muted-foreground">
//                               Allow users to enter custom values not in the suggestions list
//                             </span>
//                           </Label>
//                         </div>

//                         <div>
//                           <Label htmlFor="suggestions">Suggestions</Label>
//                           <div className="flex space-x-2 mt-1">
//                             <Input
//                               id="suggestions"
//                               value={newSuggestion}
//                               onChange={(e) => setNewSuggestion(e.target.value)}
//                               placeholder="Enter a new suggestion"
//                               onKeyPress={(e) => {
//                                 if (e.key === "Enter") {
//                                   e.preventDefault()
//                                   handleAddSuggestion()
//                                 }
//                               }}
//                             />
//                             <Button onClick={handleAddSuggestion} type="button">
//                               Add
//                             </Button>
//                           </div>
//                         </div>

//                         {editingSpecification.suggestions.length > 0 && (
//                           <div>
//                             <Label className="block mb-2">Current Suggestions</Label>
//                             <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                               {editingSpecification.suggestions.map((suggestion, index) => (
//                                 <div
//                                   key={index}
//                                   className="flex items-center justify-between py-2 border-b last:border-b-0"
//                                 >
//                                   {editingSuggestionIndex === index ? (
//                                     <div className="flex items-center w-full pr-2">
//                                       <Input
//                                         value={editingSuggestionValue}
//                                         onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                                         className="mr-2"
//                                         autoFocus
//                                         onKeyPress={(e) => {
//                                           if (e.key === "Enter") {
//                                             e.preventDefault()
//                                             handleSaveSuggestionEdit()
//                                           }
//                                         }}
//                                       />
//                                       <div className="flex space-x-1">
//                                         <Button
//                                           onClick={handleSaveSuggestionEdit}
//                                           size="sm"
//                                           variant="outline"
//                                           className="h-7 px-2"
//                                         >
//                                           Save
//                                         </Button>
//                                         <Button
//                                           onClick={handleCancelSuggestionEdit}
//                                           size="sm"
//                                           variant="outline"
//                                           className="h-7 px-2"
//                                         >
//                                           Cancel
//                                         </Button>
//                                       </div>
//                                     </div>
//                                   ) : (
//                                     <>
//                                       <span className="truncate w-[70%]">{suggestion}</span>
//                                       <div className="flex space-x-2">
//                                         <Button
//                                           onClick={() => handleEditSuggestion(index, suggestion)}
//                                           size="sm"
//                                           variant="ghost"
//                                           className="h-8 w-8 p-0"
//                                         >
//                                           <Pencil className="h-4 w-4" />
//                                           <span className="sr-only">Edit</span>
//                                         </Button>
//                                         <Button
//                                           onClick={() => {
//                                             setEditingSpecification((prev) => {
//                                               if (!prev) return prev
//                                               return {
//                                                 ...prev,
//                                                 suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                               }
//                                             })
//                                           }}
//                                           size="sm"
//                                           variant="ghost"
//                                           className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                                         >
//                                           <Trash2 className="h-4 w-4" />
//                                           <span className="sr-only">Delete</span>
//                                         </Button>
//                                       </div>
//                                     </>
//                                   )}
//                                 </div>
//                               ))}
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                   </div>

//                   <div>
//                     <Label htmlFor="edit-group">Services</Label>
//                     <Select
//                       value={editingSpecification.specificationGroupId || ""}
//                       onValueChange={(value) =>
//                         setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
//                       }
//                     >
//                       <SelectTrigger id="edit-group" className="mt-1">
//                         <SelectValue placeholder="Select a services" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         {specGroups.map((group) => (
//                           <SelectItem key={group.id} value={group.id}>
//                             {group.name}
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <div>
//                     <Label htmlFor="edit-priority">Priority</Label>
//                     <Input
//                       id="edit-priority"
//                       type="number"
//                       value={editingSpecification.priority || 0}
//                       onChange={(e) =>
//                         setEditingSpecification({
//                           ...editingSpecification,
//                           priority: Number.parseInt(e.target.value) || 0,
//                         })
//                       }
//                       className="mt-1"
//                       min="0"
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-has-dimension"
//                       checked={editingSpecification.hasDimension || false}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({
//                           ...editingSpecification,
//                           hasDimension: checked as boolean,
//                           unit: checked ? editingSpecification.unit : null,
//                         })
//                       }
//                     />
//                     <Label htmlFor="edit-has-dimension">Has Dimension</Label>
//                   </div>

//                   {/* Add the "Has Sub Spec" checkbox to the Edit Dialog form
//                   Find the Has Dimension checkbox in the Edit Dialog and add this after it */}
//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-has-sub-spec"
//                       checked={editingSpecification.hasSubSpecification || false}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({
//                           ...editingSpecification,
//                           hasSubSpecification: checked as boolean,
//                         })
//                       }
//                     />
//                     <Label htmlFor="edit-has-sub-spec">Has Sub Spec</Label>
//                   </div>

//                   {/* Add the Sub Specs input field after the Has Sub Spec checkbox in the Edit Dialog */}
//                   {editingSpecification.hasSubSpecification && (
//                     <div className="space-y-2 mt-2">
//                       <Label>Sub Specifications</Label>

//                       {/* Search for existing subspecs */}
//                       <div className="space-y-2">
//                         <Label htmlFor="edit-search-subspec">Search Existing Specifications</Label>
//                         <div className="flex space-x-2">
//                           <Input
//                             id="edit-search-subspec"
//                             value={searchSubSpecTerm}
//                             onChange={(e) => {
//                               setSearchSubSpecTerm(e.target.value)
//                               if (e.target.value.trim().length > 2) {
//                                 searchForSubSpecs(e.target.value)
//                               } else {
//                                 setSearchSubSpecResults([])
//                               }
//                             }}
//                             placeholder="Search for existing specifications to link"
//                           />
//                         </div>

//                         {/* Search results */}
//                         {isSearchingSubSpecs && <div className="text-sm text-muted-foreground">Searching...</div>}

//                         {searchSubSpecResults.length > 0 && (
//                           <div className="border rounded-md p-2 max-h-[150px] overflow-y-auto">
//                             {searchSubSpecResults.map((spec) => (
//                               <div
//                                 key={spec.id}
//                                 className="flex items-center justify-between py-1 border-b last:border-b-0"
//                               >
//                                 <span className="truncate">{spec.name}</span>
//                                 <Button
//                                   onClick={() => linkExistingSubSpec(spec)}
//                                   size="sm"
//                                   variant="outline"
//                                   className="h-8 px-2"
//                                 >
//                                   Link
//                                 </Button>
//                               </div>
//                             ))}
//                           </div>
//                         )}

//                         {searchSubSpecTerm.trim().length > 2 &&
//                           searchSubSpecResults.length === 0 &&
//                           !isSearchingSubSpecs && (
//                             <div className="text-sm text-muted-foreground">
//                               No matching specifications found. You can add a new one below.
//                             </div>
//                           )}
//                       </div>

//                       <div className="pt-2">
//                         <Label htmlFor="edit-new-subspec">Add New Sub Specification</Label>
//                         <div className="flex space-x-2 mt-1">
//                           <Input
//                             id="edit-new-subspec"
//                             value={newSubSpec}
//                             onChange={(e) => setNewSubSpec(e.target.value)}
//                             placeholder="Enter a sub specification name"
//                             onKeyPress={(e) => {
//                               if (e.key === "Enter") {
//                                 e.preventDefault()
//                                 handleAddSubSpec()
//                               }
//                             }}
//                           />
//                           <Button onClick={handleAddSubSpec} type="button">
//                             Add
//                           </Button>
//                         </div>
//                       </div>

//                       {editTempSubSpecNames.length > 0 && (
//                         <div className="border rounded-md p-2 max-h-[200px] overflow-y-auto mt-2">
//                           <Label className="text-sm font-medium mb-1 block">Selected Sub Specifications</Label>
//                           {editTempSubSpecNames.map((subSpec, index) => (
//                             <div
//                               key={index}
//                               className="flex items-center justify-between py-1 border-b last:border-b-0"
//                             >
//                               <span className="truncate">{subSpec}</span>
//                               <Button
//                                 onClick={() => handleRemoveSubSpec(index)}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Remove</span>
//                               </Button>
//                             </div>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   )}

//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-isRequired"
//                       checked={editingSpecification.isRequired}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({ ...editingSpecification, isRequired: checked as boolean })
//                       }
//                     />
//                     <Label htmlFor="edit-isRequired">Required</Label>
//                   </div>

//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-isActive"
//                       checked={editingSpecification.isActive}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({ ...editingSpecification, isActive: checked as boolean })
//                       }
//                     />
//                     <Label htmlFor="edit-isActive">Active</Label>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end space-x-2 pt-4">
//                 <Button onClick={() => setIsEditDialogOpen(false)} variant="outline">
//                   Cancel
//                 </Button>
//                 <Button onClick={handleUpdateSpecification}>Save Changes</Button>
//               </div>
//             </div>
//           </DialogContent>
//         </Dialog>
//       )}
//     </div>
//   )
// }



















"use client"

import { type ReactNode, useEffect, useState, useCallback } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ChevronLeft, ChevronRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react"

// Update the Specification interface to correctly handle subSpecifications as a relationship
interface Specification {
  specificationGroupName: ReactNode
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
  // subSpecifications is a relationship to other specifications, not an array of strings
  subSpecifications?: string[] | Specification[] // Store IDs of linked subspecs
  selectedUnits?: string[]
  specificationGroupId?: string
  linkedSubSpecs?: string[] // Add this property to store IDs of linked subspecs
}

// Update the NewSpecification interface similarly
interface NewSpecification {
  name: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN"
  isRequired: boolean
  isActive: boolean
  suggestions: string[]
  allowCustom: boolean
  unit?: string[] | null
  priority?: number
  hasDimension?: boolean
  hasSubSpecification?: boolean
  parentId?: string | null
  // We'll use this for UI purposes only
  newSubSpecifications?: string[]
  subSpecifications?: string[] // Store IDs of linked subspecs
  selectedUnits?: string[]
  groupId?: string
  linkedSubSpecs?: string[] // Add this property to store IDs of linked subspecs
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function PCBSpecifications() {
  const [specifications, setSpecifications] = useState<Specification[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  // Add these state variables inside the PCBSpecifications component, near the other useState declarations
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
  const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
  const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
  const [availableUnits, setAvailableUnits] = useState<string[]>([])
  // Add state for new sub specification input
  const [newSubSpec, setNewSubSpec] = useState("")
  // Add these state variables near the other useState declarations
  const [searchSubSpecTerm, setSearchSubSpecTerm] = useState("")
  const [searchSubSpecResults, setSearchSubSpecResults] = useState<Specification[]>([])
  const [isSearchingSubSpecs, setIsSearchingSubSpecs] = useState(false)
  // Update the initial state for newSpecification
  const [newSpecification, setNewSpecification] = useState<NewSpecification>({
    name: "",
    type: "TEXT",
    isRequired: false,
    isActive: true,
    suggestions: [],
    allowCustom: true,
    unit: null,
    priority: 0,
    hasDimension: false,
    hasSubSpecification: false,
    newSubSpecifications: [], // For UI display only
    subSpecifications: [], // Initialize with the provided ID
    parentId: null,
    selectedUnits: [], // Will be populated with first unit from API
    linkedSubSpecs: [], // Initialize as empty array
    groupId: "",
  })
  const [newSuggestion, setNewSuggestion] = useState("")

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

        // Set default unit for new specification if units are available
        if (units.length > 0) {
          setNewSpecification((prev) => ({
            ...prev,
            selectedUnits: [units[0]],
          }))
        }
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
        console.log("Fetched Specification Groups:", data) // Log response to debug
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

  const [editTempSubSpecNames, setEditTempSubSpecNames] = useState<string[]>([])

  // Update the handleEdit function
  const handleEdit = (spec: Specification) => {
    console.log("Editing specification:", spec)

    // Parse units correctly
    const hasDimension = spec.hasDimension || false
    let selectedUnits: string[] = []

    if (hasDimension) {
      if (Array.isArray(spec.units) && spec.units.length > 0) {
        selectedUnits = [...spec.units]
      } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
        selectedUnits = [spec.unit]
      }
    }

    // If hasDimension is true and no units are selected, use the first available unit
    if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
      selectedUnits = [availableUnits[0]]
    }

    // Extract sub specification names if they exist
    const subSpecNames =
      spec.subSpecifications && Array.isArray(spec.subSpecifications)
        ? spec.subSpecifications.map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.name))
        : []

    // Set the editing specification with properly parsed units
    setEditingSpecification({
      ...spec,
      selectedUnits: selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
      specificationGroupId: spec.specificationGroupId || undefined,
    })

    // Set the temporary sub spec names for editing
    setEditTempSubSpecNames(subSpecNames)

    setIsEditDialogOpen(true)
  }

  // Add these functions for editing suggestions
  const handleEditSuggestion = (index: number, value: string) => {
    setEditingSuggestionIndex(index)
    setEditingSuggestionValue(value)
  }

  const handleSaveSuggestionEdit = () => {
    if (editingSuggestionIndex !== null && editingSuggestionValue.trim() !== "" && editingSpecification) {
      setEditingSpecification((prev) => {
        if (!prev) return prev
        return {
          ...prev,
          suggestions: prev.suggestions.map((suggestion, i) =>
            i === editingSuggestionIndex ? editingSuggestionValue.trim() : suggestion,
          ),
        }
      })
      setEditingSuggestionIndex(null)
      setEditingSuggestionValue("")
    }
  }

  const handleCancelSuggestionEdit = () => {
    setEditingSuggestionIndex(null)
    setEditingSuggestionValue("")
  }

  const handleAddSuggestion = () => {
    if (newSuggestion.trim() !== "" && editingSpecification) {
      setEditingSpecification((prev) => {
        if (!prev) return prev
        return {
          ...prev,
          suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
        }
      })
      setNewSuggestion("")
    }
  }

  // Add this function to toggle unit selection
  const toggleUnitSelection = (unit: string) => {
    if (!editingSpecification) return

    setEditingSpecification((prev) => {
      if (!prev) return prev

      const currentUnits = prev.selectedUnits || []
      let updatedUnits: string[]

      if (currentUnits.includes(unit)) {
        updatedUnits = currentUnits.filter((u) => u !== unit)
      } else {
        updatedUnits = [...currentUnits, unit]
      }

      return {
        ...prev,
        selectedUnits: updatedUnits,
        unit: updatedUnits.length > 0 ? updatedUnits : null,
      }
    })
  }

  // Add function to handle adding a sub specification
  const handleAddSubSpec = () => {
    if (newSubSpec.trim() !== "" && editingSpecification) {
      setEditTempSubSpecNames((prev) => [...prev, newSubSpec.trim()])
      setNewSubSpec("")
    }
  }

  // Add function to handle adding a sub specification for new specifications
  const handleAddNewSubSpec = () => {
    if (newSubSpec.trim() !== "") {
      setNewSpecification((prev) => ({
        ...prev,
        newSubSpecifications: [...(prev.newSubSpecifications || []), newSubSpec.trim()],
      }))
      setNewSubSpec("")
    }
  }

  // Add function to remove a sub specification
  const handleRemoveSubSpec = (index: number) => {
    setEditTempSubSpecNames((prev) => prev.filter((_, i) => i !== index))
  }

  // Add function to remove a sub specification from new specification
  const handleRemoveNewSubSpec = (index: number) => {
    setNewSpecification((prev) => ({
      ...prev,
      newSubSpecifications: (prev.newSubSpecifications || []).filter((_, i) => i !== index),
    }))
  }

  // Add this function to search for existing subspecifications
  const searchForSubSpecs = async (term: string) => {
    if (!term.trim()) {
      setSearchSubSpecResults([])
      return
    }

    setIsSearchingSubSpecs(true)
    try {
      // Search for specifications that could be used as subspecs
      const response = await fetch(`${API_BASE_URL}/specifications?search=${encodeURIComponent(term)}`)
      if (!response.ok) throw new Error("Failed to search specifications")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []

      // Filter out specifications that already have subspecs (to avoid nesting issues)
      // and specifications that are already subspecs of something else
      const filteredResults = results.filter((spec: Specification) => !spec.hasSubSpecification && !spec.parentId)

      setSearchSubSpecResults(filteredResults)
    } catch (error) {
      console.error("Error searching for subspecifications:", error)
      toast.error("Failed to search for specifications")
    } finally {
      setIsSearchingSubSpecs(false)
    }
  }

  // Add function to link an existing specification as a subspec
  // Fix the linkExistingSubSpec function to properly update linkedSubSpecs in edit mode
  const linkExistingSubSpec = (spec: Specification) => {
    console.log("Linking existing subspec:", spec)

    if (editingSpecification) {
      // For editing mode
      if (!editTempSubSpecNames.includes(spec.name)) {
        console.log("Adding to edit mode:", spec.name)
        setEditTempSubSpecNames((prev) => [...prev, spec.name])
        // Store the ID for API calls
        setEditingSpecification((prev) => {
          if (!prev) return prev
          const currentSubSpecs = Array.isArray(prev.subSpecifications)
            ? typeof prev.subSpecifications[0] === "string"
              ? prev.subSpecifications
              : prev.subSpecifications.map((s) => (typeof s === "object" && "id" in s ? s.id : s))
            : []
          return {
            ...prev,
            subSpecifications: [...currentSubSpecs, spec.id],
          }
        })
      }
    } else {
      // For new specification mode
      if (!(newSpecification.newSubSpecifications || []).includes(spec.name)) {
        console.log("Adding to new mode:", spec.name)
        setNewSpecification((prev) => ({
          ...prev,
          newSubSpecifications: [...(prev.newSubSpecifications || []), spec.name],
          // Store the linked subspecs for API calls
          subSpecifications: [...(prev.subSpecifications || []), spec.id],
        }))
      }
    }

    // Clear search after linking
    setSearchSubSpecTerm("")
    setSearchSubSpecResults([])
  }

  // Add this function to update the specification
  // Update the handleUpdateSpecification function to include subSpecs
  // Also fix the handleUpdateSpecification function to better handle existing subspecs
  const handleUpdateSpecification = async () => {
    if (!editingSpecification) return

    try {
      console.log("Updating specification:", editingSpecification)

      // Ensure `unit` (single string) & `units` (array) are sent correctly
      const updateData = {
        name: editingSpecification.name,
        type: editingSpecification.type,
        isRequired: editingSpecification.isRequired,
        isActive: editingSpecification.isActive,
        suggestions: editingSpecification.suggestions,
        specificationGroupId: editingSpecification.specificationGroupId || null,
        allowCustom: editingSpecification.allowCustom,
        priority: editingSpecification.priority || 0,
        hasDimension: editingSpecification.hasDimension,
        hasSubSpecification: editingSpecification.hasSubSpecification,
        // Don't include subSpecifications in the update
        parentId: editingSpecification.parentId || null,
        unit: editingSpecification.hasDimension
          ? (editingSpecification.selectedUnits ?? []).length > 0
            ? (editingSpecification.selectedUnits?.[0] ?? null)
            : null
          : null,
        units: editingSpecification.hasDimension ? editingSpecification.selectedUnits : [],
      }

      console.log("Sending update data:", updateData)

      const response = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error("Error response from server:", errorData)
        throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
      }

      const updatedSpec = await response.json()
      console.log("Update response from server:", updatedSpec)

      // Handle sub specifications separately
      if (editingSpecification.hasSubSpecification) {
        // First, fetch existing sub specs to compare
        const subSpecsResponse = await fetch(`${API_BASE_URL}/specifications?parentId=${editingSpecification.id}`)
        const subSpecsData = await subSpecsResponse.json()
        const existingSubSpecs = Array.isArray(subSpecsData) ? subSpecsData : subSpecsData.data || []
        console.log("Existing subspecs:", existingSubSpecs)

        // Get existing names and IDs
        const existingNames = existingSubSpecs.map((spec: Specification) => spec.name)
        const existingIds = existingSubSpecs.map((spec: Specification) => spec.id)

        // Find names to add (in editTempSubSpecNames but not in existingNames)
        const namesToAdd = editTempSubSpecNames.filter((name) => !existingNames.includes(name))
        console.log("Names to add:", namesToAdd)

        // Handle linked subspecs (update their parentId)
        if (editingSpecification.subSpecifications && editingSpecification.subSpecifications.length > 0) {
          console.log("Linking subspecs with IDs:", editingSpecification.subSpecifications)

          // Only link specs that aren't already linked
          const specsToLink = editingSpecification.subSpecifications.filter((id) => !existingIds.includes(id))
          console.log("Specs to link:", specsToLink)

          for (const subSpecId of specsToLink) {
            try {
              console.log(`Linking subspec ${subSpecId} to parent ${editingSpecification.id}`)
              const linkResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecId}`, {
                method: "PUT",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  parentId: editingSpecification.id,
                }),
              })

              if (!linkResponse.ok) {
                const linkErrorData = await linkResponse.json()
                console.error(`Error linking subspec ${subSpecId}:`, linkErrorData)
              } else {
                console.log(`Successfully linked subspec ${subSpecId}`)
              }
            } catch (linkError) {
              console.error(`Error during linking of subspec ${subSpecId}:`, linkError)
            }
          }
        }

        // Create new sub specs (only for names that aren't linked)
        // Get names of specs that are being linked
        const linkedSpecNames = searchSubSpecResults
          .filter((spec) =>
            editingSpecification.subSpecifications?.some((subSpec) =>
              typeof subSpec === "string" ? subSpec === spec.id : subSpec.id === spec.id,
            ),
          )
          .map((spec) => spec.name)
        console.log("Linked spec names:", linkedSpecNames)

        // Filter out names that are already linked
        const newSubSpecNames = namesToAdd.filter((name) => !linkedSpecNames.includes(name))
        console.log("New subspec names to create:", newSubSpecNames)

        for (const name of newSubSpecNames) {
          const subSpecData = {
            name,
            type: "TEXT",
            isRequired: false,
            isActive: true,
            suggestions: [],
            allowCustom: true,
            priority: 0,
            parentId: editingSpecification.id,
            specificationGroupId: editingSpecification.specificationGroupId || null,
          }

          console.log(`Creating new subspec with name: ${name}`)
          await fetch(`${API_BASE_URL}/specifications`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(subSpecData),
          })
        }

        // Find specs to delete (in existingSubSpecs but name not in editTempSubSpecNames)
        const specsToDelete = existingSubSpecs.filter(
          (spec: Specification) => !editTempSubSpecNames.includes(spec.name),
        )
        console.log("Specs to delete:", specsToDelete)

        // Delete removed sub specs
        for (const spec of specsToDelete) {
          console.log(`Deleting subspec with ID: ${spec.id}`)
          await fetch(`${API_BASE_URL}/specifications/${spec.id}`, {
            method: "DELETE",
          })
        }
      }

      toast.success("Specification updated successfully.")
      setIsEditDialogOpen(false)
      fetchSpecifications() // Refresh the list
    } catch (error) {
      console.error("Error updating specification:", error)
      toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  // Function to toggle a unit selection
  const toggleUnitSelectionNew = (unit: string) => {
    setNewSpecification((prev) => {
      const currentUnits = prev.selectedUnits || []
      let updatedUnits: string[]

      if (currentUnits.includes(unit)) {
        // Remove the unit if it's already selected
        updatedUnits = currentUnits.filter((u) => u !== unit)
      } else {
        // Add the unit if it's not already selected
        updatedUnits = [...currentUnits, unit]
      }

      // Ensure at least one unit is selected
      if (updatedUnits.length === 0 && availableUnits.length > 0) {
        updatedUnits = [availableUnits[0]] // Default to first available unit if no units are selected
      }

      return {
        ...prev,
        selectedUnits: updatedUnits,
        unit: updatedUnits, // Store as array directly
      }
    })
  }

  // Update the handleAddSpecification function to include subSpecs
  const handleAddSpecification = async () => {
    try {
      console.log("Adding new specification with data:", newSpecification)
      console.log("Linked subspecs:", newSpecification.subSpecifications)
      console.log("New subspec names:", newSpecification.newSubSpecifications)

      // Check if the name is empty
      if (!newSpecification.name.trim()) {
        toast.error("Specification name cannot be empty")
        return
      }

      // We don't send subSpecifications directly in the API call
      // The backend will handle creating child specifications separately
      const specData = {
        name: newSpecification.name,
        type: newSpecification.type,
        isRequired: newSpecification.isRequired,
        isActive: newSpecification.isActive,
        suggestions: newSpecification.suggestions,
        allowCustom: newSpecification.allowCustom,
        priority: newSpecification.priority || 0,
        unit: newSpecification.hasDimension ? newSpecification.unit : null,
        hasSubSpecification: newSpecification.hasSubSpecification,
        // Don't include subSpecifications in the API call
        parentId: newSpecification.parentId || null,
        specificationGroupId: newSpecification.groupId || null,
      }

      console.log("SPEC ID:", newSpecification.groupId)
      console.log("Sending specification data:", specData)

      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(specData),
      })

      const responseData = await response.json()
      console.log("API RESPONSE:", responseData)

      if (!response.ok) {
        // Check if it's a unique constraint error
        if (responseData.code === "P2002" || responseData.message?.includes("Unique constraint failed")) {
          throw new Error(
            `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
          )
        }
        throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
      }

      // If we have sub specifications to create and the main spec was created successfully
      if (newSpecification.hasSubSpecification && responseData.data && responseData.data.id) {
        const parentId = responseData.data.id
        console.log("Created parent specification with ID:", parentId)

        // Handle linked subspecs (update their parentId)
        if (newSpecification.subSpecifications && newSpecification.subSpecifications.length > 0) {
          console.log("Linking subspecs with IDs:", newSpecification.subSpecifications)

          for (const subSpecId of newSpecification.subSpecifications) {
            try {
              console.log(`Linking subspec ${subSpecId} to parent ${parentId}`)
              const linkResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecId}`, {
                method: "PUT",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  parentId: parentId,
                }),
              })

              if (!linkResponse.ok) {
                const linkErrorData = await linkResponse.json()
                console.error(`Error linking subspec ${subSpecId}:`, linkErrorData)
              } else {
                console.log(`Successfully linked subspec ${subSpecId}`)
              }
            } catch (linkError) {
              console.error(`Error during linking of subspec ${subSpecId}:`, linkError)
            }
          }
        }

        // Handle new subspecs (create them)
        if (newSpecification.newSubSpecifications) {
          // Filter out names that are already linked (to avoid duplicates)
          const linkedNames = searchSubSpecResults
            .filter((spec) => newSpecification.subSpecifications?.includes(spec.id))
            .map((spec) => spec.name)

          console.log("Linked spec names:", linkedNames)

          const newSubSpecNames = newSpecification.newSubSpecifications.filter((name) => !linkedNames.includes(name))
          console.log("New subspec names to create:", newSubSpecNames)

          for (const subSpecName of newSubSpecNames) {
            const subSpecData = {
              name: subSpecName,
              type: "TEXT",
              isRequired: false,
              isActive: true,
              suggestions: [],
              allowCustom: true,
              priority: 0,
              parentId: parentId,
              specificationGroupId: newSpecification.groupId || null,
            }

            console.log(`Creating new subspec with name: ${subSpecName}`)
            try {
              const subSpecResponse = await fetch(`${API_BASE_URL}/specifications`, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(subSpecData),
              })

              if (!subSpecResponse.ok) {
                const subSpecErrorData = await subSpecResponse.json()
                console.error(`Error creating subspec ${subSpecName}:`, subSpecErrorData)
              }
            } catch (subSpecError) {
              console.error(`Error during creation of subspec ${subSpecName}:`, subSpecError)
            }
          }
        }
      }

      toast.success("New specification added successfully.")
      setIsAddDialogOpen(false)

      // Reset form with default unit from available units
      setNewSpecification({
        name: "",
        type: "TEXT",
        isRequired: false,
        isActive: true,
        suggestions: [],
        allowCustom: true,
        unit: null,
        priority: 0,
        hasDimension: false,
        hasSubSpecification: false,
        newSubSpecifications: [],
        subSpecifications: [],
        parentId: null,
        selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
        groupId: "",
      })

      fetchSpecifications() // Refresh the list
    } catch (error) {
      console.error("Error adding specification:", error)
      toast.error(`Failed to add new specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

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

  const formatSpecificationType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  // Get unit display name (for showing in UI)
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

  return (
    <div className="container mx-auto py-10 overflow-hidden">
      <div className="flex justify-between items-center mb-5">
        <h1 className="md:text-2xl text-lg font-bold ">Specifications</h1>
        <Button
          className="bg-primary text-white  -mr-[930px]"
          onClick={() => (window.location.href = "/admin/specification/group")}
        >
          services
        </Button>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>New</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Board Specification</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  value={newSpecification.name}
                  onChange={(e) => setNewSpecification({ ...newSpecification, name: e.target.value })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">
                  Type
                </Label>
                <Select
                  value={newSpecification.type}
                  onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
                    setNewSpecification({ ...newSpecification, type: value })
                  }
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TEXT">Text</SelectItem>
                    <SelectItem value="CHECKBOX">Checkbox</SelectItem>
                    <SelectItem value="DROPDOWN">Dropdown</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {newSpecification.type === "DROPDOWN" && (
                <>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="suggestions" className="text-right">
                      Suggestions
                    </Label>
                    <Input
                      id="suggestions"
                      value={newSpecification.suggestions.join(", ")}
                      onChange={(e) =>
                        setNewSpecification({
                          ...newSpecification,
                          suggestions: e.target.value.split(",").map((s) => s.trim()),
                        })
                      }
                      className="col-span-3"
                      placeholder="Comma-separated values"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="new-allow-custom" className="text-right">
                      Allow Custom Input
                    </Label>
                    <div className="col-span-3 flex items-center gap-2">
                      <Checkbox
                        id="new-allow-custom"
                        checked={newSpecification.allowCustom || false}
                        onCheckedChange={(checked) =>
                          setNewSpecification({ ...newSpecification, allowCustom: checked as boolean })
                        }
                      />
                      <span className="text-sm text-muted-foreground">
                        Allow users to enter custom values not in the suggestions list
                      </span>
                    </div>
                  </div>
                </>
              )}

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="group" className="text-right">
                  Specification service
                </Label>
                <Select
                  value={newSpecification.groupId || ""}
                  onValueChange={(value) => setNewSpecification({ ...newSpecification, groupId: value })}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {specGroups && specGroups.length > 0 ? (
                      specGroups.map((group) => (
                        <SelectItem key={group.id} value={group.id}>
                          {group.name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="p-2 text-muted-foreground">No groups available</div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="priority" className="text-right">
                  Priority
                </Label>
                <Input
                  id="priority"
                  type="number"
                  value={newSpecification.priority || 0}
                  onChange={(e) =>
                    setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
                  }
                  className="col-span-3"
                  min="0"
                />
              </div>
              {/* Has Dimension option */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="has-dimension" className="text-right">
                  Has Dimension
                </Label>
                <Checkbox
                  id="has-dimension"
                  checked={newSpecification.hasDimension || false}
                  onCheckedChange={(checked) =>
                    setNewSpecification({
                      ...newSpecification,
                      hasDimension: checked as boolean,
                      // If hasDimension is unchecked, clear the unit
                      unit: checked ? newSpecification.unit : null,
                    })
                  }
                />
              </div>
              {/* Add the "Has Sub Spec" checkbox to the Add Dialog form
              Find the Has Dimension option in the Add Dialog and add this after it */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="has-sub-spec" className="text-right">
                  Has Sub Spec
                </Label>
                <Checkbox
                  id="has-sub-spec"
                  checked={newSpecification.hasSubSpecification || false}
                  onCheckedChange={(checked) =>
                    setNewSpecification({
                      ...newSpecification,
                      hasSubSpecification: checked as boolean,
                      // If hasSubSpecification is unchecked, clear the subSpecifications
                    })
                  }
                />
              </div>

              {/* Now add the UI elements for searching and linking subspecs */}
              {/* Find the section in the Add Dialog where the Sub Specs input field is added */}
              {/* Replace it with this enhanced version that includes search functionality */}

              {newSpecification.hasSubSpecification && (
                <div className="grid grid-cols-4 items-start gap-4">
                  <Label className="text-right pt-2">Sub Specs</Label>
                  <div className="col-span-3 space-y-2">
                    {/* Search for existing subspecs */}
                    <div className="space-y-2">
                      <Label htmlFor="search-subspec">Search Existing Specifications</Label>
                      <div className="flex space-x-2">
                        <Input
                          id="search-subspec"
                          value={searchSubSpecTerm}
                          onChange={(e) => {
                            setSearchSubSpecTerm(e.target.value)
                            if (e.target.value.trim().length > 2) {
                              searchForSubSpecs(e.target.value)
                            } else {
                              setSearchSubSpecResults([])
                            }
                          }}
                          placeholder="Search for existing specifications to link"
                        />
                      </div>

                      {/* Search results */}
                      {isSearchingSubSpecs && <div className="text-sm text-muted-foreground">Searching...</div>}

                      {searchSubSpecResults.length > 0 && (
                        <div className="border rounded-md p-2 max-h-[150px] overflow-y-auto">
                          {searchSubSpecResults.map((spec) => (
                            <div
                              key={spec.id}
                              className="flex items-center justify-between py-1 border-b last:border-b-0"
                            >
                              <span className="truncate">{spec.name}</span>
                              <Button
                                onClick={() => linkExistingSubSpec(spec)}
                                size="sm"
                                variant="outline"
                                className="h-8 px-2"
                                disabled={(newSpecification.newSubSpecifications || []).includes(spec.name)}
                              >
                                {(newSpecification.newSubSpecifications || []).includes(spec.name) ? "Linked" : "Link"}
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}

                      {searchSubSpecTerm.trim().length > 2 &&
                        searchSubSpecResults.length === 0 &&
                        !isSearchingSubSpecs && (
                          <div className="text-sm text-muted-foreground">
                            No matching specifications found. You can add a new one below.
                          </div>
                        )}
                    </div>

                    <div className="pt-2">
                      <Label htmlFor="new-subspec">Add New Sub Specification</Label>
                      <div className="flex space-x-2 mt-1">
                        <Input
                          id="new-subspec"
                          value={newSubSpec}
                          onChange={(e) => setNewSubSpec(e.target.value)}
                          placeholder="Enter a new sub specification name"
                          onKeyPress={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault()
                              handleAddNewSubSpec()
                            }
                          }}
                        />
                        <Button onClick={handleAddNewSubSpec} type="button">
                          Add
                        </Button>
                      </div>
                    </div>

                    {(newSpecification.newSubSpecifications || []).length > 0 && (
                      <div className="border rounded-md p-2 max-h-[150px] overflow-y-auto mt-2">
                        <Label className="text-sm font-medium mb-1 block">Selected Sub Specifications</Label>
                        {(newSpecification.newSubSpecifications || []).map((subSpec, index) => (
                          <div key={index} className="flex items-center justify-between py-1 border-b last:border-b-0">
                            <span className="truncate">{subSpec}</span>
                            <Button
                              onClick={() => handleRemoveNewSubSpec(index)}
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Remove</span>
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
              {newSpecification.hasDimension && (
                <div className="grid grid-cols-4 items-start gap-4">
                  <Label className="text-right pt-2">Units</Label>
                  <div className="col-span-3">
                    <Select
                      value={
                        newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
                      }
                      onValueChange={(value) => {
                        if (value !== "multiple") {
                          // If a single unit is selected, update the selectedUnits array
                          setNewSpecification((prev) => ({
                            ...prev,
                            selectedUnits: [value],
                            unit: [value], // Store as array
                          }))
                        }
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select units">
                          {newSpecification.selectedUnits?.length === 0
                            ? "Select units"
                            : newSpecification.selectedUnits?.length === 1
                              ? `${newSpecification.selectedUnits[0]} (${getUnitDisplayName(newSpecification.selectedUnits[0])})`
                              : `${newSpecification.selectedUnits?.length} units selected`}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <div className="p-2 space-y-2">
                          {availableUnits.map((unit) => (
                            <div key={unit} className="flex items-center space-x-2">
                              <Checkbox
                                id={`unit-${unit}`}
                                checked={(newSpecification.selectedUnits || []).includes(unit)}
                                onCheckedChange={() => toggleUnitSelectionNew(unit)}
                              />
                              <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
                            </div>
                          ))}
                        </div>
                      </SelectContent>
                    </Select>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
                    </div>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="isRequired" className="text-right">
                  Required
                </Label>
                <Checkbox
                  id="isRequired"
                  checked={newSpecification.isRequired}
                  onCheckedChange={(checked) =>
                    setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
                  }
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="isActive" className="text-right">
                  Active
                </Label>
                <Checkbox
                  id="isActive"
                  checked={newSpecification.isActive}
                  onCheckedChange={(checked) =>
                    setNewSpecification({ ...newSpecification, isActive: checked as boolean })
                  }
                />
              </div>
            </div>
            <Button onClick={handleAddSpecification}>Save</Button>
          </DialogContent>
        </Dialog>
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
            {/* Add a column for Sub Specs in the table header */}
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
                {/* Add a cell for Sub Specs in the table row */}
                <TableCell>
                  {spec.hasDimension ? (
                    <div>
                      {spec.selectedUnits && spec.selectedUnits.length > 0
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
                  {spec.hasSubSpecification ? (
                    <div className="max-w-[200px] overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: "thin" }}>
                      <span className="text-sm text-gray-600">
                        {spec.subSpecifications && Array.isArray(spec.subSpecifications)
                          ? spec.subSpecifications
                              .map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.name))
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
              <TableCell colSpan={9} className="text-center">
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

      {/* Edit Specification Dialog */}
      {editingSpecification && (
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Specification</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="edit-name">Name</Label>
                    <Input
                      id="edit-name"
                      value={editingSpecification.name}
                      onChange={(e) => setEditingSpecification({ ...editingSpecification, name: e.target.value })}
                      className="mt-1"
                    />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="edit-type">Type</Label>
                      <Select
                        value={editingSpecification.type}
                        onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
                          setEditingSpecification({ ...editingSpecification, type: value })
                        }
                      >
                        <SelectTrigger id="edit-type" className="mt-1">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="TEXT">Text</SelectItem>
                          <SelectItem value="CHECKBOX">Checkbox</SelectItem>
                          <SelectItem value="DROPDOWN">Dropdown</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {editingSpecification.type === "DROPDOWN" && (
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="edit-allow-custom"
                            checked={editingSpecification.allowCustom || false}
                            onCheckedChange={(checked) =>
                              setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
                            }
                          />
                          <Label htmlFor="edit-allow-custom" className="font-medium">
                            Allow Custom Input
                            <span className="block text-sm text-muted-foreground">
                              Allow users to enter custom values not in the suggestions list
                            </span>
                          </Label>
                        </div>

                        <div>
                          <Label htmlFor="suggestions">Suggestions</Label>
                          <div className="flex space-x-2 mt-1">
                            <Input
                              id="suggestions"
                              value={newSuggestion}
                              onChange={(e) => setNewSuggestion(e.target.value)}
                              placeholder="Enter a new suggestion"
                              onKeyPress={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault()
                                  handleAddSuggestion()
                                }
                              }}
                            />
                            <Button onClick={handleAddSuggestion} type="button">
                              Add
                            </Button>
                          </div>
                        </div>

                        {editingSpecification.suggestions.length > 0 && (
                          <div>
                            <Label className="block mb-2">Current Suggestions</Label>
                            <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
                              {editingSpecification.suggestions.map((suggestion, index) => (
                                <div
                                  key={index}
                                  className="flex items-center justify-between py-2 border-b last:border-b-0"
                                >
                                  {editingSuggestionIndex === index ? (
                                    <div className="flex items-center w-full pr-2">
                                      <Input
                                        value={editingSuggestionValue}
                                        onChange={(e) => setEditingSuggestionValue(e.target.value)}
                                        className="mr-2"
                                        autoFocus
                                        onKeyPress={(e) => {
                                          if (e.key === "Enter") {
                                            e.preventDefault()
                                            handleSaveSuggestionEdit()
                                          }
                                        }}
                                      />
                                      <div className="flex space-x-1">
                                        <Button
                                          onClick={handleSaveSuggestionEdit}
                                          size="sm"
                                          variant="outline"
                                          className="h-7 px-2"
                                        >
                                          Save
                                        </Button>
                                        <Button
                                          onClick={handleCancelSuggestionEdit}
                                          size="sm"
                                          variant="outline"
                                          className="h-7 px-2"
                                        >
                                          Cancel
                                        </Button>
                                      </div>
                                    </div>
                                  ) : (
                                    <>
                                      <span className="truncate w-[70%]">{suggestion}</span>
                                      <div className="flex space-x-2">
                                        <Button
                                          onClick={() => handleEditSuggestion(index, suggestion)}
                                          size="sm"
                                          variant="ghost"
                                          className="h-8 w-8 p-0"
                                        >
                                          <Pencil className="h-4 w-4" />
                                          <span className="sr-only">Edit</span>
                                        </Button>
                                        <Button
                                          onClick={() => {
                                            setEditingSpecification((prev) => {
                                              if (!prev) return prev
                                              return {
                                                ...prev,
                                                suggestions: prev.suggestions.filter((_, i) => i !== index),
                                              }
                                            })
                                          }}
                                          size="sm"
                                          variant="ghost"
                                          className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                                        >
                                          <Trash2 className="h-4 w-4" />
                                          <span className="sr-only">Delete</span>
                                        </Button>
                                      </div>
                                    </>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="edit-group">Services</Label>
                    <Select
                      value={editingSpecification.specificationGroupId || ""}
                      onValueChange={(value) =>
                        setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
                      }
                    >
                      <SelectTrigger id="edit-group" className="mt-1">
                        <SelectValue placeholder="Select a services" />
                      </SelectTrigger>
                      <SelectContent>
                        {specGroups.map((group) => (
                          <SelectItem key={group.id} value={group.id}>
                            {group.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="edit-priority">Priority</Label>
                    <Input
                      id="edit-priority"
                      type="number"
                      value={editingSpecification.priority || 0}
                      onChange={(e) =>
                        setEditingSpecification({
                          ...editingSpecification,
                          priority: Number.parseInt(e.target.value) || 0,
                        })
                      }
                      className="mt-1"
                      min="0"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="edit-has-dimension"
                      checked={editingSpecification.hasDimension || false}
                      onCheckedChange={(checked) =>
                        setEditingSpecification({
                          ...editingSpecification,
                          hasDimension: checked as boolean,
                          unit: checked ? editingSpecification.unit : null,
                        })
                      }
                    />
                    <Label htmlFor="edit-has-dimension">Has Dimension</Label>
                  </div>

                  {/* Add the "Has Sub Spec" checkbox to the Edit Dialog form
                  Find the Has Dimension checkbox in the Edit Dialog and add this after it */}
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="edit-has-sub-spec"
                      checked={editingSpecification.hasSubSpecification || false}
                      onCheckedChange={(checked) =>
                        setEditingSpecification({
                          ...editingSpecification,
                          hasSubSpecification: checked as boolean,
                        })
                      }
                    />
                    <Label htmlFor="edit-has-sub-spec">Has Sub Spec</Label>
                  </div>

                  {/* Add the Sub Specs input field after the Has Sub Spec checkbox in the Edit Dialog */}
                  {editingSpecification.hasSubSpecification && (
                    <div className="space-y-2 mt-2">
                      <Label>Sub Specifications</Label>

                      {/* Search for existing subspecs */}
                      <div className="space-y-2">
                        <Label htmlFor="edit-search-subspec">Search Existing Specifications</Label>
                        <div className="flex space-x-2">
                          <Input
                            id="edit-search-subspec"
                            value={searchSubSpecTerm}
                            onChange={(e) => {
                              setSearchSubSpecTerm(e.target.value)
                              if (e.target.value.trim().length > 2) {
                                searchForSubSpecs(e.target.value)
                              } else {
                                setSearchSubSpecResults([])
                              }
                            }}
                            placeholder="Search for existing specifications to link"
                          />
                        </div>

                        {/* Search results */}
                        {isSearchingSubSpecs && <div className="text-sm text-muted-foreground">Searching...</div>}

                        {searchSubSpecResults.length > 0 && (
                          <div className="border rounded-md p-2 max-h-[150px] overflow-y-auto">
                            {searchSubSpecResults.map((spec) => (
                              <div
                                key={spec.id}
                                className="flex items-center justify-between py-1 border-b last:border-b-0"
                              >
                                <span className="truncate">{spec.name}</span>
                                <Button
                                  onClick={() => linkExistingSubSpec(spec)}
                                  size="sm"
                                  variant="outline"
                                  className="h-8 px-2"
                                >
                                  Link
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}

                        {searchSubSpecTerm.trim().length > 2 &&
                          searchSubSpecResults.length === 0 &&
                          !isSearchingSubSpecs && (
                            <div className="text-sm text-muted-foreground">
                              No matching specifications found. You can add a new one below.
                            </div>
                          )}
                      </div>

                      <div className="pt-2">
                        <Label htmlFor="edit-new-subspec">Add New Sub Specification</Label>
                        <div className="flex space-x-2 mt-1">
                          <Input
                            id="edit-new-subspec"
                            value={newSubSpec}
                            onChange={(e) => setNewSubSpec(e.target.value)}
                            placeholder="Enter a sub specification name"
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault()
                                handleAddSubSpec()
                              }
                            }}
                          />
                          <Button onClick={handleAddSubSpec} type="button">
                            Add
                          </Button>
                        </div>
                      </div>

                      {editTempSubSpecNames.length > 0 && (
                        <div className="border rounded-md p-2 max-h-[200px] overflow-y-auto mt-2">
                          <Label className="text-sm font-medium mb-1 block">Selected Sub Specifications</Label>
                          {editTempSubSpecNames.map((subSpec, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between py-1 border-b last:border-b-0"
                            >
                              <span className="truncate">{subSpec}</span>
                              <Button
                                onClick={() => handleRemoveSubSpec(index)}
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Remove</span>
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="edit-isRequired"
                      checked={editingSpecification.isRequired}
                      onCheckedChange={(checked) =>
                        setEditingSpecification({ ...editingSpecification, isRequired: checked as boolean })
                      }
                    />
                    <Label htmlFor="edit-isRequired">Required</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="edit-isActive"
                      checked={editingSpecification.isActive}
                      onCheckedChange={(checked) =>
                        setEditingSpecification({ ...editingSpecification, isActive: checked as boolean })
                      }
                    />
                    <Label htmlFor="edit-isActive">Active</Label>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button onClick={() => setIsEditDialogOpen(false)} variant="outline">
                  Cancel
                </Button>
                <Button onClick={handleUpdateSpecification}>Save Changes</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

