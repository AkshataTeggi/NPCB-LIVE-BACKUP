
// "use client"

// import { useState, useEffect } from "react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { toast } from "@/components/ui/toast"
// import { Pencil, Trash2, Plus, Loader2, Search } from "lucide-react"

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
//   console.log("[EditSpecificationDialog] Rendering with props:", { isOpen, specification, specGroups, availableUnits })

//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [editTempSubSpecNames, setEditTempSubSpecNames] = useState<string[]>([])
//   const [searchSubSpecTerm, setSearchSubSpecTerm] = useState("")
//   const [searchSubSpecResults, setSearchSubSpecResults] = useState<Specification[]>([])
//   const [isSearchingSubSpecs, setIsSearchingSubSpecs] = useState(false)
//   const [hasSubSpecs, setHasSubSpecs] = useState(false)
//   const [isCheckingName, setIsCheckingName] = useState(false)
//   const [nameError, setNameError] = useState<string | null>(null)
//   const [linkedSubSpecIds, setLinkedSubSpecIds] = useState<string[]>([])
//   const [isSubmitting, setIsSubmitting] = useState(false)

//   // Track original subspecifications to detect which ones were removed
//   const [originalSubSpecIds, setOriginalSubSpecIds] = useState<string[]>([])
//   const [removedSubSpecIds, setRemovedSubSpecIds] = useState<string[]>([])

//   // Add state for specification search
//   const [specSearchTerm, setSpecSearchTerm] = useState("")
//   const [specSearchResults, setSpecSearchResults] = useState<Specification[]>([])
//   const [isSearchingSpecs, setIsSearchingSpecs] = useState(false)

//   // State for showing subspecification form
//   const [showSubSpecForm, setShowSubSpecForm] = useState(false)
//   const [subSpecNameError, setSubSpecNameError] = useState<string | null>(null)

//   // Add a new state to store the complete details of linked subspecifications
//   const [linkedSubSpecs, setLinkedSubSpecs] = useState<Specification[]>([])

//   // Add a function to fetch the complete details of a subspecification
//   const fetchSubSpecDetails = async (specId: string) => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
//       if (!response.ok) throw new Error("Failed to fetch specification details")

//       const data = await response.json()
//       return data
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error fetching subspecification details:", error)
//       return null
//     }
//   }

//   // Add a function to handle specification search
//   const handleSpecificationSearch = async (term: string) => {
//     console.log("[EditSpecificationDialog] Searching for specifications with term:", term)
//     setSpecSearchTerm(term)

//     if (!term.trim()) {
//       setSpecSearchResults([])
//       return
//     }

//     setIsSearchingSpecs(true)
//     try {
//       const results = await searchForSpecifications(term)
//       console.log("[EditSpecificationDialog] Search results:", results)
//       setSpecSearchResults(results)
//     } finally {
//       setIsSearchingSpecs(false)
//     }
//   }

//   // Add this function to handle the case when hasSubSpecs is toggled off
//   const handleHasSubSpecsChange = (checked: boolean) => {
//     console.log("[EditSpecificationDialog] hasSubSpecs toggled to:", checked)
//     setHasSubSpecs(checked as boolean)

//     // If turning off subspecs, confirm with user first
//     if (!checked && editTempSubSpecNames.length > 0) {
//       const confirmRemove = window.confirm(
//         `Are you sure you want to unlink ${editTempSubSpecNames.length} subspecification(s)?`,
//       )

//       console.log("[EditSpecificationDialog] User confirmed removal of subspecs:", confirmRemove)
//       if (!confirmRemove) {
//         // If user cancels, keep subspecs enabled
//         setHasSubSpecs(true)
//         return
//       }

//       // If user confirms, clear all subspecifications
//       setEditTempSubSpecNames([])
//       setLinkedSubSpecIds([])
//       setLinkedSubSpecs([])
//       console.log("[EditSpecificationDialog] All subspecs marked for removal")
//     }
//   }

//   // Initialize editingSpecification when specification changes
//   useEffect(() => {
//     console.log("[EditSpecificationDialog] Specification changed:", specification)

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

//       console.log("[EditSpecificationDialog] Setting selected units:", selectedUnits)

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

//       // Fetch and store complete details of linked subspecifications
//       const fetchLinkedSubSpecs = async () => {
//         const linkedSpecs: Specification[] = []

//         // First, try to get complete objects from the specification.subSpecifications array
//         if (specification.subSpecifications && Array.isArray(specification.subSpecifications)) {
//           for (const subSpec of specification.subSpecifications) {
//             if (typeof subSpec !== "string" && subSpec.id) {
//               linkedSpecs.push(subSpec)
//             } else if (typeof subSpec === "string") {
//               // If it's just an ID, fetch the details
//               const details = await fetchSubSpecDetails(subSpec)
//               if (details) {
//                 linkedSpecs.push(details)
//               }
//             }
//           }
//         }

//         setLinkedSubSpecs(linkedSpecs)
//       }

//       fetchLinkedSubSpecs()

//       // Log for debugging
//       console.log("[EditSpecificationDialog] Initial subspecification names:", subSpecNames)
//       console.log("[EditSpecificationDialog] Initial subspecification IDs:", subSpecIds)
//     }
//   }, [specification, availableUnits])

//   // Handle adding a suggestion
//   const handleAddSuggestion = () => {
//     console.log("[EditSpecificationDialog] Adding suggestion:", newSuggestion)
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
//     console.log("[EditSpecificationDialog] Editing suggestion at index:", index, "with value:", value)
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

//   // Handle saving a suggestion edit
//   const handleSaveSuggestionEdit = () => {
//     console.log("[EditSpecificationDialog] Saving suggestion edit for index:", editingSuggestionIndex)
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
//     console.log("[EditSpecificationDialog] Canceling suggestion edit")
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

//   // Toggle unit selection
//   const toggleUnitSelection = (unit: string) => {
//     console.log("[EditSpecificationDialog] Toggling unit selection:", unit)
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

//       console.log("[EditSpecificationDialog] Updated units:", updatedUnits)

//       // If all units are deselected, automatically uncheck "Has Dimension"
//       if (updatedUnits.length === 0) {
//         console.log("[EditSpecificationDialog] No units selected, unchecking hasDimension")
//         return {
//           ...prev,
//           selectedUnits: [],
//           unit: null,
//           hasDimension: false,
//         }
//       }

//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits.length > 0 ? updatedUnits : null,
//       }
//     })
//   }

//   // Handle removing a sub specification
//   const handleRemoveSubSpec = (index: number, subSpecId?: string) => {
//     // Get the name that's being removed
//     const removedName = editTempSubSpecNames[index]
//     console.log("[EditSpecificationDialog] Removing sub specification:", removedName, "with ID:", subSpecId)

//     // Confirm with user before removing
//     const confirmRemove = window.confirm(
//       `Are you sure you want to unlink "${removedName}"? It will still exist as an independent specification.`,
//     )

//     if (!confirmRemove) {
//       console.log("[EditSpecificationDialog] User canceled sub specification removal")
//       return
//     }

//     // Update the list of names
//     setEditTempSubSpecNames((prev) => {
//       const updated = prev.filter((_, i) => i !== index)

//       // If this was the last subspecification, automatically uncheck "Has Sub-specifications"
//       if (updated.length === 0) {
//         console.log("[EditSpecificationDialog] Last subspecification removed, unchecking hasSubSpecs")
//         setHasSubSpecs(false)
//       }

//       return updated
//     })

//     // Also remove from linkedSubSpecs
//     setLinkedSubSpecs((prev) => prev.filter((_, i) => i !== index))

//     // If we have the ID, track it as removed and remove from linkedSubSpecIds
//     if (subSpecId) {
//       console.log("[EditSpecificationDialog] Removing subspec with ID:", subSpecId)

//       // Add to removedSubSpecIds if it was in the original list
//       if (originalSubSpecIds.includes(subSpecId)) {
//         setRemovedSubSpecIds((prev) => [...prev, subSpecId!])
//         console.log("[EditSpecificationDialog] Added to removedSubSpecIds:", subSpecId)
//       }

//       // Remove from linkedSubSpecIds
//       setLinkedSubSpecIds((prev) => {
//         const updated = prev.filter((id) => id !== subSpecId)
//         console.log("[EditSpecificationDialog] Updated linkedSubSpecIds:", updated)

//         // If this was the last linked subspecification, automatically uncheck "Has Sub-specifications"
//         if (updated.length === 0) {
//           console.log("[EditSpecificationDialog] Last linked subspecification removed, unchecking hasSubSpecs")
//           setHasSubSpecs(false)
//         }

//         return updated
//       })
//     } else {
//       // If we don't have the ID, try to find it by name in the search results
//       const foundSpec = searchSubSpecResults.find((spec) => spec.name === removedName)
//       if (foundSpec && foundSpec.id) {
//         console.log("[EditSpecificationDialog] Found subspec by name:", foundSpec.name, "with ID:", foundSpec.id)

//         // Add to removedSubSpecIds if it was in the original list
//         if (originalSubSpecIds.includes(foundSpec.id)) {
//           setRemovedSubSpecIds((prev) => [...prev, foundSpec.id])
//           console.log("[EditSpecificationDialog] Added to removedSubSpecIds by name lookup:", foundSpec.id)
//         }

//         // Remove from linkedSubSpecIds
//         setLinkedSubSpecIds((prev) => {
//           const updated = prev.filter((id) => id !== foundSpec.id)
//           console.log("[EditSpecificationDialog] Updated linkedSubSpecIds by name lookup:", updated)

//           // If this was the last linked subspecification, automatically uncheck "Has Sub-specifications"
//           if (updated.length === 0) {
//             console.log("[EditSpecificationDialog] Last linked subspecification removed, unchecking hasSubSpecs")
//             setHasSubSpecs(false)
//           }

//           return updated
//         })
//       } else {
//         console.log("[EditSpecificationDialog] Could not find subspec ID for name:", removedName)
//       }
//     }
//   }

//   // Search for subspecifications
//   const searchForSubSpecs = async (term: string) => {
//     console.log("[EditSpecificationDialog] Searching for subspecifications with term:", term)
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

//       // Log the search results for debugging
//       console.log("[EditSpecificationDialog] Subspecification search results:", results)

//       // Ensure we have complete specification objects
//       setSearchSubSpecResults(results)
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error searching for subspecifications:", error)
//       toast.error("Failed to search for specifications")
//     } finally {
//       setIsSearchingSubSpecs(false)
//     }
//   }

//   // Add a function to handle redirecting to the new specification dialog
//   const handleCreateNewSubSpec = () => {
//     console.log("[EditSpecificationDialog] Creating new subspecification with name:", searchSubSpecTerm)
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
//       console.log("[EditSpecificationDialog] Dispatched openNewSpecDialog event")
//     }, 100)
//   }

//   // Update the linkExistingSubSpec function to properly handle linking without affecting the parent
//   const linkExistingSubSpec = (spec: Specification) => {
//     console.log("[EditSpecificationDialog] Attempting to link existing subspec:", spec)

//     // Validate the specification object
//     if (!spec || !spec.id) {
//       console.error("[EditSpecificationDialog] Invalid specification object:", spec)
//       toast.error("Invalid specification selected")
//       return
//     }

//     // Check if this would create a circular reference
//     if (spec.id === editingSpecification?.id) {
//       toast.warning("A specification cannot be linked to itself.")
//       return
//     }

//     // Check if this spec is already in our list of subspecs
//     if (!linkedSubSpecIds.includes(spec.id)) {
//       console.log("[EditSpecificationDialog] Adding to edit mode:", spec.name)
//       setEditTempSubSpecNames((prev) => [...prev, spec.name])

//       // Store the ID for API calls
//       setLinkedSubSpecIds((prev) => [...prev, spec.id])

//       // Store the complete specification details
//       setLinkedSubSpecs((prev) => [...prev, spec])

//       // If this spec was previously removed, remove it from the removed list
//       if (removedSubSpecIds.includes(spec.id)) {
//         setRemovedSubSpecIds((prev) => prev.filter((id) => id !== spec.id))
//       }
//     }

//     // Clear search after linking
//     setSearchSubSpecTerm("")
//     setSearchSubSpecResults([])

//     console.log("[EditSpecificationDialog] Subspecification linked successfully:", spec.name)
//   }

//   // Format specification type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Add this function to check if a name already exists (excluding the current specification)
//   const checkNameExists = async (name: string): Promise<boolean> => {
//     console.log("[EditSpecificationDialog] Checking if name exists:", name)
//     try {
//       setIsCheckingName(true)
//       setNameError(null)

//       if (!name.trim()) {
//         setNameError("Specification name cannot be empty")
//         return true
//       }

//       // First try the search endpoint with the exact name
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
//         console.log("[EditSpecificationDialog] Name already exists:", name)
//         setNameError(`A specification with the name "${name}" already exists.`)
//         return true
//       }

//       console.log("[EditSpecificationDialog] Name is available:", name)
//       return false
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error checking specification name:", error)
//       // If we can't check, assume it might exist to be safe
//       setNameError("Unable to verify name availability. Please try again.")
//       return true
//     } finally {
//       setIsCheckingName(false)
//     }
//   }

//   // Add a new function to search for specifications
//   const searchForSpecifications = async (term: string) => {
//     console.log("[EditSpecificationDialog] Searching for specifications with term:", term)
//     if (!term.trim()) {
//       return []
//     }

//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []
//       console.log("[EditSpecificationDialog] Search results:", results)
//       return results
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error searching for specifications:", error)
//       toast.error("Failed to search for specifications")
//       return []
//     }
//   }

//   // Add a function to handle specification selection
//   const handleSpecificationSelect = async (specId: string) => {
//     console.log("[EditSpecificationDialog] Selected specification ID:", specId)
//     try {
//       // Fetch the selected specification details
//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
//       if (!response.ok) throw new Error("Failed to fetch specification details")

//       const specData = await response.json()
//       console.log("[EditSpecificationDialog] Fetched specification details:", specData)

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
//       console.error("[EditSpecificationDialog] Error selecting specification:", error)
//       toast.error(`Failed to load specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Update the handleUpdateSpecification function to properly handle subspecification removal
//   const handleUpdateSpecification = async () => {
//     console.log("[EditSpecificationDialog] Updating specification")
//     if (!editingSpecification) return

//     try {
//       setIsSubmitting(true)

//       // Check if name is empty
//       if (!editingSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         setIsSubmitting(false)
//         return
//       }

//       // Check if name already exists (excluding current specification)
//       const nameExists = await checkNameExists(editingSpecification.name)
//       if (nameExists) {
//         toast.error(`A specification with the name "${editingSpecification.name}" already exists.`)
//         setIsSubmitting(false)
//         return
//       }

//       // First, verify that the specification still exists
//       const checkResponse = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`)
//       if (!checkResponse.ok) {
//         if (checkResponse.status === 404) {
//           toast.error("This specification no longer exists. It may have been deleted.")
//           onOpenChange(false)
//           onUpdate() // Refresh the list
//           setIsSubmitting(false)
//           return
//         }
//         throw new Error(`Failed to verify specification: HTTP error ${checkResponse.status}`)
//       }

//       // Get the current specification to compare changes
//       const currentSpec = await checkResponse.json()
//       console.log("[EditSpecificationDialog] Current specification from server:", currentSpec)

//       // Create an object with ONLY the fields that have changed
//       const updateData: any = {}

//       // Compare and add only changed fields
//       if (currentSpec.name !== editingSpecification.name.trim()) {
//         updateData.name = editingSpecification.name.trim()
//       }

//       if (currentSpec.type !== editingSpecification.type) {
//         updateData.type = editingSpecification.type
//       }

//       // Only add isRequired if it has actually changed
//       if (currentSpec.isRequired !== editingSpecification.isRequired) {
//         updateData.isRequired = editingSpecification.isRequired
//       }

//       // Only add isActive if it has actually changed
//       if (currentSpec.isActive !== editingSpecification.isActive) {
//         updateData.isActive = editingSpecification.isActive
//       }

//       // Check suggestions array (using deep comparison)
//       const currentSuggestions = JSON.stringify(currentSpec.suggestions || [])
//       const newSuggestions = JSON.stringify(editingSpecification.suggestions || [])
//       if (currentSuggestions !== newSuggestions) {
//         updateData.suggestions = editingSpecification.suggestions
//       }

