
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
//   allowedUnits: any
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

//       // Set the editing specification with properly parsed units
//       setEditingSpecification({
//         ...specification,
//         selectedUnits: selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
//         specificationGroupId: specification.specificationGroupId || undefined,
//       })

//       // Set the temporary sub spec names for editing
//       setEditTempSubSpecNames(subSpecNames)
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
//   const handleRemoveSubSpec = (index: number) => {
//     setEditTempSubSpecNames((prev) => prev.filter((_, i) => i !== index))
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
//       const filteredResults = results.filter((spec: Specification) => !spec.hasSubSpecification && !spec.parentId)

//       setSearchSubSpecResults(filteredResults)
//     } catch (error) {
//       console.error("Error searching for subspecifications:", error)
//       toast.error("Failed to search for specifications")
//     } finally {
//       setIsSearchingSubSpecs(false)
//     }
//   }

//   // Link an existing specification as a subspec
//   const linkExistingSubSpec = (spec: Specification) => {
//     console.log("Linking existing subspec:", spec)

//     if (!editTempSubSpecNames.includes(spec.name)) {
//       console.log("Adding to edit mode:", spec.name)
//       setEditTempSubSpecNames((prev) => [...prev, spec.name])
//       // Store the ID for API calls
//       setEditingSpecification((prev) => {
//         if (!prev) return prev
//         const currentSubSpecs = Array.isArray(prev.subSpecifications)
//           ? prev.subSpecifications.map((s) => (typeof s === "string" ? s : s.id))
//           : []
//         return {
//           ...prev,
//           subSpecifications: [...currentSubSpecs, spec.id],
//         }
//       })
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

//   // Handle updating the specification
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
//         // Remove specificationGroupId and use the correct format if it exists
//         ...(editingSpecification.specificationGroupId
//           ? {
//               specificationGroup: {
//                 connect: { id: editingSpecification.specificationGroupId },
//               },
//             }
//           : {
//               specificationGroup: { disconnect: true },
//             }),
//         allowCustom: editingSpecification.allowCustom,
//         priority: editingSpecification.priority || 0,
//         hasDimension: editingSpecification.hasDimension,
//         hasSubSpecification: editingSpecification.hasSubSpecification,
//         // Don't include subSpecifications in the update
//         ...(editingSpecification.parentId
//           ? {
//               parent: {
//                 connect: { id: editingSpecification.parentId },
//               },
//             }
//           : {
//               parent: { disconnect: true },
//             }),
//         defaultUnit: editingSpecification.hasDimension
//           ? (editingSpecification.selectedUnits ?? []).length > 0
//             ? (editingSpecification.selectedUnits?.[0] ?? null)
//             : null
//           : null,
//         allowedUnits: editingSpecification.hasDimension ? editingSpecification.selectedUnits : [],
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
//             editingSpecification.subSpecifications?.some((subSpec) =>
//               typeof subSpec === "string" ? subSpec === spec.id : subSpec.id === spec.id,
//             ),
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
//       onOpenChange(false)
//       onUpdate() // Refresh the list
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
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
//                     onChange={(e) => setEditingSpecification({ ...editingSpecification, name: e.target.value })}
//                     className="mt-1"
//                   />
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
//                               id={`edit-unit-${unit}`}
//                               checked={(editingSpecification.selectedUnits || []).includes(unit)}
//                               onCheckedChange={() => toggleUnitSelection(unit)}
//                             />
//                             <Label htmlFor={`edit-unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                           </div>
//                         ))}
//                       </div>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {(editingSpecification.selectedUnits || []).join(", ") || "None"}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 <div className="flex items-center space-x-2">
//                   <Checkbox
//                     id="edit-has-sub-spec"
//                     checked={editingSpecification.hasSubSpecification || false}
//                     onCheckedChange={(checked) =>
//                       setEditingSpecification({
//                         ...editingSpecification,
//                         hasSubSpecification: checked as boolean,
//                       })
//                     }
//                   />
//                   <Label htmlFor="edit-has-sub-spec">Has Sub Spec</Label>
//                 </div>

//                 {editingSpecification.hasSubSpecification && (
//                   <div className="space-y-2 mt-2">
//                     <Label>Sub Specifications</Label>

//                     <div className="space-y-2">
//                       <Label htmlFor="edit-search-subspec">Search Existing Specifications</Label>
//                       <div className="flex space-x-2">
//                         <Input
//                           id="edit-search-subspec"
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
//                               >
//                                 Link
//                               </Button>
//                             </div>
//                           ))}
//                         </div>
//                       )}

//                       {searchSubSpecTerm.trim().length > 2 &&
//                         searchSubSpecResults.length === 0 &&
//                         !isSearchingSubSpecs && (
//                           <div className="space-y-2">
//                             <div className="text-sm text-muted-foreground">
//                               No specifications found matching "{searchSubSpecTerm}".
//                             </div>
//                             <Button
//                               onClick={() => setSearchSubSpecTerm("")}
//                               variant="outline"
//                               size="sm"
//                               className="mt-1"
//                             >
//                               Clear Search
//                             </Button>
//                           </div>
//                         )}
//                     </div>

