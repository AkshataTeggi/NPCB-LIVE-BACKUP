

// "use client"

// import { useState, useEffect } from "react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { toast } from "@/components/ui/toast"
// import { Pencil, Trash2 } from "lucide-react"

// // Define required interfaces
// interface Specification {
//   id: string
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | string | null
//   priority?: number
//   hasDimension?: boolean
//   hasSubSpecification?: boolean
//   parentId?: string | null
//   subSpecifications?: string[] | Specification[]
//   selectedUnits?: string[]
//   specificationGroupId?: string
//   specificationGroupName?: string
//   units?: any
//   serviceId?: string
//   slug?: string
//   allowedUnits?: string[]
//   defaultUnit?: string | null
// }

// interface SpecificationGroup {
//   id: string
//   name: string
// }

// interface EditSpecificationDialogProps {
//   isOpen: boolean
//   onOpenChange: (isOpen: boolean) => void
//   specification: Specification | null
//   specGroups: SpecificationGroup[]
//   availableUnits: string[]
//   onUpdate: () => void
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function EditSpecificationDialog({
//   isOpen,
//   onOpenChange,
//   specification,
//   specGroups,
//   availableUnits,
//   onUpdate,
// }: EditSpecificationDialogProps) {
//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [editTempSubSpecNames, setEditTempSubSpecNames] = useState<string[]>([])
//   const [newSubSpec, setNewSubSpec] = useState("")
//   const [searchSubSpecTerm, setSearchSubSpecTerm] = useState("")
//   const [searchSubSpecResults, setSearchSubSpecResults] = useState<Specification[]>([])
//   const [isSearchingSubSpecs, setIsSearchingSubSpecs] = useState(false)
//   const [hasSubSpecs, setHasSubSpecs] = useState(false)
//   const [isCheckingName, setIsCheckingName] = useState(false)
//   const [nameError, setNameError] = useState<string | null>(null)
//   const [linkedSubSpecIds, setLinkedSubSpecIds] = useState<string[]>([])

//   // Track original subspecifications to detect which ones were removed
//   const [originalSubSpecIds, setOriginalSubSpecIds] = useState<string[]>([])
//   const [removedSubSpecIds, setRemovedSubSpecIds] = useState<string[]>([])

//   // Add state for specification search
//   const [specSearchTerm, setSpecSearchTerm] = useState("")
//   const [specSearchResults, setSpecSearchResults] = useState<Specification[]>([])
//   const [isSearchingSpecs, setIsSearchingSpecs] = useState(false)

//   // Add a function to handle specification search
//   const handleSpecificationSearch = async (term: string) => {
//     setSpecSearchTerm(term)

//     if (!term.trim()) {
//       setSpecSearchResults([])
//       return
//     }

//     setIsSearchingSpecs(true)
//     try {
//       const results = await searchForSpecifications(term)
//       setSpecSearchResults(results)
//     } finally {
//       setIsSearchingSpecs(false)
//     }
//   }

//   // Add this function to handle the case when hasSubSpecs is toggled off
//   const handleHasSubSpecsChange = (checked: boolean) => {
//     setHasSubSpecs(checked as boolean)

//     // If turning off subspecs, confirm with user first
//     if (!checked && editTempSubSpecNames.length > 0) {
//       const confirmRemove = window.confirm(
//         `Are you sure you want to remove all ${editTempSubSpecNames.length} subspecifications? This action cannot be undone once you save.`,
//       )

//       if (!confirmRemove) {
//         // If user cancels, keep subspecs enabled
//         setHasSubSpecs(true)
//         return
//       }

//       // If user confirms, mark all current subspecs as removed
//       setRemovedSubSpecIds(originalSubSpecIds)
//       setLinkedSubSpecIds([])
//       setEditTempSubSpecNames([])
//     }
//   }

//   // Initialize editingSpecification when specification changes
//   useEffect(() => {
//     if (specification) {
//       // Parse units correctly
//       const hasDimension = specification.hasDimension || false
//       let selectedUnits: string[] = []

//       if (hasDimension) {
//         // Check all possible sources of unit information
//         if (Array.isArray(specification.allowedUnits) && specification.allowedUnits.length > 0) {
//           selectedUnits = [...specification.allowedUnits]
//         } else if (Array.isArray(specification.units) && specification.units.length > 0) {
//           selectedUnits = [...specification.units]
//         } else if (Array.isArray(specification.unit) && specification.unit.length > 0) {
//           selectedUnits = [...specification.unit]
//         } else if (typeof specification.unit === "string" && specification.unit.trim() !== "") {
//           selectedUnits = [specification.unit]
//         }
//       }

//       // If hasDimension is true and no units are selected, use the first available unit
//       if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
//         selectedUnits = [availableUnits[0]]
//       }

//       console.log("Setting selected units:", selectedUnits)

//       // Extract sub specification names if they exist
//       const subSpecNames =
//         specification.subSpecifications && Array.isArray(specification.subSpecifications)
//           ? specification.subSpecifications.map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.name))
//           : []

//       // Check if the specification has subspecifications
//       const hasSubSpecifications =
//         specification.hasSubSpecification === true ||
//         subSpecNames.length > 0 ||
//         (specification.subSpecifications &&
//           Array.isArray(specification.subSpecifications) &&
//           specification.subSpecifications.length > 0)

//       setHasSubSpecs(hasSubSpecifications || false)

//       // Set the editing specification with properly parsed units
//       setEditingSpecification({
//         ...specification,
//         selectedUnits: selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
//         specificationGroupId: specification.specificationGroupId || undefined,
//       })

//       // Set the temporary sub spec names for editing
//       setEditTempSubSpecNames(subSpecNames)

//       // Initialize linked subspec IDs
//       const subSpecIds = Array.isArray(specification.subSpecifications)
//         ? specification.subSpecifications
//             .map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.id))
//             .filter(Boolean)
//         : []

//       setLinkedSubSpecIds(subSpecIds)

//       // Store original subspec IDs to track removals
//       setOriginalSubSpecIds(subSpecIds)

//       // Reset removed subspecs when opening a new specification
//       setRemovedSubSpecIds([])

//       // Log for debugging
//       console.log("Initial subspecification names:", subSpecNames)
//       console.log("Initial subspecification IDs:", subSpecIds)
//     }
//   }, [specification, availableUnits])

//   // Handle adding a suggestion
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

//   // Handle editing a suggestion
//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

//   // Handle saving a suggestion edit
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

//   // Handle canceling a suggestion edit
//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

//   // Toggle unit selection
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

//   // Handle adding a sub specification
//   const handleAddSubSpec = () => {
//     if (newSubSpec.trim() !== "" && editingSpecification) {
//       setEditTempSubSpecNames((prev) => [...prev, newSubSpec.trim()])
//       setNewSubSpec("")
//     }
//   }

//   // Handle removing a sub specification
//   const handleRemoveSubSpec = (index: number, subSpecId?: string) => {
//     // Get the name that's being removed
//     const removedName = editTempSubSpecNames[index]

//     // Update the list of names
//     setEditTempSubSpecNames((prev) => prev.filter((_, i) => i !== index))

//     // If we have the ID and it was in the original list, track it as removed
//     if (subSpecId && originalSubSpecIds.includes(subSpecId)) {
//       setRemovedSubSpecIds((prev) => [...prev, subSpecId])

//       // Also remove from linkedSubSpecIds
//       setLinkedSubSpecIds((prev) => prev.filter((id) => id !== subSpecId))
//     } else {
//       // If we don't have the ID, try to find it by name in the search results
//       const foundSpec = searchSubSpecResults.find((spec) => spec.name === removedName)
//       if (foundSpec && foundSpec.id) {
//         // Remove from linkedSubSpecIds
//         setLinkedSubSpecIds((prev) => prev.filter((id) => id !== foundSpec.id))

//         // Add to removedSubSpecIds if it was an original subspec
//         if (originalSubSpecIds.includes(foundSpec.id)) {
//           setRemovedSubSpecIds((prev) => [...prev, foundSpec.id])
//         }
//       }
//     }
//   }

//   // Search for subspecifications
//   const searchForSubSpecs = async (term: string) => {
//     if (!term.trim()) {
//       setSearchSubSpecResults([])
//       return
//     }

//     setIsSearchingSubSpecs(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Filter out specifications that already have subspecs or are subspecs themselves
//       // Also filter out the current specification being edited
//       const filteredResults = results.filter(
//         (spec: Specification) => !spec.hasSubSpecification && !spec.parentId && spec.id !== editingSpecification?.id,
//       )

//       setSearchSubSpecResults(filteredResults)
//     } catch (error) {
//       console.error("Error searching for subspecifications:", error)
//       toast.error("Failed to search for specifications")
//     } finally {
//       setIsSearchingSubSpecs(false)
//     }
//   }

//   // Add a function to handle redirecting to the new specification dialog
//   const handleCreateNewSubSpec = () => {
//     // Close the current dialog
//     onOpenChange(false)

//     // We need to trigger the new specification dialog to open
//     // This requires coordination with the parent component
//     // Let's pass this information through the onUpdate callback
//     onUpdate()

//     // Use a small timeout to ensure the current dialog is closed first
//     setTimeout(() => {
//       // Dispatch a custom event that the parent component can listen for
//       const event = new CustomEvent("openNewSpecDialog", {
//         detail: { initialName: searchSubSpecTerm },
//       })
//       document.dispatchEvent(event)
//     }, 100)
//   }

//   // Update the linkExistingSubSpec function to properly handle linking without affecting the parent
//   const linkExistingSubSpec = (spec: Specification) => {
//     console.log("Linking existing subspec:", spec)

//     // Check if this spec is already in our list of subspecs
//     if (!editTempSubSpecNames.includes(spec.name)) {
//       console.log("Adding to edit mode:", spec.name)
//       setEditTempSubSpecNames((prev) => [...prev, spec.name])

//       // Store the ID for API calls
//       if (!linkedSubSpecIds.includes(spec.id)) {
//         setLinkedSubSpecIds((prev) => [...prev, spec.id])
//       }

//       // If this spec was previously removed, remove it from the removed list
//       if (removedSubSpecIds.includes(spec.id)) {
//         setRemovedSubSpecIds((prev) => prev.filter((id) => id !== spec.id))
//       }
//     }

//     // Clear search after linking
//     setSearchSubSpecTerm("")
//     setSearchSubSpecResults([])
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

//   // Add this function to check if a name already exists (excluding the current specification)
//   const checkNameExists = async (name: string): Promise<boolean> => {
//     try {
//       setIsCheckingName(true)
//       setNameError(null)

//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
//       if (!response.ok) throw new Error("Failed to check specification name")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Check if any specification has the exact same name (case insensitive)
//       // Exclude the current specification being edited
//       const nameExists = results.some(
//         (spec: Specification) => spec.name.toLowerCase() === name.toLowerCase() && spec.id !== editingSpecification?.id,
//       )

//       if (nameExists) {
//         setNameError(`A specification with the name "${name}" already exists.`)
//       }

//       return nameExists
//     } catch (error) {
//       console.error("Error checking specification name:", error)
//       return false
//     } finally {
//       setIsCheckingName(false)
//     }
//   }

//   // Add a new function to search for specifications
//   const searchForSpecifications = async (term: string) => {
//     if (!term.trim()) {
//       return []
//     }

//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []
//       return results
//     } catch (error) {
//       console.error("Error searching for specifications:", error)
//       toast.error("Failed to search for specifications")
//       return []
//     }
//   }

//   // Add a function to handle specification selection
//   const handleSpecificationSelect = async (specId: string) => {
//     try {
//       console.log("Selected specification ID:", specId)

//       // Fetch the selected specification details
//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
//       if (!response.ok) throw new Error("Failed to fetch specification details")

//       const specData = await response.json()
//       console.log("Fetched specification details:", specData)

//       // Update the editing specification with the selected specification data
//       setEditingSpecification((prev) => {
//         if (!prev) return prev

//         return {
//           ...prev,
//           id: specId,
//           name: specData.name,
//           type: specData.type,
//           isRequired: specData.isRequired,
//           isActive: specData.isActive,
//           suggestions: specData.suggestions || [],
//           allowCustom: specData.allowCustom,
//           hasDimension: specData.hasDimension,
//           selectedUnits: specData.allowedUnits || specData.selectedUnits || [],
//           specificationGroupId: specData.specificationGroupId,
//           priority: specData.priority || 0,
//           // Include other properties as needed
//         }
//       })

//       toast.success("Specification loaded successfully")
//     } catch (error) {
//       console.error("Error selecting specification:", error)
//       toast.error(`Failed to load specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Function to format specification type for display
//   const formatSpecificationType = (type: string) => {
//     switch (type) {
//       case "TEXT":
//         return "Text"
//       case "CHECKBOX":
//         return "Checkbox"
//       case "DROPDOWN":
//         return "Dropdown"
//       default:
//         return "Unknown"
//     }
//   }

//   // Update the handleUpdateSpecification function to properly handle the tree structure
//   const handleUpdateSpecification = async () => {
//     if (!editingSpecification) return

//     try {
//       // Check if name is empty
//       if (!editingSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
//       }

//       // Check if name already exists (excluding current specification)
//       const nameExists = await checkNameExists(editingSpecification.name)
//       if (nameExists) {
//         toast.error(`A specification with the name "${editingSpecification.name}" already exists.`)
//         return
//       }

//       console.log("Updating specification:", editingSpecification)
//       console.log("Current subspecification names:", editTempSubSpecNames)
//       console.log("Linked subspecification IDs:", linkedSubSpecIds)
//       console.log("Removed subspecification IDs:", removedSubSpecIds)

//       // First, verify that the specification still exists
//       try {
//         const checkResponse = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`)
//         if (!checkResponse.ok) {
//           if (checkResponse.status === 404) {
//             toast.error("This specification no longer exists. It may have been deleted.")
//             onOpenChange(false)
//             onUpdate() // Refresh the list
//             return
//           }
//           throw new Error(`Failed to verify specification: HTTP error ${checkResponse.status}`)
//         }
//       } catch (checkError) {
//         console.error("Error verifying specification:", checkError)
//         toast.error("Failed to verify if the specification still exists. Please try again.")
//         return
//       }

//       // Generate slug from name
//       const slug = editingSpecification.name.toLowerCase().replace(/\s+/g, "-")

//       // Add this check to prevent accidental deletion of all subspecs
//       if (hasSubSpecs && editTempSubSpecNames.length === 0) {
//         const confirmRemoveAll = window.confirm(
//           "You are about to remove all subspecifications. Are you sure you want to continue?",
//         )
//         if (!confirmRemoveAll) {
//           toast.info("Update cancelled to preserve subspecifications")
//           return
//         }
//       }

//       // Prepare update data with ONLY the fields that are valid for the specification model
//       const updateData: {
//         name: string
//         slug: string
//         type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//         isRequired: boolean
//         isActive: boolean
//         suggestions: string[]
//         allowCustom: boolean
//         priority: number
//         hasDimension: boolean | undefined
//         hasSubSpecification: boolean
//         allowedUnits: string[] | undefined
//         defaultUnit: string | null
//         serviceId?: string | null
//       } = {
//         name: editingSpecification.name,
//         slug: slug,
//         type: editingSpecification.type,
//         isRequired: editingSpecification.isRequired,
//         isActive: editingSpecification.isActive,
//         suggestions: editingSpecification.suggestions,
//         allowCustom: editingSpecification.allowCustom,
//         priority: editingSpecification.priority || 0,
//         hasDimension: editingSpecification.hasDimension,
//         hasSubSpecification: hasSubSpecs,
//         allowedUnits: editingSpecification.hasDimension ? editingSpecification.selectedUnits : [],
//         defaultUnit:
//           editingSpecification.hasDimension && (editingSpecification.selectedUnits?.length ?? 0) > 0
//             ? editingSpecification.selectedUnits?.[0] ?? null
//             : null,
//       }

//       // Add the service ID if it exists
//       if (editingSpecification.specificationGroupId) {
//         updateData.serviceId = editingSpecification.specificationGroupId
//       }

//       console.log("Sending update data:", updateData)

//       // Send the update request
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

//         // Handle 404 Not Found error specifically
//         if (response.status === 404) {
//           throw new Error(`Specification with ID ${editingSpecification.id} not found. It may have been deleted.`)
//         }

//         throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//       }

//       const updatedSpec = await response.json()
//       console.log("Update response from server:", updatedSpec)

//       // Process removed subspecifications - convert them to parent specifications
//       let updateErrors = 0
//       for (const removedId of removedSubSpecIds) {
//         try {
//           console.log(`Converting subspecification ${removedId} to parent specification`)

//           // First, fetch the current state of the subspecification
//           const getResponse = await fetch(`${API_BASE_URL}/specifications/${removedId}`)
//           if (!getResponse.ok) {
//             console.error(`Failed to fetch subspecification ${removedId}`)
//             updateErrors++
//             continue
//           }

//           const subSpec = await getResponse.json()

//           // Only include valid fields for the update
//           const updateSubSpecData = {
//             name: subSpec.name,
//             slug: subSpec.slug,
//             type: subSpec.type,
//             isRequired: subSpec.isRequired,
//             isActive: subSpec.isActive,
//             suggestions: subSpec.suggestions || [],
//             allowCustom: subSpec.allowCustom,
//             priority: subSpec.priority || 0,
//             hasDimension: subSpec.hasDimension || false,
//             hasSubSpecification: false,
//             allowedUnits: subSpec.allowedUnits || [],
//             defaultUnit: subSpec.defaultUnit,
//             parentId: null, // Remove parent reference
//           }

//           // Send the update
//           const updateResponse = await fetch(`${API_BASE_URL}/specifications/${removedId}`, {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify(updateSubSpecData),
//           })

//           if (!updateResponse.ok) {
//             console.error(`Failed to update subspecification ${removedId}:`, await updateResponse.text())
//             updateErrors++
//           }
//         } catch (error) {
//           console.error(`Error converting subspecification ${removedId} to parent:`, error)
//           updateErrors++
//           // Continue with other operations even if this one fails
//         }
//       }

//       // Handle linking subspecifications by updating each one individually
//       if (hasSubSpecs && linkedSubSpecIds.length > 0) {
//         try {
//           console.log("Linking subspecifications by updating each one individually:", linkedSubSpecIds)

//           // Update each subspecification to set its parentId
//           for (const subSpecId of linkedSubSpecIds) {
//             try {
//               // Skip if this is already a child of the current specification
//               const existingSubSpec = originalSubSpecIds.includes(subSpecId)
//               if (existingSubSpec) {
//                 console.log(`Subspecification ${subSpecId} is already linked, skipping`)
//                 continue
//               }

//               console.log(`Setting parentId for subspecification ${subSpecId}`)

//               // First, fetch the current state of the subspecification
//               const getResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecId}`)
//               if (!getResponse.ok) {
//                 console.error(`Failed to fetch subspecification ${subSpecId}`)
//                 updateErrors++
//                 continue
//               }

//               const subSpec = await getResponse.json()

//               // Only include valid fields for the update
//               const updateSubSpecData = {
//                 name: subSpec.name,
//                 slug: subSpec.slug,
//                 type: subSpec.type,
//                 isRequired: subSpec.isRequired,
//                 isActive: subSpec.isActive,
//                 suggestions: subSpec.suggestions || [],
//                 allowCustom: subSpec.allowCustom,
//                 priority: subSpec.priority || 0,
//                 hasDimension: subSpec.hasDimension || false,
//                 hasSubSpecification: false,
//                 allowedUnits: subSpec.allowedUnits || [],
//                 defaultUnit: subSpec.defaultUnit,
//                 parentId: editingSpecification.id, // Set parent reference
//               }

//               // Send the update
//               const updateResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecId}`, {
//                 method: "PUT",
//                 headers: {
//                   "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(updateSubSpecData),
//               })

//               if (!updateResponse.ok) {
//                 console.error(`Failed to update subspecification ${subSpecId}:`, await updateResponse.text())
//                 updateErrors++
//               }
//             } catch (subSpecError) {
//               console.error(`Error updating subspecification ${subSpecId}:`, subSpecError)
//               updateErrors++
//               // Continue with other subspecifications even if one fails
//             }
//           }
//         } catch (linkError) {
//           console.error("Error linking subspecifications:", linkError)
//           toast.error("Some subspecifications may not have been linked properly.")
//         }
//       }

//       // Create new sub specs (only for names that aren't linked)
//       if (hasSubSpecs) {
//         // First, fetch existing sub specs to compare
//         const subSpecsResponse = await fetch(`${API_BASE_URL}/specifications?parentId=${editingSpecification.id}`)
//         const subSpecsData = await subSpecsResponse.json()
//         const existingSubSpecs = Array.isArray(subSpecsData) ? subSpecsData : subSpecsData.data || []

//         // Get existing names
//         const existingNames = existingSubSpecs.map((spec: Specification) => spec.name)

//         // Find names to add (in editTempSubSpecNames but not in existingNames)
//         const namesToAdd = editTempSubSpecNames.filter((name) => !existingNames.includes(name))

//         // Get names of specs that are being linked
//         const linkedSpecNames = searchSubSpecResults
//           .filter((spec) => linkedSubSpecIds.includes(spec.id))
//           .map((spec) => spec.name)

//         // Filter out names that are already linked
//         const newSubSpecNames = namesToAdd.filter((name) => !linkedSpecNames.includes(name))

//         // Create new subspecifications
//         for (const name of newSubSpecNames) {
//           const subSpecData = {
//             name,
//             slug: name.toLowerCase().replace(/\s+/g, "-"),
//             type: "TEXT",
//             isRequired: false,
//             isActive: true,
//             suggestions: [],
//             allowCustom: true,
//             priority: 0,
//             parentId: editingSpecification.id,
//             hasSubSpecification: false,
//             serviceId: editingSpecification.specificationGroupId || null, // Add serviceId
//           }

//           // Add service ID if it exists
//           if (editingSpecification.specificationGroupId) {
//             subSpecData.serviceId = editingSpecification.specificationGroupId
//           }

//           console.log(`Creating new subspec with name: ${name}`)
//           try {
//             const createResponse = await fetch(`${API_BASE_URL}/specifications`, {
//               method: "POST",
//               headers: {
//                 "Content-Type": "application/json",
//               },
//               body: JSON.stringify(subSpecData),
//             })

//             if (!createResponse.ok) {
//               console.error(`Failed to create subspecification ${name}:`, await createResponse.text())
//               updateErrors++
//             }
//           } catch (createError) {
//             console.error(`Error creating subspecification ${name}:`, createError)
//             updateErrors++
//           }
//         }
//       }

//       if (updateErrors > 0) {
//         toast.warning(
//           `Specification updated but ${updateErrors} subspecification updates failed. Please check and try again.`,
//         )
//       } else {
//         toast.success("Specification updated successfully.")
//       }

//       onOpenChange(false)
//       onUpdate() // Refresh the list
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Get the ID for a subspecification by name
//   const getSubSpecIdByName = (name: string): string | undefined => {
//     // First check in the search results
//     const foundInSearch = searchSubSpecResults.find((spec) => spec.name === name)
//     if (foundInSearch) return foundInSearch.id

//     // If not found and we have the original specification with subSpecifications
//     if (specification && specification.subSpecifications && Array.isArray(specification.subSpecifications)) {
//       const foundInOriginal = specification.subSpecifications.find(
//         (subSpec) => typeof subSpec !== "string" && subSpec.name === name,
//       )
//       if (foundInOriginal && typeof foundInOriginal !== "string") {
//         return foundInOriginal.id
//       }
//     }

//     return undefined
//   }

//   return (
//     <Dialog open={isOpen} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Edit Specification</DialogTitle>
//         </DialogHeader>

//         <div className="mb-6 border-b pb-4">
//           <h3 className="text-lg font-medium mb-2">Search Specifications</h3>
//           <div className="space-y-4">
//             <div className="flex space-x-2">
//               <Input
//                 placeholder="Search for specifications..."
//                 value={specSearchTerm}
//                 onChange={(e) => handleSpecificationSearch(e.target.value)}
//               />
//             </div>

//             {isSearchingSpecs && <div className="text-sm text-muted-foreground">Searching...</div>}

//             {specSearchResults.length > 0 && (
//               <div className="border rounded-md p-2 max-h-[200px] overflow-y-auto">
//                 {specSearchResults.map((spec) => (
//                   <div
//                     key={spec.id}
//                     className="flex items-center justify-between py-2 border-b last:border-b-0 cursor-pointer hover:bg-muted"
//                     onClick={() => handleSpecificationSelect(spec.id)}
//                   >
//                     <div>
//                       <div className="font-medium">{spec.name}</div>
//                       <div className="text-sm text-muted-foreground">
//                         Type: {formatSpecificationType(spec.type)} | Service: {spec.specificationGroupName || "None"}
//                       </div>
//                     </div>
//                     <Button size="sm" variant="outline">
//                       Select
//                     </Button>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {specSearchTerm && !isSearchingSpecs && specSearchResults.length === 0 && (
//               <div className="text-sm text-muted-foreground">No specifications found matching "{specSearchTerm}".</div>
//             )}
//           </div>
//         </div>

//         {editingSpecification && (
//           <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-4">
//                 <div>
//                   <Label htmlFor="edit-name">Name</Label>
//                   <Input
//                     id="edit-name"
//                     value={editingSpecification.name}
//                     onChange={(e) => {
//                       setEditingSpecification({ ...editingSpecification, name: e.target.value })
//                       // Clear name error when user types
//                       if (nameError) setNameError(null)
//                     }}
//                     onBlur={() => checkNameExists(editingSpecification.name)}
//                     className={`mt-1 ${nameError ? "border-red-500" : ""}`}
//                   />
//                   {nameError && <p className="text-red-500 text-sm mt-1">{nameError}</p>}
//                   {isCheckingName && <p className="text-gray-500 text-sm mt-1">Checking name availability...</p>}
//                 </div>

//                 <div className="space-y-4">
//                   <div>
//                     <Label htmlFor="edit-type">Type</Label>
//                     <Select
//                       value={editingSpecification.type}
//                       onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                         setEditingSpecification({ ...editingSpecification, type: value })
//                       }
//                     >
//                       <SelectTrigger id="edit-type" className="mt-1">
//                         <SelectValue placeholder="Select type" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="TEXT">Text</SelectItem>
//                         <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                         <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   {editingSpecification.type === "DROPDOWN" && (
//                     <div className="space-y-4">
//                       <div className="flex items-center space-x-2">
//                         <Checkbox
//                           id="edit-allow-custom"
//                           checked={editingSpecification.allowCustom || false}
//                           onCheckedChange={(checked) =>
//                             setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                           }
//                         />
//                         <Label htmlFor="edit-allow-custom" className="font-medium">
//                           Allow Custom Input
//                           <span className="block text-sm text-muted-foreground">
//                             Allow users to enter custom values not in the suggestions list
//                           </span>
//                         </Label>
//                       </div>

//                       <div>
//                         <Label htmlFor="suggestions">Suggestions</Label>
//                         <div className="flex space-x-2 mt-1">
//                           <Input
//                             id="suggestions"
//                             value={newSuggestion}
//                             onChange={(e) => setNewSuggestion(e.target.value)}
//                             placeholder="Enter a new suggestion"
//                             onKeyPress={(e) => {
//                               if (e.key === "Enter") {
//                                 e.preventDefault()
//                                 handleAddSuggestion()
//                               }
//                             }}
//                           />
//                           <Button onClick={handleAddSuggestion} type="button">
//                             Add
//                           </Button>
//                         </div>
//                       </div>

//                       {editingSpecification.suggestions.length > 0 && (
//                         <div>
//                           <Label className="block mb-2">Current Suggestions</Label>
//                           <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                             {editingSpecification.suggestions.map((suggestion, index) => (
//                               <div
//                                 key={index}
//                                 className="flex items-center justify-between py-2 border-b last:border-b-0"
//                               >
//                                 {editingSuggestionIndex === index ? (
//                                   <div className="flex items-center w-full pr-2">
//                                     <Input
//                                       value={editingSuggestionValue}
//                                       onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                                       className="mr-2"
//                                       autoFocus
//                                       onKeyPress={(e) => {
//                                         if (e.key === "Enter") {
//                                           e.preventDefault()
//                                           handleSaveSuggestionEdit()
//                                         }
//                                       }}
//                                     />
//                                     <div className="flex space-x-1">
//                                       <Button
//                                         onClick={handleSaveSuggestionEdit}
//                                         size="sm"
//                                         variant="outline"
//                                         className="h-7 px-2"
//                                       >
//                                         Save
//                                       </Button>
//                                       <Button
//                                         onClick={handleCancelSuggestionEdit}
//                                         size="sm"
//                                         variant="outline"
//                                         className="h-7 px-2"
//                                       >
//                                         Cancel
//                                       </Button>
//                                     </div>
//                                   </div>
//                                 ) : (
//                                   <>
//                                     <span className="truncate w-[70%]">{suggestion}</span>
//                                     <div className="flex space-x-2">
//                                       <Button
//                                         onClick={() => handleEditSuggestion(index, suggestion)}
//                                         size="sm"
//                                         variant="ghost"
//                                         className="h-8 w-8 p-0"
//                                       >
//                                         <Pencil className="h-4 w-4" />
//                                         <span className="sr-only">Edit</span>
//                                       </Button>
//                                       <Button
//                                         onClick={() => {
//                                           setEditingSpecification((prev) => {
//                                             if (!prev) return prev
//                                             return {
//                                               ...prev,
//                                               suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                             }
//                                           })
//                                         }}
//                                         size="sm"
//                                         variant="ghost"
//                                         className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                                       >
//                                         <Trash2 className="h-4 w-4" />
//                                         <span className="sr-only">Delete</span>
//                                       </Button>
//                                     </div>
//                                   </>
//                                 )}
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </div>

//                 <div>
//                   <Label htmlFor="edit-group">Services</Label>
//                   <Select
//                     value={editingSpecification.specificationGroupId || ""}
//                     onValueChange={(value) =>
//                       setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
//                     }
//                   >
//                     <SelectTrigger id="edit-group" className="mt-1">
//                       <SelectValue placeholder="Select a service" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specGroups.map((group) => (
//                         <SelectItem key={group.id} value={group.id}>
//                           {group.name}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div>
//                   <Label htmlFor="edit-priority">Priority</Label>
//                   <Input
//                     id="edit-priority"
//                     type="number"
//                     value={editingSpecification.priority || 0}
//                     onChange={(e) =>
//                       setEditingSpecification({
//                         ...editingSpecification,
//                         priority: Number.parseInt(e.target.value) || 0,
//                       })
//                     }
//                     className="mt-1"
//                     min="0"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-4">
//                 <div className="flex items-center space-x-2">
//                   <Checkbox
//                     id="edit-has-dimension"
//                     checked={editingSpecification.hasDimension || false}
//                     onCheckedChange={(checked) =>
//                       setEditingSpecification({
//                         ...editingSpecification,
//                         hasDimension: checked as boolean,
//                         unit: checked ? editingSpecification.unit : null,
//                       })
//                     }
//                   />
//                   <Label htmlFor="edit-has-dimension">Has Dimension</Label>
//                 </div>

//                 {editingSpecification.hasDimension && (
//                   <div className="space-y-2 mt-2">
//                     <Label>Units</Label>
//                     <div className="border rounded-md p-3">
//                       <div className="space-y-2">
//                         {availableUnits.map((unit) => (
//                           <div key={unit} className="flex items-center space-x-2">
//                             <Checkbox
//                               id={`unit-${unit}`}
//                               checked={(editingSpecification.selectedUnits || []).includes(unit)}
//                               onCheckedChange={() => toggleUnitSelection(unit)}
//                             />
//                             <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 <div className="flex items-center space-x-2">
//                   <Checkbox id="edit-has-subspecs" checked={hasSubSpecs} onCheckedChange={handleHasSubSpecsChange} />
//                   <Label htmlFor="edit-has-subspecs">Has Sub-specifications</Label>
//                 </div>

//                 {hasSubSpecs && (
//                   <div className="space-y-4">
//                     <div>
//                       <Label htmlFor="new-subspec">Add Sub-specification</Label>
//                       <div className="flex space-x-2 mt-1">
//                         <Input
//                           id="new-subspec"
//                           value={newSubSpec}
//                           onChange={(e) => setNewSubSpec(e.target.value)}
//                           placeholder="Enter a new sub-specification"
//                           onKeyPress={(e) => {
//                             if (e.key === "Enter") {
//                               e.preventDefault()
//                               handleAddSubSpec()
//                             }
//                           }}
//                         />
//                         <Button onClick={handleAddSubSpec} type="button">
//                           Add
//                         </Button>
//                       </div>
//                     </div>

//                     <div>
//                       <Label htmlFor="search-subspec">Link Existing Sub-specification</Label>
//                       <Input
//                         id="search-subspec"
//                         placeholder="Search for existing specifications"
//                         value={searchSubSpecTerm}
//                         onChange={(e) => {
//                           setSearchSubSpecTerm(e.target.value)
//                           searchForSubSpecs(e.target.value)
//                         }}
//                       />

//                       {isSearchingSubSpecs && <p>Searching...</p>}

//                       {searchSubSpecResults.length > 0 && (
//                         <div className="border rounded-md p-2 mt-2">
//                           <Label className="block mb-2">Search Results</Label>
//                           <div style={{ maxHeight: "200px", overflowY: "auto" }}>
//                             {searchSubSpecResults.map((spec) => (
//                               <div
//                                 key={spec.id}
//                                 className="flex items-center justify-between py-2 border-b last:border-b-0"
//                               >
//                                 <span>{spec.name}</span>
//                                 <Button onClick={() => linkExistingSubSpec(spec)} size="sm" variant="outline">
//                                   Link
//                                 </Button>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}

//                       {searchSubSpecTerm && !isSearchingSubSpecs && searchSubSpecResults.length === 0 && (
//                         <div className="border rounded-md p-4 mt-2">
//                           <p className="text-sm text-muted-foreground mb-3">
//                             No specifications found matching "{searchSubSpecTerm}". Would you like to create it?
//                           </p>
//                           <Button onClick={handleCreateNewSubSpec} variant="default">
//                             Create Specification
//                           </Button>
//                         </div>
//                       )}
//                     </div>

//                     {editTempSubSpecNames.length > 0 && (
//                       <div>
//                         <Label className="block mb-2">Current Sub-specifications</Label>
//                         <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                           {editTempSubSpecNames.map((name, index) => (
//                             <div
//                               key={index}
//                               className="flex items-center justify-between py-2 border-b last:border-b-0"
//                             >
//                               <span>{name}</span>
//                               <Button
//                                 onClick={() => handleRemoveSubSpec(index, getSubSpecIdByName(name))}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>
//             <div className="flex justify-end">
//               <Button onClick={handleUpdateSpecification} disabled={isCheckingName || !!nameError}>
//                 {isCheckingName ? "Checking..." : "Update Specification"}
//               </Button>
//             </div>
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   )
// }























// "use client"

// import { useState, useEffect } from "react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { toast } from "@/components/ui/toast"
// import { Pencil, Trash2 } from "lucide-react"

// // Define required interfaces
// interface Specification {
//   id: string
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | string | null
//   priority?: number
//   hasDimension?: boolean
//   hasSubSpecification?: boolean
//   parentId?: string | null
//   subSpecifications?: string[] | Specification[]
//   selectedUnits?: string[]
//   specificationGroupId?: string
//   specificationGroupName?: string
//   units?: any
//   serviceId?: string
//   slug?: string
//   allowedUnits?: string[]
//   defaultUnit?: string | null
// }

// interface SpecificationGroup {
//   id: string
//   name: string
// }

// interface EditSpecificationDialogProps {
//   isOpen: boolean
//   onOpenChange: (isOpen: boolean) => void
//   specification: Specification | null
//   specGroups: SpecificationGroup[]
//   availableUnits: string[]
//   onUpdate: () => void
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function EditSpecificationDialog({
//   isOpen,
//   onOpenChange,
//   specification,
//   specGroups,
//   availableUnits,
//   onUpdate,
// }: EditSpecificationDialogProps) {
//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [editTempSubSpecNames, setEditTempSubSpecNames] = useState<string[]>([])
//   const [newSubSpec, setNewSubSpec] = useState("")
//   const [searchSubSpecTerm, setSearchSubSpecTerm] = useState("")
//   const [searchSubSpecResults, setSearchSubSpecResults] = useState<Specification[]>([])
//   const [isSearchingSubSpecs, setIsSearchingSubSpecs] = useState(false)
//   const [hasSubSpecs, setHasSubSpecs] = useState(false)
//   const [isCheckingName, setIsCheckingName] = useState(false)
//   const [nameError, setNameError] = useState<string | null>(null)
//   const [linkedSubSpecIds, setLinkedSubSpecIds] = useState<string[]>([])

//   // Track original subspecifications to detect which ones were removed
//   const [originalSubSpecIds, setOriginalSubSpecIds] = useState<string[]>([])
//   const [removedSubSpecIds, setRemovedSubSpecIds] = useState<string[]>([])

//   // Add state for specification search
//   const [specSearchTerm, setSpecSearchTerm] = useState("")
//   const [specSearchResults, setSpecSearchResults] = useState<Specification[]>([])
//   const [isSearchingSpecs, setIsSearchingSpecs] = useState(false)

//   // Add a function to handle specification search
//   const handleSpecificationSearch = async (term: string) => {
//     setSpecSearchTerm(term)

//     if (!term.trim()) {
//       setSpecSearchResults([])
//       return
//     }

//     setIsSearchingSpecs(true)
//     try {
//       const results = await searchForSpecifications(term)
//       setSpecSearchResults(results)
//     } finally {
//       setIsSearchingSpecs(false)
//     }
//   }

//   // Add this function to handle the case when hasSubSpecs is toggled off
//   const handleHasSubSpecsChange = (checked: boolean) => {
//     setHasSubSpecs(checked as boolean)

//     // If turning off subspecs, confirm with user first
//     if (!checked && editTempSubSpecNames.length > 0) {
//       const confirmRemove = window.confirm(
//         `Are you sure you want to unlink ${editTempSubSpecNames.length} subspecification(s)?`,
//       )

//       if (!confirmRemove) {
//         // If user cancels, keep subspecs enabled
//         setHasSubSpecs(true)
//         return
//       }

//       // If user confirms, mark all current subspecs as removed
//       // but don't actually delete them, just track them for later processing
//       setRemovedSubSpecIds(originalSubSpecIds)
//       setLinkedSubSpecIds([])
//       setEditTempSubSpecNames([])
//     }
//   }

//   // Initialize editingSpecification when specification changes
//   useEffect(() => {
//     if (specification) {
//       // Parse units correctly
//       const hasDimension = specification.hasDimension || false
//       let selectedUnits: string[] = []

//       if (hasDimension) {
//         // Check all possible sources of unit information
//         if (Array.isArray(specification.allowedUnits) && specification.allowedUnits.length > 0) {
//           selectedUnits = [...specification.allowedUnits]
//         } else if (Array.isArray(specification.units) && specification.units.length > 0) {
//           selectedUnits = [...specification.units]
//         } else if (Array.isArray(specification.unit) && specification.unit.length > 0) {
//           selectedUnits = [...specification.unit]
//         } else if (typeof specification.unit === "string" && specification.unit.trim() !== "") {
//           selectedUnits = [specification.unit]
//         }
//       }

//       // If hasDimension is true and no units are selected, use the first available unit
//       if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
//         selectedUnits = [availableUnits[0]]
//       }

//       console.log("Setting selected units:", selectedUnits)

//       // Extract sub specification names if they exist
//       const subSpecNames =
//         specification.subSpecifications && Array.isArray(specification.subSpecifications)
//           ? specification.subSpecifications.map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.name))
//           : []

//       // Check if the specification has subspecifications
//       const hasSubSpecifications =
//         specification.hasSubSpecification === true ||
//         subSpecNames.length > 0 ||
//         (specification.subSpecifications &&
//           Array.isArray(specification.subSpecifications) &&
//           specification.subSpecifications.length > 0)

//       setHasSubSpecs("" || false)

//       // Set the editing specification with properly parsed units
//       setEditingSpecification({
//         ...specification,
//         selectedUnits: selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
//         specificationGroupId: specification.specificationGroupId || undefined,
//       })

//       // Set the temporary sub spec names for editing
//       setEditTempSubSpecNames(subSpecNames)

//       // Initialize linked subspec IDs
//       const subSpecIds = Array.isArray(specification.subSpecifications)
//         ? specification.subSpecifications
//             .map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.id))
//             .filter(Boolean)
//         : []

//       setLinkedSubSpecIds(subSpecIds)

//       // Store original subspec IDs to track removals
//       setOriginalSubSpecIds(subSpecIds)

//       // Reset removed subspecs when opening a new specification
//       setRemovedSubSpecIds([])

//       // Log for debugging
//       console.log("Initial subspecification names:", subSpecNames)
//       console.log("Initial subspecification IDs:", subSpecIds)
//     }
//   }, [specification, availableUnits])

//   // Handle adding a suggestion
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

//   // Handle editing a suggestion
//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

//   // Handle saving a suggestion edit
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

//   // Handle canceling a suggestion edit
//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

//   // Toggle unit selection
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

//   // Handle adding a sub specification
//   const handleAddSubSpec = () => {
//     if (newSubSpec.trim() !== "" && editingSpecification) {
//       setEditTempSubSpecNames((prev) => [...prev, newSubSpec.trim()])
//       setNewSubSpec("")
//     }
//   }

//   // Handle removing a sub specification
//   const handleRemoveSubSpec = (index: number, subSpecId?: string) => {
//     // Get the name that's being removed
//     const removedName = editTempSubSpecNames[index]

//     // Confirm with user before removing
//     const confirmRemove = window.confirm(
//       `Are you sure you want to unlink "${removedName}"? It will still exist as an independent specification.`,
//     )

//     if (!confirmRemove) {
//       return
//     }

//     // Update the list of names
//     setEditTempSubSpecNames((prev) => prev.filter((_, i) => i !== index))

//     // If we have the ID and it was in the original list, track it as removed
//     if (subSpecId && originalSubSpecIds.includes(subSpecId)) {
//       setRemovedSubSpecIds((prev) => [...prev, subSpecId])

//       // Also remove from linkedSubSpecIds
//       setLinkedSubSpecIds((prev) => prev.filter((id) => id !== subSpecId))
//     } else {
//       // If we don't have the ID, try to find it by name in the search results
//       const foundSpec = searchSubSpecResults.find((spec) => spec.name === removedName)
//       if (foundSpec && foundSpec.id) {
//         // Remove from linkedSubSpecIds
//         setLinkedSubSpecIds((prev) => prev.filter((id) => id !== foundSpec.id))

//         // Add to removedSubSpecIds if it was an original subspec
//         if (originalSubSpecIds.includes(foundSpec.id)) {
//           setRemovedSubSpecIds((prev) => [...prev, foundSpec.id])
//         }
//       }
//     }
//   }

//   // Search for subspecifications
//   const searchForSubSpecs = async (term: string) => {
//     if (!term.trim()) {
//       setSearchSubSpecResults([])
//       return
//     }

//     setIsSearchingSubSpecs(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Filter out specifications that already have subspecs or are subspecs themselves
//       // Also filter out the current specification being edited
//       const filteredResults = results.filter(
//         (spec: Specification) => !spec.hasSubSpecification && !spec.parentId && spec.id !== editingSpecification?.id,
//       )

//       setSearchSubSpecResults(filteredResults)
//     } catch (error) {
//       console.error("Error searching for subspecifications:", error)
//       toast.error("Failed to search for specifications")
//     } finally {
//       setIsSearchingSubSpecs(false)
//     }
//   }

//   // Add a function to handle redirecting to the new specification dialog
//   const handleCreateNewSubSpec = () => {
//     // Close the current dialog
//     onOpenChange(false)

//     // We need to trigger the new specification dialog to open
//     // This requires coordination with the parent component
//     // Let's pass this information through the onUpdate callback
//     onUpdate()

//     // Use a small timeout to ensure the current dialog is closed first
//     setTimeout(() => {
//       // Dispatch a custom event that the parent component can listen for
//       const event = new CustomEvent("openNewSpecDialog", {
//         detail: { initialName: searchSubSpecTerm },
//       })
//       document.dispatchEvent(event)
//     }, 100)
//   }

//   // Update the linkExistingSubSpec function to properly handle linking without affecting the parent
//   const linkExistingSubSpec = (spec: Specification) => {
//     console.log("Linking existing subspec:", spec)

//     // Check if this spec is already in our list of subspecs
//     if (!editTempSubSpecNames.includes(spec.name)) {
//       console.log("Adding to edit mode:", spec.name)
//       setEditTempSubSpecNames((prev) => [...prev, spec.name])

//       // Store the ID for API calls
//       if (!linkedSubSpecIds.includes(spec.id)) {
//         setLinkedSubSpecIds((prev) => [...prev, spec.id])
//       }

//       // If this spec was previously removed, remove it from the removed list
//       if (removedSubSpecIds.includes(spec.id)) {
//         setRemovedSubSpecIds((prev) => prev.filter((id) => id !== spec.id))
//       }
//     }

//     // Clear search after linking
//     setSearchSubSpecTerm("")
//     setSearchSubSpecResults([])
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

//   // Add this function to check if a name already exists (excluding the current specification)
//   const checkNameExists = async (name: string): Promise<boolean> => {
//     try {
//       setIsCheckingName(true)
//       setNameError(null)

//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
//       if (!response.ok) throw new Error("Failed to check specification name")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Check if any specification has the exact same name (case insensitive)
//       // Exclude the current specification being edited
//       const nameExists = results.some(
//         (spec: Specification) => spec.name.toLowerCase() === name.toLowerCase() && spec.id !== editingSpecification?.id,
//       )

//       if (nameExists) {
//         setNameError(`A specification with the name "${name}" already exists.`)
//       }

//       return nameExists
//     } catch (error) {
//       console.error("Error checking specification name:", error)
//       return false
//     } finally {
//       setIsCheckingName(false)
//     }
//   }

//   // Add a new function to search for specifications
//   const searchForSpecifications = async (term: string) => {
//     if (!term.trim()) {
//       return []
//     }

//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []
//       return results
//     } catch (error) {
//       console.error("Error searching for specifications:", error)
//       toast.error("Failed to search for specifications")
//       return []
//     }
//   }

//   // Add a function to handle specification selection
//   const handleSpecificationSelect = async (specId: string) => {
//     try {
//       console.log("Selected specification ID:", specId)

//       // Fetch the selected specification details
//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
//       if (!response.ok) throw new Error("Failed to fetch specification details")

//       const specData = await response.json()
//       console.log("Fetched specification details:", specData)

//       // Update the editing specification with the selected specification data
//       setEditingSpecification((prev) => {
//         if (!prev) return prev

//         return {
//           ...prev,
//           id: specId,
//           name: specData.name,
//           type: specData.type,
//           isRequired: specData.isRequired,
//           isActive: specData.isActive,
//           suggestions: specData.suggestions || [],
//           allowCustom: specData.allowCustom,
//           hasDimension: specData.hasDimension,
//           selectedUnits: specData.allowedUnits || specData.selectedUnits || [],
//           specificationGroupId: specData.specificationGroupId,
//           priority: specData.priority || 0,
//           // Include other properties as needed
//         }
//       })

//       toast.success("Specification loaded successfully")
//     } catch (error) {
//       console.error("Error selecting specification:", error)
//       toast.error(`Failed to load specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Function to format specification type for display
//   const formatSpecificationType = (type: string) => {
//     switch (type) {
//       case "TEXT":
//         return "Text"
//       case "CHECKBOX":
//         return "Checkbox"
//       case "DROPDOWN":
//         return "Dropdown"
//       default:
//         return "Unknown"
//     }
//   }

//   // Update the handleUpdateSpecification function to properly handle the tree structure
//   const handleUpdateSpecification = async () => {
//     if (!editingSpecification) return

//     try {
//       // Check if name is empty
//       if (!editingSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
//       }

//       // Check if name already exists (excluding current specification)
//       const nameExists = await checkNameExists(editingSpecification.name)
//       if (nameExists) {
//         toast.error(`A specification with the name "${editingSpecification.name}" already exists.`)
//         return
//       }

//       console.log("Updating specification:", editingSpecification)
//       console.log("Current subspecification names:", editTempSubSpecNames)
//       console.log("Linked subspecification IDs:", linkedSubSpecIds)
//       console.log("Removed subspecification IDs:", removedSubSpecIds)

//       // First, verify that the specification still exists
//       try {
//         const checkResponse = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`)
//         if (!checkResponse.ok) {
//           if (checkResponse.status === 404) {
//             toast.error("This specification no longer exists. It may have been deleted.")
//             onOpenChange(false)
//             onUpdate() // Refresh the list
//             return
//           }
//           throw new Error(`Failed to verify specification: HTTP error ${checkResponse.status}`)
//         }
//       } catch (checkError) {
//         console.error("Error verifying specification:", checkError)
//         toast.error("Failed to verify if the specification still exists. Please try again.")
//         return
//       }

//    // Generate slug from name
//       const slug = editingSpecification.name.toLowerCase().replace(/\s+/g, "-")

    

//       // Prepare update data with ONLY the fields that are valid for the specification model
//       const updateData: {
//         name: string
//         slug: string
//         type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//         isRequired: boolean
//         isActive: boolean
//         suggestions: string[]
//         allowCustom: boolean
//         priority: number
//         hasDimension: boolean | undefined
//         hasSubSpecification: boolean
//         allowedUnits: string[] | undefined
//         defaultUnit: string | null
//         serviceId?: string | null
//       } = {
//         name: editingSpecification.name,
//         slug: slug,
//         type: editingSpecification.type,
//         isRequired: editingSpecification.isRequired,
//         isActive: editingSpecification.isActive,
//         suggestions: editingSpecification.suggestions,
//         allowCustom: editingSpecification.allowCustom,
//         priority: editingSpecification.priority || 0,
//         hasDimension: editingSpecification.hasDimension,
//         hasSubSpecification: hasSubSpecs,
//         allowedUnits: editingSpecification.hasDimension ? editingSpecification.selectedUnits : [],
//         defaultUnit:
//           editingSpecification.hasDimension && (editingSpecification.selectedUnits?.length ?? 0) > 0
//             ? (editingSpecification.selectedUnits?.[0] ?? null)
//             : null,
//       }

//       // Add the service ID if it exists
//       if (editingSpecification.specificationGroupId) {
//         updateData.serviceId = editingSpecification.specificationGroupId
//       }

//       console.log("Sending update data:", updateData)

//       // Send the update request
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

//         // Handle 404 Not Found error specifically
//         if (response.status === 404) {
//           throw new Error(`Specification with ID ${editingSpecification.id} not found. It may have been deleted.`)
//         }

//         throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//       }

//       const updatedSpec = await response.json()
//       console.log("Update response from server:", updatedSpec)

//       // Process removed subspecifications - convert them to parent specifications
//       let updateErrors = 0
//       for (const removedId of removedSubSpecIds) {
//         try {
//           console.log(`Converting subspecification ${removedId} to parent specification`)

//           // First, fetch the current state of the subspecification
//           const getResponse = await fetch(`${API_BASE_URL}/specifications/${removedId}`)
//           if (!getResponse.ok) {
//             console.error(`Failed to fetch subspecification ${removedId}`)
//             updateErrors++
//             continue
//           }

//           const subSpec = await getResponse.json()

//           // Only include valid fields for the update
//           const updateSubSpecData = {
//             name: subSpec.name,
//             slug: subSpec.slug,
//             type: subSpec.type,
//             isRequired: subSpec.isRequired,
//             isActive: subSpec.isActive,
//             suggestions: subSpec.suggestions || [],
//             allowCustom: subSpec.allowCustom,
//             priority: subSpec.priority || 0,
//             hasDimension: subSpec.hasDimension || false,
//             hasSubSpecification: subSpec.hasSubSpecification || false,
//             allowedUnits: subSpec.allowedUnits || [],
//             defaultUnit: subSpec.defaultUnit,
//             parentId: null, // Remove parent reference
//           }

//           // Send the update
//           const updateResponse = await fetch(`${API_BASE_URL}/specifications/${removedId}`, {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify(updateSubSpecData),
//           })

//           if (!updateResponse.ok) {
//             console.error(`Failed to update subspecification ${removedId}:`, await updateResponse.text())
//             updateErrors++
//           }
//         } catch (error) {
//           console.error(`Error converting subspecification ${removedId} to parent:`, error)
//           updateErrors++
//           // Continue with other operations even if this one fails
//         }
//       }

//       // Handle linking subspecifications by updating each one individually
//       if (hasSubSpecs && linkedSubSpecIds.length > 0) {
//         try {
//           console.log("Linking subspecifications by updating each one individually:", linkedSubSpecIds)

//           // Update each subspecification to set its parentId
//           for (const subSpecId of linkedSubSpecIds) {
//             try {
//               // Skip if this is already a child of the current specification
//               const existingSubSpec = originalSubSpecIds.includes(subSpecId)
//               if (existingSubSpec) {
//                 console.log(`Subspecification ${subSpecId} is already linked, skipping`)
//                 continue
//               }

//               console.log(`Setting parentId for subspecification ${subSpecId}`)

//               // First, fetch the current state of the subspecification
//               const getResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecId}`)
//               if (!getResponse.ok) {
//                 console.error(`Failed to fetch subspecification ${subSpecId}`)
//                 updateErrors++
//                 continue
//               }

//               const subSpec = await getResponse.json()

//               // Only include valid fields for the update
//               const updateSubSpecData = {
//                 name: subSpec.name,
//                 slug: subSpec.slug,
//                 type: subSpec.type,
//                 isRequired: subSpec.isRequired,
//                 isActive: subSpec.isActive,
//                 suggestions: subSpec.suggestions || [],
//                 allowCustom: subSpec.allowCustom,
//                 priority: subSpec.priority || 0,
//                 hasDimension: subSpec.hasDimension || false,
//                 hasSubSpecification: false,
//                 allowedUnits: subSpec.allowedUnits || [],
//                 defaultUnit: subSpec.defaultUnit,
//                 parentId: editingSpecification.id, // Set parent reference
//               }

//               // Send the update
//               const updateResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecId}`, {
//                 method: "PUT",
//                 headers: {
//                   "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(updateSubSpecData),
//               })

//               if (!updateResponse.ok) {
//                 console.error(`Failed to update subspecification ${subSpecId}:`, await updateResponse.text())
//                 updateErrors++
//               }
//             } catch (subSpecError) {
//               console.error(`Error updating subspecification ${subSpecId}:`, subSpecError)
//               updateErrors++
//               // Continue with other subspecifications even if one fails
//             }
//           }
//         } catch (linkError) {
//           console.error("Error linking subspecifications:", linkError)
//           toast.error("Some subspecifications may not have been linked properly.")
//         }
//       }

//       // Create new sub specs (only for names that aren't linked)
//       if (hasSubSpecs) {
//         // First, fetch existing sub specs to compare
//         const subSpecsResponse = await fetch(`${API_BASE_URL}/specifications?parentId=${editingSpecification.id}`)
//         const subSpecsData = await subSpecsResponse.json()
//         const existingSubSpecs = Array.isArray(subSpecsData) ? subSpecsData : subSpecsData.data || []

//         // Get existing names
//         const existingNames = existingSubSpecs.map((spec: Specification) => spec.name)

//         // Find names to add (in editTempSubSpecNames but not in existingNames)
//         const namesToAdd = editTempSubSpecNames.filter((name) => !existingNames.includes(name))

//         // Get names of specs that are being linked
//         const linkedSpecNames = searchSubSpecResults
//           .filter((spec) => linkedSubSpecIds.includes(spec.id))
//           .map((spec) => spec.name)

//         // Filter out names that are already linked
//         const newSubSpecNames = namesToAdd.filter((name) => !linkedSpecNames.includes(name))

//         // Create new subspecifications
//         for (const name of newSubSpecNames) {
//           const subSpecData = {
//             name,
//             slug: name.toLowerCase().replace(/\s+/g, "-"),
//             type: "TEXT",
//             isRequired: false,
//             isActive: true,
//             suggestions: [],
//             allowCustom: true,
//             priority: 0,
//             parentId: editingSpecification.id,
//             hasSubSpecification: false,
//             serviceId: editingSpecification.specificationGroupId || null, // Add serviceId
//           }

//           // Add service ID if it exists
//           if (editingSpecification.specificationGroupId) {
//             subSpecData.serviceId = editingSpecification.specificationGroupId
//           }

//           console.log(`Creating new subspec with name: ${name}`)
//           try {
//             const createResponse = await fetch(`${API_BASE_URL}/specifications`, {
//               method: "POST",
//               headers: {
//                 "Content-Type": "application/json",
//               },
//               body: JSON.stringify(subSpecData),
//             })

//             if (!createResponse.ok) {
//               console.error(`Failed to create subspecification ${name}:`, await createResponse.text())
//               updateErrors++
//             }
//           } catch (createError) {
//             console.error(`Error creating subspecification ${name}:`, createError)
//             updateErrors++
//           }
//         }
//       }

//       if (updateErrors > 0) {
//         toast.warning(
//           `Specification updated but ${updateErrors} subspecification updates failed. Please check and try again.`,
//         )
//       } else {
//         toast.success("Specification updated successfully.")
//       }

//       onOpenChange(false)
//       onUpdate() // Refresh the list
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Get the ID for a subspecification by name
//   const getSubSpecIdByName = (name: string): string | undefined => {
//     // First check in the search results
//     const foundInSearch = searchSubSpecResults.find((spec) => spec.name === name)
//     if (foundInSearch) return foundInSearch.id

//     // If not found and we have the original specification with subSpecifications
//     if (specification && specification.subSpecifications && Array.isArray(specification.subSpecifications)) {
//       const foundInOriginal = specification.subSpecifications.find(
//         (subSpec) => typeof subSpec !== "string" && subSpec.name === name,
//       )
//       if (foundInOriginal && typeof foundInOriginal !== "string") {
//         return foundInOriginal.id
//       }
//     }

//     return undefined
//   }

//   return (
//     <Dialog open={isOpen} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Edit Specification</DialogTitle>
//         </DialogHeader>

//         <div className="mb-6 border-b pb-4">
//           <h3 className="text-lg font-medium mb-2">Search Specifications</h3>
//           <div className="space-y-4">
//             <div className="flex space-x-2">
//               <Input
//                 placeholder="Search for specifications..."
//                 value={specSearchTerm}
//                 onChange={(e) => handleSpecificationSearch(e.target.value)}
//               />
//             </div>

//             {isSearchingSpecs && <div className="text-sm text-muted-foreground">Searching...</div>}

//             {specSearchResults.length > 0 && (
//               <div className="border rounded-md p-2 max-h-[200px] overflow-y-auto">
//                 {specSearchResults.map((spec) => (
//                   <div
//                     key={spec.id}
//                     className="flex items-center justify-between py-2 border-b last:border-b-0 cursor-pointer hover:bg-muted"
//                     onClick={() => handleSpecificationSelect(spec.id)}
//                   >
//                     <div>
//                       <div className="font-medium">{spec.name}</div>
//                       <div className="text-sm text-muted-foreground">
//                         Type: {formatSpecificationType(spec.type)} | Service: {spec.specificationGroupName || "None"}
//                       </div>
//                     </div>
//                     <Button size="sm" variant="outline">
//                       Select
//                     </Button>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {specSearchTerm && !isSearchingSpecs && specSearchResults.length === 0 && (
//               <div className="text-sm text-muted-foreground">No specifications found matching "{specSearchTerm}".</div>
//             )}
//           </div>
//         </div>

//         {editingSpecification && (
//           <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-4">
//                 <div>
//                   <Label htmlFor="edit-name">Name</Label>
//                   <Input
//                     id="edit-name"
//                     value={editingSpecification.name}
//                     onChange={(e) => {
//                       setEditingSpecification({ ...editingSpecification, name: e.target.value })
//                       // Clear name error when user types
//                       if (nameError) setNameError(null)
//                     }}
//                     onBlur={() => checkNameExists(editingSpecification.name)}
//                     className={`mt-1 ${nameError ? "border-red-500" : ""}`}
//                   />
//                   {nameError && <p className="text-red-500 text-sm mt-1">{nameError}</p>}
//                   {isCheckingName && <p className="text-gray-500 text-sm mt-1">Checking name availability...</p>}
//                 </div>

//                 <div className="space-y-4">
//                   <div>
//                     <Label htmlFor="edit-type">Type</Label>
//                     <Select
//                       value={editingSpecification.type}
//                       onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                         setEditingSpecification({ ...editingSpecification, type: value })
//                       }
//                     >
//                       <SelectTrigger id="edit-type" className="mt-1">
//                         <SelectValue placeholder="Select type" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="TEXT">Text</SelectItem>
//                         <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                         <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   {editingSpecification.type === "DROPDOWN" && (
//                     <div className="space-y-4">
//                       <div className="flex items-center space-x-2">
//                         <Checkbox
//                           id="edit-allow-custom"
//                           checked={editingSpecification.allowCustom || false}
//                           onCheckedChange={(checked) =>
//                             setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                           }
//                         />
//                         <Label htmlFor="edit-allow-custom" className="font-medium">
//                           Allow Custom Input
//                           <span className="block text-sm text-muted-foreground">
//                             Allow users to enter custom values not in the suggestions list
//                           </span>
//                         </Label>
//                       </div>

//                       <div>
//                         <Label htmlFor="suggestions">Suggestions</Label>
//                         <div className="flex space-x-2 mt-1">
//                           <Input
//                             id="suggestions"
//                             value={newSuggestion}
//                             onChange={(e) => setNewSuggestion(e.target.value)}
//                             placeholder="Enter a new suggestion"
//                             onKeyPress={(e) => {
//                               if (e.key === "Enter") {
//                                 e.preventDefault()
//                                 handleAddSuggestion()
//                               }
//                             }}
//                           />
//                           <Button onClick={handleAddSuggestion} type="button">
//                             Add
//                           </Button>
//                         </div>
//                       </div>

//                       {editingSpecification.suggestions.length > 0 && (
//                         <div>
//                           <Label className="block mb-2">Current Suggestions</Label>
//                           <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                             {editingSpecification.suggestions.map((suggestion, index) => (
//                               <div
//                                 key={index}
//                                 className="flex items-center justify-between py-2 border-b last:border-b-0"
//                               >
//                                 {editingSuggestionIndex === index ? (
//                                   <div className="flex items-center w-full pr-2">
//                                     <Input
//                                       value={editingSuggestionValue}
//                                       onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                                       className="mr-2"
//                                       autoFocus
//                                       onKeyPress={(e) => {
//                                         if (e.key === "Enter") {
//                                           e.preventDefault()
//                                           handleSaveSuggestionEdit()
//                                         }
//                                       }}
//                                     />
//                                     <div className="flex space-x-1">
//                                       <Button
//                                         onClick={handleSaveSuggestionEdit}
//                                         size="sm"
//                                         variant="outline"
//                                         className="h-7 px-2"
//                                       >
//                                         Save
//                                       </Button>
//                                       <Button
//                                         onClick={handleCancelSuggestionEdit}
//                                         size="sm"
//                                         variant="outline"
//                                         className="h-7 px-2"
//                                       >
//                                         Cancel
//                                       </Button>
//                                     </div>
//                                   </div>
//                                 ) : (
//                                   <>
//                                     <span className="truncate w-[70%]">{suggestion}</span>
//                                     <div className="flex space-x-2">
//                                       <Button
//                                         onClick={() => handleEditSuggestion(index, suggestion)}
//                                         size="sm"
//                                         variant="ghost"
//                                         className="h-8 w-8 p-0"
//                                       >
//                                         <Pencil className="h-4 w-4" />
//                                         <span className="sr-only">Edit</span>
//                                       </Button>
//                                       <Button
//                                         onClick={() => {
//                                           setEditingSpecification((prev) => {
//                                             if (!prev) return prev
//                                             return {
//                                               ...prev,
//                                               suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                             }
//                                           })
//                                         }}
//                                         size="sm"
//                                         variant="ghost"
//                                         className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                                       >
//                                         <Trash2 className="h-4 w-4" />
//                                         <span className="sr-only">Delete</span>
//                                       </Button>
//                                     </div>
//                                   </>
//                                 )}
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </div>

//                 <div>
//                   <Label htmlFor="edit-group">Services</Label>
//                   <Select
//                     value={editingSpecification.specificationGroupId || ""}
//                     onValueChange={(value) =>
//                       setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
//                     }
//                   >
//                     <SelectTrigger id="edit-group" className="mt-1">
//                       <SelectValue placeholder="Select a service" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specGroups.map((group) => (
//                         <SelectItem key={group.id} value={group.id}>
//                           {group.name}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div>
//                   <Label htmlFor="edit-priority">Priority</Label>
//                   <Input
//                     id="edit-priority"
//                     type="number"
//                     value={editingSpecification.priority || 0}
//                     onChange={(e) =>
//                       setEditingSpecification({
//                         ...editingSpecification,
//                         priority: Number.parseInt(e.target.value) || 0,
//                       })
//                     }
//                     className="mt-1"
//                     min="0"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-4">
//                 <div className="flex items-center space-x-2">
//                   <Checkbox
//                     id="edit-has-dimension"
//                     checked={editingSpecification.hasDimension || false}
//                     onCheckedChange={(checked) =>
//                       setEditingSpecification({
//                         ...editingSpecification,
//                         hasDimension: checked as boolean,
//                         unit: checked ? editingSpecification.unit : null,
//                       })
//                     }
//                   />
//                   <Label htmlFor="edit-has-dimension">Has Dimension</Label>
//                 </div>

//                 {editingSpecification.hasDimension && (
//                   <div className="space-y-2 mt-2">
//                     <Label>Units</Label>
//                     <div className="border rounded-md p-3">
//                       <div className="space-y-2">
//                         {availableUnits.map((unit) => (
//                           <div key={unit} className="flex items-center space-x-2">
//                             <Checkbox
//                               id={`unit-${unit}`}
//                               checked={(editingSpecification.selectedUnits || []).includes(unit)}
//                               onCheckedChange={() => toggleUnitSelection(unit)}
//                             />
//                             <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 <div className="flex items-center space-x-2">
//                   <Checkbox id="edit-has-subspecs" checked={hasSubSpecs} onCheckedChange={handleHasSubSpecsChange} />
//                   <Label htmlFor="edit-has-subspecs">Has Sub-specifications</Label>
//                 </div>

//                 {hasSubSpecs && (
//                   <div className="space-y-4">
//                     <div>
//                       <Label htmlFor="new-subspec">Add Sub-specification</Label>
//                       <div className="flex space-x-2 mt-1">
//                         <Input
//                           id="new-subspec"
//                           value={newSubSpec}
//                           onChange={(e) => setNewSubSpec(e.target.value)}
//                           placeholder="Enter a new sub-specification"
//                           onKeyPress={(e) => {
//                             if (e.key === "Enter") {
//                               e.preventDefault()
//                               handleAddSubSpec()
//                             }
//                           }}
//                         />
//                         <Button onClick={handleAddSubSpec} type="button">
//                           Add
//                         </Button>
//                       </div>
//                     </div>

//                     <div>
//                       <Label htmlFor="search-subspec">Link Existing Sub-specification</Label>
//                       <Input
//                         id="search-subspec"
//                         placeholder="Search for existing specifications"
//                         value={searchSubSpecTerm}
//                         onChange={(e) => {
//                           setSearchSubSpecTerm(e.target.value)
//                           searchForSubSpecs(e.target.value)
//                         }}
//                       />

//                       {isSearchingSubSpecs && <p>Searching...</p>}

//                       {searchSubSpecResults.length > 0 && (
//                         <div className="border rounded-md p-2 mt-2">
//                           <Label className="block mb-2">Search Results</Label>
//                           <div style={{ maxHeight: "200px", overflowY: "auto" }}>
//                             {searchSubSpecResults.map((spec) => (
//                               <div
//                                 key={spec.id}
//                                 className="flex items-center justify-between py-2 border-b last:border-b-0"
//                               >
//                                 <span>{spec.name}</span>
//                                 <Button onClick={() => linkExistingSubSpec(spec)} size="sm" variant="outline">
//                                   Link
//                                 </Button>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}

//                       {searchSubSpecTerm && !isSearchingSubSpecs && searchSubSpecResults.length === 0 && (
//                         <div className="border rounded-md p-4 mt-2">
//                           <p className="text-sm text-muted-foreground mb-3">
//                             No specifications found matching "{searchSubSpecTerm}". Would you like to create it?
//                           </p>
//                           <Button onClick={handleCreateNewSubSpec} variant="default">
//                             Create Specification
//                           </Button>
//                         </div>
//                       )}
//                     </div>

//                     {editTempSubSpecNames.length > 0 && (
//                       <div>
//                         <Label className="block mb-2">Current Sub-specifications</Label>
//                         <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                           {editTempSubSpecNames.map((name, index) => (
//                             <div
//                               key={index}
//                               className="flex items-center justify-between py-2 border-b last:border-b-0"
//                             >
//                               <span>{name}</span>
//                               <Button
//                                 onClick={() => handleRemoveSubSpec(index, getSubSpecIdByName(name))}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>
//             <div className="flex justify-end">
//               <Button onClick={handleUpdateSpecification} disabled={isCheckingName || !!nameError}>
//                 {isCheckingName ? "Checking..." : "Update Specification"}
//               </Button>
//             </div>
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   )
// }


















// "use client"

// import { useState, useEffect } from "react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { toast } from "@/components/ui/toast"
// import { Pencil, Trash2 } from "lucide-react"

// // Define required interfaces
// interface Specification {
//   id: string
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | string | null
//   priority?: number
//   hasDimension?: boolean
//   hasSubSpecification?: boolean
//   parentId?: string | null
//   subSpecifications?: string[] | Specification[]
//   selectedUnits?: string[]
//   specificationGroupId?: string
//   specificationGroupName?: string
//   units?: any
//   serviceId?: string
//   slug?: string
//   allowedUnits?: string[]
//   defaultUnit?: string | null
// }

// interface SpecificationGroup {
//   id: string
//   name: string
// }

// interface EditSpecificationDialogProps {
//   isOpen: boolean
//   onOpenChange: (isOpen: boolean) => void
//   specification: Specification | null
//   specGroups: SpecificationGroup[]
//   availableUnits: string[]
//   onUpdate: () => void
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function EditSpecificationDialog({
//   isOpen,
//   onOpenChange,
//   specification,
//   specGroups,
//   availableUnits,
//   onUpdate,
// }: EditSpecificationDialogProps) {
//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [editTempSubSpecNames, setEditTempSubSpecNames] = useState<string[]>([])
//   const [newSubSpec, setNewSubSpec] = useState("")
//   const [searchSubSpecTerm, setSearchSubSpecTerm] = useState("")
//   const [searchSubSpecResults, setSearchSubSpecResults] = useState<Specification[]>([])
//   const [isSearchingSubSpecs, setIsSearchingSubSpecs] = useState(false)
//   const [hasSubSpecs, setHasSubSpecs] = useState(false)
//   const [isCheckingName, setIsCheckingName] = useState(false)
//   const [nameError, setNameError] = useState<string | null>(null)
//   const [linkedSubSpecIds, setLinkedSubSpecIds] = useState<string[]>([])

//   // Track original subspecifications to detect which ones were removed
//   const [originalSubSpecIds, setOriginalSubSpecIds] = useState<string[]>([])
//   const [removedSubSpecIds, setRemovedSubSpecIds] = useState<string[]>([])

//   // Add state for specification search
//   const [specSearchTerm, setSpecSearchTerm] = useState("")
//   const [specSearchResults, setSpecSearchResults] = useState<Specification[]>([])
//   const [isSearchingSpecs, setIsSearchingSpecs] = useState(false)

//   // Add a function to handle specification search
//   const handleSpecificationSearch = async (term: string) => {
//     setSpecSearchTerm(term)

//     if (!term.trim()) {
//       setSpecSearchResults([])
//       return
//     }

//     setIsSearchingSpecs(true)
//     try {
//       const results = await searchForSpecifications(term)
//       setSpecSearchResults(results)
//     } finally {
//       setIsSearchingSpecs(false)
//     }
//   }

//   // Add this function to handle the case when hasSubSpecs is toggled off
//   const handleHasSubSpecsChange = (checked: boolean) => {
//     setHasSubSpecs(checked as boolean)

//     // If turning off subspecs, confirm with user first
//     if (!checked && editTempSubSpecNames.length > 0) {
//       const confirmRemove = window.confirm(
//         `Are you sure you want to unlink ${editTempSubSpecNames.length} subspecification(s)?`,
//       )

//       if (!confirmRemove) {
//         // If user cancels, keep subspecs enabled
//         setHasSubSpecs(true)
//         return
//       }

//       // If user confirms, mark all current subspecs as removed
//       // but don't actually delete them, just track them for later processing
//       setRemovedSubSpecIds(originalSubSpecIds)
//       setLinkedSubSpecIds([])
//       setEditTempSubSpecNames([])
//     }
//   }

//   // Initialize editingSpecification when specification changes
//   useEffect(() => {
//     if (specification) {
//       // Parse units correctly
//       const hasDimension = specification.hasDimension || false
//       let selectedUnits: string[] = []

//       if (hasDimension) {
//         // Check all possible sources of unit information
//         if (Array.isArray(specification.allowedUnits) && specification.allowedUnits.length > 0) {
//           selectedUnits = [...specification.allowedUnits]
//         } else if (Array.isArray(specification.units) && specification.units.length > 0) {
//           selectedUnits = [...specification.units]
//         } else if (Array.isArray(specification.unit) && specification.unit.length > 0) {
//           selectedUnits = [...specification.unit]
//         } else if (typeof specification.unit === "string" && specification.unit.trim() !== "") {
//           selectedUnits = [specification.unit]
//         }
//       }

//       // If hasDimension is true and no units are selected, use the first available unit
//       if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
//         selectedUnits = [availableUnits[0]]
//       }

//       console.log("Setting selected units:", selectedUnits)

//       // Extract sub specification names if they exist
//       const subSpecNames =
//         specification.subSpecifications && Array.isArray(specification.subSpecifications)
//           ? specification.subSpecifications.map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.name))
//           : []

//       // Check if the specification has subspecifications
//       const hasSubSpecifications =
//         specification.hasSubSpecification === true ||
//         subSpecNames.length > 0 ||
//         (specification.subSpecifications &&
//           Array.isArray(specification.subSpecifications) &&
//           specification.subSpecifications.length > 0)

//       setHasSubSpecs("" || false)

//       // Set the editing specification with properly parsed units
//       setEditingSpecification({
//         ...specification,
//         selectedUnits: selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
//         specificationGroupId: specification.specificationGroupId || undefined,
//       })

//       // Set the temporary sub spec names for editing
//       setEditTempSubSpecNames(subSpecNames)

//       // Initialize linked subspec IDs
//       const subSpecIds = Array.isArray(specification.subSpecifications)
//         ? specification.subSpecifications
//             .map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.id))
//             .filter(Boolean)
//         : []

//       setLinkedSubSpecIds(subSpecIds)

//       // Store original subspec IDs to track removals
//       setOriginalSubSpecIds(subSpecIds)

//       // Reset removed subspecs when opening a new specification
//       setRemovedSubSpecIds([])

//       // Log for debugging
//       console.log("Initial subspecification names:", subSpecNames)
//       console.log("Initial subspecification IDs:", subSpecIds)
//     }
//   }, [specification, availableUnits])

//   // Handle adding a suggestion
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

//   // Handle editing a suggestion
//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

//   // Handle saving a suggestion edit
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

//   // Handle canceling a suggestion edit
//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

//   // Toggle unit selection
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

//   // Handle adding a sub specification
//   const handleAddSubSpec = () => {
//     if (newSubSpec.trim() !== "" && editingSpecification) {
//       setEditTempSubSpecNames((prev) => [...prev, newSubSpec.trim()])
//       setNewSubSpec("")
//     }
//   }

//   // Handle removing a sub specification
//   const handleRemoveSubSpec = (index: number, subSpecId?: string) => {
//     // Get the name that's being removed
//     const removedName = editTempSubSpecNames[index]

//     // Confirm with user before removing
//     const confirmRemove = window.confirm(
//       `Are you sure you want to unlink "${removedName}"? It will still exist as an independent specification.`,
//     )

//     if (!confirmRemove) {
//       return
//     }

//     // Update the list of names
//     setEditTempSubSpecNames((prev) => prev.filter((_, i) => i !== index))

//     // If we have the ID and it was in the original list, track it as removed
//     if (subSpecId && originalSubSpecIds.includes(subSpecId)) {
//       setRemovedSubSpecIds((prev) => [...prev, subSpecId])

//       // Also remove from linkedSubSpecIds
//       setLinkedSubSpecIds((prev) => prev.filter((id) => id !== subSpecId))
//     } else {
//       // If we don't have the ID, try to find it by name in the search results
//       const foundSpec = searchSubSpecResults.find((spec) => spec.name === removedName)
//       if (foundSpec && foundSpec.id) {
//         // Remove from linkedSubSpecIds
//         setLinkedSubSpecIds((prev) => prev.filter((id) => id !== foundSpec.id))

//         // Add to removedSubSpecIds if it was an original subspec
//         if (originalSubSpecIds.includes(foundSpec.id)) {
//           setRemovedSubSpecIds((prev) => [...prev, foundSpec.id])
//         }
//       }
//     }
//   }

//   // Search for subspecifications
//   const searchForSubSpecs = async (term: string) => {
//     if (!term.trim()) {
//       setSearchSubSpecResults([])
//       return
//     }

//     setIsSearchingSubSpecs(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Filter out specifications that already have subspecs or are subspecs themselves
//       // Also filter out the current specification being edited
//       const filteredResults = results.filter(
//         (spec: Specification) => !spec.hasSubSpecification && !spec.parentId && spec.id !== editingSpecification?.id,
//       )

//       setSearchSubSpecResults(filteredResults)
//     } catch (error) {
//       console.error("Error searching for subspecifications:", error)
//       toast.error("Failed to search for specifications")
//     } finally {
//       setIsSearchingSubSpecs(false)
//     }
//   }

//   // Add a function to handle redirecting to the new specification dialog
//   const handleCreateNewSubSpec = () => {
//     // Close the current dialog
//     onOpenChange(false)

//     // We need to trigger the new specification dialog to open
//     // This requires coordination with the parent component
//     // Let's pass this information through the onUpdate callback
//     onUpdate()

//     // Use a small timeout to ensure the current dialog is closed first
//     setTimeout(() => {
//       // Dispatch a custom event that the parent component can listen for
//       const event = new CustomEvent("openNewSpecDialog", {
//         detail: { initialName: searchSubSpecTerm },
//       })
//       document.dispatchEvent(event)
//     }, 100)
//   }

//   // Update the linkExistingSubSpec function to properly handle linking without affecting the parent
//   const linkExistingSubSpec = (spec: Specification) => {
//     console.log("Linking existing subspec:", spec)

//     // Check if this spec is already in our list of subspecs
//     if (!editTempSubSpecNames.includes(spec.name)) {
//       console.log("Adding to edit mode:", spec.name)
//       setEditTempSubSpecNames((prev) => [...prev, spec.name])

//       // Store the ID for API calls
//       if (!linkedSubSpecIds.includes(spec.id)) {
//         setLinkedSubSpecIds((prev) => [...prev, spec.id])
//       }

//       // If this spec was previously removed, remove it from the removed list
//       if (removedSubSpecIds.includes(spec.id)) {
//         setRemovedSubSpecIds((prev) => prev.filter((id) => id !== spec.id))
//       }
//     }

//     // Clear search after linking
//     setSearchSubSpecTerm("")
//     setSearchSubSpecResults([])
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

//   // Add this function to check if a name already exists (excluding the current specification)
//   const checkNameExists = async (name: string): Promise<boolean> => {
//     try {
//       setIsCheckingName(true)
//       setNameError(null)

//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
//       if (!response.ok) throw new Error("Failed to check specification name")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Check if any specification has the exact same name (case insensitive)
//       // Exclude the current specification being edited
//       const nameExists = results.some(
//         (spec: Specification) => spec.name.toLowerCase() === name.toLowerCase() && spec.id !== editingSpecification?.id,
//       )

//       if (nameExists) {
//         setNameError(`A specification with the name "${name}" already exists.`)
//       }

//       return nameExists
//     } catch (error) {
//       console.error("Error checking specification name:", error)
//       return false
//     } finally {
//       setIsCheckingName(false)
//     }
//   }

//   // Add a new function to search for specifications
//   const searchForSpecifications = async (term: string) => {
//     if (!term.trim()) {
//       return []
//     }

//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []
//       return results
//     } catch (error) {
//       console.error("Error searching for specifications:", error)
//       toast.error("Failed to search for specifications")
//       return []
//     }
//   }

//   // Add a function to handle specification selection
//   const handleSpecificationSelect = async (specId: string) => {
//     try {
//       console.log("Selected specification ID:", specId)

//       // Fetch the selected specification details
//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
//       if (!response.ok) throw new Error("Failed to fetch specification details")

//       const specData = await response.json()
//       console.log("Fetched specification details:", specData)

//       // Update the editing specification with the selected specification data
//       setEditingSpecification((prev) => {
//         if (!prev) return prev

//         return {
//           ...prev,
//           id: specId,
//           name: specData.name,
//           type: specData.type,
//           isRequired: specData.isRequired,
//           isActive: specData.isActive,
//           suggestions: specData.suggestions || [],
//           allowCustom: specData.allowCustom,
//           hasDimension: specData.hasDimension,
//           selectedUnits: specData.allowedUnits || specData.selectedUnits || [],
//           specificationGroupId: specData.specificationGroupId,
//           priority: specData.priority || 0,
//           // Include other properties as needed
//         }
//       })

//       toast.success("Specification loaded successfully")
//     } catch (error) {
//       console.error("Error selecting specification:", error)
//       toast.error(`Failed to load specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Function to format specification type for display
//   const formatSpecificationType = (type: string) => {
//     switch (type) {
//       case "TEXT":
//         return "Text"
//       case "CHECKBOX":
//         return "Checkbox"
//       case "DROPDOWN":
//         return "Dropdown"
//       default:
//         return "Unknown"
//     }
//   }

//   // Update the handleUpdateSpecification function to properly handle the tree structure
//   const handleUpdateSpecification = async () => {
//     if (!editingSpecification) return

//     try {
//       // Check if name is empty
//       if (!editingSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
//       }

//       // Check if name already exists (excluding current specification)
//       const nameExists = await checkNameExists(editingSpecification.name)
//       if (nameExists) {
//         toast.error(`A specification with the name "${editingSpecification.name}" already exists.`)
//         return
//       }

//       console.log("Updating specification:", editingSpecification)
//       console.log("Current subspecification names:", editTempSubSpecNames)
//       console.log("Linked subspecification IDs:", linkedSubSpecIds)
//       console.log("Removed subspecification IDs:", removedSubSpecIds)

//       // First, verify that the specification still exists
//       try {
//         const checkResponse = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`)
//         if (!checkResponse.ok) {
//           if (checkResponse.status === 404) {
//             toast.error("This specification no longer exists. It may have been deleted.")
//             onOpenChange(false)
//             onUpdate() // Refresh the list
//             return
//           }
//           throw new Error(`Failed to verify specification: HTTP error ${checkResponse.status}`)
//         }

//         // Get the current specification to compare changes
//         const currentSpec = await checkResponse.json()

//         // Generate slug from name
//         const slug = editingSpecification.name.toLowerCase().replace(/\s+/g, "-")

//         // Create an object to hold only the changed fields
//         const changedFields: any = {
//           // Always include the specification ID
//           id: editingSpecification.id,
//         }

//         // Compare and add only changed fields
//         if (currentSpec.name !== editingSpecification.name) {
//           changedFields.name = editingSpecification.name
//           changedFields.slug = slug
//         }

//         if (currentSpec.type !== editingSpecification.type) {
//           changedFields.type = editingSpecification.type
//         }

//         if (currentSpec.isRequired !== editingSpecification.isRequired) {
//           changedFields.isRequired = editingSpecification.isRequired
//         }

//         if (currentSpec.isActive !== editingSpecification.isActive) {
//           changedFields.isActive = editingSpecification.isActive
//         }

//         // Compare arrays using JSON.stringify for deep comparison
//         if (JSON.stringify(currentSpec.suggestions) !== JSON.stringify(editingSpecification.suggestions)) {
//           changedFields.suggestions = editingSpecification.suggestions
//         }

//         if (currentSpec.allowCustom !== editingSpecification.allowCustom) {
//           changedFields.allowCustom = editingSpecification.allowCustom
//         }

//         if (currentSpec.priority !== (editingSpecification.priority || 0)) {
//           changedFields.priority = editingSpecification.priority || 0
//         }

//         if (currentSpec.hasDimension !== editingSpecification.hasDimension) {
//           changedFields.hasDimension = editingSpecification.hasDimension
//         }

//         if (currentSpec.hasSubSpecification !== hasSubSpecs) {
//           changedFields.hasSubSpecification = hasSubSpecs
//         }

//         // Handle units if dimension is enabled
//         if (editingSpecification.hasDimension) {
//           const currentUnits = currentSpec.allowedUnits || []
//           const newUnits = editingSpecification.selectedUnits || []

//           if (JSON.stringify(currentUnits) !== JSON.stringify(newUnits)) {
//             changedFields.allowedUnits = newUnits

//             // Update default unit if units changed
//             const newDefaultUnit = newUnits.length > 0 ? newUnits[0] : null
//             if (currentSpec.defaultUnit !== newDefaultUnit) {
//               changedFields.defaultUnit = newDefaultUnit
//             }
//           }
//         }

//         // Add the service ID if it changed
//         if (currentSpec.specificationGroupId !== editingSpecification.specificationGroupId) {
//           changedFields.serviceId = editingSpecification.specificationGroupId
//         }

//         console.log("Sending update data (changed fields only):", changedFields)

//         // Send the update request with only changed fields
//         const response = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`, {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(changedFields),
//         })

//         if (!response.ok) {
//           const errorData = await response.json()
//           console.error("Error response from server:", errorData)

//           // Handle 404 Not Found error specifically
//           if (response.status === 404) {
//             throw new Error(`Specification with ID ${editingSpecification.id} not found. It may have been deleted.`)
//           }

//           throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//         }

//         const updatedSpec = await response.json()
//         console.log("Update response from server:", updatedSpec)
//       } catch (checkError) {
//         console.error("Error verifying specification:", checkError)
//         toast.error("Failed to verify if the specification still exists. Please try again.")
//         return
//       }

//       // Process removed subspecifications - convert them to parent specifications
//       let updateErrors = 0
//       for (const removedId of removedSubSpecIds) {
//         try {
//           console.log(`Converting subspecification ${removedId} to parent specification`)

//           // First, fetch the current state of the subspecification
//           const getResponse = await fetch(`${API_BASE_URL}/specifications/${removedId}`)
//           if (!getResponse.ok) {
//             console.error(`Failed to fetch subspecification ${removedId}`)
//             updateErrors++
//             continue
//           }

//           const subSpec = await getResponse.json()

//           // Only include the ID and parentId field for the update
//           const updateSubSpecData = {
//             id: removedId,
//             parentId: null, // Remove parent reference
//           }

//           // Send the update
//           const updateResponse = await fetch(`${API_BASE_URL}/specifications/${removedId}`, {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify(updateSubSpecData),
//           })

//           if (!updateResponse.ok) {
//             console.error(`Failed to update subspecification ${removedId}:`, await updateResponse.text())
//             updateErrors++
//           }
//         } catch (error) {
//           console.error(`Error converting subspecification ${removedId} to parent:`, error)
//           updateErrors++
//           // Continue with other operations even if this one fails
//         }
//       }

//       // Handle linking subspecifications by updating each one individually
//       if (hasSubSpecs && linkedSubSpecIds.length > 0) {
//         try {
//           console.log("Linking subspecifications by updating each one individually:", linkedSubSpecIds)

//           // Update each subspecification to set its parentId
//           for (const subSpecId of linkedSubSpecIds) {
//             try {
//               // Skip if this is already a child of the current specification
//               const existingSubSpec = originalSubSpecIds.includes(subSpecId)
//               if (existingSubSpec) {
//                 console.log(`Subspecification ${subSpecId} is already linked, skipping`)
//                 continue
//               }

//               console.log(`Setting parentId for subspecification ${subSpecId}`)

//               // Only send the ID and parentId fields
//               const updateSubSpecData = {
//                 id: subSpecId,
//                 parentId: editingSpecification.id, // Set parent reference
//               }

//               // Send the update
//               const updateResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecId}`, {
//                 method: "PUT",
//                 headers: {
//                   "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(updateSubSpecData),
//               })

//               if (!updateResponse.ok) {
//                 console.error(`Failed to update subspecification ${subSpecId}:`, await updateResponse.text())
//                 updateErrors++
//               }
//             } catch (subSpecError) {
//               console.error(`Error updating subspecification ${subSpecId}:`, subSpecError)
//               updateErrors++
//               // Continue with other subspecifications even if one fails
//             }
//           }
//         } catch (linkError) {
//           console.error("Error linking subspecifications:", linkError)
//           toast.error("Some subspecifications may not have been linked properly.")
//         }
//       }

//       // Create new sub specs (only for names that aren't linked)
//       if (hasSubSpecs) {
//         // First, fetch existing sub specs to compare
//         const subSpecsResponse = await fetch(`${API_BASE_URL}/specifications?parentId=${editingSpecification.id}`)
//         const subSpecsData = await subSpecsResponse.json()
//         const existingSubSpecs = Array.isArray(subSpecsData) ? subSpecsData : subSpecsData.data || []

//         // Get existing names
//         const existingNames = existingSubSpecs.map((spec: Specification) => spec.name)

//         // Find names to add (in editTempSubSpecNames but not in existingNames)
//         const namesToAdd = editTempSubSpecNames.filter((name) => !existingNames.includes(name))

//         // Get names of specs that are being linked
//         const linkedSpecNames = searchSubSpecResults
//           .filter((spec) => linkedSubSpecIds.includes(spec.id))
//           .map((spec) => spec.name)

//         // Filter out names that are already linked
//         const newSubSpecNames = namesToAdd.filter((name) => !linkedSpecNames.includes(name))

//         // Create new subspecifications
//         for (const name of newSubSpecNames) {
//           const subSpecData = {
//             name,
//             slug: name.toLowerCase().replace(/\s+/g, "-"),
//             type: "TEXT",
//             isRequired: false,
//             isActive: true,
//             suggestions: [],
//             allowCustom: true,
//             priority: 0,
//             parentId: editingSpecification.id,
//             hasSubSpecification: false,
//             serviceId: editingSpecification.specificationGroupId || null, // Add serviceId
//           }

//           console.log(`Creating new subspec with name: ${name}`)
//           try {
//             const createResponse = await fetch(`${API_BASE_URL}/specifications`, {
//               method: "POST",
//               headers: {
//                 "Content-Type": "application/json",
//               },
//               body: JSON.stringify(subSpecData),
//             })

//             if (!createResponse.ok) {
//               console.error(`Failed to create subspecification ${name}:`, await createResponse.text())
//               updateErrors++
//             }
//           } catch (createError) {
//             console.error(`Error creating subspecification ${name}:`, createError)
//             updateErrors++
//           }
//         }
//       }

//       if (updateErrors > 0) {
//         toast.warning(
//           `Specification updated but ${updateErrors} subspecification updates failed. Please check and try again.`,
//         )
//       } else {
//         toast.success("Specification updated successfully.")
//       }

//       onOpenChange(false)
//       onUpdate() // Refresh the list
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Get the ID for a subspecification by name
//   const getSubSpecIdByName = (name: string): string | undefined => {
//     // First check in the search results
//     const foundInSearch = searchSubSpecResults.find((spec) => spec.name === name)
//     if (foundInSearch) return foundInSearch.id

//     // If not found and we have the original specification with subSpecifications
//     if (specification && specification.subSpecifications && Array.isArray(specification.subSpecifications)) {
//       const foundInOriginal = specification.subSpecifications.find(
//         (subSpec) => typeof subSpec !== "string" && subSpec.name === name,
//       )
//       if (foundInOriginal && typeof foundInOriginal !== "string") {
//         return foundInOriginal.id
//       }
//     }

//     return undefined
//   }

//   return (
//     <Dialog open={isOpen} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Edit Specification</DialogTitle>
//         </DialogHeader>

//         <div className="mb-6 border-b pb-4">
//           <h3 className="text-lg font-medium mb-2">Search Specifications</h3>
//           <div className="space-y-4">
//             <div className="flex space-x-2">
//               <Input
//                 placeholder="Search for specifications..."
//                 value={specSearchTerm}
//                 onChange={(e) => handleSpecificationSearch(e.target.value)}
//               />
//             </div>

//             {isSearchingSpecs && <div className="text-sm text-muted-foreground">Searching...</div>}

//             {specSearchResults.length > 0 && (
//               <div className="border rounded-md p-2 max-h-[200px] overflow-y-auto">
//                 {specSearchResults.map((spec) => (
//                   <div
//                     key={spec.id}
//                     className="flex items-center justify-between py-2 border-b last:border-b-0 cursor-pointer hover:bg-muted"
//                     onClick={() => handleSpecificationSelect(spec.id)}
//                   >
//                     <div>
//                       <div className="font-medium">{spec.name}</div>
//                       <div className="text-sm text-muted-foreground">
//                         Type: {formatSpecificationType(spec.type)} | Service: {spec.specificationGroupName || "None"}
//                       </div>
//                     </div>
//                     <Button size="sm" variant="outline">
//                       Select
//                     </Button>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {specSearchTerm && !isSearchingSpecs && specSearchResults.length === 0 && (
//               <div className="text-sm text-muted-foreground">No specifications found matching "{specSearchTerm}".</div>
//             )}
//           </div>
//         </div>

//         {editingSpecification && (
//           <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-4">
//                 <div>
//                   <Label htmlFor="edit-name">Name</Label>
//                   <Input
//                     id="edit-name"
//                     value={editingSpecification.name}
//                     onChange={(e) => {
//                       setEditingSpecification({ ...editingSpecification, name: e.target.value })
//                       // Clear name error when user types
//                       if (nameError) setNameError(null)
//                     }}
//                     onBlur={() => checkNameExists(editingSpecification.name)}
//                     className={`mt-1 ${nameError ? "border-red-500" : ""}`}
//                   />
//                   {nameError && <p className="text-red-500 text-sm mt-1">{nameError}</p>}
//                   {isCheckingName && <p className="text-gray-500 text-sm mt-1">Checking name availability...</p>}
//                 </div>

//                 <div className="space-y-4">
//                   <div>
//                     <Label htmlFor="edit-type">Type</Label>
//                     <Select
//                       value={editingSpecification.type}
//                       onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                         setEditingSpecification({ ...editingSpecification, type: value })
//                       }
//                     >
//                       <SelectTrigger id="edit-type" className="mt-1">
//                         <SelectValue placeholder="Select type" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="TEXT">Text</SelectItem>
//                         <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                         <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   {editingSpecification.type === "DROPDOWN" && (
//                     <div className="space-y-4">
//                       <div className="flex items-center space-x-2">
//                         <Checkbox
//                           id="edit-allow-custom"
//                           checked={editingSpecification.allowCustom || false}
//                           onCheckedChange={(checked) =>
//                             setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                           }
//                         />
//                         <Label htmlFor="edit-allow-custom" className="font-medium">
//                           Allow Custom Input
//                           <span className="block text-sm text-muted-foreground">
//                             Allow users to enter custom values not in the suggestions list
//                           </span>
//                         </Label>
//                       </div>

//                       <div>
//                         <Label htmlFor="suggestions">Suggestions</Label>
//                         <div className="flex space-x-2 mt-1">
//                           <Input
//                             id="suggestions"
//                             value={newSuggestion}
//                             onChange={(e) => setNewSuggestion(e.target.value)}
//                             placeholder="Enter a new suggestion"
//                             onKeyPress={(e) => {
//                               if (e.key === "Enter") {
//                                 e.preventDefault()
//                                 handleAddSuggestion()
//                               }
//                             }}
//                           />
//                           <Button onClick={handleAddSuggestion} type="button">
//                             Add
//                           </Button>
//                         </div>
//                       </div>

//                       {editingSpecification.suggestions.length > 0 && (
//                         <div>
//                           <Label className="block mb-2">Current Suggestions</Label>
//                           <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                             {editingSpecification.suggestions.map((suggestion, index) => (
//                               <div
//                                 key={index}
//                                 className="flex items-center justify-between py-2 border-b last:border-b-0"
//                               >
//                                 {editingSuggestionIndex === index ? (
//                                   <div className="flex items-center w-full pr-2">
//                                     <Input
//                                       value={editingSuggestionValue}
//                                       onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                                       className="mr-2"
//                                       autoFocus
//                                       onKeyPress={(e) => {
//                                         if (e.key === "Enter") {
//                                           e.preventDefault()
//                                           handleSaveSuggestionEdit()
//                                         }
//                                       }}
//                                     />
//                                     <div className="flex space-x-1">
//                                       <Button
//                                         onClick={handleSaveSuggestionEdit}
//                                         size="sm"
//                                         variant="outline"
//                                         className="h-7 px-2"
//                                       >
//                                         Save
//                                       </Button>
//                                       <Button
//                                         onClick={handleCancelSuggestionEdit}
//                                         size="sm"
//                                         variant="outline"
//                                         className="h-7 px-2"
//                                       >
//                                         Cancel
//                                       </Button>
//                                     </div>
//                                   </div>
//                                 ) : (
//                                   <>
//                                     <span className="truncate w-[70%]">{suggestion}</span>
//                                     <div className="flex space-x-2">
//                                       <Button
//                                         onClick={() => handleEditSuggestion(index, suggestion)}
//                                         size="sm"
//                                         variant="ghost"
//                                         className="h-8 w-8 p-0"
//                                       >
//                                         <Pencil className="h-4 w-4" />
//                                         <span className="sr-only">Edit</span>
//                                       </Button>
//                                       <Button
//                                         onClick={() => {
//                                           setEditingSpecification((prev) => {
//                                             if (!prev) return prev
//                                             return {
//                                               ...prev,
//                                               suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                             }
//                                           })
//                                         }}
//                                         size="sm"
//                                         variant="ghost"
//                                         className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                                       >
//                                         <Trash2 className="h-4 w-4" />
//                                         <span className="sr-only">Delete</span>
//                                       </Button>
//                                     </div>
//                                   </>
//                                 )}
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </div>

//                 <div>
//                   <Label htmlFor="edit-group">Services</Label>
//                   <Select
//                     value={editingSpecification.specificationGroupId || ""}
//                     onValueChange={(value) =>
//                       setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
//                     }
//                   >
//                     <SelectTrigger id="edit-group" className="mt-1">
//                       <SelectValue placeholder="Select a service" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {specGroups.map((group) => (
//                         <SelectItem key={group.id} value={group.id}>
//                           {group.name}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div>
//                   <Label htmlFor="edit-priority">Priority</Label>
//                   <Input
//                     id="edit-priority"
//                     type="number"
//                     value={editingSpecification.priority || 0}
//                     onChange={(e) =>
//                       setEditingSpecification({
//                         ...editingSpecification,
//                         priority: Number.parseInt(e.target.value) || 0,
//                       })
//                     }
//                     className="mt-1"
//                     min="0"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-4">
//                 <div className="flex items-center space-x-2">
//                   <Checkbox
//                     id="edit-has-dimension"
//                     checked={editingSpecification.hasDimension || false}
//                     onCheckedChange={(checked) =>
//                       setEditingSpecification({
//                         ...editingSpecification,
//                         hasDimension: checked as boolean,
//                         unit: checked ? editingSpecification.unit : null,
//                       })
//                     }
//                   />
//                   <Label htmlFor="edit-has-dimension">Has Dimension</Label>
//                 </div>

//                 {editingSpecification.hasDimension && (
//                   <div className="space-y-2 mt-2">
//                     <Label>Units</Label>
//                     <div className="border rounded-md p-3">
//                       <div className="space-y-2">
//                         {availableUnits.map((unit) => (
//                           <div key={unit} className="flex items-center space-x-2">
//                             <Checkbox
//                               id={`unit-${unit}`}
//                               checked={(editingSpecification.selectedUnits || []).includes(unit)}
//                               onCheckedChange={() => toggleUnitSelection(unit)}
//                             />
//                             <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 <div className="flex items-center space-x-2">
//                   <Checkbox id="edit-has-subspecs" checked={hasSubSpecs} onCheckedChange={handleHasSubSpecsChange} />
//                   <Label htmlFor="edit-has-subspecs">Has Sub-specifications</Label>
//                 </div>

//                 {hasSubSpecs && (
//                   <div className="space-y-4">
//                     <div>
//                       <Label htmlFor="new-subspec">Add Sub-specification</Label>
//                       <div className="flex space-x-2 mt-1">
//                         <Input
//                           id="new-subspec"
//                           value={newSubSpec}
//                           onChange={(e) => setNewSubSpec(e.target.value)}
//                           placeholder="Enter a new sub-specification"
//                           onKeyPress={(e) => {
//                             if (e.key === "Enter") {
//                               e.preventDefault()
//                               handleAddSubSpec()
//                             }
//                           }}
//                         />
//                         <Button onClick={handleAddSubSpec} type="button">
//                           Add
//                         </Button>
//                       </div>
//                     </div>

//                     <div>
//                       <Label htmlFor="search-subspec">Link Existing Sub-specification</Label>
//                       <Input
//                         id="search-subspec"
//                         placeholder="Search for existing specifications"
//                         value={searchSubSpecTerm}
//                         onChange={(e) => {
//                           setSearchSubSpecTerm(e.target.value)
//                           searchForSubSpecs(e.target.value)
//                         }}
//                       />

//                       {isSearchingSubSpecs && <p>Searching...</p>}

//                       {searchSubSpecResults.length > 0 && (
//                         <div className="border rounded-md p-2 mt-2">
//                           <Label className="block mb-2">Search Results</Label>
//                           <div style={{ maxHeight: "200px", overflowY: "auto" }}>
//                             {searchSubSpecResults.map((spec) => (
//                               <div
//                                 key={spec.id}
//                                 className="flex items-center justify-between py-2 border-b last:border-b-0"
//                               >
//                                 <span>{spec.name}</span>
//                                 <Button onClick={() => linkExistingSubSpec(spec)} size="sm" variant="outline">
//                                   Link
//                                 </Button>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}

//                       {searchSubSpecTerm && !isSearchingSubSpecs && searchSubSpecResults.length === 0 && (
//                         <div className="border rounded-md p-4 mt-2">
//                           <p className="text-sm text-muted-foreground mb-3">
//                             No specifications found matching "{searchSubSpecTerm}". Would you like to create it?
//                           </p>
//                           <Button onClick={handleCreateNewSubSpec} variant="default">
//                             Create Specification
//                           </Button>
//                         </div>
//                       )}
//                     </div>

//                     {editTempSubSpecNames.length > 0 && (
//                       <div>
//                         <Label className="block mb-2">Current Sub-specifications</Label>
//                         <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                           {editTempSubSpecNames.map((name, index) => (
//                             <div
//                               key={index}
//                               className="flex items-center justify-between py-2 border-b last:border-b-0"
//                             >
//                               <span>{name}</span>
//                               <Button
//                                 onClick={() => handleRemoveSubSpec(index, getSubSpecIdByName(name))}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>
//             <div className="flex justify-end">
//               <Button onClick={handleUpdateSpecification} disabled={isCheckingName || !!nameError}>
//                 {isCheckingName ? "Checking..." : "Update Specification"}
//               </Button>
//             </div>
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   )
// }






























"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/toast"
import { Pencil, Trash2 } from "lucide-react"

// Define required interfaces
interface Specification {
  id: string
  name: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN"
  isRequired: boolean
  isActive: boolean
  suggestions: string[]
  allowCustom: boolean
  unit?: string[] | string | null
  priority?: number
  hasDimension?: boolean
  hasSubSpecification?: boolean
  parentId?: string | null
  subSpecifications?: string[] | Specification[]
  selectedUnits?: string[]
  specificationGroupId?: string
  specificationGroupName?: string
  units?: any
  serviceId?: string
  slug?: string
  allowedUnits?: string[]
  defaultUnit?: string | null
}

interface SpecificationGroup {
  id: string
  name: string
}

interface EditSpecificationDialogProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  specification: Specification | null
  specGroups: SpecificationGroup[]
  availableUnits: string[]
  onUpdate: () => void
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function EditSpecificationDialog({
  isOpen,
  onOpenChange,
  specification,
  specGroups,
  availableUnits,
  onUpdate,
}: EditSpecificationDialogProps) {
  const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
  const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
  const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
  const [newSuggestion, setNewSuggestion] = useState("")
  const [editTempSubSpecNames, setEditTempSubSpecNames] = useState<string[]>([])
  const [newSubSpec, setNewSubSpec] = useState("")
  const [searchSubSpecTerm, setSearchSubSpecTerm] = useState("")
  const [searchSubSpecResults, setSearchSubSpecResults] = useState<Specification[]>([])
  const [isSearchingSubSpecs, setIsSearchingSubSpecs] = useState("")
  const [hasSubSpecs, setHasSubSpecs] = useState(false)
  const [isCheckingName, setIsCheckingName] = useState(false)
  const [nameError, setNameError] = useState<string | null>(null)
  const [linkedSubSpecIds, setLinkedSubSpecIds] = useState<string[]>([])

  // Track original subspecifications to detect which ones were removed
  const [originalSubSpecIds, setOriginalSubSpecIds] = useState<string[]>([])
  const [removedSubSpecIds, setRemovedSubSpecIds] = useState<string[]>([])

  // Add state for specification search
  const [specSearchTerm, setSpecSearchTerm] = useState("")
  const [specSearchResults, setSpecSearchResults] = useState<Specification[]>([])
  const [isSearchingSpecs, setIsSearchingSpecs] = useState(false)

  // Add a function to handle specification search
  const handleSpecificationSearch = async (term: string) => {
    setSpecSearchTerm(term)

    if (!term.trim()) {
      setSpecSearchResults([])
      return
    }

    setIsSearchingSpecs(true)
    try {
      const results = await searchForSpecifications(term)
      setSpecSearchResults(results)
    } finally {
      setIsSearchingSpecs(false)
    }
  }

  // Add this function to handle the case when hasSubSpecs is toggled off
  const handleHasSubSpecsChange = (checked: boolean) => {
    setHasSubSpecs(checked as boolean)

    // If turning off subspecs, confirm with user first
    if (!checked && editTempSubSpecNames.length > 0) {
      const confirmRemove = window.confirm(
        `Are you sure you want to unlink ${editTempSubSpecNames.length} subspecification(s)?`,
      )

      if (!confirmRemove) {
        // If user cancels, keep subspecs enabled
        setHasSubSpecs(true)
        return
      }

      // If user confirms, mark all current subspecs as removed
      // but don't actually delete them, just track them for later processing
      setRemovedSubSpecIds(originalSubSpecIds)
      setLinkedSubSpecIds([])
      setEditTempSubSpecNames([])
    }
  }

  // Initialize editingSpecification when specification changes
  useEffect(() => {
    if (specification) {
      // Parse units correctly
      const hasDimension = specification.hasDimension || false
      let selectedUnits: string[] = []

      if (hasDimension) {
        // Check all possible sources of unit information
        if (Array.isArray(specification.allowedUnits) && specification.allowedUnits.length > 0) {
          selectedUnits = [...specification.allowedUnits]
        } else if (Array.isArray(specification.units) && specification.units.length > 0) {
          selectedUnits = [...specification.units]
        } else if (Array.isArray(specification.unit) && specification.unit.length > 0) {
          selectedUnits = [...specification.unit]
        } else if (typeof specification.unit === "string" && specification.unit.trim() !== "") {
          selectedUnits = [specification.unit]
        }
      }

      // If hasDimension is true and no units are selected, use the first available unit
      if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
        selectedUnits = [availableUnits[0]]
      }

      console.log("Setting selected units:", selectedUnits)

      // Extract sub specification names if they exist
      const subSpecNames =
        specification.subSpecifications && Array.isArray(specification.subSpecifications)
          ? specification.subSpecifications.map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.name))
          : []

      // Check if the specification has subspecifications
      const hasSubSpecifications =
        specification.hasSubSpecification === true ||
        subSpecNames.length > 0 ||
        (specification.subSpecifications &&
          Array.isArray(specification.subSpecifications) &&
          specification.subSpecifications.length > 0)

      setHasSubSpecs("" || false)

      // Set the editing specification with properly parsed units
      setEditingSpecification({
        ...specification,
        selectedUnits: selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
        specificationGroupId: specification.specificationGroupId || undefined,
      })

      // Set the temporary sub spec names for editing
      setEditTempSubSpecNames(subSpecNames)

      // Initialize linked subspec IDs
      const subSpecIds = Array.isArray(specification.subSpecifications)
        ? specification.subSpecifications
            .map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.id))
            .filter(Boolean)
        : []

      setLinkedSubSpecIds(subSpecIds)

      // Store original subspec IDs to track removals
      setOriginalSubSpecIds(subSpecIds)

      // Reset removed subspecs when opening a new specification
      setRemovedSubSpecIds([])

      // Log for debugging
      console.log("Initial subspecification names:", subSpecNames)
      console.log("Initial subspecification IDs:", subSpecIds)
    }
  }, [specification, availableUnits])

  // Handle adding a suggestion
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

  // Handle editing a suggestion
  const handleEditSuggestion = (index: number, value: string) => {
    setEditingSuggestionIndex(index)
    setEditingSuggestionValue(value)
  }

  // Handle saving a suggestion edit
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

  // Handle canceling a suggestion edit
  const handleCancelSuggestionEdit = () => {
    setEditingSuggestionIndex(null)
    setEditingSuggestionValue("")
  }

  // Toggle unit selection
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

  // Handle adding a sub specification
  const handleAddSubSpec = () => {
    if (newSubSpec.trim() !== "" && editingSpecification) {
      setEditTempSubSpecNames((prev) => [...prev, newSubSpec.trim()])
      setNewSubSpec("")
    }
  }

  // Handle removing a sub specification
  const handleRemoveSubSpec = (index: number, subSpecId?: string) => {
    // Get the name that's being removed
    const removedName = editTempSubSpecNames[index]

    // Confirm with user before removing
    const confirmRemove = window.confirm(
      `Are you sure you want to unlink "${removedName}"? It will still exist as an independent specification.`,
    )

    if (!confirmRemove) {
      return
    }

    // Update the list of names
    setEditTempSubSpecNames((prev) => prev.filter((_, i) => i !== index))

    // If we have the ID and it was in the original list, track it as removed
    if (subSpecId && originalSubSpecIds.includes(subSpecId)) {
      setRemovedSubSpecIds((prev) => [...prev, subSpecId])

      // Also remove from linkedSubSpecIds
      setLinkedSubSpecIds((prev) => prev.filter((id) => id !== subSpecId))
    } else {
      // If we don't have the ID, try to find it by name in the search results
      const foundSpec = searchSubSpecResults.find((spec) => spec.name === removedName)
      if (foundSpec && foundSpec.id) {
        // Remove from linkedSubSpecIds
        setLinkedSubSpecIds((prev) => prev.filter((id) => id !== foundSpec.id))

        // Add to removedSubSpecIds if it was an original subspec
        if (originalSubSpecIds.includes(foundSpec.id)) {
          setRemovedSubSpecIds((prev) => [...prev, foundSpec.id])
        }
      }
    }
  }

  // Search for subspecifications
  const searchForSubSpecs = async (term: string) => {
    if (!term.trim()) {
      setSearchSubSpecResults([])
      return
    }

    setIsSearchingSubSpecs(true)
    try {
      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
      if (!response.ok) throw new Error("Failed to search specifications")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []

      // Filter out specifications that already have subspecs or are subspecs themselves
      // Also filter out the current specification being edited
      const filteredResults = results.filter(
        (spec: Specification) => !spec.hasSubSpecification && !spec.parentId && spec.id !== editingSpecification?.id,
      )

      setSearchSubSpecResults(filteredResults)
    } catch (error) {
      console.error("Error searching for subspecifications:", error)
      toast.error("Failed to search for specifications")
    } finally {
      setIsSearchingSubSpecs(false)
    }
  }

  // Add a function to handle redirecting to the new specification dialog
  const handleCreateNewSubSpec = () => {
    // Close the current dialog
    onOpenChange(false)

    // We need to trigger the new specification dialog to open
    // This requires coordination with the parent component
    // Let's pass this information through the onUpdate callback
    onUpdate()

    // Use a small timeout to ensure the current dialog is closed first
    setTimeout(() => {
      // Dispatch a custom event that the parent component can listen for
      const event = new CustomEvent("openNewSpecDialog", {
        detail: { initialName: searchSubSpecTerm },
      })
      document.dispatchEvent(event)
    }, 100)
  }

  // Update the linkExistingSubSpec function to properly handle linking without affecting the parent
  const linkExistingSubSpec = (spec: Specification) => {
    console.log("Linking existing subspec:", spec)

    // Check if this spec is already in our list of subspecs
    if (!editTempSubSpecNames.includes(spec.name)) {
      console.log("Adding to edit mode:", spec.name)
      setEditTempSubSpecNames((prev) => [...prev, spec.name])

      // Store the ID for API calls
      if (!linkedSubSpecIds.includes(spec.id)) {
        setLinkedSubSpecIds((prev) => [...prev, spec.id])
      }

      // If this spec was previously removed, remove it from the removed list
      if (removedSubSpecIds.includes(spec.id)) {
        setRemovedSubSpecIds((prev) => prev.filter((id) => id !== spec.id))
      }
    }

    // Clear search after linking
    setSearchSubSpecTerm("")
    setSearchSubSpecResults([])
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

  // Add this function to check if a name already exists (excluding the current specification)
  const checkNameExists = async (name: string): Promise<boolean> => {
    try {
      setIsCheckingName(true)
      setNameError(null)

      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
      if (!response.ok) throw new Error("Failed to check specification name")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []

      // Check if any specification has the exact same name (case insensitive)
      // Exclude the current specification being edited
      const nameExists = results.some(
        (spec: Specification) => spec.name.toLowerCase() === name.toLowerCase() && spec.id !== editingSpecification?.id,
      )

      if (nameExists) {
        setNameError(`A specification with the name "${name}" already exists.`)
      }

      return nameExists
    } catch (error) {
      console.error("Error checking specification name:", error)
      return false
    } finally {
      setIsCheckingName(false)
    }
  }

  // Add a new function to search for specifications
  const searchForSpecifications = async (term: string) => {
    if (!term.trim()) {
      return []
    }

    try {
      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
      if (!response.ok) throw new Error("Failed to search specifications")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []
      return results
    } catch (error) {
      console.error("Error searching for specifications:", error)
      toast.error("Failed to search for specifications")
      return []
    }
  }

  // Add a function to handle specification selection
  const handleSpecificationSelect = async (specId: string) => {
    try {
      console.log("Selected specification ID:", specId)

      // Fetch the selected specification details
      const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
      if (!response.ok) throw new Error("Failed to fetch specification details")

      const specData = await response.json()
      console.log("Fetched specification details:", specData)

      // Update the editing specification with the selected specification data
      setEditingSpecification((prev) => {
        if (!prev) return prev

        return {
          ...prev,
          id: specId,
          name: specData.name,
          type: specData.type,
          isRequired: specData.isRequired,
          isActive: specData.isActive,
          suggestions: specData.suggestions || [],
          allowCustom: specData.allowCustom,
          hasDimension: specData.hasDimension,
          selectedUnits: specData.allowedUnits || specData.selectedUnits || [],
          specificationGroupId: specData.specificationGroupId,
          priority: specData.priority || 0,
          // Include other properties as needed
        }
      })

      toast.success("Specification loaded successfully")
    } catch (error) {
      console.error("Error selecting specification:", error)
      toast.error(`Failed to load specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  // Function to format specification type for display
  const formatSpecificationType = (type: string) => {
    switch (type) {
      case "TEXT":
        return "Text"
      case "CHECKBOX":
        return "Checkbox"
      case "DROPDOWN":
        return "Dropdown"
      default:
        return "Unknown"
    }
  }

  // Update the handleUpdateSpecification function to properly handle the tree structure
  const handleUpdateSpecification = async () => {
    if (!editingSpecification) return

    try {
      // Check if name is empty
      if (!editingSpecification.name.trim()) {
        toast.error("Specification name cannot be empty")
        return
      }

      // Check if name already exists (excluding current specification)
      const nameExists = await checkNameExists(editingSpecification.name)
      if (nameExists) {
        toast.error(`A specification with the name "${editingSpecification.name}" already exists.`)
        return
      }

      console.log("Updating specification:", editingSpecification)
      console.log("Current subspecification names:", editTempSubSpecNames)
      console.log("Linked subspecification IDs:", linkedSubSpecIds)
      console.log("Removed subspecification IDs:", removedSubSpecIds)

      // First, verify that the specification still exists
      try {
        const checkResponse = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`)
        if (!checkResponse.ok) {
          if (checkResponse.status === 404) {
            toast.error("This specification no longer exists. It may have been deleted.")
            onOpenChange(false)
            onUpdate() // Refresh the list
            return
          }
          throw new Error(`Failed to verify specification: HTTP error ${checkResponse.status}`)
        }

        // Get the current specification to compare changes
        const currentSpec = await checkResponse.json()

        // Create an object with ONLY the specification ID
        const updateData: any = {
          id: editingSpecification.id,
        }

        // Only add fields that have actually changed
        if (currentSpec.name !== editingSpecification.name) {
          updateData.name = editingSpecification.name
          // Only generate and add slug if name changed
          updateData.slug = editingSpecification.name.toLowerCase().replace(/\s+/g, "-")
        }

        if (currentSpec.type !== editingSpecification.type) {
          updateData.type = editingSpecification.type
        }

        if (currentSpec.isRequired !== editingSpecification.isRequired) {
          updateData.isRequired = editingSpecification.isRequired
        }

        if (currentSpec.isActive !== editingSpecification.isActive) {
          updateData.isActive = editingSpecification.isActive
        }

        // Compare arrays using JSON.stringify for deep comparison
        if (JSON.stringify(currentSpec.suggestions || []) !== JSON.stringify(editingSpecification.suggestions || [])) {
          updateData.suggestions = editingSpecification.suggestions
        }

        if (currentSpec.allowCustom !== editingSpecification.allowCustom) {
          updateData.allowCustom = editingSpecification.allowCustom
        }

        if ((currentSpec.priority || 0) !== (editingSpecification.priority || 0)) {
          updateData.priority = editingSpecification.priority || 0
        }

        if (currentSpec.hasDimension !== editingSpecification.hasDimension) {
          updateData.hasDimension = editingSpecification.hasDimension
        }

        if (currentSpec.hasSubSpecification !== hasSubSpecs) {
          updateData.hasSubSpecification = hasSubSpecs
        }

        // Handle units if dimension is enabled
        if (editingSpecification.hasDimension) {
          const currentUnits = currentSpec.allowedUnits || []
          const newUnits = editingSpecification.selectedUnits || []

          if (JSON.stringify(currentUnits) !== JSON.stringify(newUnits)) {
            updateData.allowedUnits = newUnits

            // Update default unit if units changed
            const newDefaultUnit = newUnits.length > 0 ? newUnits[0] : null
            if (currentSpec.defaultUnit !== newDefaultUnit) {
              updateData.defaultUnit = newDefaultUnit
            }
          }
        }

        // Add the service ID if it changed
        if (currentSpec.specificationGroupId !== editingSpecification.specificationGroupId) {
          updateData.serviceId = editingSpecification.specificationGroupId
        }

        console.log("Sending update data (only changed fields):", updateData)

        // Only proceed with the update if there are changes to send
        if (Object.keys(updateData).length > 1) {
          // More than just the ID
          // Send the update request with only changed fields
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

            // Handle 404 Not Found error specifically
            if (response.status === 404) {
              throw new Error(`Specification with ID ${editingSpecification.id} not found. It may have been deleted.`)
            }

            throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
          }

          const updatedSpec = await response.json()
          console.log("Update response from server:", updatedSpec)
        } else {
          console.log("No changes detected, skipping update request")
        }
      } catch (checkError) {
        console.error("Error verifying specification:", checkError)
        toast.error("Failed to verify if the specification still exists. Please try again.")
        return
      }

      // Process removed subspecifications - convert them to parent specifications
      let updateErrors = 0
      for (const removedId of removedSubSpecIds) {
        try {
          console.log(`Converting subspecification ${removedId} to parent specification`)

          // Only include the ID and parentId field for the update
          const updateSubSpecData = {
            id: removedId,
            parentId: null, // Remove parent reference
          }

          // Send the update
          const updateResponse = await fetch(`${API_BASE_URL}/specifications/${removedId}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(updateSubSpecData),
          })

          if (!updateResponse.ok) {
            console.error(`Failed to update subspecification ${removedId}:`, await updateResponse.text())
            updateErrors++
          }
        } catch (error) {
          console.error(`Error converting subspecification ${removedId} to parent:`, error)
          updateErrors++
          // Continue with other operations even if this one fails
        }
      }

      // Handle linking subspecifications by updating each one individually
      if (hasSubSpecs && linkedSubSpecIds.length > 0) {
        try {
          console.log("Linking subspecifications by updating each one individually:", linkedSubSpecIds)

          // Update each subspecification to set its parentId
          for (const subSpecId of linkedSubSpecIds) {
            try {
              // Skip if this is already a child of the current specification
              const existingSubSpec = originalSubSpecIds.includes(subSpecId)
              if (existingSubSpec) {
                console.log(`Subspecification ${subSpecId} is already linked, skipping`)
                continue
              }

              console.log(`Setting parentId for subspecification ${subSpecId}`)

              // Only send the ID and parentId fields
              const updateSubSpecData = {
                id: subSpecId,
                parentId: editingSpecification.id, // Set parent reference
              }

              // Send the update
              const updateResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecId}`, {
                method: "PUT",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(updateSubSpecData),
              })

              if (!updateResponse.ok) {
                console.error(`Failed to update subspecification ${subSpecId}:`, await updateResponse.text())
                updateErrors++
              }
            } catch (subSpecError) {
              console.error(`Error updating subspecification ${subSpecId}:`, subSpecError)
              updateErrors++
              // Continue with other subspecifications even if one fails
            }
          }
        } catch (linkError) {
          console.error("Error linking subspecifications:", linkError)
          toast.error("Some subspecifications may not have been linked properly.")
        }
      }

      // Create new sub specs (only for names that aren't linked)
      if (hasSubSpecs) {
        // First, fetch existing sub specs to compare
        const subSpecsResponse = await fetch(`${API_BASE_URL}/specifications?parentId=${editingSpecification.id}`)
        const subSpecsData = await subSpecsResponse.json()
        const existingSubSpecs = Array.isArray(subSpecsData) ? subSpecsData : subSpecsData.data || []

        // Get existing names
        const existingNames = existingSubSpecs.map((spec: Specification) => spec.name)

        // Find names to add (in editTempSubSpecNames but not in existingNames)
        const namesToAdd = editTempSubSpecNames.filter((name) => !existingNames.includes(name))

        // Get names of specs that are being linked
        const linkedSpecNames = searchSubSpecResults
          .filter((spec) => linkedSubSpecIds.includes(spec.id))
          .map((spec) => spec.name)

        // Filter out names that are already linked
        const newSubSpecNames = namesToAdd.filter((name) => !linkedSpecNames.includes(name))

        // Create new subspecifications
        for (const name of newSubSpecNames) {
          const subSpecData = {
            name,
            slug: name.toLowerCase().replace(/\s+/g, "-"),
            type: "TEXT",
            isRequired: false,
            isActive: true,
            suggestions: [],
            allowCustom: true,
            priority: 0,
            parentId: editingSpecification.id,
            hasSubSpecification: false,
            serviceId: editingSpecification.specificationGroupId || null, // Add serviceId
          }

          console.log(`Creating new subspec with name: ${name}`)
          try {
            const createResponse = await fetch(`${API_BASE_URL}/specifications`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(subSpecData),
            })

            if (!createResponse.ok) {
              console.error(`Failed to create subspecification ${name}:`, await createResponse.text())
              updateErrors++
            }
          } catch (createError) {
            console.error(`Error creating subspecification ${name}:`, createError)
            updateErrors++
          }
        }
      }

      if (updateErrors > 0) {
        toast.warning(
          `Specification updated but ${updateErrors} subspecification updates failed. Please check and try again.`,
        )
      } else {
        toast.success("Specification updated successfully.")
      }

      onOpenChange(false)
      onUpdate() // Refresh the list
    } catch (error) {
      console.error("Error updating specification:", error)
      toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  // Get the ID for a subspecification by name
  const getSubSpecIdByName = (name: string): string | undefined => {
    // First check in the search results
    const foundInSearch = searchSubSpecResults.find((spec) => spec.name === name)
    if (foundInSearch) return foundInSearch.id

    // If not found and we have the original specification with subSpecifications
    if (specification && specification.subSpecifications && Array.isArray(specification.subSpecifications)) {
      const foundInOriginal = specification.subSpecifications.find(
        (subSpec) => typeof subSpec !== "string" && subSpec.name === name,
      )
      if (foundInOriginal && typeof foundInOriginal !== "string") {
        return foundInOriginal.id
      }
    }

    return undefined
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Specification</DialogTitle>
        </DialogHeader>

        <div className="mb-6 border-b pb-4">
          <h3 className="text-lg font-medium mb-2">Search Specifications</h3>
          <div className="space-y-4">
            <div className="flex space-x-2">
              <Input
                placeholder="Search for specifications..."
                value={specSearchTerm}
                onChange={(e) => handleSpecificationSearch(e.target.value)}
              />
            </div>

            {isSearchingSpecs && <div className="text-sm text-muted-foreground">Searching...</div>}

            {specSearchResults.length > 0 && (
              <div className="border rounded-md p-2 max-h-[200px] overflow-y-auto">
                {specSearchResults.map((spec) => (
                  <div
                    key={spec.id}
                    className="flex items-center justify-between py-2 border-b last:border-b-0 cursor-pointer hover:bg-muted"
                    onClick={() => handleSpecificationSelect(spec.id)}
                  >
                    <div>
                      <div className="font-medium">{spec.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Type: {formatSpecificationType(spec.type)} | Service: {spec.specificationGroupName || "None"}
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Select
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {specSearchTerm && !isSearchingSpecs && specSearchResults.length === 0 && (
              <div className="text-sm text-muted-foreground">No specifications found matching "{specSearchTerm}".</div>
            )}
          </div>
        </div>

        {editingSpecification && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="edit-name">Name</Label>
                  <Input
                    id="edit-name"
                    value={editingSpecification.name}
                    onChange={(e) => {
                      setEditingSpecification({ ...editingSpecification, name: e.target.value })
                      // Clear name error when user types
                      if (nameError) setNameError(null)
                    }}
                    onBlur={() => checkNameExists(editingSpecification.name)}
                    className={`mt-1 ${nameError ? "border-red-500" : ""}`}
                  />
                  {nameError && <p className="text-red-500 text-sm mt-1">{nameError}</p>}
                  {isCheckingName && <p className="text-gray-500 text-sm mt-1">Checking name availability...</p>}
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
                      <SelectValue placeholder="Select a service" />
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

                {editingSpecification.hasDimension && (
                  <div className="space-y-2 mt-2">
                    <Label>Units</Label>
                    <div className="border rounded-md p-3">
                      <div className="space-y-2">
                        {availableUnits.map((unit) => (
                          <div key={unit} className="flex items-center space-x-2">
                            <Checkbox
                              id={`unit-${unit}`}
                              checked={(editingSpecification.selectedUnits || []).includes(unit)}
                              onCheckedChange={() => toggleUnitSelection(unit)}
                            />
                            <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-2">
                  <Checkbox id="edit-has-subspecs" checked={hasSubSpecs} onCheckedChange={handleHasSubSpecsChange} />
                  <Label htmlFor="edit-has-subspecs">Has Sub-specifications</Label>
                </div>

                {hasSubSpecs && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="new-subspec">Add Sub-specification</Label>
                      <div className="flex space-x-2 mt-1">
                        <Input
                          id="new-subspec"
                          value={newSubSpec}
                          onChange={(e) => setNewSubSpec(e.target.value)}
                          placeholder="Enter a new sub-specification"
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

                    <div>
                      <Label htmlFor="search-subspec">Link Existing Sub-specification</Label>
                      <Input
                        id="search-subspec"
                        placeholder="Search for existing specifications"
                        value={searchSubSpecTerm}
                        onChange={(e) => {
                          setSearchSubSpecTerm(e.target.value)
                          searchForSubSpecs(e.target.value)
                        }}
                      />

                      {isSearchingSubSpecs && <p>Searching...</p>}

                      {searchSubSpecResults.length > 0 && (
                        <div className="border rounded-md p-2 mt-2">
                          <Label className="block mb-2">Search Results</Label>
                          <div style={{ maxHeight: "200px", overflowY: "auto" }}>
                            {searchSubSpecResults.map((spec) => (
                              <div
                                key={spec.id}
                                className="flex items-center justify-between py-2 border-b last:border-b-0"
                              >
                                <span>{spec.name}</span>
                                <Button onClick={() => linkExistingSubSpec(spec)} size="sm" variant="outline">
                                  Link
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {searchSubSpecTerm && !isSearchingSubSpecs && searchSubSpecResults.length === 0 && (
                        <div className="border rounded-md p-4 mt-2">
                          <p className="text-sm text-muted-foreground mb-3">
                            No specifications found matching "{searchSubSpecTerm}". Would you like to create it?
                          </p>
                          <Button onClick={handleCreateNewSubSpec} variant="default">
                            Create Specification
                          </Button>
                        </div>
                      )}
                    </div>

                    {editTempSubSpecNames.length > 0 && (
                      <div>
                        <Label className="block mb-2">Current Sub-specifications</Label>
                        <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
                          {editTempSubSpecNames.map((name, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between py-2 border-b last:border-b-0"
                            >
                              <span>{name}</span>
                              <Button
                                onClick={() => handleRemoveSubSpec(index, getSubSpecIdByName(name))}
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Delete</span>
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="flex justify-end">
              <Button onClick={handleUpdateSpecification} disabled={isCheckingName || !!nameError}>
                {isCheckingName ? "Checking..." : "Update Specification"}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