//       // Only add allowCustom if it has actually changed
//       if (currentSpec.allowCustom !== editingSpecification.allowCustom) {
//         updateData.allowCustom = editingSpecification.allowCustom
//       }

//       // Only add priority if it has actually changed
//       if ((currentSpec.priority || 0) !== (editingSpecification.priority || 0)) {
//         updateData.priority = editingSpecification.priority || 0
//       }

//       // Only add hasDimension if it has actually changed
//       if (currentSpec.hasDimension !== editingSpecification.hasDimension) {
//         updateData.hasDimension = editingSpecification.hasDimension
//       }

//       // Only add hasSubSpecification if it has actually changed
//       if (currentSpec.hasSubSpecification !== hasSubSpecs) {
//         updateData.hasSubSpecification = hasSubSpecs
//       }

//       // Handle units if dimension is enabled
//       if (editingSpecification.hasDimension) {
//         // Sort arrays for consistent comparison
//         const sortedCurrentUnits = [...(currentSpec.allowedUnits || [])].sort()
//         const sortedNewUnits = [...(editingSpecification.selectedUnits || [])].sort()

//         // Compare sorted arrays as strings for deep equality
//         const currentUnits = JSON.stringify(sortedCurrentUnits)
//         const newUnits = JSON.stringify(sortedNewUnits)

//         if (currentUnits !== newUnits) {
//           updateData.allowedUnits = editingSpecification.selectedUnits || []

//           // Update default unit if units changed
//           const newDefaultUnit =
//             (editingSpecification.selectedUnits || []).length > 0 ? (editingSpecification.selectedUnits || [])[0] : null

//           if (currentSpec.defaultUnit !== newDefaultUnit) {
//             updateData.defaultUnit = newDefaultUnit
//           }
//         }
//       } else if (currentSpec.hasDimension && !editingSpecification.hasDimension) {
//         // If dimension was turned off, clear the units
//         updateData.allowedUnits = []
//         updateData.defaultUnit = null
//       }

//       // Check specificationGroupId field - handle null/undefined cases
//       const currentGroupId = currentSpec.specificationGroupId || null
//       const newGroupId = editingSpecification.specificationGroupId || null

//       if (currentGroupId !== newGroupId) {
//         updateData.specificationGroupId = newGroupId
//       }

//       // Add debug logging to see what fields are being added to updateData
//       console.log("[EditSpecificationDialog] Fields that have changed:", Object.keys(updateData))
//       console.log("[EditSpecificationDialog] SENDING UPDATED DATA:", JSON.stringify(updateData, null, 2))

//       // Only proceed with the update if there are changes to send
//       let mainUpdateSuccess = true
//       if (Object.keys(updateData).length > 0) {
//         // We have changes to send
//         console.log("[EditSpecificationDialog] Changes detected, sending update request")
//         console.log("[EditSpecificationDialog] SENDING UPDATED DATA:", JSON.stringify(updateData, null, 2))

//         // Send the update request with only changed fields
//         const response = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`, {
//           method: "PUT", // Using PUT as requested
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(updateData),
//         })

//         if (!response.ok) {
//           const errorData = await response.json().catch(() => ({}))
//           console.error("[EditSpecificationDialog] Error response from server:", errorData)

//           // Handle 404 Not Found error specifically
//           if (response.status === 404) {
//             throw new Error(`Specification with ID ${editingSpecification.id} not found. It may have been deleted.`)
//           }

//           throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//         }

//         const updatedSpec = await response.json()
//         console.log("[EditSpecificationDialog] Update response from server:", updatedSpec)
//       } else {
//         console.log("[EditSpecificationDialog] No changes detected in main specification data")
//       }

//       // Handle subspecification changes
//       // Extract current subspecification IDs from the server response
//       const currentSubSpecIds = Array.isArray(currentSpec.subSpecifications)
//         ? currentSpec.subSpecifications.map((subSpec: any) => (typeof subSpec === "string" ? subSpec : subSpec.id))
//         : []

//       // Determine the new subspecification IDs based on hasSubSpecs flag
//       const newSubSpecIds = hasSubSpecs ? linkedSubSpecIds : []

//       console.log("[EditSpecificationDialog] Current subspec IDs:", currentSubSpecIds)
//       console.log("[EditSpecificationDialog] New subspec IDs:", newSubSpecIds)
//       console.log("[EditSpecificationDialog] Has subspecs flag:", hasSubSpecs)
//       console.log("[EditSpecificationDialog] Removed subspec IDs:", removedSubSpecIds)

//       // Always update subspecifications when:
//       // 1. hasSubSpecs is toggled off (to clear all subspecs)
//       // 2. Any subspecs have been removed or added
//       // 3. The subspecs array has changed in any way
//       const subsHaveChanged =
//         !hasSubSpecs ||
//         removedSubSpecIds.length > 0 ||
//         JSON.stringify(currentSubSpecIds.sort()) !== JSON.stringify(newSubSpecIds.sort())

//       if (subsHaveChanged) {
//         try {
//           // If hasSubSpecs is false, send an empty array to clear all subspecs
//           // Otherwise, send the current linked subspecs
//           const payload = {
//             subSpecifications: hasSubSpecs ? linkedSubSpecIds : [],
//           }

//           console.log("[EditSpecificationDialog] Sending subspec update payload:", payload)

//           // Use the subspecs endpoint to update the relationships
//           const subSpecResponse = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}/subspecs`, {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify(payload),
//           })

//           if (!subSpecResponse.ok) {
//             const errorData = await subSpecResponse.json().catch(() => ({}))
//             console.error("[EditSpecificationDialog] Error updating subspecifications:", errorData)
//             throw new Error(errorData.message || `HTTP error! Status: ${subSpecResponse.status}`)
//           }

//           const subSpecResult = await subSpecResponse.json()
//           console.log("[EditSpecificationDialog] Subspecifications updated successfully:", subSpecResult)
//         } catch (subSpecError) {
//           console.error("[EditSpecificationDialog] Error updating subspecifications:", subSpecError)
//           toast.error(
//             `Failed to update subspecifications: ${subSpecError instanceof Error ? subSpecError.message : "Unknown error"}`,
//           )
//           mainUpdateSuccess = false
//         }
//       } else {
//         console.log("[EditSpecificationDialog] No changes to subspecifications needed")
//       }

//       if (mainUpdateSuccess) {
//         toast.success("Specification updated successfully.")
//       }

//       onOpenChange(false)
//       onUpdate() // Refresh the list
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsSubmitting(false)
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

//         {editingSpecification && (
//           <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
//             {/* Specification Details */}
//             <div className="space-y-4">
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label htmlFor="edit-name" className="text-right pt-2">
//                   Name
//                 </Label>
//                 <div className="col-span-3">
//                   <Input
//                     id="edit-name"
//                     value={editingSpecification.name}
//                     onChange={(e) => {
//                       console.log("[EditSpecificationDialog] Name changed:", e.target.value)
//                       setEditingSpecification({ ...editingSpecification, name: e.target.value })
//                       // Clear name error when user types
//                       if (nameError) setNameError(null)
//                     }}
//                     onBlur={() => checkNameExists(editingSpecification.name)}
//                     className={nameError ? "border-red-500" : ""}
//                     placeholder="Enter specification name"
//                   />
//                   {nameError && <p className="text-red-500 text-sm mt-1">{nameError}</p>}
//                   {isCheckingName && <p className="text-gray-500 text-sm mt-1">Checking name availability...</p>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={editingSpecification.type}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
//                     console.log("[EditSpecificationDialog] Type changed:", value)
//                     setEditingSpecification({ ...editingSpecification, type: value })
//                   }}
//                 >
//                   <SelectTrigger id="edit-type" className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               {editingSpecification.type === "DROPDOWN" && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <div className="col-span-3 flex space-x-2">
//                       <Input
//                         id="suggestions"
//                         value={newSuggestion}
//                         onChange={(e) => setNewSuggestion(e.target.value)}
//                         placeholder="Enter a new suggestion"
//                         onKeyPress={(e) => {
//                           if (e.key === "Enter") {
//                             e.preventDefault()
//                             handleAddSuggestion()
//                           }
//                         }}
//                       />
//                       <Button onClick={handleAddSuggestion} type="button">
//                         Add
//                       </Button>
//                     </div>
//                   </div>

//                   {editingSpecification.suggestions.length > 0 && (
//                     <div className="grid grid-cols-4 items-start gap-4">
//                       <div className="text-right">
//                         <Label>Current Suggestions</Label>
//                       </div>
//                       <div className="col-span-3 border rounded-md overflow-y-auto">
//                         {editingSpecification.suggestions.length === 1 ? (
//                           <div className="flex justify-between items-center px-3 h-10">
//                             <span className="truncate flex-grow">{editingSpecification.suggestions[0]}</span>
//                             <Button
//                               variant="ghost"
//                               size="icon"
//                               onClick={() => {
//                                 setEditingSpecification({
//                                   ...editingSpecification,
//                                   suggestions: [],
//                                 })
//                               }}
//                               className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                             >
//                               <Trash2 className="h-4 w-4" />
//                               <span className="sr-only">Delete</span>
//                             </Button>
//                           </div>
//                         ) : (
//                           <div className="max-h-[150px] py-1 px-2">
//                             {editingSpecification.suggestions.map((suggestion, index) => (
//                               <div
//                                 key={index}
//                                 className="flex justify-between items-center py-1 px-3 border-b last:border-b-0 hover:bg-gray-50"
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
//                                     <span className="truncate flex-grow">{suggestion}</span>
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
//                                           console.log("[EditSpecificationDialog] Removing suggestion at index:", index)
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
//                         )}
//                       </div>
//                     </div>
//                   )}

//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="edit-allow-custom" className="text-right">
//                       Allow Custom Input
//                     </Label>
//                     <div className="col-span-3 flex items-center gap-2">
//                       <Checkbox
//                         id="edit-allow-custom"
//                         checked={editingSpecification.allowCustom || false}
//                         onCheckedChange={(checked) => {
//                           console.log("[EditSpecificationDialog] Allow custom changed:", checked)
//                           setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                         }}
//                       />
//                       <span className="text-sm text-muted-foreground">
//                         Allow users to enter custom values not in the suggestions list
//                       </span>
//                     </div>
//                   </div>
//                 </>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-group" className="text-right">
//                   Specification service
//                 </Label>
//                 <Select
//                   value={editingSpecification.specificationGroupId || ""}
//                   onValueChange={(value) => {
//                     console.log("[EditSpecificationDialog] Service group changed:", value)
//                     setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
//                   }}
//                 >
//                   <SelectTrigger id="edit-group" className="col-span-3">
//                     <SelectValue placeholder="Select a service" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {specGroups.map((group) => (
//                       <SelectItem key={group.id} value={group.id}>
//                         {group.name}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-priority" className="text-right">
//                   Priority
//                 </Label>
//                 <Input
//                   id="edit-priority"
//                   type="number"
//                   value={editingSpecification.priority || 0}
//                   onChange={(e) => {
//                     console.log("[EditSpecificationDialog] Priority changed:", e.target.value)
//                     setEditingSpecification({
//                       ...editingSpecification,
//                       priority: Number.parseInt(e.target.value) || 0,
//                     })
//                   }}
//                   className="col-span-3"
//                   min="0"
//                 />
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <Checkbox
//                   id="edit-has-dimension"
//                   checked={editingSpecification.hasDimension || false}
//                   onCheckedChange={(checked) => {
//                     console.log("[EditSpecificationDialog] Has dimension changed:", checked)
//                     setEditingSpecification({
//                       ...editingSpecification,
//                       hasDimension: checked as boolean,
//                       unit: checked ? editingSpecification.unit : null,
//                     })
//                   }}
//                 />
//               </div>

//               {editingSpecification.hasDimension && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <Label className="text-right pt-2">Units</Label>
//                   <div className="col-span-3">
//                     <div className="border rounded-md p-3">
//                       <div className="space-y-2">
//                         {availableUnits.map((unit) => (
//                           <div key={unit} className="flex items-center space-x-2">
//                             <Checkbox
//                               id={`unit-${unit}`}
//                               checked={(editingSpecification.selectedUnits || []).includes(unit)}
//                               onCheckedChange={() => toggleUnitSelection(unit)}
//                             />
//                             <Label htmlFor={`unit-${unit}`}>{unit}</Label>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {(editingSpecification.selectedUnits || []).join(", ") || "None"}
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
//                   checked={editingSpecification.isRequired}
//                   onCheckedChange={(checked) => {
//                     setEditingSpecification({
//                       ...editingSpecification,
//                       isRequired: checked as boolean,
//                     })
//                   }}
//                 />
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="isActive" className="text-right">
//                   Active
//                 </Label>
//                 <Checkbox
//                   id="isActive"
//                   checked={editingSpecification.isActive}
//                   onCheckedChange={(checked) => {
//                     setEditingSpecification({
//                       ...editingSpecification,
//                       isActive: checked as boolean,
//                     })
//                   }}
//                 />
//               </div>
//             </div>

//             {/* Sub Specifications Section */}
//             <div className="space-y-4 border-t pt-4">
//               <div className="flex items-center justify-between">
//                 <Label className="text-lg font-medium">Sub Specifications</Label>

//                 {/* Button to show/hide subspecification form */}
//                 <Button
//                   onClick={() => {
//                     setShowSubSpecForm(!showSubSpecForm)
//                     setHasSubSpecs(true)
//                     // Clear any previous search results when toggling
//                     if (!showSubSpecForm) {
//                       setSearchSubSpecTerm("")
//                       setSearchSubSpecResults([])
//                     }
//                   }}
//                   type="button"
//                   size="sm"
//                   variant={showSubSpecForm ? "secondary" : "default"}
//                   className="flex items-center gap-1 bg-black text-white"
//                 >
//                   <Plus className="h-4 w-4" />
//                   {showSubSpecForm ? "Cancel" : "Add Sub Specification"}
//                 </Button>
//               </div>

//               {/* Conditionally render the search bar for subspecifications */}
//               {showSubSpecForm && (
//                 <div className="border rounded-md p-4 space-y-4">
//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <Label htmlFor="search-subspec" className="text-right pt-2">
//                       Search Specifications
//                     </Label>
//                     <div className="col-span-3 space-y-2">
//                       <div className="relative">
//                         <Input
//                           id="search-subspec"
//                           value={searchSubSpecTerm}
//                           onChange={(e) => {
//                             setSearchSubSpecTerm(e.target.value)
//                             searchForSubSpecs(e.target.value)
//                           }}
//                           placeholder="Search for existing specifications to link"
//                           className="pr-10"
//                         />
//                         <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//                       </div>
//                       {subSpecNameError && <div className="text-red-500 text-sm font-medium">{subSpecNameError}</div>}
//                     </div>
//                   </div>

//                   {isSearchingSubSpecs && (
//                     <div className="grid grid-cols-4 items-start gap-4">
//                       <div className="text-right pt-2"></div>
//                       <div className="col-span-3">
//                         <p className="text-sm text-gray-500">Searching...</p>
//                       </div>
//                     </div>
//                   )}

