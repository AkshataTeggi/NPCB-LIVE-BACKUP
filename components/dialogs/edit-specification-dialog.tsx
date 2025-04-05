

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
//   console.log("[EditSpecificationDialog] Rendering with props:", { isOpen, specification, specGroups, availableUnits })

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

//   // Handle adding a sub specification
//   const handleAddSubSpec = () => {
//     console.log("[EditSpecificationDialog] Adding sub specification:", newSubSpec)
//     if (newSubSpec.trim() !== "" && editingSpecification) {
//       setEditTempSubSpecNames((prev) => [...prev, newSubSpec.trim()])
//       setNewSubSpec("")
//     }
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

//       // Filter out specifications that already have subspecs or are subspecs themselves
//       // Also filter out the current specification being edited
//       const filteredResults = results.filter(
//         (spec: Specification) => !spec.hasSubSpecification && !spec.parentId && spec.id !== editingSpecification?.id,
//       )

//       console.log("[EditSpecificationDialog] Subspecification search results:", filteredResults)
//       setSearchSubSpecResults(filteredResults)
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
//     console.log("[EditSpecificationDialog] Linking existing subspec:", spec)

//     // Check if this spec is already in our list of subspecs
//     if (!editTempSubSpecNames.includes(spec.name)) {
//       console.log("[EditSpecificationDialog] Adding to edit mode:", spec.name)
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

//   // Update the handleUpdateSpecification function to properly handle subspecification removal
//   const handleUpdateSpecification = async () => {
//     console.log("[EditSpecificationDialog] Updating specification")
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

//       // First, verify that the specification still exists
//       const checkResponse = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`)
//       if (!checkResponse.ok) {
//         if (checkResponse.status === 404) {
//           toast.error("This specification no longer exists. It may have been deleted.")
//           onOpenChange(false)
//           onUpdate() // Refresh the list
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
//           <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-4">
//                 <div>
//                   <Label htmlFor="edit-name">Name</Label>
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
//                       onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
//                         console.log("[EditSpecificationDialog] Type changed:", value)
//                         setEditingSpecification({ ...editingSpecification, type: value })
//                       }}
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
//                           onCheckedChange={(checked) => {
//                             console.log("[EditSpecificationDialog] Allow custom changed:", checked)
//                             setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                           }}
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
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </div>

//                 <div>
//                   <Label htmlFor="edit-group">Services</Label>
//                   <Select
//                     value={editingSpecification.specificationGroupId || ""}
//                     onValueChange={(value) => {
//                       console.log("[EditSpecificationDialog] Service group changed:", value)
//                       setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
//                     }}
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
//                     onChange={(e) => {
//                       console.log("[EditSpecificationDialog] Priority changed:", e.target.value)
//                       setEditingSpecification({
//                         ...editingSpecification,
//                         priority: Number.parseInt(e.target.value) || 0,
//                       })
//                     }}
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
//                     onCheckedChange={(checked) => {
//                       console.log("[EditSpecificationDialog] Has dimension changed:", checked)
//                       setEditingSpecification({
//                         ...editingSpecification,
//                         hasDimension: checked as boolean,
//                         unit: checked ? editingSpecification.unit : null,
//                       })
//                     }}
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
//                       <Label htmlFor="search-subspec">Link Existing Sub-specification</Label>
//                       <Input
//                         id="search-subspec"
//                         placeholder="Search for existing specifications"
//                         value={searchSubSpecTerm}
//                         onChange={(e) => {
//                           console.log("[EditSpecificationDialog] Searching subspecs:", e.target.value)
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
//   console.log("[EditSpecificationDialog] Rendering with props:", { isOpen, specification, specGroups, availableUnits })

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

//   // Handle adding a sub specification
//   const handleAddSubSpec = () => {
//     console.log("[EditSpecificationDialog] Adding sub specification:", newSubSpec)
//     if (newSubSpec.trim() !== "" && editingSpecification) {
//       setEditTempSubSpecNames((prev) => [...prev, newSubSpec.trim()])
//       setNewSubSpec("")
//     }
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