//                     <div className="pt-2">
//                       <Label htmlFor="edit-new-subspec">Add New Sub Specification</Label>
//                       <div className="flex space-x-2 mt-1">
//                         <Input
//                           id="edit-new-subspec"
//                           value={newSubSpec}
//                           onChange={(e) => setNewSubSpec(e.target.value)}
//                           placeholder="Enter a sub specification name"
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

//                     {editTempSubSpecNames.length > 0 && (
//                       <div className="border rounded-md p-2 max-h-[200px] overflow-y-auto mt-2">
//                         <Label className="text-sm font-medium mb-1 block">Selected Sub Specifications</Label>
//                         {editTempSubSpecNames.map((subSpec, index) => (
//                           <div key={index} className="flex items-center justify-between py-1 border-b last:border-b-0">
//                             <span className="truncate">{subSpec}</span>
//                             <Button
//                               onClick={() => handleRemoveSubSpec(index)}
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
//                 )}

//                 {/* Move Required and Active checkboxes outside of the subspecification section */}
//                 <div className="flex items-center space-x-2">
//                   <Checkbox
//                     id="edit-isRequired"
//                     checked={editingSpecification.isRequired}
//                     onCheckedChange={(checked) =>
//                       setEditingSpecification({ ...editingSpecification, isRequired: checked as boolean })
//                     }
//                   />
//                   <Label htmlFor="edit-isRequired">Required</Label>
//                 </div>

//                 <div className="flex items-center space-x-2">
//                   <Checkbox
//                     id="edit-isActive"
//                     checked={editingSpecification.isActive}
//                     onCheckedChange={(checked) =>
//                       setEditingSpecification({ ...editingSpecification, isActive: checked as boolean })
//                     }
//                   />
//                   <Label htmlFor="edit-isActive">Active</Label>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-end space-x-2 pt-4">
//               <Button onClick={() => onOpenChange(false)} variant="outline">
//                 Cancel
//               </Button>
//               <Button onClick={handleUpdateSpecification}>Save Changes</Button>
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
  const [isSearchingSubSpecs, setIsSearchingSubSpecs] = useState(false)
  const [hasSubSpecs, setHasSubSpecs] = useState(false)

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

      setHasSubSpecs(hasSubSpecifications)

      // Set the editing specification with properly parsed units
      setEditingSpecification({
        ...specification,
        selectedUnits: selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
        specificationGroupId: specification.specificationGroupId || undefined,
      })

      // Set the temporary sub spec names for editing
      setEditTempSubSpecNames(subSpecNames)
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
  const handleRemoveSubSpec = (index: number) => {
    setEditTempSubSpecNames((prev) => prev.filter((_, i) => i !== index))
  }

  // Search for subspecifications
  const searchForSubSpecs = async (term: string) => {
    if (!term.trim()) {
      setSearchSubSpecResults([])
      return
    }

    setIsSearchingSubSpecs(true)
    try {
      const response = await fetch(`${API_BASE_URL}/specifications/search?term=${encodeURIComponent(term)}`)
      if (!response.ok) throw new Error("Failed to search specifications")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []

      // Filter out specifications that already have subspecs or are subspecs themselves
      const filteredResults = results.filter((spec: Specification) => !spec.hasSubSpecification && !spec.parentId)

      setSearchSubSpecResults(filteredResults)
    } catch (error) {
      console.error("Error searching for subspecifications:", error)
      toast.error("Failed to search for specifications")
    } finally {
      setIsSearchingSubSpecs(false)
    }
  }

  // Link an existing specification as a subspec
  const linkExistingSubSpec = (spec: Specification) => {
    console.log("Linking existing subspec:", spec)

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

  // Handle updating the specification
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
        // Remove specificationGroupId and use the correct format if it exists
        ...(editingSpecification.specificationGroupId
          ? {
              specificationGroup: {
                connect: { id: editingSpecification.specificationGroupId },
              },
            }
          : {
              specificationGroup: { disconnect: true },
            }),
        allowCustom: editingSpecification.allowCustom,
        priority: editingSpecification.priority || 0,
        hasDimension: editingSpecification.hasDimension,
        // Don't include hasSubSpecification as it's not in the Prisma schema
        // hasSubSpecification: editingSpecification.hasSubSpecification,
        // Don't include subSpecifications in the update
        ...(editingSpecification.parentId
          ? {
              parent: {
                connect: { id: editingSpecification.parentId },
              },
            }
          : {
              parent: { disconnect: true },
            }),
        defaultUnit: editingSpecification.hasDimension
          ? (editingSpecification.selectedUnits ?? []).length > 0
            ? (editingSpecification.selectedUnits?.[0] ?? null)
            : null
          : null,
        allowedUnits: editingSpecification.hasDimension ? editingSpecification.selectedUnits : [],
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
      if (hasSubSpecs) {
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
      onOpenChange(false)
      onUpdate() // Refresh the list
    } catch (error) {
      console.error("Error updating specification:", error)
      toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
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
                  <Checkbox
                    id="edit-has-subspecs"
                    checked={hasSubSpecs}
                    onCheckedChange={(checked) => {
                      setHasSubSpecs(checked as boolean)
                    }}
                  />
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
                                onClick={() => handleRemoveSubSpec(index)}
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
              <Button onClick={handleUpdateSpecification}>Update Specification</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