//                   {searchSubSpecResults.length > 0 && (
//                     <div className="grid grid-cols-4 items-start gap-4">
//                       <Label className="text-right pt-2">Search Results</Label>
//                       <div className="col-span-3 border rounded-md p-2">
//                         <div style={{ maxHeight: "200px", overflowY: "auto" }}>
//                           {searchSubSpecResults.map((spec) => (
//                             <div
//                               key={spec.id}
//                               className="flex items-center justify-between py-2 px-3 border-b last:border-b-0 hover:bg-gray-50"
//                             >
//                               <div>
//                                 <span className="font-medium">{spec.name}</span>
//                                 <div className="text-xs text-gray-500">
//                                   {formatSpecificationType(spec.type)} •{spec.isRequired ? " Required" : " Optional"} •
//                                   {spec.isActive ? " Active" : " Inactive"}
//                                 </div>
//                               </div>
//                               <Button
//                                 onClick={() => linkExistingSubSpec(spec)}
//                                 size="sm"
//                                 variant="outline"
//                                 className="ml-2"
//                               >
//                                 Link
//                               </Button>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {searchSubSpecTerm && !isSearchingSubSpecs && searchSubSpecResults.length === 0 && (
//                     <div className="grid grid-cols-4 items-start gap-4">
//                       <div className="text-right pt-2"></div>
//                       <div className="col-span-3 border rounded-md p-4">
//                         <p className="text-sm text-muted-foreground mb-3">
//                           No specifications found matching {searchSubSpecTerm}. Would you like to create it?
//                         </p>
//                         <Button onClick={handleCreateNewSubSpec} variant="default" className="bg-black text-white">
//                           Create Specification
//                         </Button>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {linkedSubSpecs.length > 0 && (
//                 <div className="mt-4">
//                   <Label className="block mb-2">Current Sub Specifications</Label>
//                   <div className="border rounded-md overflow-hidden">
//                     <table className="w-full">
//                       <thead className="bg-muted">
//                         <tr>
//                           <th className="text-left p-2">Name</th>
//                           <th className="text-left p-2">Type</th>
//                           <th className="text-left p-2">Required</th>
//                           <th className="text-left p-2">Active</th>
//                           <th className="text-left p-2">Dimension</th>
//                           <th className="text-left p-2">Units</th>
//                           <th className="text-right p-2">Actions</th>
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y">
//                         {linkedSubSpecs.map((subSpec, index) => (
//                           <tr key={index}>
//                             <td className="p-2">{subSpec.name}</td>
//                             <td className="p-2">{formatSpecificationType(subSpec.type)}</td>
//                             <td className="p-2">{subSpec.isRequired ? "Yes" : "No"}</td>
//                             <td className="p-2">{subSpec.isActive ? "Yes" : "No"}</td>
//                             <td className="p-2">{subSpec.hasDimension ? "Yes" : "No"}</td>
//                             <td className="p-2">
//                               {subSpec.hasDimension ? (
//                                 <div className="text-xs">
//                                   {subSpec.allowedUnits?.join(", ") ||
//                                     subSpec.selectedUnits?.join(", ") ||
//                                     (Array.isArray(subSpec.unit) ? subSpec.unit.join(", ") : subSpec.unit) ||
//                                     "None"}
//                                 </div>
//                               ) : (
//                                 "N/A"
//                               )}
//                             </td>
//                             <td className="p-2 text-right">
//                               <Button
//                                 onClick={() => handleRemoveSubSpec(index, subSpec.id)}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="flex justify-end space-x-2 pt-4">
//               <Button
//                 variant="outline"
//                 onClick={() => onOpenChange(false)}
//                 disabled={isSubmitting || isCheckingName}
//                 className="bg-black text-white"
//               >
//                 Cancel
//               </Button>
//               <Button
//                 onClick={handleUpdateSpecification}
//                 disabled={isSubmitting || isCheckingName || !!nameError}
//                 className="min-w-[120px] bg-black text-white"
//               >
//                 {isSubmitting ? (
//                   <>
//                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                     Updating...
//                   </>
//                 ) : (
//                   "Update Specification"
//                 )}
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
// import { Pencil, Trash2, Loader2, Plus } from "lucide-react"

// // Define all types directly in this file
// interface Specification {
//   id: string
//   name: string
//   slug?: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   serviceId?: string | null
//   suggestions: string[]
//   createdAt?: string
//   updatedAt?: string
//   isDeleted?: boolean
//   defaultUnit?: string | null
//   allowedUnits?: string[]
//   priority?: number
//   allowCustom?: boolean
//   hasDimension?: boolean
//   specificationGroupId?: string | null
//   hasSubSpecification?: boolean
//   parentId?: string | null
//   subSpecifications?: string[] | Specification[]
//   selectedUnits?: string[]
//   specificationGroupName?: string
//   units?: any
//   specificationGroup?: any | null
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

// // Define the API base URL
// const API_BASE_URL = "https://server.networkpcb.com"

// // Simple toast function
// const toast = (message: string) => {
//   alert(message)
// }

// export default function EditSpecificationDialog({
//   isOpen,
//   onOpenChange,
//   specification,
//   specGroups,
//   availableUnits,
//   onUpdate,
// }: EditSpecificationDialogProps) {
//   console.log("[EditSpecificationDialog] Rendering with props:", { isOpen, specification, specGroups, availableUnits })

//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
//   const [hasSubSpecs, setHasSubSpecs] = useState(false)
//   const [isCheckingName, setIsCheckingName] = useState(false)
//   const [nameError, setNameError] = useState<string | null>(null)
//   const [linkedSubSpecIds, setLinkedSubSpecIds] = useState<string[]>([])
//   const [isSubmitting, setIsSubmitting] = useState(false)

//   // For suggestions management
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")

//   // Track original subspecifications to detect which ones were removed
//   const [originalSubSpecIds, setOriginalSubSpecIds] = useState<string[]>([])
//   const [removedSubSpecIds, setRemovedSubSpecIds] = useState<string[]>([])

//   // Add a new state to store the complete details of linked subspecifications
//   const [linkedSubSpecs, setLinkedSubSpecs] = useState<Specification[]>([])

//   // Add state for adding new subspecification
//   const [isAddingSubSpec, setIsAddingSubSpec] = useState(false)
//   const [newSubSpec, setNewSubSpec] = useState<Partial<Specification>>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     hasDimension: false,
//     suggestions: [],
//     allowCustom: false,
//   })
//   const [subSpecNameError, setSubSpecNameError] = useState<string | null>(null)

//   // Add state for managing subspecification suggestions
//   const [newSubSpecSuggestion, setNewSubSpecSuggestion] = useState("")
//   const [newSubSpecSelectedUnits, setNewSubSpecSelectedUnits] = useState<string[]>([])

//   // Add these new state variables after the existing state declarations
//   const [isEditingSubSpec, setIsEditingSubSpec] = useState(false)
//   const [editingSubSpecId, setEditingSubSpecId] = useState<string | null>(null)

//   // ===== UTILITY FUNCTIONS =====

//   // Format specification type display
//   const formatSpecificationType = (type: string): string => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Compare arrays for deep equality
//   const areArraysEqual = (arr1: any[], arr2: any[]): boolean => {
//     if (arr1.length !== arr2.length) return false

//     const sorted1 = [...arr1].sort()
//     const sorted2 = [...arr2].sort()

//     return JSON.stringify(sorted1) === JSON.stringify(sorted2)
//   }

//   // Extract subspecification IDs from a specification
//   const extractSubSpecIds = (specification: Specification): string[] => {
//     if (!specification.subSpecifications || !Array.isArray(specification.subSpecifications)) {
//       return []
//     }

//     return specification.subSpecifications
//       .map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.id))
//       .filter(Boolean) as string[]
//   }

//   // Extract selected units from a specification
//   const extractSelectedUnits = (specification: Specification, availableUnits: string[]): string[] => {
//     const hasDimension = specification.hasDimension || false
//     let selectedUnits: string[] = []

//     if (hasDimension) {
//       // Check all possible sources of unit information
//       if (Array.isArray(specification.allowedUnits) && specification.allowedUnits.length > 0) {
//         selectedUnits = [...specification.allowedUnits]
//       } else if (Array.isArray(specification.units) && specification.units.length > 0) {
//         selectedUnits = [...specification.units]
//       } else if (Array.isArray(specification.unit) && specification.unit.length > 0) {
//         selectedUnits = [...specification.unit]
//       } else if (typeof specification.unit === "string" && specification.unit.trim() !== "") {
//         selectedUnits = [specification.unit]
//       }
//     }

//     // If hasDimension is true and no units are selected, use the first available unit
//     if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
//       selectedUnits = [availableUnits[0]]
//     }

//     return selectedUnits
//   }

//   // ===== SERVICE FUNCTIONS =====

//   // Fetch a specification by ID
//   const getSpecification = async (id: string): Promise<Specification> => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/${id}`)
//       if (!response.ok) throw new Error(`Failed to fetch specification: HTTP error ${response.status}`)

//       const data = await response.json()
//       return data.data || data
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error fetching specification:", error)
//       throw error
//     }
//   }

//   // Check if a specification name exists (excluding the current specification)
//   const checkNameExists = async (name: string, currentId?: string): Promise<boolean> => {
//     try {
//       if (!name.trim()) return true

//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
//       if (!response.ok) throw new Error("Failed to check specification name")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Check if any specification has the exact same name (case insensitive)
//       // Exclude the current specification being edited
//       return results.some(
//         (spec: Specification) => spec.name.toLowerCase() === name.toLowerCase() && spec.id !== currentId,
//       )
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error checking name existence:", error)
//       throw error
//     }
//   }

//   // Create a new specification
//   const createSpecification = async (specData: Partial<Specification>): Promise<Specification> => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))
//         throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//       }

//       const responseData = await response.json()
//       return responseData.data || responseData
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error creating specification:", error)
//       throw error
//     }
//   }

//   // Update a specification
//   const updateSpecification = async (id: string, updateData: any): Promise<Specification> => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/${id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(updateData),
//       })

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}))

//         if (response.status === 404) {
//           throw new Error(`Specification with ID ${id} not found. It may have been deleted.`)
//         }

//         throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//       }

//       const responseData = await response.json()
//       return responseData.data || responseData
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error updating specification:", error)
//       throw error
//     }
//   }

//   // Validate subspecification IDs and fetch their details
//   const validateAndFetchSubSpecs = async (specId: string, subSpecIds: string[]): Promise<Specification[]> => {
//     // Filter out any empty strings or undefined values
//     const validIds = subSpecIds.filter((id) => id && id.trim() !== "")

//     if (validIds.length === 0) {
//       return []
//     }

//     try {
//       // Fetch details for each subspecification
//       const validatedSpecs: Specification[] = []

//       for (const id of validIds) {
//         try {
//           const spec = await getSpecification(id)
//           validatedSpecs.push(spec)
//         } catch (error) {
//           console.warn(`[EditSpecificationDialog] Skipping invalid subspecification ID: ${id}`)
//         }
//       }

//       return validatedSpecs
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error validating subspecification IDs:", error)
//       throw error
//     }
//   }

//   // Update subspecifications using the correct format based on the server code
//   const updateSubSpecifications = async (specId: string, subSpecIds: string[]): Promise<boolean> => {
//     try {
//       // First, validate and fetch details for the subspecifications
//       const validatedSpecs = await validateAndFetchSubSpecs(specId, subSpecIds)
//       console.log(
//         "[EditSpecificationDialog] Validated subspecifications:",
//         validatedSpecs.map((spec) => spec.name),
//       )

//       // If we're clearing all subspecifications
//       if (validatedSpecs.length === 0) {
//         console.log("[EditSpecificationDialog] Clearing all subspecifications")

//         // Update the main specification to mark it as not having subspecifications
//         const clearResponse = await fetch(`${API_BASE_URL}/specifications/${specId}`, {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             hasSubSpecification: false,
//             subSpecifications: [],
//           }),
//         })

//         if (!clearResponse.ok) {
//           const errorText = await clearResponse.text()
//           console.error("[EditSpecificationDialog] Failed to clear subspecifications:", errorText)
//           throw new Error(`Failed to clear subspecifications: ${clearResponse.status} ${errorText}`)
//         }

//         return true
//       }

//       // Based on the server code and error message, we need to include name and other required properties
//       // The server is trying to generate a slug from the name, so name is required
//       const payload = {
//         subSpecifications: validatedSpecs.map((spec) => ({
//           id: spec.id,
//           name: spec.name,
//           type: spec.type,
//           isRequired: spec.isRequired,
//           isActive: spec.isActive,
//           defaultUnit: spec.defaultUnit,
//           allowedUnits: spec.allowedUnits || [],
//         })),
//       }

//       console.log("[EditSpecificationDialog] Updating subspecifications with payload:", JSON.stringify(payload))

//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}/subspecs`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       })

//       // For detailed logging, capture the full response
//       let responseText = ""
//       try {
//         responseText = await response.text()
//         console.log(`[EditSpecificationDialog] Subspecification update response (${response.status}):`, responseText)
//       } catch (error) {
//         console.error("[EditSpecificationDialog] Error reading response text:", error)
//       }

//       if (!response.ok) {
//         throw new Error(
//           `Failed to update subspecifications: HTTP error! Status: ${response.status}, Body: ${responseText.substring(0, 200)}${responseText.length > 200 ? "..." : ""}`,
//         )
//       }

//       return true
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error updating subspecifications:", error)
//       throw error
//     }
//   }

//   // ===== COMPONENT FUNCTIONS =====

//   // Initialize editingSpecification when specification changes
//   useEffect(() => {
//     console.log("[EditSpecificationDialog] Specification changed:", specification)

//     if (specification) {
//       // Extract selected units
//       const selectedUnits = extractSelectedUnits(specification, availableUnits)
//       console.log("[EditSpecificationDialog] Setting selected units:", selectedUnits)

//       // Check if the specification has subspecifications
//       const subSpecIds = extractSubSpecIds(specification)
//       const hasSubSpecifications = specification.hasSubSpecification || subSpecIds.length > 0

//       setHasSubSpecs(hasSubSpecifications)

//       // Set the editing specification with properly parsed units and all fields from the JSON
//       setEditingSpecification({
//         ...specification,
//         selectedUnits: selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
//         specificationGroupId: specification.specificationGroupId || undefined,
//         slug: specification.slug || "",
//         serviceId: specification.serviceId,
//         createdAt: specification.createdAt,
//         updatedAt: specification.updatedAt,
//         isDeleted: specification.isDeleted || false,
//         defaultUnit: specification.defaultUnit,
//         allowedUnits: specification.allowedUnits || [],
//         priority: specification.priority || 0,
//         allowCustom: specification.allowCustom || false,
//         parentId: specification.parentId,
//         specificationGroup: specification.specificationGroup,
//       })

//       // Initialize linked subspec IDs
//       setLinkedSubSpecIds(subSpecIds)

//       // Store original subspec IDs to track removals
//       setOriginalSubSpecIds(subSpecIds)

//       // Reset removed subspecs when opening a new specification
//       setRemovedSubSpecIds([])

//       // Fetch and store complete details of linked subspecifications
//       const fetchLinkedSubSpecs = async () => {
//         const linkedSpecs: Specification[] = []

//         // First, try to get complete objects from the specification.subSpecifications array
//         if (specification.subSpecifications && Array.isArray(specification.subSpecifications)) {
//           for (const subSpec of specification.subSpecifications) {
//             if (typeof subSpec !== "string" && subSpec.id) {
//               linkedSpecs.push(subSpec)
//             } else if (typeof subSpec === "string") {
//               // If it's just an ID, fetch the details
//               try {
//                 const details = await getSpecification(subSpec)
//                 linkedSpecs.push(details)
//               } catch (error) {
//                 console.error(`[EditSpecificationDialog] Error fetching details for subspec ${subSpec}:`, error)
//               }
//             }
//           }
//         }

//         setLinkedSubSpecs(linkedSpecs)
//       }

//       fetchLinkedSubSpecs()
//     }
//   }, [specification, availableUnits])

//   // Handle removing a sub specification
//   const handleRemoveSubSpec = (index: number, subSpecId?: string) => {
//     // Get the name that's being removed
//     const removedName = linkedSubSpecs[index]?.name || "this subspecification"
//     console.log("[EditSpecificationDialog] Removing sub specification:", removedName, "with ID:", subSpecId)

//     // Confirm with user before removing
//     const confirmRemove = window.confirm(
//       `Are you sure you want to unlink "${removedName}"? It will still exist as an independent specification.`,
//     )

//     if (!confirmRemove) {
//       console.log("[EditSpecificationDialog] User canceled sub specification removal")
//       return
//     }

//     // Also remove from linkedSubSpecs
//     setLinkedSubSpecs((prev) => prev.filter((_, i) => i !== index))

//     // If we have the ID, track it as removed and remove from linkedSubSpecIds
//     if (subSpecId) {
//       console.log("[EditSpecificationDialog] Removing subspec with ID:", subSpecId)

//       // Add to removedSubSpecIds if it was in the original list
//       if (originalSubSpecIds.includes(subSpecId)) {
//         setRemovedSubSpecIds((prev) => [...prev, subSpecId!])
//         console.log("[EditSpecificationDialog] Added to removedSubSpecIds:", subSpecId)
//       }

//       // Remove from linkedSubSpecIds
//       setLinkedSubSpecIds((prev) => {
//         const updated = prev.filter((id) => id !== subSpecId)
//         console.log("[EditSpecificationDialog] Updated linkedSubSpecIds:", updated)