//       // Don't filter the search results - show all specifications
//       console.log("[EditSpecificationDialog] Subspecification search results:", results)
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
//     console.log("[EditSpecificationDialog] Linking existing subspec:", spec)

//     // Check if this spec already has subspecifications
//     if (spec.hasSubSpecification) {
//       toast.warning(`"${spec.name}" already has subspecifications and cannot be linked.`)
//       return
//     }

//     // Check if this would create a circular reference
//     if (spec.id === editingSpecification?.id) {
//       toast.warning("A specification cannot be linked to itself.")
//       return
//     }

//     // Check if this spec is already in our list of subspecs
//     if (!editTempSubSpecNames.includes(spec.name)) {
//       console.log("[EditSpecificationDialog] Adding to edit mode:", spec.name)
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

//   // Update the handleUpdateSpecification function to properly handle subspecification removal
//   const handleUpdateSpecification = async () => {
//     console.log("[EditSpecificationDialog] Updating specification")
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

//       // First, verify that the specification still exists
//       const checkResponse = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`)
//       if (!checkResponse.ok) {
//         if (checkResponse.status === 404) {
//           toast.error("This specification no longer exists. It may have been deleted.")
//           onOpenChange(false)
//           onUpdate() // Refresh the list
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
//           <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-4">
//                 <div>
//                   <Label htmlFor="edit-name">Name</Label>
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
//                       onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
//                         console.log("[EditSpecificationDialog] Type changed:", value)
//                         setEditingSpecification({ ...editingSpecification, type: value })
//                       }}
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
//                           onCheckedChange={(checked) => {
//                             console.log("[EditSpecificationDialog] Allow custom changed:", checked)
//                             setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                           }}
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
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </div>