//         // If this was the last linked subspecification, automatically uncheck "Has Sub-specifications"
//         if (updated.length === 0) {
//           console.log("[EditSpecificationDialog] Last linked subspecification removed, unchecking hasSubSpecs")
//           setHasSubSpecs(false)
//         }

//         return updated
//       })
//     }
//   }

//   // Check if a name already exists
//   const handleCheckNameExists = async (name: string) => {
//     console.log("[EditSpecificationDialog] Checking if name exists:", name)
//     try {
//       setIsCheckingName(true)
//       setNameError(null)

//       if (!name.trim()) {
//         setNameError("Specification name cannot be empty")
//         return
//       }

//       const nameExists = await checkNameExists(name, editingSpecification?.id)

//       if (nameExists) {
//         console.log("[EditSpecificationDialog] Name already exists:", name)
//         setNameError(`A specification with the name "${name}" already exists.`)
//       } else {
//         console.log("[EditSpecificationDialog] Name is available:", name)
//       }
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error checking specification name:", error)
//       setNameError("Unable to verify name availability. Please try again.")
//     } finally {
//       setIsCheckingName(false)
//     }
//   }

//   // Check if a subspecification name already exists
//   const handleCheckSubSpecNameExists = async (name: string) => {
//     console.log("[EditSpecificationDialog] Checking if subspecification name exists:", name)
//     try {
//       setSubSpecNameError(null)

//       if (!name.trim()) {
//         setSubSpecNameError("Subspecification name cannot be empty")
//         return
//       }

//       const nameExists = await checkNameExists(name)

//       if (nameExists) {
//         console.log("[EditSpecificationDialog] Subspecification name already exists:", name)
//         setSubSpecNameError(`A specification with the name "${name}" already exists.`)
//       } else {
//         console.log("[EditSpecificationDialog] Subspecification name is available:", name)
//       }
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error checking subspecification name:", error)
//       setSubSpecNameError("Unable to verify name availability. Please try again.")
//     }
//   }

//   // Handle adding a suggestion
//   const handleAddSuggestion = () => {
//     if (!editingSpecification) return

//     if (newSuggestion.trim() !== "") {
//       setEditingSpecification({
//         ...editingSpecification,
//         suggestions: [...new Set([...editingSpecification.suggestions, newSuggestion.trim()])],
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
//     if (!editingSpecification) return

//     if (editingSuggestionIndex !== null && editingSuggestionValue.trim() !== "") {
//       setEditingSpecification({
//         ...editingSpecification,
//         suggestions: editingSpecification.suggestions.map((suggestion, i) =>
//           i === editingSuggestionIndex ? editingSuggestionValue.trim() : suggestion,
//         ),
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

//     const currentUnits = editingSpecification.selectedUnits || []
//     let updatedUnits: string[]

//     if (currentUnits.includes(unit)) {
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, automatically uncheck "Has Dimension"
//     if (updatedUnits.length === 0) {
//       setEditingSpecification({
//         ...editingSpecification,
//         selectedUnits: [],
//         unit: null,
//         hasDimension: false,
//       })
//     } else {
//       setEditingSpecification({
//         ...editingSpecification,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits.length > 0 ? updatedUnits : null,
//       })
//     }
//   }

//   // Add this function to handle editing a subspecification
//   const handleEditSubSpec = (subSpec: Specification) => {
//     setNewSubSpec({
//       id: subSpec.id,
//       name: subSpec.name,
//       type: subSpec.type,
//       isRequired: subSpec.isRequired,
//       isActive: subSpec.isActive,
//       hasDimension: subSpec.hasDimension || false,
//       suggestions: subSpec.suggestions || [],
//       allowCustom: subSpec.allowCustom || false,
//       priority: subSpec.priority || 0,
//     })

//     // Set selected units if the subspecification has dimensions
//     if (subSpec.hasDimension) {
//       const selectedUnits = extractSelectedUnits(subSpec, availableUnits)
//       setNewSubSpecSelectedUnits(selectedUnits)
//     } else {
//       setNewSubSpecSelectedUnits([])
//     }

//     setEditingSubSpecId(subSpec.id)
//     setIsEditingSubSpec(true)
//     setIsAddingSubSpec(true)
//     setSubSpecNameError(null)
//   }

//   // Update the handleAddSubSpec function to handle both adding and editing
//   const handleAddSubSpec = async () => {
//     if (!newSubSpec.name || !newSubSpec.name.trim()) {
//       setSubSpecNameError("Subspecification name cannot be empty")
//       return
//     }

//     if (subSpecNameError) {
//       return
//     }

//     try {
//       // Set default unit if has dimension and units are selected
//       const defaultUnit =
//         newSubSpec.hasDimension && newSubSpecSelectedUnits.length > 0 ? newSubSpecSelectedUnits[0] : null

//       if (isEditingSubSpec && editingSubSpecId) {
//         // We're editing an existing subspecification
//         const updateData = {
//           name: newSubSpec.name,
//           type: newSubSpec.type,
//           isRequired: newSubSpec.isRequired,
//           isActive: newSubSpec.isActive,
//           allowCustom: newSubSpec.allowCustom || false,
//           suggestions: newSubSpec.suggestions || [],
//           hasDimension: newSubSpec.hasDimension,
//           allowedUnits: newSubSpec.hasDimension ? newSubSpecSelectedUnits : [],
//           defaultUnit: defaultUnit,
//           priority: newSubSpec.priority || 0,
//         }

//         // Update the subspecification
//         const updatedSubSpec = await updateSpecification(editingSubSpecId, updateData)
//         console.log("[EditSpecificationDialog] Updated subspecification:", updatedSubSpec)

//         // Update the subspecification in the linkedSubSpecs array
//         setLinkedSubSpecs((prev) => prev.map((spec) => (spec.id === editingSubSpecId ? updatedSubSpec : spec)))

//         toast("Subspecification updated successfully")
//       } else {
//         // We're adding a new subspecification
//         // Create the new subspecification with all required fields
//         const createdSubSpec = await createSpecification({
//           ...newSubSpec,
//           suggestions: newSubSpec.suggestions || [],
//           allowCustom: newSubSpec.allowCustom || false,
//           priority: newSubSpec.priority || 0,
//           defaultUnit: defaultUnit,
//           allowedUnits: newSubSpec.hasDimension ? newSubSpecSelectedUnits : [],
//           parentId: editingSpecification?.id, // Set the parent ID to link it
//           hasSubSpecification: false, // New subspecs don't have their own subspecs initially
//           serviceId: editingSpecification?.serviceId, // Inherit service ID from parent
//           specificationGroupId: editingSpecification?.specificationGroupId, // Inherit group from parent
//         })

//         console.log("[EditSpecificationDialog] Created new subspecification:", createdSubSpec)

//         // Add the new subspecification to the list
//         setLinkedSubSpecs((prev) => [...prev, createdSubSpec])
//         setLinkedSubSpecIds((prev) => [...prev, createdSubSpec.id])

//         // Enable hasSubSpecs if it wasn't already
//         if (!hasSubSpecs) {
//           setHasSubSpecs(true)
//         }

//         toast("Subspecification added successfully")
//       }

//       // Reset the form
//       setNewSubSpec({
//         name: "",
//         type: "TEXT",
//         isRequired: false,
//         isActive: true,
//         hasDimension: false,
//         suggestions: [],
//         allowCustom: false,
//       })
//       setNewSubSpecSelectedUnits([])
//       setIsAddingSubSpec(false)
//       setIsEditingSubSpec(false)
//       setEditingSubSpecId(null)
//       setSubSpecNameError(null)
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error handling subspecification:", error)
//       toast(
//         `Failed to ${isEditingSubSpec ? "update" : "add"} subspecification: ${error instanceof Error ? error.message : "Unknown error"}`,
//       )
//     }
//   }

//   // Toggle unit selection for subspecification
//   const toggleSubSpecUnitSelection = (unit: string) => {
//     const currentUnits = [...newSubSpecSelectedUnits]
//     let updatedUnits: string[]

//     if (currentUnits.includes(unit)) {
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       updatedUnits = [...currentUnits, unit]
//     }

//     // If all units are deselected, automatically uncheck "Has Dimension"
//     if (updatedUnits.length === 0) {
//       setNewSubSpec({
//         ...newSubSpec,
//         hasDimension: false,
//       })
//       setNewSubSpecSelectedUnits([])
//     } else {
//       setNewSubSpecSelectedUnits(updatedUnits)
//     }
//   }

//   // Update the handleUpdateSpecification function to properly handle subspecification removal
//   const handleUpdateSpecification = async () => {
//     console.log("[EditSpecificationDialog] Updating specification")
//     if (!editingSpecification) return

//     try {
//       setIsSubmitting(true)

//       // Check if name is empty
//       if (!editingSpecification.name.trim()) {
//         toast("Specification name cannot be empty")
//         setIsSubmitting(false)
//         return
//       }

//       // Check if name already exists (excluding current specification)
//       const nameExists = await checkNameExists(editingSpecification.name, editingSpecification.id)
//       if (nameExists) {
//         toast(`A specification with the name "${editingSpecification.name}" already exists.`)
//         setIsSubmitting(false)
//         return
//       }

//       // First, verify that the specification still exists
//       try {
//         const currentSpec = await getSpecification(editingSpecification.id)
//         console.log("[EditSpecificationDialog] Current specification from server:", currentSpec)

//         // Create an object with ONLY the fields that have changed
//         const updateData: any = {}

//         // Compare and add only changed fields
//         if (currentSpec.name !== editingSpecification.name.trim()) {
//           updateData.name = editingSpecification.name.trim()
//         }

//         if (currentSpec.type !== editingSpecification.type) {
//           updateData.type = editingSpecification.type
//         }

//         // Only add isRequired if it has actually changed
//         if (currentSpec.isRequired !== editingSpecification.isRequired) {
//           updateData.isRequired = editingSpecification.isRequired
//         }

//         // Only add isActive if it has actually changed
//         if (currentSpec.isActive !== editingSpecification.isActive) {
//           updateData.isActive = editingSpecification.isActive
//         }

//         // Check suggestions array (using deep comparison)
//         const currentSuggestions = JSON.stringify(currentSpec.suggestions || [])
//         const newSuggestions = JSON.stringify(editingSpecification.suggestions || [])
//         if (currentSuggestions !== newSuggestions) {
//           updateData.suggestions = editingSpecification.suggestions
//         }

//         // Only add allowCustom if it has actually changed
//         if (currentSpec.allowCustom !== editingSpecification.allowCustom) {
//           updateData.allowCustom = editingSpecification.allowCustom
//         }

//         if (currentSpec.slug !== editingSpecification.slug) {
//           updateData.slug = editingSpecification.slug
//         }

//         if (currentSpec.serviceId !== editingSpecification.serviceId) {
//           updateData.serviceId = editingSpecification.serviceId
//         }

//         if (currentSpec.defaultUnit !== editingSpecification.defaultUnit) {
//           updateData.defaultUnit = editingSpecification.defaultUnit
//         }

//         // Only add priority if it has actually changed
//         if ((currentSpec.priority || 0) !== (editingSpecification.priority || 0)) {
//           updateData.priority = editingSpecification.priority || 0
//         }

//         // Only add hasDimension if it has actually changed
//         if (currentSpec.hasDimension !== editingSpecification.hasDimension) {
//           updateData.hasDimension = editingSpecification.hasDimension
//         }

//         // Only add hasSubSpecification if it has actually changed
//         if (currentSpec.hasSubSpecification !== hasSubSpecs) {
//           updateData.hasSubSpecification = hasSubSpecs
//         }

//         // Handle units if dimension is enabled
//         if (editingSpecification.hasDimension) {
//           // Sort arrays for consistent comparison
//           const sortedCurrentUnits = [...(currentSpec.allowedUnits || [])].sort()
//           const sortedNewUnits = [...(editingSpecification.selectedUnits || [])].sort()

//           // Compare sorted arrays as strings for deep equality
//           if (!areArraysEqual(sortedCurrentUnits, sortedNewUnits)) {
//             updateData.allowedUnits = editingSpecification.selectedUnits || []

//             // Update default unit if units changed
//             const newDefaultUnit =
//               (editingSpecification.selectedUnits || []).length > 0
//                 ? (editingSpecification.selectedUnits || [])[0]
//                 : null

//             if (currentSpec.defaultUnit !== newDefaultUnit) {
//               updateData.defaultUnit = newDefaultUnit
//             }
//           }
//         } else if (currentSpec.hasDimension && !editingSpecification.hasDimension) {
//           // If dimension was turned off, clear the units
//           updateData.allowedUnits = []
//           updateData.defaultUnit = null
//         }

//         // Check specificationGroupId field - handle null/undefined cases
//         const currentGroupId = currentSpec.specificationGroupId || null
//         const newGroupId = editingSpecification.specificationGroupId || null

//         if (currentGroupId !== newGroupId) {
//           updateData.specificationGroupId = newGroupId
//         }

//         // Handle subspecification changes
//         // Extract current subspecification IDs from the server response
//         const currentSubSpecIds = extractSubSpecIds(currentSpec)

//         // Determine the new subspecification IDs based on hasSubSpecs flag
//         const newSubSpecIds = hasSubSpecs && Array.isArray(linkedSubSpecIds) ? linkedSubSpecIds : []

//         console.log("[EditSpecificationDialog] Current subspec IDs:", currentSubSpecIds)
//         console.log("[EditSpecificationDialog] New subspec IDs:", newSubSpecIds)
//         console.log("[EditSpecificationDialog] Has subspecs flag:", hasSubSpecs)
//         console.log("[EditSpecificationDialog] Removed subspec IDs:", removedSubSpecIds)

//         // Always update subspecifications when:
//         // 1. hasSubSpecs is toggled off (to clear all subspecs)
//         // 2. Any subspecs have been removed or added
//         // 3. The subspecs array has changed in any way
//         const subsHaveChanged =
//           !hasSubSpecs || removedSubSpecIds.length > 0 || !areArraysEqual(currentSubSpecIds, newSubSpecIds)

//         // Add debug logging to see what fields are being added to updateData
//         console.log("[EditSpecificationDialog] Fields that have changed:", Object.keys(updateData))
//         console.log("[EditSpecificationDialog] SENDING UPDATED DATA:", JSON.stringify(updateData, null, 2))

//         // Only proceed with the update if there are changes to send
//         let mainUpdateSuccess = false
//         if (Object.keys(updateData).length > 0) {
//           // We have changes to send
//           console.log("[EditSpecificationDialog] Changes detected, sending update request")
//           console.log("[EditSpecificationDialog] SENDING UPDATED DATA:", JSON.stringify(updateData, null, 2))

//           // Send the update request with only changed fields
//           try {
//             const updatedSpec = await updateSpecification(editingSpecification.id, updateData)
//             console.log("[EditSpecificationDialog] Update response from server:", updatedSpec)
//             mainUpdateSuccess = true
//           } catch (error) {
//             console.error("[EditSpecificationDialog] Error updating specification:", error)
//             throw error
//           }
//         } else {
//           console.log("[EditSpecificationDialog] No changes detected in main specification data")
//           mainUpdateSuccess = true // No changes is still a success
//         }

//         // Now handle subspecification updates separately if needed
//         let subSpecUpdateSuccess = true
//         if (subsHaveChanged) {
//           try {
//             console.log("[EditSpecificationDialog] Subspecifications have changed, updating them separately")

//             // Just send the array of IDs directly
//             const subSpecIds = hasSubSpecs ? linkedSubSpecIds : []

//             console.log("[EditSpecificationDialog] Sending subspecification IDs:", subSpecIds)

//             // Use the updated subspecification update method
//             subSpecUpdateSuccess = await updateSubSpecifications(editingSpecification.id, subSpecIds)
//           } catch (error) {
//             console.error("[EditSpecificationDialog] Error updating subspecifications:", error)
//             subSpecUpdateSuccess = false

//             // Show a more detailed error message
//             toast(`Failed to update subspecifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//           }
//         }

//         if (mainUpdateSuccess && subSpecUpdateSuccess) {
//           toast("Specification updated successfully.")
//         } else if (mainUpdateSuccess) {
//           toast("Specification updated but subspecifications update failed.")
//         } else if (subSpecUpdateSuccess) {
//           toast("Subspecifications updated but main specification update failed.")
//         } else {
//           toast("Failed to update specification and subspecifications.")
//         }

//         onOpenChange(false)
//         onUpdate() // Refresh the list
//       } catch (error) {
//         console.error("[EditSpecificationDialog] Error fetching current specification:", error)

//         // Handle 404 Not Found error specifically
//         if (error instanceof Error && error.message.includes("404")) {
//           toast("This specification no longer exists. It may have been deleted.")
//           onOpenChange(false)
//           onUpdate() // Refresh the list
//           return
//         }

//         throw error
//       }
//     } catch (error) {
//       console.error("[EditSpecificationDialog] Error updating specification:", error)
//       toast(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   return (
//     <Dialog open={isOpen} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Edit Specification</DialogTitle>
//         </DialogHeader>

//         {editingSpecification && (
//           <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
//             {/* Specification Details */}
//             <div className="space-y-4">
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label htmlFor="edit-name" className="text-right pt-2">
//                   Name
//                 </Label>
//                 <div className="col-span-3">
//                   <Input
//                     id="edit-name"
//                     value={editingSpecification.name}
//                     onChange={(e) => {
//                       setEditingSpecification({ ...editingSpecification, name: e.target.value })
//                       // Clear name error when user types
//                       if (nameError) setNameError(null)
//                     }}
//                     onBlur={() => handleCheckNameExists(editingSpecification.name)}
//                     className={nameError ? "border-red-500" : ""}
//                     placeholder="Enter specification name"
//                   />
//                   {nameError && <p className="text-red-500 text-sm mt-1">{nameError}</p>}
//                   {isCheckingName && <p className="text-gray-500 text-sm mt-1">Checking name availability...</p>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={editingSpecification.type}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
//                     setEditingSpecification({ ...editingSpecification, type: value })
//                   }}
//                 >
//                   <SelectTrigger id="edit-type" className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               {editingSpecification.type === "DROPDOWN" && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <div className="col-span-3 flex space-x-2">
//                       <Input
//                         id="suggestions"
//                         value={newSuggestion}
//                         onChange={(e) => setNewSuggestion(e.target.value)}
//                         placeholder="Enter a new suggestion"
//                         onKeyPress={(e) => {
//                           if (e.key === "Enter") {
//                             e.preventDefault()
//                             handleAddSuggestion()
//                           }
//                         }}
//                       />
//                       <Button onClick={handleAddSuggestion} type="button">
//                         Add
//                       </Button>
//                     </div>
//                   </div>

//                   {editingSpecification.suggestions.length > 0 && (
//                     <div className="grid grid-cols-4 items-start gap-4">
//                       <div className="text-right">
//                         <Label>Current Suggestions</Label>
//                       </div>
//                       <div className="col-span-3 border rounded-md overflow-y-auto">
//                         {editingSpecification.suggestions.length === 1 ? (
//                           <div className="flex justify-between items-center px-3 h-10">
//                             <span className="truncate flex-grow">{editingSpecification.suggestions[0]}</span>
//                             <Button
//                               variant="ghost"
//                               size="icon"
//                               onClick={() => {
//                                 setEditingSpecification({
//                                   ...editingSpecification,
//                                   suggestions: [],
//                                 })
//                               }}
//                               className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                             >
//                               <Trash2 className="h-4 w-4" />
//                               <span className="sr-only">Delete</span>
//                             </Button>
//                           </div>
//                         ) : (
//                           <div className="max-h-[150px] py-1 px-2">
//                             {editingSpecification.suggestions.map((suggestion, index) => (
//                               <div
//                                 key={index}
//                                 className="flex justify-between items-center py-1 px-3 border-b last:border-b-0 hover:bg-gray-50"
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
//                                     <span className="truncate flex-grow">{suggestion}</span>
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
//                                           setEditingSpecification({
//                                             ...editingSpecification,
//                                             suggestions: editingSpecification.suggestions.filter((_, i) => i !== index),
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
//                         )}
//                       </div>
//                     </div>
//                   )}

//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="edit-allow-custom" className="text-right">
//                       Allow Custom Input
//                     </Label>
//                     <div className="col-span-3 flex items-center gap-2">
//                       <Checkbox
//                         id="edit-allow-custom"
//                         checked={editingSpecification.allowCustom || false}
//                         onCheckedChange={(checked) => {
//                           setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                         }}
//                       />
//                       <span className="text-sm text-muted-foreground">
//                         Allow users to enter custom values not in the suggestions list
//                       </span>
//                     </div>
//                   </div>
//                 </>
//               )}

//               {editingSpecification.type !== "DROPDOWN" && (
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="edit-allow-custom" className="text-right">
//                     Allow Custom Input
//                   </Label>
//                   <div className="col-span-3 flex items-center gap-2">
//                     <Checkbox
//                       id="edit-allow-custom"
//                       checked={editingSpecification.allowCustom || false}
//                       onCheckedChange={(checked) => {
//                         setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                       }}
//                     />
//                     <span className="text-sm text-muted-foreground">Allow users to enter custom values</span>
//                   </div>
//                 </div>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-group" className="text-right">
//                   Specification service
//                 </Label>
//                 <Select
//                   value={editingSpecification.specificationGroupId || ""}
//                   onValueChange={(value) => {
//                     setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
//                   }}
//                 >
//                   <SelectTrigger id="edit-group" className="col-span-3">
//                     <SelectValue placeholder="Select a service" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {specGroups.map((group) => (
//                       <SelectItem key={group.id} value={group.id}>
//                         {group.name}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-priority" className="text-right">
//                   Priority
//                 </Label>
//                 <Input
//                   id="edit-priority"
//                   type="number"
//                   value={editingSpecification.priority || 0}
//                   onChange={(e) => {
//                     setEditingSpecification({
//                       ...editingSpecification,
//                       priority: Number.parseInt(e.target.value) || 0,
//                     })
//                   }}
//                   className="col-span-3"
//                   min="0"
//                 />
//               </div>

//               {editingSpecification.parentId && (
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="edit-parent" className="text-right">
//                     Parent Specification
//                   </Label>
//                   <div className="col-span-3">
//                     <Input
//                       id="edit-parent"
//                       value={editingSpecification.parentId}
//                       disabled={true}
//                       className="col-span-3 bg-gray-100"
//                     />
//                     <p className="text-xs text-gray-500 mt-1">This is a subspecification of another specification</p>
//                   </div>
//                 </div>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="isRequired" className="text-right">
//                   Required
//                 </Label>
//                 <Checkbox
//                   id="isRequired"
//                   checked={editingSpecification.isRequired}
//                   onCheckedChange={(checked) => {
//                     setEditingSpecification({
//                       ...editingSpecification,
//                       isRequired: checked as boolean,
//                     })
//                   }}
//                 />
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="isActive" className="text-right">
//                   Active
//                 </Label>
//                 <Checkbox
//                   id="isActive"
//                   checked={editingSpecification.isActive}
//                   onCheckedChange={(checked) => {
//                     setEditingSpecification({
//                       ...editingSpecification,
//                       isActive: checked as boolean,
//                     })
//                   }}
//                 />
//               </div>
//             </div>

//             {/* Dimension Settings */}
//             <div className="space-y-4">
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <Checkbox
//                   id="edit-has-dimension"
//                   checked={editingSpecification.hasDimension || false}
//                   onCheckedChange={(checked) => {
//                     setEditingSpecification({
//                       ...editingSpecification,
//                       hasDimension: checked as boolean,
//                       unit: checked ? editingSpecification.unit : null,
//                     })
//                   }}
//                 />
//               </div>

//               {editingSpecification.hasDimension && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <Label className="text-right pt-2">Units</Label>
//                   <div className="col-span-3">
//                     <div className="border rounded-md p-3">
//                       <div className="space-y-2">
//                         {availableUnits.map((unit) => (
//                           <div key={unit} className="flex items-center space-x-2">
//                             <Checkbox
//                               id={`unit-${unit}`}
//                               checked={(editingSpecification.selectedUnits || []).includes(unit)}
//                               onCheckedChange={() => toggleUnitSelection(unit)}
//                             />
//                             <Label htmlFor={`unit-${unit}`}>{unit}</Label>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {(editingSpecification.selectedUnits || []).join(", ") || "None"}
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Sub Specifications Section */}
//             <div className="space-y-4 border-t pt-4">
//               {/* Change the subspecification section header to remove the count text */}
//               <div className="flex items-center justify-between">
//                 <Label className="text-lg font-medium">Sub Specifications</Label>
//                 <div className="flex items-center gap-2">
//                   <Button onClick={() => setIsAddingSubSpec(true)} size="sm" className="flex items-center gap-1">
//                     <Plus className="h-4 w-4" />
//                     Add Subspecification
//                   </Button>
//                 </div>
//               </div>

//               {/* Add Subspecification Form */}
//               {isAddingSubSpec && (
//                 <div className="border rounded-md p-4 bg-gray-50">
//                   <h3 className="text-md font-medium mb-3">
//                     {isEditingSubSpec ? "Edit Subspecification" : "Add New Subspecification"}
//                   </h3>
//                   <div className="space-y-3">
//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-name" className="text-right">
//                         Name
//                       </Label>
//                       <div className="col-span-3">
//                         <Input
//                           id="subspec-name"
//                           value={newSubSpec.name || ""}
//                           onChange={(e) => {
//                             setNewSubSpec({ ...newSubSpec, name: e.target.value })
//                             if (subSpecNameError) setSubSpecNameError(null)
//                           }}
//                           onBlur={() => handleCheckSubSpecNameExists(newSubSpec.name || "")}
//                           className={subSpecNameError ? "border-red-500" : ""}
//                           placeholder="Enter subspecification name"
//                         />
//                         {subSpecNameError && <p className="text-red-500 text-sm mt-1">{subSpecNameError}</p>}
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-type" className="text-right">
//                         Type
//                       </Label>
//                       <Select
//                         value={newSubSpec.type || "TEXT"}
//                         onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
//                           setNewSubSpec({ ...newSubSpec, type: value })
//                         }}
//                       >
//                         <SelectTrigger id="subspec-type" className="col-span-3">
//                           <SelectValue placeholder="Select type" />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value="TEXT">Text</SelectItem>
//                           <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                           <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-has-dimension" className="text-right">
//                         Has Dimension
//                       </Label>
//                       <Checkbox
//                         id="subspec-has-dimension"
//                         checked={newSubSpec.hasDimension || false}
//                         onCheckedChange={(checked) => {
//                           setNewSubSpec({ ...newSubSpec, hasDimension: checked as boolean })
//                           if (!checked) {
//                             setNewSubSpecSelectedUnits([])
//                           }
//                         }}
//                       />
//                     </div>

//                     {newSubSpec.hasDimension && (
//                       <div className="grid grid-cols-4 items-start gap-4">
//                         <Label className="text-right pt-2">Units</Label>
//                         <div className="col-span-3">
//                           <div className="border rounded-md p-3">
//                             <div className="space-y-2">
//                               {availableUnits.map((unit) => (
//                                 <div key={unit} className="flex items-center space-x-2">
//                                   <Checkbox
//                                     id={`subspec-unit-${unit}`}
//                                     checked={newSubSpecSelectedUnits.includes(unit)}
//                                     onCheckedChange={() => toggleSubSpecUnitSelection(unit)}
//                                   />
//                                   <Label htmlFor={`subspec-unit-${unit}`}>{unit}</Label>
//                                 </div>
//                               ))}
//                             </div>
//                           </div>
//                           <div className="mt-2 text-sm text-muted-foreground">
//                             Selected units: {newSubSpecSelectedUnits.join(", ") || "None"}
//                           </div>
//                         </div>
//                       </div>
//                     )}

//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-allow-custom" className="text-right">
//                         Allow Custom
//                       </Label>
//                       <Checkbox
//                         id="subspec-allow-custom"
//                         checked={newSubSpec.allowCustom || false}
//                         onCheckedChange={(checked) => {
//                           setNewSubSpec({ ...newSubSpec, allowCustom: checked as boolean })
//                         }}
//                       />
//                     </div>

//                     {newSubSpec.type === "DROPDOWN" && (
//                       <div className="grid grid-cols-4 items-start gap-4">
//                         <Label htmlFor="subspec-suggestions" className="text-right pt-2">
//                           Suggestions
//                         </Label>
//                         <div className="col-span-3">
//                           <div className="flex space-x-2 mb-2">
//                             <Input
//                               id="subspec-suggestions"
//                               value={newSubSpecSuggestion || ""}
//                               onChange={(e) => setNewSubSpecSuggestion(e.target.value)}
//                               placeholder="Enter suggestion"
//                             />
//                             <Button
//                               onClick={() => {
//                                 if (newSubSpecSuggestion?.trim()) {
//                                   setNewSubSpec({
//                                     ...newSubSpec,
//                                     suggestions: [...(newSubSpec.suggestions || []), newSubSpecSuggestion.trim()],
//                                   })
//                                   setNewSubSpecSuggestion("")
//                                 }
//                               }}
//                               type="button"
//                             >
//                               Add
//                             </Button>
//                           </div>
//                           {(newSubSpec.suggestions || []).length > 0 && (
//                             <div className="border rounded-md p-2 max-h-[100px] overflow-y-auto">
//                               <ul className="space-y-1">
//                                 {(newSubSpec.suggestions || []).map((suggestion, idx) => (
//                                   <li key={idx} className="flex justify-between items-center text-sm">
//                                     <span>{suggestion}</span>
//                                     <Button
//                                       size="sm"
//                                       variant="ghost"
//                                       className="h-6 w-6 p-0"
//                                       onClick={() => {
//                                         setNewSubSpec({
//                                           ...newSubSpec,
//                                           suggestions: (newSubSpec.suggestionss || []).filter((_, i) => i !== idx),
//                                         })
//                                       }}
//                                     >
//                                       <Trash2 className="h-3 w-3" />
//                                     </Button>
//                                   </li>
//                                 ))}
//                               </ul>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     )}

//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-required" className="text-right">
//                         Required
//                       </Label>
//                       <Checkbox
//                         id="subspec-required"
//                         checked={newSubSpec.isRequired || false}
//                         onCheckedChange={(checked) => {
//                           setNewSubSpec({ ...newSubSpec, isRequired: checked as boolean })
//                         }}
//                       />
//                     </div>

//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-active" className="text-right">
//                         Active
//                       </Label>
//                       <Checkbox
//                         id="subspec-active"
//                         checked={newSubSpec.isActive !== false}
//                         onCheckedChange={(checked) => {
//                           setNewSubSpec({ ...newSubSpec, isActive: checked as boolean })
//                         }}
//                       />
//                     </div>