//                 <div>
//                   <Label htmlFor="edit-group">Services</Label>
//                   <Select
//                     value={editingSpecification.specificationGroupId || ""}
//                     onValueChange={(value) => {
//                       console.log("[EditSpecificationDialog] Service group changed:", value)
//                       setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
//                     }}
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
//                     onChange={(e) => {
//                       console.log("[EditSpecificationDialog] Priority changed:", e.target.value)
//                       setEditingSpecification({
//                         ...editingSpecification,
//                         priority: Number.parseInt(e.target.value) || 0,
//                       })
//                     }}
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
//                     onCheckedChange={(checked) => {
//                       console.log("[EditSpecificationDialog] Has dimension changed:", checked)
//                       setEditingSpecification({
//                         ...editingSpecification,
//                         hasDimension: checked as boolean,
//                         unit: checked ? editingSpecification.unit : null,
//                       })
//                     }}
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
//                       <Label htmlFor="search-subspec">Link Existing Sub-specification</Label>
//                       <Input
//                         id="search-subspec"
//                         placeholder="Search for existing specifications"
//                         value={searchSubSpecTerm}
//                         onChange={(e) => {
//                           console.log("[EditSpecificationDialog] Searching subspecs:", e.target.value)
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
  console.log("[EditSpecificationDialog] Rendering with props:", { isOpen, specification, specGroups, availableUnits })

  const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
  const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
  const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
  const [newSuggestion, setNewSuggestion] = useState("")
  const [editTempSubSpecNames, setEditTempSubSpecNames] = useState<string[]>([])
  const [newSubSpec, setNewSubSpec] = useState("")
  const [searchSubSpecTerm, setSearchSubSpecTerm] = useState("")
  const [searchSubSpecResults, setSearchSubSpecResults] = useState<Specification[]>([])
  const [isSearchingSubSpecs, setIsSearchingSubSpecs] = useState(false)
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
    console.log("[EditSpecificationDialog] Searching for specifications with term:", term)
    setSpecSearchTerm(term)

    if (!term.trim()) {
      setSpecSearchResults([])
      return
    }

    setIsSearchingSpecs(true)
    try {
      const results = await searchForSpecifications(term)
      console.log("[EditSpecificationDialog] Search results:", results)
      setSpecSearchResults(results)
    } finally {
      setIsSearchingSpecs(false)
    }
  }

  // Add this function to handle the case when hasSubSpecs is toggled off
  const handleHasSubSpecsChange = (checked: boolean) => {
    console.log("[EditSpecificationDialog] hasSubSpecs toggled to:", checked)
    setHasSubSpecs(checked as boolean)

    // If turning off subspecs, confirm with user first
    if (!checked && editTempSubSpecNames.length > 0) {
      const confirmRemove = window.confirm(
        `Are you sure you want to unlink ${editTempSubSpecNames.length} subspecification(s)?`,
      )

      console.log("[EditSpecificationDialog] User confirmed removal of subspecs:", confirmRemove)
      if (!confirmRemove) {
        // If user cancels, keep subspecs enabled
        setHasSubSpecs(true)
        return
      }

      // If user confirms, clear all subspecifications
      setEditTempSubSpecNames([])
      setLinkedSubSpecIds([])
      console.log("[EditSpecificationDialog] All subspecs marked for removal")
    }
  }

  // Initialize editingSpecification when specification changes
  useEffect(() => {
    console.log("[EditSpecificationDialog] Specification changed:", specification)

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

      console.log("[EditSpecificationDialog] Setting selected units:", selectedUnits)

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

      setHasSubSpecs(hasSubSpecifications || false)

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
      console.log("[EditSpecificationDialog] Initial subspecification names:", subSpecNames)
      console.log("[EditSpecificationDialog] Initial subspecification IDs:", subSpecIds)
    }
  }, [specification, availableUnits])

  // Handle adding a suggestion
  const handleAddSuggestion = () => {
    console.log("[EditSpecificationDialog] Adding suggestion:", newSuggestion)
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
    console.log("[EditSpecificationDialog] Editing suggestion at index:", index, "with value:", value)
    setEditingSuggestionIndex(index)
    setEditingSuggestionValue(value)
  }

  // Handle saving a suggestion edit
  const handleSaveSuggestionEdit = () => {
    console.log("[EditSpecificationDialog] Saving suggestion edit for index:", editingSuggestionIndex)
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
    console.log("[EditSpecificationDialog] Canceling suggestion edit")
    setEditingSuggestionIndex(null)
    setEditingSuggestionValue("")
  }

  // Toggle unit selection
  const toggleUnitSelection = (unit: string) => {
    console.log("[EditSpecificationDialog] Toggling unit selection:", unit)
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

      console.log("[EditSpecificationDialog] Updated units:", updatedUnits)

      // If all units are deselected, automatically uncheck "Has Dimension"
      if (updatedUnits.length === 0) {
        console.log("[EditSpecificationDialog] No units selected, unchecking hasDimension")
        return {
          ...prev,
          selectedUnits: [],
          unit: null,
          hasDimension: false,
        }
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
    console.log("[EditSpecificationDialog] Adding sub specification:", newSubSpec)
    if (newSubSpec.trim() !== "" && editingSpecification) {
      setEditTempSubSpecNames((prev) => [...prev, newSubSpec.trim()])
      setNewSubSpec("")
    }
  }

  // Handle removing a sub specification
  const handleRemoveSubSpec = (index: number, subSpecId?: string) => {
    // Get the name that's being removed
    const removedName = editTempSubSpecNames[index]
    console.log("[EditSpecificationDialog] Removing sub specification:", removedName, "with ID:", subSpecId)

    // Confirm with user before removing
    const confirmRemove = window.confirm(
      `Are you sure you want to unlink "${removedName}"? It will still exist as an independent specification.`,
    )

    if (!confirmRemove) {
      console.log("[EditSpecificationDialog] User canceled sub specification removal")
      return
    }

    // Update the list of names
    setEditTempSubSpecNames((prev) => {
      const updated = prev.filter((_, i) => i !== index)

      // If this was the last subspecification, automatically uncheck "Has Sub-specifications"
      if (updated.length === 0) {
        console.log("[EditSpecificationDialog] Last subspecification removed, unchecking hasSubSpecs")
        setHasSubSpecs(false)
      }

      return updated
    })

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
    } else {
      // If we don't have the ID, try to find it by name in the search results
      const foundSpec = searchSubSpecResults.find((spec) => spec.name === removedName)
      if (foundSpec && foundSpec.id) {
        console.log("[EditSpecificationDialog] Found subspec by name:", foundSpec.name, "with ID:", foundSpec.id)

        // Add to removedSubSpecIds if it was in the original list
        if (originalSubSpecIds.includes(foundSpec.id)) {
          setRemovedSubSpecIds((prev) => [...prev, foundSpec.id])
          console.log("[EditSpecificationDialog] Added to removedSubSpecIds by name lookup:", foundSpec.id)
        }

        // Remove from linkedSubSpecIds
        setLinkedSubSpecIds((prev) => {
          const updated = prev.filter((id) => id !== foundSpec.id)
          console.log("[EditSpecificationDialog] Updated linkedSubSpecIds by name lookup:", updated)

          // If this was the last linked subspecification, automatically uncheck "Has Sub-specifications"
          if (updated.length === 0) {
            console.log("[EditSpecificationDialog] Last linked subspecification removed, unchecking hasSubSpecs")
            setHasSubSpecs(false)
          }

          return updated
        })
      } else {
        console.log("[EditSpecificationDialog] Could not find subspec ID for name:", removedName)
      }
    }
  }

  // Search for subspecifications
  const searchForSubSpecs = async (term: string) => {
    console.log("[EditSpecificationDialog] Searching for subspecifications with term:", term)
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

      // Log the search results for debugging
      console.log("[EditSpecificationDialog] Subspecification search results:", results)

      // Ensure we have complete specification objects
      setSearchSubSpecResults(results)
    } catch (error) {
      console.error("[EditSpecificationDialog] Error searching for subspecifications:", error)
      toast.error("Failed to search for specifications")
    } finally {
      setIsSearchingSubSpecs(false)
    }
  }

  // Add a function to handle redirecting to the new specification dialog
  const handleCreateNewSubSpec = () => {
    console.log("[EditSpecificationDialog] Creating new subspecification with name:", searchSubSpecTerm)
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
      console.log("[EditSpecificationDialog] Dispatched openNewSpecDialog event")
    }, 100)
  }

  // Update the linkExistingSubSpec function to properly handle linking without affecting the parent
  const linkExistingSubSpec = (spec: Specification) => {
    console.log("[EditSpecificationDialog] Attempting to link existing subspec:", spec)

    // Validate the specification object
    if (!spec || !spec.id) {
      console.error("[EditSpecificationDialog] Invalid specification object:", spec)
      toast.error("Invalid specification selected")
      return
    }

    // Check if this would create a circular reference
    if (spec.id === editingSpecification?.id) {
      toast.warning("A specification cannot be linked to itself.")
      return
    }

    // Check if this spec is already in our list of subspecs
    if (!editTempSubSpecNames.includes(spec.name)) {
      console.log("[EditSpecificationDialog] Adding to edit mode:", spec.name)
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

    console.log("[EditSpecificationDialog] Subspecification linked successfully:", spec.name)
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
    console.log("[EditSpecificationDialog] Checking if name exists:", name)
    try {
      setIsCheckingName(true)
      setNameError(null)

      if (!name.trim()) {
        setNameError("Specification name cannot be empty")
        return true
      }

      // First try the search endpoint with the exact name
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
        console.log("[EditSpecificationDialog] Name already exists:", name)
        setNameError(`A specification with the name "${name}" already exists.`)
        return true
      }

      console.log("[EditSpecificationDialog] Name is available:", name)
      return false
    } catch (error) {
      console.error("[EditSpecificationDialog] Error checking specification name:", error)
      // If we can't check, assume it might exist to be safe
      setNameError("Unable to verify name availability. Please try again.")
      return true
    } finally {
      setIsCheckingName(false)
    }
  }

  // Add a new function to search for specifications
  const searchForSpecifications = async (term: string) => {
    console.log("[EditSpecificationDialog] Searching for specifications with term:", term)
    if (!term.trim()) {
      return []
    }

    try {
      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
      if (!response.ok) throw new Error("Failed to search specifications")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []
      console.log("[EditSpecificationDialog] Search results:", results)
      return results
    } catch (error) {
      console.error("[EditSpecificationDialog] Error searching for specifications:", error)
      toast.error("Failed to search for specifications")
      return []
    }
  }

  // Add a function to handle specification selection
  const handleSpecificationSelect = async (specId: string) => {
    console.log("[EditSpecificationDialog] Selected specification ID:", specId)
    try {
      // Fetch the selected specification details
      const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
      if (!response.ok) throw new Error("Failed to fetch specification details")

      const specData = await response.json()
      console.log("[EditSpecificationDialog] Fetched specification details:", specData)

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
      console.error("[EditSpecificationDialog] Error selecting specification:", error)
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

  // Update the handleUpdateSpecification function to properly handle subspecification removal
  const handleUpdateSpecification = async () => {
    console.log("[EditSpecificationDialog] Updating specification")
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

      // First, verify that the specification still exists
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
        const currentUnits = JSON.stringify(sortedCurrentUnits)
        const newUnits = JSON.stringify(sortedNewUnits)

        if (currentUnits !== newUnits) {
          updateData.allowedUnits = editingSpecification.selectedUnits || []

          // Update default unit if units changed
          const newDefaultUnit =
            (editingSpecification.selectedUnits || []).length > 0 ? (editingSpecification.selectedUnits || [])[0] : null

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

      // Add debug logging to see what fields are being added to updateData
      console.log("[EditSpecificationDialog] Fields that have changed:", Object.keys(updateData))
      console.log("[EditSpecificationDialog] SENDING UPDATED DATA:", JSON.stringify(updateData, null, 2))

      // Only proceed with the update if there are changes to send
      let mainUpdateSuccess = true
      if (Object.keys(updateData).length > 0) {
        // We have changes to send
        console.log("[EditSpecificationDialog] Changes detected, sending update request")
        console.log("[EditSpecificationDialog] SENDING UPDATED DATA:", JSON.stringify(updateData, null, 2))

        // Send the update request with only changed fields
        const response = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}`, {
          method: "PUT", // Using PUT as requested
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updateData),
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          console.error("[EditSpecificationDialog] Error response from server:", errorData)

          // Handle 404 Not Found error specifically
          if (response.status === 404) {
            throw new Error(`Specification with ID ${editingSpecification.id} not found. It may have been deleted.`)
          }

          throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
        }

        const updatedSpec = await response.json()
        console.log("[EditSpecificationDialog] Update response from server:", updatedSpec)
      } else {
        console.log("[EditSpecificationDialog] No changes detected in main specification data")
      }

      // Handle subspecification changes
      // Extract current subspecification IDs from the server response
      const currentSubSpecIds = Array.isArray(currentSpec.subSpecifications)
        ? currentSpec.subSpecifications.map((subSpec: any) => (typeof subSpec === "string" ? subSpec : subSpec.id))
        : []

      // Determine the new subspecification IDs based on hasSubSpecs flag
      const newSubSpecIds = hasSubSpecs ? linkedSubSpecIds : []

      console.log("[EditSpecificationDialog] Current subspec IDs:", currentSubSpecIds)
      console.log("[EditSpecificationDialog] New subspec IDs:", newSubSpecIds)
      console.log("[EditSpecificationDialog] Has subspecs flag:", hasSubSpecs)
      console.log("[EditSpecificationDialog] Removed subspec IDs:", removedSubSpecIds)

      // Always update subspecifications when:
      // 1. hasSubSpecs is toggled off (to clear all subspecs)
      // 2. Any subspecs have been removed or added
      // 3. The subspecs array has changed in any way
      const subsHaveChanged =
        !hasSubSpecs ||
        removedSubSpecIds.length > 0 ||
        JSON.stringify(currentSubSpecIds.sort()) !== JSON.stringify(newSubSpecIds.sort())

      if (subsHaveChanged) {
        try {
          // If hasSubSpecs is false, send an empty array to clear all subspecs
          // Otherwise, send the current linked subspecs
          const payload = {
            subSpecifications: hasSubSpecs ? linkedSubSpecIds : [],
          }

          console.log("[EditSpecificationDialog] Sending subspec update payload:", payload)

          // Use the subspecs endpoint to update the relationships
          const subSpecResponse = await fetch(`${API_BASE_URL}/specifications/${editingSpecification.id}/subspecs`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          })

          if (!subSpecResponse.ok) {
            const errorData = await subSpecResponse.json().catch(() => ({}))
            console.error("[EditSpecificationDialog] Error updating subspecifications:", errorData)
            throw new Error(errorData.message || `HTTP error! Status: ${subSpecResponse.status}`)
          }

          const subSpecResult = await subSpecResponse.json()
          console.log("[EditSpecificationDialog] Subspecifications updated successfully:", subSpecResult)
        } catch (subSpecError) {
          console.error("[EditSpecificationDialog] Error updating subspecifications:", subSpecError)
          toast.error(
            `Failed to update subspecifications: ${subSpecError instanceof Error ? subSpecError.message : "Unknown error"}`,
          )
          mainUpdateSuccess = false
        }
      } else {
        console.log("[EditSpecificationDialog] No changes to subspecifications needed")
      }

      if (mainUpdateSuccess) {
        toast.success("Specification updated successfully.")
      }

      onOpenChange(false)
      onUpdate() // Refresh the list
    } catch (error) {
      console.error("[EditSpecificationDialog] Error updating specification:", error)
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
                      console.log("[EditSpecificationDialog] Name changed:", e.target.value)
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
                      onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
                        console.log("[EditSpecificationDialog] Type changed:", value)
                        setEditingSpecification({ ...editingSpecification, type: value })
                      }}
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
                          onCheckedChange={(checked) => {
                            console.log("[EditSpecificationDialog] Allow custom changed:", checked)
                            setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
                          }}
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
                                          console.log("[EditSpecificationDialog] Removing suggestion at index:", index)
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
                    onValueChange={(value) => {
                      console.log("[EditSpecificationDialog] Service group changed:", value)
                      setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
                    }}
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
                    onChange={(e) => {
                      console.log("[EditSpecificationDialog] Priority changed:", e.target.value)
                      setEditingSpecification({
                        ...editingSpecification,
                        priority: Number.parseInt(e.target.value) || 0,
                      })
                    }}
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
                    onCheckedChange={(checked) => {
                      console.log("[EditSpecificationDialog] Has dimension changed:", checked)
                      setEditingSpecification({
                        ...editingSpecification,
                        hasDimension: checked as boolean,
                        unit: checked ? editingSpecification.unit : null,
                      })
                    }}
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
                      <Label htmlFor="search-subspec">Link Existing Sub-specification</Label>
                      <Input
                        id="search-subspec"
                        placeholder="Search for existing specifications"
                        value={searchSubSpecTerm}
                        onChange={(e) => {
                          console.log("[EditSpecificationDialog] Searching subspecs:", e.target.value)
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
                            No specifications found matching {searchSubSpecTerm}. Would you like to create it?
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