//                     <div className="flex justify-end space-x-2 mt-4">
//                       <Button
//                         variant="outline"
//                         onClick={() => {
//                           setIsAddingSubSpec(false)
//                           setIsEditingSubSpec(false)
//                           setEditingSubSpecId(null)
//                           setNewSubSpec({
//                             name: "",
//                             type: "TEXT",
//                             isRequired: false,
//                             isActive: true,
//                             hasDimension: false,
//                             suggestions: [],
//                             allowCustom: false,
//                           })
//                           setNewSubSpecSelectedUnits([])
//                           setSubSpecNameError(null)
//                         }}
//                       >
//                         Cancel
//                       </Button>
//                       <Button onClick={handleAddSubSpec} disabled={!newSubSpec.name || !!subSpecNameError}>
//                         {isEditingSubSpec ? "Update Subspecification" : "Add Subspecification"}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {linkedSubSpecs.length > 0 && (
//                 <div className="mt-4">
//                   <Label className="block mb-2">Current Sub Specifications</Label>
//                   <div className="border rounded-md overflow-hidden">
//                     {/* Update the table headers to remove Custom and Dimension columns and add Unit column */}
//                     <table className="w-full">
//                       <thead className="bg-muted">
//                         <tr>
//                           <th className="text-left p-2">Name</th>
//                           <th className="text-left p-2">Type</th>
//                           <th className="text-left p-2">Required</th>
//                           <th className="text-left p-2">Active</th>
//                           <th className="text-left p-2">Unit</th>
//                           <th className="text-right p-2">Actions</th>
//                         </tr>
//                       </thead>
//                       {/* Update the table rows to match the new column structure */}
//                       <tbody className="divide-y">
//                         {linkedSubSpecs.map((subSpec, index) => (
//                           <tr key={index}>
//                             <td className="p-2">{subSpec.name}</td>
//                             <td className="p-2">{formatSpecificationType(subSpec.type)}</td>
//                             <td className="p-2">{subSpec.isRequired ? "Yes" : "No"}</td>
//                             <td className="p-2">{subSpec.isActive ? "Yes" : "No"}</td>
//                             <td className="p-2">
//                               {subSpec.hasDimension ? (
//                                 <div className="text-xs">
//                                   {subSpec.allowedUnits?.join(", ") ||
//                                     subSpec.selectedUnits?.join(", ") ||
//                                     (Array.isArray(subSpec.unit) ? subSpec.unit.join(", ") : subSpec.unit) ||
//                                     "None"}
//                                 </div>
//                               ) : (
//                                 "N/A"
//                               )}
//                             </td>
//                             <td className="p-2 text-right">
//                               <div className="flex justify-end space-x-1">
//                                 <Button
//                                   onClick={() => handleEditSubSpec(subSpec)}
//                                   size="sm"
//                                   variant="ghost"
//                                   className="h-8 w-8 p-0 text-blue-500 hover:text-blue-700"
//                                 >
//                                   <Pencil className="h-4 w-4" />
//                                   <span className="sr-only">Edit</span>
//                                 </Button>
//                                 <Button
//                                   onClick={() => handleRemoveSubSpec(index, subSpec.id)}
//                                   size="sm"
//                                   variant="ghost"
//                                   className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                                 >
//                                   <Trash2 className="h-4 w-4" />
//                                   <span className="sr-only">Delete</span>
//                                 </Button>
//                               </div>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="flex justify-end space-x-2 pt-4">
//               <Button
//                 variant="outline"
//                 onClick={() => onOpenChange(false)}
//                 disabled={isSubmitting || isCheckingName}
//                 className="bg-black text-white"
//               >
//                 Cancel
//               </Button>
//               <Button
//                 onClick={handleUpdateSpecification}
//                 disabled={isSubmitting || isCheckingName || !!nameError}
//                 className="min-w-[120px] bg-black text-white"
//               >
//                 {isSubmitting ? (
//                   <>
//                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                     Updating...
//                   </>
//                 ) : (
//                   "Update Specification"
//                 )}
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
import { Pencil, Trash2, Loader2, Plus, GripVertical } from "lucide-react"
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

// Define all types directly in this file
interface Specification {
  id: string
  name: string
  slug?: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN"
  isRequired: boolean
  isActive: boolean
  serviceId?: string | null
  suggestions: string[]
  createdAt?: string
  updatedAt?: string
  isDeleted?: boolean
  defaultUnit?: string | null
  allowedUnits?: string[]
  priority?: number
  allowCustom?: boolean
  hasDimension?: boolean
  specificationGroupId?: string | null
  hasSubSpecification?: boolean
  parentId?: string | null
  subSpecifications?: string[] | Specification[]
  selectedUnits?: string[]
  specificationGroupName?: string
  units?: any
  specificationGroup?: any | null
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

// Sortable suggestion item component
function SortableSuggestionItem({
  suggestion,
  index,
  onEdit,
  onRemove,
}: {
  suggestion: string
  index: number
  onEdit: () => void
  onRemove: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: `suggestion-${index}`,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1 : 0,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`flex justify-between items-center py-1 px-3 border-b last:border-b-0 hover:bg-gray-50 ${
        isDragging ? "bg-gray-100" : ""
      } cursor-grab active:cursor-grabbing`}
    >
      <div className="flex items-center flex-grow">
        <GripVertical className="h-4 w-4 mr-2 text-gray-400 flex-shrink-0" />
        <span className="truncate">{suggestion}</span>
      </div>
      <div className="flex space-x-2">
        <Button
          onClick={(e) => {
            e.stopPropagation()
            onEdit()
          }}
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0"
        >
          <Pencil className="h-4 w-4" />
          <span className="sr-only">Edit</span>
        </Button>
        <Button
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
        >
          <Trash2 className="h-4 w-4" />
          <span className="sr-only">Delete</span>
        </Button>
      </div>
    </div>
  )
}

// Define the API base URL
const API_BASE_URL = "https://server.networkpcb.com"

// Simple toast function
const toast = (message: string) => {
  alert(message)
}

export default function EditSpecificationDialog({
  isOpen,
  onOpenChange,
  specification,
  specGroups,
  availableUnits,
  onUpdate,
}: EditSpecificationDialogProps) {
  console.log("[EditSpecificationDialog] Rendering with props:", { isOpen, specification, specGroups, availableUnits })

  const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
  const [hasSubSpecs, setHasSubSpecs] = useState(false)
  const [isCheckingName, setIsCheckingName] = useState(false)
  const [nameError, setNameError] = useState<string | null>(null)
  const [linkedSubSpecIds, setLinkedSubSpecIds] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  // For suggestions management
  const [newSuggestion, setNewSuggestion] = useState("")
  const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
  const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")

  // Track original subspecifications to detect which ones were removed
  const [originalSubSpecIds, setOriginalSubSpecIds] = useState<string[]>([])
  const [removedSubSpecIds, setRemovedSubSpecIds] = useState<string[]>([])

  // Add a new state to store the complete details of linked subspecifications
  const [linkedSubSpecs, setLinkedSubSpecs] = useState<Specification[]>([])

  // Add state for adding new subspecification
  const [isAddingSubSpec, setIsAddingSubSpec] = useState(false)
  const [newSubSpec, setNewSubSpec] = useState<Partial<Specification>>({
    name: "",
    type: "TEXT",
    isRequired: false,
    isActive: true,
    hasDimension: false,
    suggestions: [],
    allowCustom: false,
  })
  const [subSpecNameError, setSubSpecNameError] = useState<string | null>(null)

  // Add state for managing subspecification suggestions
  const [newSubSpecSuggestion, setNewSubSpecSuggestion] = useState("")
  const [newSubSpecSelectedUnits, setNewSubSpecSelectedUnits] = useState<string[]>([])

  // Add these new state variables after the existing state declarations
  const [isEditingSubSpec, setIsEditingSubSpec] = useState(false)
  const [editingSubSpecId, setEditingSubSpecId] = useState<string | null>(null)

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

  // ===== UTILITY FUNCTIONS =====

  // Format specification type display
  const formatSpecificationType = (type: string): string => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  // Compare arrays for deep equality
  const areArraysEqual = (arr1: any[], arr2: any[]): boolean => {
    if (arr1.length !== arr2.length) return false

    const sorted1 = [...arr1].sort()
    const sorted2 = [...arr2].sort()

    return JSON.stringify(sorted1) === JSON.stringify(sorted2)
  }

  // Extract subspecification IDs from a specification
  const extractSubSpecIds = (specification: Specification): string[] => {
    if (!specification.subSpecifications || !Array.isArray(specification.subSpecifications)) {
      return []
    }

    return specification.subSpecifications
      .map((subSpec) => (typeof subSpec === "string" ? subSpec : subSpec.id))
      .filter(Boolean) as string[]
  }

  // Extract selected units from a specification
  const extractSelectedUnits = (specification: Specification, availableUnits: string[]): string[] => {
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

    return selectedUnits
  }

  // Handle drag end for suggestions reordering
  const handleDragEnd = (event: DragEndEvent) => {
    if (!editingSpecification) return

    const { active, over } = event

    if (over && active.id !== over.id) {
      setEditingSpecification((prev) => {
        if (!prev) return prev

        const oldIndex = Number.parseInt(active.id.toString().split("-")[1])
        const newIndex = Number.parseInt(over.id.toString().split("-")[1])

        return {
          ...prev,
          suggestions: arrayMove(prev.suggestions, oldIndex, newIndex),
        }
      })
    }
  }

  // ===== SERVICE FUNCTIONS =====

  // Fetch a specification by ID
  const getSpecification = async (id: string): Promise<Specification> => {
    try {
      const response = await fetch(`${API_BASE_URL}/specifications/${id}`)
      if (!response.ok) throw new Error(`Failed to fetch specification: HTTP error ${response.status}`)

      const data = await response.json()
      return data.data || data
    } catch (error) {
      console.error("[EditSpecificationDialog] Error fetching specification:", error)
      throw error
    }
  }

  // Check if a specification name exists (excluding the current specification)
  const checkNameExists = async (name: string, currentId?: string): Promise<boolean> => {
    try {
      if (!name.trim()) return true

      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
      if (!response.ok) throw new Error("Failed to check specification name")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []

      // Check if any specification has the exact same name (case insensitive)
      // Exclude the current specification being edited
      return results.some(
        (spec: Specification) => spec.name.toLowerCase() === name.toLowerCase() && spec.id !== currentId,
      )
    } catch (error) {
      console.error("[EditSpecificationDialog] Error checking name existence:", error)
      throw error
    }
  }

  // Create a new specification
  const createSpecification = async (specData: Partial<Specification>): Promise<Specification> => {
    try {
      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(specData),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
      }

      const responseData = await response.json()
      return responseData.data || responseData
    } catch (error) {
      console.error("[EditSpecificationDialog] Error creating specification:", error)
      throw error
    }
  }

  // Update a specification
  const updateSpecification = async (id: string, updateData: any): Promise<Specification> => {
    try {
      const response = await fetch(`${API_BASE_URL}/specifications/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))

        if (response.status === 404) {
          throw new Error(`Specification with ID ${id} not found. It may have been deleted.`)
        }

        throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
      }

      const responseData = await response.json()
      return responseData.data || responseData
    } catch (error) {
      console.error("[EditSpecificationDialog] Error updating specification:", error)
      throw error
    }
  }

  // Validate subspecification IDs and fetch their details
  const validateAndFetchSubSpecs = async (specId: string, subSpecIds: string[]): Promise<Specification[]> => {
    // Filter out any empty strings or undefined values
    const validIds = subSpecIds.filter((id) => id && id.trim() !== "")

    if (validIds.length === 0) {
      return []
    }

    try {
      // Fetch details for each subspecification
      const validatedSpecs: Specification[] = []

      for (const id of validIds) {
        try {
          const spec = await getSpecification(id)
          validatedSpecs.push(spec)
        } catch (error) {
          console.warn(`[EditSpecificationDialog] Skipping invalid subspecification ID: ${id}`)
        }
      }

      return validatedSpecs
    } catch (error) {
      console.error("[EditSpecificationDialog] Error validating subspecification IDs:", error)
      throw error
    }
  }

  // Update subspecifications using the correct format based on the server code
  const updateSubSpecifications = async (specId: string, subSpecIds: string[]): Promise<boolean> => {
    try {
      // First, validate and fetch details for the subspecifications
      const validatedSpecs = await validateAndFetchSubSpecs(specId, subSpecIds)
      console.log(
        "[EditSpecificationDialog] Validated subspecifications:",
        validatedSpecs.map((spec) => spec.name),
      )

      // If we're clearing all subspecifications
      if (validatedSpecs.length === 0) {
        console.log("[EditSpecificationDialog] Clearing all subspecifications")

        // Update the main specification to mark it as not having subspecifications
        const clearResponse = await fetch(`${API_BASE_URL}/specifications/${specId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            hasSubSpecification: false,
            subSpecifications: [],
          }),
        })

        if (!clearResponse.ok) {
          const errorText = await clearResponse.text()
          console.error("[EditSpecificationDialog] Failed to clear subspecifications:", errorText)
          throw new Error(`Failed to clear subspecifications: ${clearResponse.status} ${errorText}`)
        }

        return true
      }

      // Based on the server code and error message, we need to include name and other required properties
      // The server is trying to generate a slug from the name, so name is required
      const payload = {
        subSpecifications: validatedSpecs.map((spec) => ({
          id: spec.id,
          name: spec.name,
          type: spec.type,
          isRequired: spec.isRequired,
          isActive: spec.isActive,
          defaultUnit: spec.defaultUnit,
          allowedUnits: spec.allowedUnits || [],
        })),
      }

      console.log("[EditSpecificationDialog] Updating subspecifications with payload:", JSON.stringify(payload))

      const response = await fetch(`${API_BASE_URL}/specifications/${specId}/subspecs`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      // For detailed logging, capture the full response
      let responseText = ""
      try {
        responseText = await response.text()
        console.log(`[EditSpecificationDialog] Subspecification update response (${response.status}):`, responseText)
      } catch (error) {
        console.error("[EditSpecificationDialog] Error reading response text:", error)
      }

      if (!response.ok) {
        throw new Error(
          `Failed to update subspecifications: HTTP error! Status: ${response.status}, Body: ${responseText.substring(0, 200)}${responseText.length > 200 ? "..." : ""}`,
        )
      }

      return true
    } catch (error) {
      console.error("[EditSpecificationDialog] Error updating subspecifications:", error)
      throw error
    }
  }

  // ===== COMPONENT FUNCTIONS =====

  // Initialize editingSpecification when specification changes
  useEffect(() => {
    console.log("[EditSpecificationDialog] Specification changed:", specification)

    if (specification) {
      // Extract selected units
      const selectedUnits = extractSelectedUnits(specification, availableUnits)
      console.log("[EditSpecificationDialog] Setting selected units:", selectedUnits)

      // Check if the specification has subspecifications
      const subSpecIds = extractSubSpecIds(specification)
      const hasSubSpecifications = specification.hasSubSpecification || subSpecIds.length > 0

      setHasSubSpecs(hasSubSpecifications)

      // Set the editing specification with properly parsed units and all fields from the JSON
      setEditingSpecification({
        ...specification,
        selectedUnits: selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
        specificationGroupId: specification.specificationGroupId || undefined,
        slug: specification.slug || "",
        serviceId: specification.serviceId,
        createdAt: specification.createdAt,
        updatedAt: specification.updatedAt,
        isDeleted: specification.isDeleted || false,
        defaultUnit: specification.defaultUnit,
        allowedUnits: specification.allowedUnits || [],
        priority: specification.priority || 0,
        allowCustom: specification.allowCustom || false,
        parentId: specification.parentId,
        specificationGroup: specification.specificationGroup,
      })

      // Initialize linked subspec IDs
      setLinkedSubSpecIds(subSpecIds)

      // Store original subspec IDs to track removals
      setOriginalSubSpecIds(subSpecIds)

      // Reset removed subspecs when opening a new specification
      setRemovedSubSpecIds([])

      // Fetch and store complete details of linked subspecifications
      const fetchLinkedSubSpecs = async () => {
        const linkedSpecs: Specification[] = []

        // First, try to get complete objects from the specification.subSpecifications array
        if (specification.subSpecifications && Array.isArray(specification.subSpecifications)) {
          for (const subSpec of specification.subSpecifications) {
            if (typeof subSpec !== "string" && subSpec.id) {
              linkedSpecs.push(subSpec)
            } else if (typeof subSpec === "string") {
              // If it's just an ID, fetch the details
              try {
                const details = await getSpecification(subSpec)
                linkedSpecs.push(details)
              } catch (error) {
                console.error(`[EditSpecificationDialog] Error fetching details for subspec ${subSpec}:`, error)
              }
            }
          }
        }

        setLinkedSubSpecs(linkedSpecs)
      }

      fetchLinkedSubSpecs()
    }
  }, [specification, availableUnits])

  // Handle removing a sub specification
  const handleRemoveSubSpec = (index: number, subSpecId?: string) => {
    // Get the name that's being removed
    const removedName = linkedSubSpecs[index]?.name || "this subspecification"
    console.log("[EditSpecificationDialog] Removing sub specification:", removedName, "with ID:", subSpecId)

    // Confirm with user before removing
    const confirmRemove = window.confirm(
      `Are you sure you want to unlink "${removedName}"? It will still exist as an independent specification.`,
    )

    if (!confirmRemove) {
      console.log("[EditSpecificationDialog] User canceled sub specification removal")
      return
    }

    // Also remove from linkedSubSpecs
    setLinkedSubSpecs((prev) => prev.filter((_, i) => i !== index))

    // If we have the ID, track it as removed and remove from linkedSubSpecIds
    if (subSpecId) {
      console.log("[EditSpecificationDialog] Removing subspec with ID:", subSpecId)

      // Add to removedSubSpecIds if it was in the original list
      if (originalSubSpecIds.includes(subSpecId)) {
        setRemovedSubSpecIds((prev) => [...prev, subSpecId!])
        console.log("[EditSpecificationDialog] Added to removedSubSpecIds:", subSpecId)
      }

      // Remove from linkedSubSpecIds
      setLinkedSubSpecIds((prev) => {
        const updated = prev.filter((id) => id !== subSpecId)
        console.log("[EditSpecificationDialog] Updated linkedSubSpecIds:", updated)

        // If this was the last linked subspecification, automatically uncheck "Has Sub-specifications"
        if (updated.length === 0) {
          console.log("[EditSpecificationDialog] Last linked subspecification removed, unchecking hasSubSpecs")
          setHasSubSpecs(false)
        }

        return updated
      })
    }
  }

  // Check if a name already exists
  const handleCheckNameExists = async (name: string) => {
    console.log("[EditSpecificationDialog] Checking if name exists:", name)
    try {
      setIsCheckingName(true)
      setNameError(null)

      if (!name.trim()) {
        setNameError("Specification name cannot be empty")
        return
      }

      const nameExists = await checkNameExists(name, editingSpecification?.id)

      if (nameExists) {
        console.log("[EditSpecificationDialog] Name already exists:", name)
        setNameError(`A specification with the name "${name}" already exists.`)
      } else {
        console.log("[EditSpecificationDialog] Name is available:", name)
      }
    } catch (error) {
      console.error("[EditSpecificationDialog] Error checking specification name:", error)
      setNameError("Unable to verify name availability. Please try again.")
    } finally {
      setIsCheckingName(false)
    }
  }

  // Check if a subspecification name already exists
  const handleCheckSubSpecNameExists = async (name: string) => {
    console.log("[EditSpecificationDialog] Checking if subspecification name exists:", name)
    try {
      setSubSpecNameError(null)

      if (!name.trim()) {
        setSubSpecNameError("Subspecification name cannot be empty")
        return
      }

      const nameExists = await checkNameExists(name)

      if (nameExists) {
        console.log("[EditSpecificationDialog] Subspecification name already exists:", name)
        setSubSpecNameError(`A specification with the name "${name}" already exists.`)
      } else {
        console.log("[EditSpecificationDialog] Subspecification name is available:", name)
      }
    } catch (error) {
      console.error("[EditSpecificationDialog] Error checking subspecification name:", error)
      setSubSpecNameError("Unable to verify name availability. Please try again.")
    }
  }

  // Handle adding a suggestion
  const handleAddSuggestion = () => {
    if (!editingSpecification) return

    if (newSuggestion.trim() !== "") {
      setEditingSpecification({
        ...editingSpecification,
        suggestions: [...new Set([...editingSpecification.suggestions, newSuggestion.trim()])],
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
    if (!editingSpecification) return

    if (editingSuggestionIndex !== null && editingSuggestionValue.trim() !== "") {
      setEditingSpecification({
        ...editingSpecification,
        suggestions: editingSpecification.suggestions.map((suggestion, i) =>
          i === editingSuggestionIndex ? editingSuggestionValue.trim() : suggestion,
        ),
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

    const currentUnits = editingSpecification.selectedUnits || []
    let updatedUnits: string[]

    if (currentUnits.includes(unit)) {
      updatedUnits = currentUnits.filter((u) => u !== unit)
    } else {
      updatedUnits = [...currentUnits, unit]
    }

    // If all units are deselected, automatically uncheck "Has Dimension"
    if (updatedUnits.length === 0) {
      setEditingSpecification({
        ...editingSpecification,
        selectedUnits: [],
        unit: null,
        hasDimension: false,
      })
    } else {
      setEditingSpecification({
        ...editingSpecification,
        selectedUnits: updatedUnits,
        unit: updatedUnits.length > 0 ? updatedUnits : null,
      })
    }
  }

  // Add this function to handle editing a subspecification
  const handleEditSubSpec = (subSpec: Specification) => {
    setNewSubSpec({
      id: subSpec.id,
      name: subSpec.name,
      type: subSpec.type,
      isRequired: subSpec.isRequired,
      isActive: subSpec.isActive,
      hasDimension: subSpec.hasDimension || false,
      suggestions: subSpec.suggestions || [],
      allowCustom: subSpec.allowCustom || false,
      priority: subSpec.priority || 0,
    })

    // Set selected units if the subspecification has dimensions
    if (subSpec.hasDimension) {
      const selectedUnits = extractSelectedUnits(subSpec, availableUnits)
      setNewSubSpecSelectedUnits(selectedUnits)
    } else {
      setNewSubSpecSelectedUnits([])
    }

    setEditingSubSpecId(subSpec.id)
    setIsEditingSubSpec(true)
    setIsAddingSubSpec(true)
    setSubSpecNameError(null)
  }

  // Update the handleAddSubSpec function to handle both adding and editing
  const handleAddSubSpec = async () => {
    if (!newSubSpec.name || !newSubSpec.name.trim()) {
      setSubSpecNameError("Subspecification name cannot be empty")
      return
    }

    if (subSpecNameError) {
      return
    }

    try {
      // Set default unit if has dimension and units are selected
      const defaultUnit =
        newSubSpec.hasDimension && newSubSpecSelectedUnits.length > 0 ? newSubSpecSelectedUnits[0] : null

      if (isEditingSubSpec && editingSubSpecId) {
        // We're editing an existing subspecification
        const updateData = {
          name: newSubSpec.name,
          type: newSubSpec.type,
          isRequired: newSubSpec.isRequired,
          isActive: newSubSpec.isActive,
          allowCustom: newSubSpec.allowCustom || false,
          suggestions: newSubSpec.suggestions || [],
          hasDimension: newSubSpec.hasDimension,
          allowedUnits: newSubSpec.hasDimension ? newSubSpecSelectedUnits : [],
          defaultUnit: defaultUnit,
          priority: newSubSpec.priority || 0,
        }

        // Update the subspecification
        const updatedSubSpec = await updateSpecification(editingSubSpecId, updateData)
        console.log("[EditSpecificationDialog] Updated subspecification:", updatedSubSpec)

        // Update the subspecification in the linkedSubSpecs array
        setLinkedSubSpecs((prev) => prev.map((spec) => (spec.id === editingSubSpecId ? updatedSubSpec : spec)))

        toast("Subspecification updated successfully")
      } else {
        // We're adding a new subspecification
        // Create the new subspecification with all required fields
        const createdSubSpec = await createSpecification({
          ...newSubSpec,
          suggestions: newSubSpec.suggestions || [],
          allowCustom: newSubSpec.allowCustom || false,
          priority: newSubSpec.priority || 0,
          defaultUnit: defaultUnit,
          allowedUnits: newSubSpec.hasDimension ? newSubSpecSelectedUnits : [],
          parentId: editingSpecification?.id, // Set the parent ID to link it
          hasSubSpecification: false, // New subspecs don't have their own subspecs initially
          serviceId: editingSpecification?.serviceId, // Inherit service ID from parent
          specificationGroupId: editingSpecification?.specificationGroupId, // Inherit group from parent
        })

        console.log("[EditSpecificationDialog] Created new subspecification:", createdSubSpec)

        // Add the new subspecification to the list
        setLinkedSubSpecs((prev) => [...prev, createdSubSpec])
        setLinkedSubSpecIds((prev) => [...prev, createdSubSpec.id])

        // Enable hasSubSpecs if it wasn't already
        if (!hasSubSpecs) {
          setHasSubSpecs(true)
        }

        toast("Subspecification added successfully")
      }

      // Reset the form
      setNewSubSpec({
        name: "",
        type: "TEXT",
        isRequired: false,
        isActive: true,
        hasDimension: false,
        suggestions: [],
        allowCustom: false,
      })
      setNewSubSpecSelectedUnits([])
      setIsAddingSubSpec(false)
      setIsEditingSubSpec(false)
      setEditingSubSpecId(null)
      setSubSpecNameError(null)
    } catch (error) {
      console.error("[EditSpecificationDialog] Error handling subspecification:", error)
      toast(
        `Failed to ${isEditingSubSpec ? "update" : "add"} subspecification: ${error instanceof Error ? error.message : "Unknown error"}`,
      )
    }
  }

  // Toggle unit selection for subspecification
  const toggleSubSpecUnitSelection = (unit: string) => {
    const currentUnits = [...newSubSpecSelectedUnits]
    let updatedUnits: string[]

    if (currentUnits.includes(unit)) {
      updatedUnits = currentUnits.filter((u) => u !== unit)
    } else {
      updatedUnits = [...currentUnits, unit]
    }

    // If all units are deselected, automatically uncheck "Has Dimension"
    if (updatedUnits.length === 0) {
      setNewSubSpec({
        ...newSubSpec,
        hasDimension: false,
      })
      setNewSubSpecSelectedUnits([])
    } else {
      setNewSubSpecSelectedUnits(updatedUnits)
    }
  }

  // Update the handleUpdateSpecification function to properly handle subspecification removal
  const handleUpdateSpecification = async () => {
    console.log("[EditSpecificationDialog] Updating specification")
    if (!editingSpecification) return

    try {
      setIsSubmitting(true)

      // Check if name is empty
      if (!editingSpecification.name.trim()) {
        toast("Specification name cannot be empty")
        setIsSubmitting(false)
        return
      }

      // Check if name already exists (excluding current specification)
      const nameExists = await checkNameExists(editingSpecification.name, editingSpecification.id)
      if (nameExists) {
        toast(`A specification with the name "${editingSpecification.name}" already exists.`)
        setIsSubmitting(false)
        return
      }

      // First, verify that the specification still exists
      try {
        const currentSpec = await getSpecification(editingSpecification.id)
        console.log("[EditSpecificationDialog] Current specification from server:", currentSpec)

        // Create an object with ONLY the fields that have changed
        const updateData: any = {}

        // Compare and add only changed fields
        if (currentSpec.name !== editingSpecification.name.trim()) {
          updateData.name = editingSpecification.name.trim()
        }

        if (currentSpec.type !== editingSpecification.type) {
          updateData.type = editingSpecification.type
        }

        // Only add isRequired if it has actually changed
        if (currentSpec.isRequired !== editingSpecification.isRequired) {
          updateData.isRequired = editingSpecification.isRequired
        }

        // Only add isActive if it has actually changed
        if (currentSpec.isActive !== editingSpecification.isActive) {
          updateData.isActive = editingSpecification.isActive
        }

        // Check suggestions array (using deep comparison)
        const currentSuggestions = JSON.stringify(currentSpec.suggestions || [])
        const newSuggestions = JSON.stringify(editingSpecification.suggestions || [])
        if (currentSuggestions !== newSuggestions) {
          updateData.suggestions = editingSpecification.suggestions
        }

        // Only add allowCustom if it has actually changed
        if (currentSpec.allowCustom !== editingSpecification.allowCustom) {
          updateData.allowCustom = editingSpecification.allowCustom
        }

        if (currentSpec.slug !== editingSpecification.slug) {
          updateData.slug = editingSpecification.slug
        }

        if (currentSpec.serviceId !== editingSpecification.serviceId) {
          updateData.serviceId = editingSpecification.serviceId
        }

        if (currentSpec.defaultUnit !== editingSpecification.defaultUnit) {
          updateData.defaultUnit = editingSpecification.defaultUnit
        }

        // Only add priority if it has actually changed
        if ((currentSpec.priority || 0) !== (editingSpecification.priority || 0)) {
          updateData.priority = editingSpecification.priority || 0
        }

        // Only add hasDimension if it has actually changed
        if (currentSpec.hasDimension !== editingSpecification.hasDimension) {
          updateData.hasDimension = editingSpecification.hasDimension
        }

        // Only add hasSubSpecification if it has actually changed
        if (currentSpec.hasSubSpecification !== hasSubSpecs) {
          updateData.hasSubSpecification = hasSubSpecs
        }

        // Handle units if dimension is enabled
        if (editingSpecification.hasDimension) {
          // Sort arrays for consistent comparison
          const sortedCurrentUnits = [...(currentSpec.allowedUnits || [])].sort()
          const sortedNewUnits = [...(editingSpecification.selectedUnits || [])].sort()

          // Compare sorted arrays as strings for deep equality
          if (!areArraysEqual(sortedCurrentUnits, sortedNewUnits)) {
            updateData.allowedUnits = editingSpecification.selectedUnits || []

            // Update default unit if units changed
            const newDefaultUnit =
              (editingSpecification.selectedUnits || []).length > 0
                ? (editingSpecification.selectedUnits || [])[0]
                : null

            if (currentSpec.defaultUnit !== newDefaultUnit) {
              updateData.defaultUnit = newDefaultUnit
            }
          }
        } else if (currentSpec.hasDimension && !editingSpecification.hasDimension) {
          // If dimension was turned off, clear the units
          updateData.allowedUnits = []
          updateData.defaultUnit = null
        }

        // Check specificationGroupId field - handle null/undefined cases
        const currentGroupId = currentSpec.specificationGroupId || null
        const newGroupId = editingSpecification.specificationGroupId || null

        if (currentGroupId !== newGroupId) {
          updateData.specificationGroupId = newGroupId
        }

        // Handle subspecification changes
        // Extract current subspecification IDs from the server response
        const currentSubSpecIds = extractSubSpecIds(currentSpec)

        // Determine the new subspecification IDs based on hasSubSpecs flag
        const newSubSpecIds = hasSubSpecs && Array.isArray(linkedSubSpecIds) ? linkedSubSpecIds : []

        console.log("[EditSpecificationDialog] Current subspec IDs:", currentSubSpecIds)
        console.log("[EditSpecificationDialog] New subspec IDs:", newSubSpecIds)
        console.log("[EditSpecificationDialog] Has subspecs flag:", hasSubSpecs)
        console.log("[EditSpecificationDialog] Removed subspec IDs:", removedSubSpecIds)

        // Always update subspecifications when:
        // 1. hasSubSpecs is toggled off (to clear all subspecs)
        // 2. Any subspecs have been removed or added
        // 3. The subspecs array has changed in any way
        const subsHaveChanged =
          !hasSubSpecs || removedSubSpecIds.length > 0 || !areArraysEqual(currentSubSpecIds, newSubSpecIds)

        // Add debug logging to see what fields are being added to updateData
        console.log("[EditSpecificationDialog] Fields that have changed:", Object.keys(updateData))
        console.log("[EditSpecificationDialog] SENDING UPDATED DATA:", JSON.stringify(updateData, null, 2))

        // Only proceed with the update if there are changes to send
        let mainUpdateSuccess = false
        if (Object.keys(updateData).length > 0) {
          // We have changes to send
          console.log("[EditSpecificationDialog] Changes detected, sending update request")
          console.log("[EditSpecificationDialog] SENDING UPDATED DATA:", JSON.stringify(updateData, null, 2))

          // Send the update request with only changed fields
          try {
            const updatedSpec = await updateSpecification(editingSpecification.id, updateData)
            console.log("[EditSpecificationDialog] Update response from server:", updatedSpec)
            mainUpdateSuccess = true
          } catch (error) {
            console.error("[EditSpecificationDialog] Error updating specification:", error)
            throw error
          }
        } else {
          console.log("[EditSpecificationDialog] No changes detected in main specification data")
          mainUpdateSuccess = true // No changes is still a success
        }

        // Now handle subspecification updates separately if needed
        let subSpecUpdateSuccess = true
        if (subsHaveChanged) {
          try {
            console.log("[EditSpecificationDialog] Subspecifications have changed, updating them separately")

            // Just send the array of IDs directly
            const subSpecIds = hasSubSpecs ? linkedSubSpecIds : []

            console.log("[EditSpecificationDialog] Sending subspecification IDs:", subSpecIds)

            // Use the updated subspecification update method
            subSpecUpdateSuccess = await updateSubSpecifications(editingSpecification.id, subSpecIds)
          } catch (error) {
            console.error("[EditSpecificationDialog] Error updating subspecifications:", error)
            subSpecUpdateSuccess = false

            // Show a more detailed error message
            toast(`Failed to update subspecifications: ${error instanceof Error ? error.message : "Unknown error"}`)
          }
        }

        if (mainUpdateSuccess && subSpecUpdateSuccess) {
          toast("Specification updated successfully.")
        } else if (mainUpdateSuccess) {
          toast("Specification updated but subspecifications update failed.")
        } else if (subSpecUpdateSuccess) {
          toast("Subspecifications updated but main specification update failed.")
        } else {
          toast("Failed to update specification and subspecifications.")
        }

        onOpenChange(false)
        onUpdate() // Refresh the list
      } catch (error) {
        console.error("[EditSpecificationDialog] Error fetching current specification:", error)

        // Handle 404 Not Found error specifically
        if (error instanceof Error && error.message.includes("404")) {
          toast("This specification no longer exists. It may have been deleted.")
          onOpenChange(false)
          onUpdate() // Refresh the list
          return
        }

        throw error
      }
    } catch (error) {
      console.error("[EditSpecificationDialog] Error updating specification:", error)
      toast(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Specification</DialogTitle>
        </DialogHeader>

        {editingSpecification && (
          <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
            {/* Specification Details */}
            <div className="space-y-4">
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="edit-name" className="text-right pt-2">
                  Name
                </Label>
                <div className="col-span-3">
                  <Input
                    id="edit-name"
                    value={editingSpecification.name}
                    onChange={(e) => {
                      setEditingSpecification({ ...editingSpecification, name: e.target.value })
                      // Clear name error when user types
                      if (nameError) setNameError(null)
                    }}
                    onBlur={() => handleCheckNameExists(editingSpecification.name)}
                    className={nameError ? "border-red-500" : ""}
                    placeholder="Enter specification name"
                  />
                  {nameError && <p className="text-red-500 text-sm mt-1">{nameError}</p>}
                  {isCheckingName && <p className="text-gray-500 text-sm mt-1">Checking name availability...</p>}
                </div>
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-type" className="text-right">
                  Type
                </Label>
                <Select
                  value={editingSpecification.type}
                  onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
                    setEditingSpecification({ ...editingSpecification, type: value })
                  }}
                >
                  <SelectTrigger id="edit-type" className="col-span-3">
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
                <>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="suggestions" className="text-right">
                      Suggestions
                    </Label>
                    <div className="col-span-3 flex space-x-2">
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
                    <div className="grid grid-cols-4 items-start gap-4">
                      <div className="text-right">
                        <Label>Current Suggestions</Label>
                      </div>
                      <div className="col-span-3 border rounded-md overflow-y-auto">
                        {editingSpecification.suggestions.length === 1 ? (
                          <div className="flex justify-between items-center px-3 h-10">
                            <span className="truncate flex-grow">{editingSpecification.suggestions[0]}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setEditingSpecification({
                                  ...editingSpecification,
                                  suggestions: [],
                                })
                              }}
                              className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Delete</span>
                            </Button>
                          </div>
                        ) : (
                          <div className="max-h-[150px] py-1 px-2">
                            {editingSuggestionIndex !== null ? (
                              <div className="flex items-center w-full p-2">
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
                              <DndContext
                                sensors={sensors}
                                collisionDetection={closestCenter}
                                onDragEnd={handleDragEnd}
                              >
                                <SortableContext
                                  items={editingSpecification.suggestions.map((_, index) => `suggestion-${index}`)}
                                  strategy={verticalListSortingStrategy}
                                >
                                  {editingSpecification.suggestions.map((suggestion, index) => (
                                    <SortableSuggestionItem
                                      key={`suggestion-${index}`}
                                      suggestion={suggestion}
                                      index={index}
                                      onEdit={() => handleEditSuggestion(index, suggestion)}
                                      onRemove={() => {
                                        setEditingSpecification({
                                          ...editingSpecification,
                                          suggestions: editingSpecification.suggestions.filter((_, i) => i !== index),
                                        })
                                      }}
                                    />
                                  ))}
                                </SortableContext>
                              </DndContext>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="edit-allow-custom" className="text-right">
                      Allow Custom Input
                    </Label>
                    <div className="col-span-3 flex items-center gap-2">
                      <Checkbox
                        id="edit-allow-custom"
                        checked={editingSpecification.allowCustom || false}
                        onCheckedChange={(checked) => {
                          setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
                        }}
                      />
                      <span className="text-sm text-muted-foreground">
                        Allow users to enter custom values not in the suggestions list
                      </span>
                    </div>
                  </div>
                </>
              )}

              {editingSpecification.type !== "DROPDOWN" && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-allow-custom" className="text-right">
                    Allow Custom Input
                  </Label>
                  <div className="col-span-3 flex items-center gap-2">
                    <Checkbox
                      id="edit-allow-custom"
                      checked={editingSpecification.allowCustom || false}
                      onCheckedChange={(checked) => {
                        setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
                      }}
                    />
                    <span className="text-sm text-muted-foreground">Allow users to enter custom values</span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-group" className="text-right">
                  Specification service
                </Label>
                <Select
                  value={editingSpecification.specificationGroupId || ""}
                  onValueChange={(value) => {
                    setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
                  }}
                >
                  <SelectTrigger id="edit-group" className="col-span-3">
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

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-priority" className="text-right">
                  Priority
                </Label>
                <Input
                  id="edit-priority"
                  type="number"
                  value={editingSpecification.priority || 0}
                  onChange={(e) => {
                    setEditingSpecification({
                      ...editingSpecification,
                      priority: Number.parseInt(e.target.value) || 0,
                    })
                  }}
                  className="col-span-3"
                  min="0"
                />
              </div>

              {editingSpecification.parentId && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-parent" className="text-right">
                    Parent Specification
                  </Label>
                  <div className="col-span-3">
                    <Input
                      id="edit-parent"
                      value={editingSpecification.parentId}
                      disabled={true}
                      className="col-span-3 bg-gray-100"
                    />
                    <p className="text-xs text-gray-500 mt-1">This is a subspecification of another specification</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="isRequired" className="text-right">
                  Required
                </Label>
                <Checkbox
                  id="isRequired"
                  checked={editingSpecification.isRequired}
                  onCheckedChange={(checked) => {
                    setEditingSpecification({
                      ...editingSpecification,
                      isRequired: checked as boolean,
                    })
                  }}
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="isActive" className="text-right">
                  Active
                </Label>
                <Checkbox
                  id="isActive"
                  checked={editingSpecification.isActive}
                  onCheckedChange={(checked) => {
                    setEditingSpecification({
                      ...editingSpecification,
                      isActive: checked as boolean,
                    })
                  }}
                />
              </div>
            </div>

            {/* Dimension Settings */}
            <div className="space-y-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-has-dimension" className="text-right">
                  Has Dimension
                </Label>
                <Checkbox
                  id="edit-has-dimension"
                  checked={editingSpecification.hasDimension || false}
                  onCheckedChange={(checked) => {
                    setEditingSpecification({
                      ...editingSpecification,
                      hasDimension: checked as boolean,
                      unit: checked ? editingSpecification.unit : null,
                    })
                  }}
                />
              </div>

              {editingSpecification.hasDimension && (
                <div className="grid grid-cols-4 items-start gap-4">
                  <Label className="text-right pt-2">Units</Label>
                  <div className="col-span-3">
                    <div className="border rounded-md p-3">
                      <div className="space-y-2">
                        {availableUnits.map((unit) => (
                          <div key={unit} className="flex items-center space-x-2">
                            <Checkbox
                              id={`unit-${unit}`}
                              checked={(editingSpecification.selectedUnits || []).includes(unit)}
                              onCheckedChange={() => toggleUnitSelection(unit)}
                            />
                            <Label htmlFor={`unit-${unit}`}>{unit}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Selected units: {(editingSpecification.selectedUnits || []).join(", ") || "None"}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sub Specifications Section */}
            <div className="space-y-4 border-t pt-4">
              {/* Change the subspecification section header to remove the count text */}
              <div className="flex items-center justify-between">
                <Label className="text-lg font-medium">Sub Specifications</Label>
                <div className="flex items-center gap-2">
                  <Button onClick={() => setIsAddingSubSpec(true)} size="sm" className="flex items-center gap-1">
                    <Plus className="h-4 w-4" />
                    Add Subspecification
                  </Button>
                </div>
              </div>

              {/* Add Subspecification Form */}
              {isAddingSubSpec && (
                <div className="border rounded-md p-4 bg-gray-50">
                  <h3 className="text-md font-medium mb-3">
                    {isEditingSubSpec ? "Edit Subspecification" : "Add New Subspecification"}
                  </h3>
                  <div className="space-y-3">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="subspec-name" className="text-right">
                        Name
                      </Label>
                      <div className="col-span-3">
                        <Input
                          id="subspec-name"
                          value={newSubSpec.name || ""}
                          onChange={(e) => {
                            setNewSubSpec({ ...newSubSpec, name: e.target.value })
                            if (subSpecNameError) setSubSpecNameError(null)
                          }}
                          onBlur={() => handleCheckSubSpecNameExists(newSubSpec.name || "")}
                          className={subSpecNameError ? "border-red-500" : ""}
                          placeholder="Enter subspecification name"
                        />
                        {subSpecNameError && <p className="text-red-500 text-sm mt-1">{subSpecNameError}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="subspec-type" className="text-right">
                        Type
                      </Label>
                      <Select
                        value={newSubSpec.type || "TEXT"}
                        onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
                          setNewSubSpec({ ...newSubSpec, type: value })
                        }}
                      >
                        <SelectTrigger id="subspec-type" className="col-span-3">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="TEXT">Text</SelectItem>
                          <SelectItem value="CHECKBOX">Checkbox</SelectItem>
                          <SelectItem value="DROPDOWN">Dropdown</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="subspec-has-dimension" className="text-right">
                        Has Dimension
                      </Label>
                      <Checkbox
                        id="subspec-has-dimension"
                        checked={newSubSpec.hasDimension || false}
                        onCheckedChange={(checked) => {
                          setNewSubSpec({ ...newSubSpec, hasDimension: checked as boolean })
                          if (!checked) {
                            setNewSubSpecSelectedUnits([])
                          }
                        }}
                      />
                    </div>

                    {newSubSpec.hasDimension && (
                      <div className="grid grid-cols-4 items-start gap-4">
                        <Label className="text-right pt-2">Units</Label>
                        <div className="col-span-3">
                          <div className="border rounded-md p-3">
                            <div className="space-y-2">
                              {availableUnits.map((unit) => (
                                <div key={unit} className="flex items-center space-x-2">
                                  <Checkbox
                                    id={`subspec-unit-${unit}`}
                                    checked={newSubSpecSelectedUnits.includes(unit)}
                                    onCheckedChange={() => toggleSubSpecUnitSelection(unit)}
                                  />
                                  <Label htmlFor={`subspec-unit-${unit}`}>{unit}</Label>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="mt-2 text-sm text-muted-foreground">
                            Selected units: {newSubSpecSelectedUnits.join(", ") || "None"}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="subspec-allow-custom" className="text-right">
                        Allow Custom
                      </Label>
                      <Checkbox
                        id="subspec-allow-custom"
                        checked={newSubSpec.allowCustom || false}
                        onCheckedChange={(checked) => {
                          setNewSubSpec({ ...newSubSpec, allowCustom: checked as boolean })
                        }}
                      />
                    </div>

                    {newSubSpec.type === "DROPDOWN" && (
                      <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="subspec-suggestions" className="text-right pt-2">
                          Suggestions
                        </Label>
                        <div className="col-span-3">
                          <div className="flex space-x-2 mb-2">
                            <Input
                              id="subspec-suggestions"
                              value={newSubSpecSuggestion || ""}
                              onChange={(e) => setNewSubSpecSuggestion(e.target.value)}
                              placeholder="Enter suggestion"
                            />
                            <Button
                              onClick={() => {
                                if (newSubSpecSuggestion?.trim()) {
                                  setNewSubSpec({
                                    ...newSubSpec,
                                    suggestions: [...(newSubSpec.suggestions || []), newSubSpecSuggestion.trim()],
                                  })
                                  setNewSubSpecSuggestion("")
                                }
                              }}
                              type="button"
                            >
                              Add
                            </Button>
                          </div>
                          {(newSubSpec.suggestions || []).length > 0 && (
                            <div className="border rounded-md p-2 max-h-[100px] overflow-y-auto">
                              <ul className="space-y-1">
                                {(newSubSpec.suggestions || []).map((suggestion, idx) => (
                                  <li key={idx} className="flex justify-between items-center text-sm">
                                    <span>{suggestion}</span>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      className="h-6 w-6 p-0"
                                      onClick={() => {
                                        setNewSubSpec({
                                          ...newSubSpec,
                                          suggestions: (newSubSpec.suggestions || []).filter((_, i) => i !== idx),
                                        })
                                      }}
                                    >
                                      <Trash2 className="h-3 w-3" />
                                    </Button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="subspec-required" className="text-right">
                        Required
                      </Label>
                      <Checkbox
                        id="subspec-required"
                        checked={newSubSpec.isRequired || false}
                        onCheckedChange={(checked) => {
                          setNewSubSpec({ ...newSubSpec, isRequired: checked as boolean })
                        }}
                      />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="subspec-active" className="text-right">
                        Active
                      </Label>
                      <Checkbox
                        id="subspec-active"
                        checked={newSubSpec.isActive !== false}
                        onCheckedChange={(checked) => {
                          setNewSubSpec({ ...newSubSpec, isActive: checked as boolean })
                        }}
                      />
                    </div>

                    <div className="flex justify-end space-x-2 mt-4">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setIsAddingSubSpec(false)
                          setIsEditingSubSpec(false)
                          setEditingSubSpecId(null)
                          setNewSubSpec({
                            name: "",
                            type: "TEXT",
                            isRequired: false,
                            isActive: true,
                            hasDimension: false,
                            suggestions: [],
                            allowCustom: false,
                          })
                          setNewSubSpecSelectedUnits([])
                          setSubSpecNameError(null)
                        }}
                      >
                        Cancel
                      </Button>
                      <Button onClick={handleAddSubSpec} disabled={!newSubSpec.name || !!subSpecNameError}>
                        {isEditingSubSpec ? "Update Subspecification" : "Add Subspecification"}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {linkedSubSpecs.length > 0 && (
                <div className="mt-4">
                  <Label className="block mb-2">Current Sub Specifications</Label>
                  <div className="border rounded-md overflow-hidden">
                    {/* Update the table headers to remove Custom and Dimension columns and add Unit column */}
                    <table className="w-full">
                      <thead className="bg-muted">
                        <tr>
                          <th className="text-left p-2">Name</th>
                          <th className="text-left p-2">Type</th>
                          <th className="text-left p-2">Required</th>
                          <th className="text-left p-2">Active</th>
                          <th className="text-left p-2">Unit</th>
                          <th className="text-right p-2">Actions</th>
                        </tr>
                      </thead>
                      {/* Update the table rows to match the new column structure */}
                      <tbody className="divide-y">
                        {linkedSubSpecs.map((subSpec, index) => (
                          <tr key={index}>
                            <td className="p-2">{subSpec.name}</td>
                            <td className="p-2">{formatSpecificationType(subSpec.type)}</td>
                            <td className="p-2">{subSpec.isRequired ? "Yes" : "No"}</td>
                            <td className="p-2">{subSpec.isActive ? "Yes" : "No"}</td>
                            <td className="p-2">
                              {subSpec.hasDimension ? (
                                <div className="text-xs">
                                  {subSpec.allowedUnits?.join(", ") ||
                                    subSpec.selectedUnits?.join(", ") ||
                                    (Array.isArray(subSpec.unit) ? subSpec.unit.join(", ") : subSpec.unit) ||
                                    "None"}
                                </div>
                              ) : (
                                "N/A"
                              )}
                            </td>
                            <td className="p-2 text-right">
                              <div className="flex justify-end space-x-1">
                                <Button
                                  onClick={() => handleEditSubSpec(subSpec)}
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 w-8 p-0 text-blue-500 hover:text-blue-700"
                                >
                                  <Pencil className="h-4 w-4" />
                                  <span className="sr-only">Edit</span>
                                </Button>
                                <Button
                                  onClick={() => handleRemoveSubSpec(index, subSpec.id)}
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                                >
                                  <Trash2 className="h-4 w-4" />
                                  <span className="sr-only">Delete</span>
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting || isCheckingName}
                className="bg-black text-white"
              >
                Cancel
              </Button>
              <Button
                onClick={handleUpdateSpecification}
                disabled={isSubmitting || isCheckingName || !!nameError}
                className="min-w-[120px] bg-black text-white"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Update Specification"
                )}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
