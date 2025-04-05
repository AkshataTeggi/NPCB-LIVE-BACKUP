
// "use client"

// import { useState, useEffect } from "react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { toast } from "@/components/ui/toast"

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
// }

// interface SpecificationGroup {
//   id: string
//   name: string
// }

// interface TabsDialogProps {
//   isOpen: boolean
//   onOpenChange: (isOpen: boolean) => void
//   specGroups: SpecificationGroup[]
//   availableUnits: string[]
//   hasSpecifications: boolean
//   onAdd: () => void
//   initialName?: string
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function TabsDialog({
//   isOpen,
//   onOpenChange,
//   specGroups,
//   availableUnits,
//   hasSpecifications,
//   onAdd,
//   initialName = "",
// }: TabsDialogProps) {
//   const [activeTab, setActiveTab] = useState("create")

//   // New Specification State
//   const [newSpecification, setNewSpecification] = useState({
//     name: initialName,
//     type: "TEXT" as "TEXT" | "CHECKBOX" | "DROPDOWN",
//     isRequired: false,
//     isActive: true,
//     suggestions: [] as string[],
//     allowCustom: true,
//     unit: null as string[] | null,
//     priority: 0,
//     hasDimension: false,
//     hasSubSpecification: false,
//     newSubSpecifications: [] as string[],
//     subSpecifications: [] as string[],
//     parentId: null as string | null,
//     selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : ([] as string[]),
//     groupId: "",
//   })

//   const [newSuggestion, setNewSuggestion] = useState("")

//   // Subspecification State
//   const [subSpecParent, setSubSpecParent] = useState<Specification | null>(null)
//   const [searchParentTerm, setSearchParentTerm] = useState("")
//   const [searchParentResults, setSearchParentResults] = useState<Specification[]>([])
//   const [isSearchingParents, setIsSearchingParents] = useState(false)
//   const [isCheckingName, setIsCheckingName] = useState(false)

//   const [subSpecification, setSubSpecification] = useState({
//     name: "",
//     type: "TEXT" as "TEXT" | "CHECKBOX" | "DROPDOWN",
//     isRequired: false,
//     isActive: true,
//     suggestions: [] as string[],
//     allowCustom: true,
//     unit: null as string[] | null,
//     priority: 0,
//     hasDimension: false,
//     hasSubSpecification: false,
//     newSubSpecifications: [] as string[],
//     subSpecifications: [] as string[],
//     parentId: null as string | null,
//     selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : ([] as string[]),
//     groupId: "",
//   })

//   // Function to toggle a unit selection for new specification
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

//   // Function to toggle a unit selection for subspecification
//   const toggleUnitSelectionSubSpec = (unit: string) => {
//     setSubSpecification((prev) => {
//       const currentUnits = prev.selectedUnits || []
//       let updatedUnits: string[]

//       if (currentUnits.includes(unit)) {
//         updatedUnits = currentUnits.filter((u) => u !== unit)
//       } else {
//         updatedUnits = [...currentUnits, unit]
//       }

//       // Ensure at least one unit is selected
//       if (updatedUnits.length === 0 && availableUnits.length > 0) {
//         updatedUnits = [availableUnits[0]]
//       }

//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits,
//       }
//     })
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

//   // Format specification type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Handle adding a suggestion for new specification
//   const handleAddSuggestion = () => {
//     if (newSuggestion.trim() !== "") {
//       setNewSpecification((prev) => ({
//         ...prev,
//         suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
//       }))
//       setNewSuggestion("")
//     }
//   }

//   // Search for potential parent specifications
//   const searchForParentSpecs = async (term: string) => {
//     if (!term.trim()) {
//       setSearchParentResults([])
//       return
//     }

//     setIsSearchingParents(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Filter out specifications that are already subspecs of something else
//       const filteredResults = results.filter((spec: Specification) => !spec.parentId)

//       setSearchParentResults(filteredResults)
//     } catch (error) {
//       console.error("Error searching for parent specifications:", error)
//       toast.error("Failed to search for specifications")
//     } finally {
//       setIsSearchingParents(false)
//     }
//   }

//   // Check if a specification name already exists
//   const checkNameExists = async (name: string): Promise<boolean> => {
//     try {
//       setIsCheckingName(true)
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
//       if (!response.ok) throw new Error("Failed to check specification name")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Check if any specification has the exact same name (case insensitive)
//       const nameExists = results.some((spec: Specification) => spec.name.toLowerCase() === name.toLowerCase())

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

//   // Select a parent specification
//   const selectParentSpec = (spec: Specification) => {
//     console.log("Selected parent specification:", spec)
//     setSubSpecParent(spec)
//     setSearchParentTerm("")
//     setSearchParentResults([])

//     // Initialize a new subspecification with the parent ID
//     setSubSpecification({
//       ...subSpecification,
//       name: "",
//       type: "TEXT",
//       isRequired: false,
//       isActive: true,
//       suggestions: [],
//       allowCustom: true,
//       unit: null,
//       priority: 0,
//       hasDimension: false,
//       hasSubSpecification: false,
//       newSubSpecifications: [],
//       subSpecifications: [],
//       parentId: spec.id, // Set the parentId from the selected parent
//       selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
//       groupId: spec.specificationGroupId || "",
//     })
//   }

//   // Handle creating a new specification
//   const handleAddSpecification = async () => {
//     try {
//       console.log("Adding new specification with data:", newSpecification)

//       // Check if the name is empty
//       if (!newSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
//       }

//       // Double-check if a specification with this name already exists
//       try {
//         const nameExists = await checkNameExists(newSpecification.name)
//         if (nameExists) {
//           toast.error(
//             `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
//           )
//           return
//         }
//       } catch (checkError) {
//         console.error("Error checking specification name:", checkError)
//         // Continue with creation attempt even if check fails
//       }

//       // Prepare the specification data
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         // Update to use allowedUnits for multiple unit selection
//         allowedUnits: newSpecification.hasDimension ? newSpecification.selectedUnits || [] : [],
//         hasDimension: newSpecification.hasDimension,
//         hasSubSpecification: false,
//         specificationGroupId: newSpecification.groupId || null,
//       }

//       console.log("Sending specification data:", specData)

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       })

//       const responseData = await response.json()
//       console.log("API RESPONSE:", responseData)

//       if (!response.ok) {
//         // Check if it's a unique constraint error
//         if (responseData.code === "P2002" || responseData.message?.includes("Unique constraint failed")) {
//           throw new Error(
//             `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
//           )
//         }
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
//       }

//       toast.success("New specification added successfully.")
//       onOpenChange(false)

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
//       })

//       onAdd() // Refresh the list
//     } catch (error) {
//       console.error("Error adding specification:", error)
//       toast.error(`Failed to add new specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Handle creating a new subspecification
//   const handleAddSubSpecification = async () => {
//     try {
//       if (!subSpecParent) {
//         toast.error("Please select a parent specification")
//         return
//       }

//       // Check if the name is empty
//       if (!subSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
//       }

//       // Double-check if a specification with this name already exists
//       const nameExists = await checkNameExists(subSpecification.name)
//       if (nameExists) {
//         toast.error(
//           `A specification with the name "${subSpecification.name}" already exists. Please use a different name.`,
//         )
//         return
//       }

//       // Verify that the parent specification still exists
//       try {
//         const checkResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecParent.id}`)
//         if (!checkResponse.ok) {
//           if (checkResponse.status === 404) {
//             toast.error("The parent specification no longer exists. It may have been deleted.")
//             onOpenChange(false)
//             return
//           }
//           throw new Error(`Failed to verify parent specification: HTTP error ${checkResponse.status}`)
//         }
//       } catch (checkError) {
//         console.error("Error verifying parent specification:", checkError)
//         toast.error("Failed to verify if the parent specification still exists. Please try again.")
//         return
//       }

//       // Create the subspecification with a direct parentId reference
//       const subSpecData = {
//         name: subSpecification.name,
//         type: subSpecification.type,
//         isRequired: subSpecification.isRequired,
//         isActive: subSpecification.isActive,
//         suggestions: subSpecification.suggestions,
//         allowCustom: subSpecification.allowCustom,
//         priority: subSpecification.priority || 0,
//         allowedUnits: subSpecification.hasDimension ? subSpecification.selectedUnits : [],
//         hasDimension: subSpecification.hasDimension,
//         hasSubSpecification: false, // Subspecs cannot have their own subspecs
//         parentId: subSpecParent.id, // Ensure parentId is included
//         specificationGroupId: subSpecParent.specificationGroupId || null,
//       }

//       console.log("Sending subspecification data with parentId:", subSpecData)

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(subSpecData),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("Error response from server:", errorData)

//         // Handle unique constraint error specifically
//         if (response.status === 400 && errorData.code === "P2002") {
//           throw new Error(
//             `A specification with the name "${subSpecification.name}" already exists. Please use a different name.`,
//           )
//         }

//         throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//       }

//       const responseData = await response.json()
//       console.log("API RESPONSE:", responseData)

//       // Now update the parent to indicate it has subspecifications
//       // Only update the hasSubSpecification field, don't modify anything else
//       const updateParentResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecParent.id}`, {
//         method: "PATCH", // Use PATCH to only update specific fields
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           hasSubSpecification: true,
//         }),
//       })

//       if (!updateParentResponse.ok) {
//         console.error("Warning: Failed to update parent specification's hasSubSpecification field")
//       }

//       toast.success("New subspecification added successfully.")
//       onOpenChange(false)
//       setSubSpecParent(null)

//       // Reset form
//       setSubSpecification({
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
//       })

//       onAdd() // Refresh the list
//     } catch (error) {
//       console.error("Error adding subspecification:", error)
//       toast.error(`Failed to add new subspecification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Reset state when dialog closes
//   const handleOpenChange = (open: boolean) => {
//     if (!open) {
//       // Reset all state
//       setSubSpecParent(null)
//       setSearchParentTerm("")
//       setSearchParentResults([])
//       setActiveTab("create")
//     }
//     onOpenChange(open)
//   }

//   useEffect(() => {
//     // Check if we should open the subspecification tab
//     const shouldOpenSubspecTab = localStorage.getItem("openSubspecTab") === "true"
//     if (shouldOpenSubspecTab) {
//       setActiveTab("subspecification")
//       localStorage.removeItem("openSubspecTab")
//     }
//   }, [isOpen])

//   return (
//     <Dialog open={isOpen} onOpenChange={handleOpenChange}>
//       <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Add Specification</DialogTitle>
//         </DialogHeader>

//         <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
//           <TabsList className="grid w-full grid-cols-2 mb-4">
//             <TabsTrigger value="create" className="px-4 py-2">
//               Create Specification
//             </TabsTrigger>
//             <TabsTrigger value="subspecification" className="px-4 py-2">
//               Add Subspecification
//             </TabsTrigger>
//           </TabsList>

//           {/* Create Specification Tab */}
//           <TabsContent value="create" className="space-y-4 py-4">
//             <div className="grid gap-4">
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
//                     <div className="col-span-3 flex space-x-2">
//                       <Input
//                         id="suggestions"
//                         value={newSuggestion}
//                         onChange={(e) => setNewSuggestion(e.target.value)}
//                         placeholder="Enter a suggestion"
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

//                   {newSpecification.suggestions.length > 0 && (
//                     <div className="grid grid-cols-4 items-start gap-4">
//                       <div className="text-right">
//                         <Label>Current Suggestions</Label>
//                       </div>
//                       <div className="col-span-3 border rounded-md p-2 max-h-[150px] overflow-y-auto">
//                         {newSpecification.suggestions.map((suggestion, index) => (
//                           <div key={index} className="flex justify-between items-center py-1 border-b last:border-b-0">
//                             <span>{suggestion}</span>
//                             <Button
//                               variant="ghost"
//                               size="sm"
//                               onClick={() => {
//                                 setNewSpecification({
//                                   ...newSpecification,
//                                   suggestions: newSpecification.suggestions.filter((_, i) => i !== index),
//                                 })
//                               }}
//                             >
//                               Remove
//                             </Button>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}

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

//               {newSpecification.hasDimension && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <Label className="text-right pt-2">Units</Label>
//                   <div className="col-span-3">
//                     <div className="border rounded-md p-3">
//                       <div className="space-y-2">
//                         {availableUnits.map((unit) => (
//                           <div key={unit} className="flex items-center space-x-2">
//                             <Checkbox
//                               id={`unit-${unit}`}
//                               checked={(newSpecification.selectedUnits || []).includes(unit)}
//                               onCheckedChange={() => toggleUnitSelectionNew(unit)}
//                             />
//                             <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {(newSpecification.selectedUnits || []).join(", ") || "None"}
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
//             <div className="flex justify-end">
//               <Button onClick={handleAddSpecification}>Save Specification</Button>
//             </div>
//           </TabsContent>

//           {/* Subspecification Tab */}
//           <TabsContent value="subspecification" className="space-y-4 py-4">
//             {!subSpecParent ? (
//               <div className="space-y-4">
//                 {!hasSpecifications ? (
//                   <div className="space-y-4 text-center">
//                     <div className="text-sm text-muted-foreground py-4">
//                       No specifications are available to use as parents.
//                     </div>
//                     <Button onClick={() => setActiveTab("create")} className="w-full">
//                       Create Specification First
//                     </Button>
//                   </div>
//                 ) : (
//                   <>
//                     <div className="space-y-2">
//                       <Label htmlFor="search-parent">Search for Parent Specification</Label>
//                       <div className="flex space-x-2">
//                         <Input
//                           id="search-parent"
//                           value={searchParentTerm}
//                           onChange={(e) => {
//                             setSearchParentTerm(e.target.value)
//                             if (e.target.value.trim().length > 0) {
//                               searchForParentSpecs(e.target.value)
//                             } else {
//                               setSearchParentResults([])
//                             }
//                           }}
//                           placeholder="Search for a parent specification"
//                         />
//                       </div>
//                     </div>

//                     {isSearchingParents && <div className="text-sm text-muted-foreground">Searching...</div>}

//                     {searchParentTerm.trim().length > 0 && !isSearchingParents && (
//                       <>
//                         {searchParentResults.length > 0 ? (
//                           <div className="border rounded-md p-2 max-h-[300px] overflow-y-auto">
//                             {searchParentResults.map((spec) => (
//                               <div
//                                 key={spec.id}
//                                 className="flex items-center justify-between py-2 border-b last:border-b-0"
//                               >
//                                 <div>
//                                   <div className="font-medium">{spec.name}</div>
//                                   <div className="text-sm text-muted-foreground">
//                                     Type: {formatSpecificationType(spec.type)} | Service:{" "}
//                                     {spec.specificationGroupName || "None"}
//                                   </div>
//                                 </div>
//                                 <Button onClick={() => selectParentSpec(spec)} size="sm" variant="outline">
//                                   Select
//                                 </Button>
//                               </div>
//                             ))}
//                           </div>
//                         ) : (
//                           <div className="space-y-2">
//                             <div className="text-sm text-muted-foreground">
//                               No specifications found matching "{searchParentTerm}".
//                             </div>
//                             <div className="flex space-x-2 mt-2">
//                               <Button onClick={() => setSearchParentTerm("")} variant="outline" className="flex-1">
//                                 Clear Search
//                               </Button>
//                               <Button onClick={() => setActiveTab("create")} variant="outline" className="flex-1">
//                                 Create New
//                               </Button>
//                             </div>
//                           </div>
//                         )}
//                       </>
//                     )}
//                   </>
//                 )}
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 <div className="bg-muted p-3 rounded-md mb-4">
//                   <div className="font-medium">Parent: {subSpecParent.name}</div>
//                   <div className="text-sm text-muted-foreground">
//                     Type: {formatSpecificationType(subSpecParent.type)} | Service:{" "}
//                     {subSpecParent.specificationGroupName || "None"}
//                   </div>
//                   <Button variant="outline" size="sm" className="mt-2" onClick={() => setSubSpecParent(null)}>
//                     Change Parent
//                   </Button>
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-name" className="text-right">
//                     Name
//                   </Label>
//                   <Input
//                     id="subspec-name"
//                     value={subSpecification.name}
//                     onChange={(e) => setSubSpecification({ ...subSpecification, name: e.target.value })}
//                     className="col-span-3"
//                   />
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-type" className="text-right">
//                     Type
//                   </Label>
//                   <Select
//                     value={subSpecification.type}
//                     onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                       setSubSpecification({ ...subSpecification, type: value })
//                     }
//                   >
//                     <SelectTrigger className="col-span-3">
//                       <SelectValue placeholder="Select type" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="TEXT">Text</SelectItem>
//                       <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                       <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 {subSpecification.type === "DROPDOWN" && (
//                   <>
//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-suggestions" className="text-right">
//                         Suggestions
//                       </Label>
//                       <Input
//                         id="subspec-suggestions"
//                         value={subSpecification.suggestions.join(", ")}
//                         onChange={(e) =>
//                           setSubSpecification({
//                             ...subSpecification,
//                             suggestions: e.target.value.split(",").map((s) => s.trim()),
//                           })
//                         }
//                         className="col-span-3"
//                         placeholder="Comma-separated values"
//                       />
//                     </div>
//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-allow-custom" className="text-right">
//                         Allow Custom Input
//                       </Label>
//                       <div className="col-span-3 flex items-center gap-2">
//                         <Checkbox
//                           id="subspec-allow-custom"
//                           checked={subSpecification.allowCustom || false}
//                           onCheckedChange={(checked) =>
//                             setSubSpecification({ ...subSpecification, allowCustom: checked as boolean })
//                           }
//                         />
//                         <span className="text-sm text-muted-foreground">
//                           Allow users to enter custom values not in the suggestions list
//                         </span>
//                       </div>
//                     </div>
//                   </>
//                 )}

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-priority" className="text-right">
//                     Priority
//                   </Label>
//                   <Input
//                     id="subspec-priority"
//                     type="number"
//                     value={subSpecification.priority || 0}
//                     onChange={(e) =>
//                       setSubSpecification({ ...subSpecification, priority: Number.parseInt(e.target.value) || 0 })
//                     }
//                     className="col-span-3"
//                     min="0"
//                   />
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-has-dimension" className="text-right">
//                     Has Dimension
//                   </Label>
//                   <Checkbox
//                     id="subspec-has-dimension"
//                     checked={subSpecification.hasDimension || false}
//                     onCheckedChange={(checked) =>
//                       setSubSpecification({
//                         ...subSpecification,
//                         hasDimension: checked as boolean,
//                         unit: checked ? subSpecification.unit : null,
//                       })
//                     }
//                   />
//                 </div>

//                 {subSpecification.hasDimension && (
//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <Label className="text-right pt-2">Units</Label>
//                     <div className="col-span-3">
//                       <div className="border rounded-md p-3">
//                         <div className="space-y-2">
//                           {availableUnits.map((unit) => (
//                             <div key={unit} className="flex items-center space-x-2">
//                               <Checkbox
//                                 id={`subspec-unit-${unit}`}
//                                 checked={(subSpecification.selectedUnits || []).includes(unit)}
//                                 onCheckedChange={() => toggleUnitSelectionSubSpec(unit)}
//                               />
//                               <Label htmlFor={`subspec-unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {subSpecification.selectedUnits?.join(", ") || "None"}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-isRequired" className="text-right">
//                     Required
//                   </Label>
//                   <Checkbox
//                     id="subspec-isRequired"
//                     checked={subSpecification.isRequired}
//                     onCheckedChange={(checked) =>
//                       setSubSpecification({ ...subSpecification, isRequired: checked as boolean })
//                     }
//                   />
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-isActive" className="text-right">
//                     Active
//                   </Label>
//                   <Checkbox
//                     id="subspec-isActive"
//                     checked={subSpecification.isActive}
//                     onCheckedChange={(checked) =>
//                       setSubSpecification({ ...subSpecification, isActive: checked as boolean })
//                     }
//                   />
//                 </div>

//                 <div className="flex justify-end space-x-2 pt-4">
//                   <Button variant="outline" onClick={() => setSubSpecParent(null)}>
//                     Back
//                   </Button>
//                   <Button onClick={handleAddSubSpecification} disabled={isCheckingName}>
//                     {isCheckingName ? "Checking..." : "Save Subspecification"}
//                   </Button>
//                 </div>
//               </div>
//             )}
//           </TabsContent>
//         </Tabs>
//       </DialogContent>
//     </Dialog>
//   )
// }
















// "use client"

// import { useState, useEffect } from "react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { toast } from "@/components/ui/toast"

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
// }

// interface SpecificationGroup {
//   id: string
//   name: string
// }

// interface TabsDialogProps {
//   isOpen: boolean
//   onOpenChange: (isOpen: boolean) => void
//   specGroups: SpecificationGroup[]
//   availableUnits: string[]
//   hasSpecifications: boolean
//   onAdd: () => void
//   initialName?: string
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function TabsDialog({
//   isOpen,
//   onOpenChange,
//   specGroups,
//   availableUnits,
//   hasSpecifications,
//   onAdd,
//   initialName = "",
// }: TabsDialogProps) {
//   const [activeTab, setActiveTab] = useState("create")

//   // New Specification State
//   const [newSpecification, setNewSpecification] = useState({
//     name: initialName,
//     type: "TEXT" as "TEXT" | "CHECKBOX" | "DROPDOWN",
//     isRequired: false,
//     isActive: true,
//     suggestions: [] as string[],
//     allowCustom: true,
//     unit: null as string[] | null,
//     priority: 0,
//     hasDimension: false,
//     hasSubSpecification: false,
//     newSubSpecifications: [] as string[],
//     subSpecifications: [] as string[],
//     parentId: null as string | null,
//     selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : ([] as string[]),
//     groupId: "",
//   })

//   const [newSuggestion, setNewSuggestion] = useState("")

//   // Subspecification State
//   const [subSpecParent, setSubSpecParent] = useState<Specification | null>(null)
//   const [searchParentTerm, setSearchParentTerm] = useState("")
//   const [searchParentResults, setSearchParentResults] = useState<Specification[]>([])
//   const [isSearchingParents, setIsSearchingParents] = useState(false)
//   const [isCheckingName, setIsCheckingName] = useState(false)

//   const [subSpecification, setSubSpecification] = useState({
//     name: "",
//     type: "TEXT" as "TEXT" | "CHECKBOX" | "DROPDOWN",
//     isRequired: false,
//     isActive: true,
//     suggestions: [] as string[],
//     allowCustom: true,
//     unit: null as string[] | null,
//     priority: 0,
//     hasDimension: false,
//     hasSubSpecification: false,
//     newSubSpecifications: [] as string[],
//     subSpecifications: [] as string[],
//     parentId: null as string | null,
//     selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : ([] as string[]),
//     groupId: "",
//   })

//   // Function to toggle a unit selection for new specification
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

//   // Function to toggle a unit selection for subspecification
//   const toggleUnitSelectionSubSpec = (unit: string) => {
//     setSubSpecification((prev) => {
//       const currentUnits = prev.selectedUnits || []
//       let updatedUnits: string[]

//       if (currentUnits.includes(unit)) {
//         updatedUnits = currentUnits.filter((u) => u !== unit)
//       } else {
//         updatedUnits = [...currentUnits, unit]
//       }

//       // Ensure at least one unit is selected
//       if (updatedUnits.length === 0 && availableUnits.length > 0) {
//         updatedUnits = [availableUnits[0]]
//       }

//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits,
//       }
//     })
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

//   // Format specification type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Handle adding a suggestion for new specification
//   const handleAddSuggestion = () => {
//     if (newSuggestion.trim() !== "") {
//       setNewSpecification((prev) => ({
//         ...prev,
//         suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
//       }))
//       setNewSuggestion("")
//     }
//   }

//   // Search for potential parent specifications
//   const searchForParentSpecs = async (term: string) => {
//     if (!term.trim()) {
//       setSearchParentResults([])
//       return
//     }

//     setIsSearchingParents(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Filter out specifications that are already subspecs of something else
//       const filteredResults = results.filter((spec: Specification) => !spec.parentId)

//       setSearchParentResults(filteredResults)
//     } catch (error) {
//       console.error("Error searching for parent specifications:", error)
//       toast.error("Failed to search for specifications")
//     } finally {
//       setIsSearchingParents(false)
//     }
//   }

//   // Update the checkNameExists function to be more thorough
//   const checkNameExists = async (name: string): Promise<boolean> => {
//     if (!name.trim()) return false

//     try {
//       setIsCheckingName(true)
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
//       if (!response.ok) throw new Error("Failed to check specification name")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Check for exact name match (case insensitive)
//       const nameExists = results.some((spec: Specification) => spec.name.toLowerCase() === name.toLowerCase())

//       return nameExists
//     } catch (error) {
//       console.error("Error checking specification name:", error)
//       // If there's an error checking, assume it might exist to be safe
//       return true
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

//   // Select a parent specification
//   const selectParentSpec = (spec: Specification) => {
//     console.log("Selected parent specification:", spec)
//     setSubSpecParent(spec)
//     setSearchParentTerm("")
//     setSearchParentResults([])

//     // Initialize a new subspecification with the parent ID
//     setSubSpecification({
//       ...subSpecification,
//       name: "",
//       type: "TEXT",
//       isRequired: false,
//       isActive: true,
//       suggestions: [],
//       allowCustom: true,
//       unit: null,
//       priority: 0,
//       hasDimension: false,
//       hasSubSpecification: false,
//       newSubSpecifications: [],
//       subSpecifications: [],
//       parentId: spec.id, // Set the parentId from the selected parent
//       selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
//       groupId: spec.specificationGroupId || "",
//     })
//   }

//   // Update the handleAddSpecification function to handle unique constraint errors better
//   const handleAddSpecification = async () => {
//     try {
//       console.log("Adding new specification with data:", newSpecification)

//       // Check if the name is empty
//       if (!newSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
//       }

//       // Check if a specification with this name already exists
//       const nameExists = await checkNameExists(newSpecification.name)
//       if (nameExists) {
//         toast.error(
//           `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
//         )
//         return
//       }

//       // Prepare the specification data
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         allowedUnits: newSpecification.hasDimension ? newSpecification.selectedUnits || [] : [],
//         hasDimension: newSpecification.hasDimension,
//         hasSubSpecification: false,
//       }

//       // Add service ID if it exists
//       if (newSpecification.groupId) {
//         specData.serviceId = newSpecification.groupId
//       }

//       console.log("Sending specification data:", specData)

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       })

//       const responseData = await response.json()
//       console.log("API RESPONSE:", responseData)

//       if (!response.ok) {
//         // Check if it's a unique constraint error
//         if (
//           responseData.code === "P2002" ||
//           responseData.message?.includes("Unique constraint failed") ||
//           responseData.meta?.target?.includes("name")
//         ) {
//           throw new Error(
//             `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
//           )
//         }
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
//       }

//       toast.success("New specification added successfully.")
//       onOpenChange(false)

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
//       })

//       onAdd() // Refresh the list
//     } catch (error) {
//       console.error("Error adding specification:", error)
//       toast.error(`Failed to add new specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Also update the handleAddSubSpecification function with similar error handling
//   const handleAddSubSpecification = async () => {
//     try {
//       if (!subSpecParent) {
//         toast.error("Please select a parent specification")
//         return
//       }

//       // Check if the name is empty
//       if (!subSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
//       }

//       // Double-check if a specification with this name already exists
//       const nameExists = await checkNameExists(subSpecification.name)
//       if (nameExists) {
//         toast.error(
//           `A specification with the name "${subSpecification.name}" already exists. Please use a different name.`,
//         )
//         return
//       }

//       // Verify that the parent specification still exists
//       try {
//         const checkResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecParent.id}`)
//         if (!checkResponse.ok) {
//           if (checkResponse.status === 404) {
//             toast.error("The parent specification no longer exists. It may have been deleted.")
//             onOpenChange(false)
//             return
//           }
//           throw new Error(`Failed to verify parent specification: HTTP error ${checkResponse.status}`)
//         }
//       } catch (checkError) {
//         console.error("Error verifying parent specification:", checkError)
//         toast.error("Failed to verify if the parent specification still exists. Please try again.")
//         return
//       }

//       // Create the subspecification with a direct parentId reference
//       const subSpecData = {
//         name: subSpecification.name,
//         type: subSpecification.type,
//         isRequired: subSpecification.isRequired,
//         isActive: subSpecification.isActive,
//         suggestions: subSpecification.suggestions,
//         allowCustom: subSpecification.allowCustom,
//         priority: subSpecification.priority || 0,
//         allowedUnits: subSpecification.hasDimension ? subSpecification.selectedUnits : [],
//         hasDimension: subSpecification.hasDimension,
//         hasSubSpecification: false, // Subspecs cannot have their own subspecs
//         parentId: subSpecParent.id, // Ensure parentId is included
//       }

//       // Add service ID if it exists
//       if (subSpecParent.specificationGroupId) {
//         subSpecData.serviceId = subSpecParent.specificationGroupId
//       }

//       console.log("Sending subspecification data with parentId:", subSpecData)

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(subSpecData),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("Error response from server:", errorData)

//         // Handle unique constraint error specifically
//         if (
//           errorData.code === "P2002" ||
//           errorData.message?.includes("Unique constraint failed") ||
//           errorData.meta?.target?.includes("name")
//         ) {
//           throw new Error(
//             `A specification with the name "${subSpecification.name}" already exists. Please use a different name.`,
//           )
//         }

//         throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//       }

//       const responseData = await response.json()
//       console.log("API RESPONSE:", responseData)

//       // Now update the parent to indicate it has subspecifications
//       // Only update the hasSubSpecification field, don't modify anything else
//       const updateParentResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecParent.id}`, {
//         method: "PATCH", // Use PATCH to only update specific fields
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           hasSubSpecification: true,
//         }),
//       })

//       if (!updateParentResponse.ok) {
//         console.error("Warning: Failed to update parent specification's hasSubSpecification field")
//       }

//       toast.success("New subspecification added successfully.")
//       onOpenChange(false)
//       setSubSpecParent(null)

//       // Reset form
//       setSubSpecification({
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
//       })

//       onAdd() // Refresh the list
//     } catch (error) {
//       console.error("Error adding subspecification:", error)
//       toast.error(`Failed to add new subspecification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Reset state when dialog closes
//   const handleOpenChange = (open: boolean) => {
//     if (!open) {
//       // Reset all state
//       setSubSpecParent(null)
//       setSearchParentTerm("")
//       setSearchParentResults([])
//       setActiveTab("create")
//     }
//     onOpenChange(open)
//   }

//   useEffect(() => {
//     // Check if we should open the subspecification tab
//     const shouldOpenSubspecTab = localStorage.getItem("openSubspecTab") === "true"
//     if (shouldOpenSubspecTab) {
//       setActiveTab("subspecification")
//       localStorage.removeItem("openSubspecTab")
//     }
//   }, [isOpen])

//   return (
//     <Dialog open={isOpen} onOpenChange={handleOpenChange}>
//       <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Add Specification</DialogTitle>
//         </DialogHeader>

//         <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
//           <TabsList className="grid w-full grid-cols-2 mb-4">
//             <TabsTrigger value="create" className="px-4 py-2">
//               Create Specification
//             </TabsTrigger>
//             <TabsTrigger value="subspecification" className="px-4 py-2">
//               Add Subspecification
//             </TabsTrigger>
//           </TabsList>

//           {/* Create Specification Tab */}
//           <TabsContent value="create" className="space-y-4 py-4">
//             <div className="grid gap-4">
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
//                     <div className="col-span-3 flex space-x-2">
//                       <Input
//                         id="suggestions"
//                         value={newSuggestion}
//                         onChange={(e) => setNewSuggestion(e.target.value)}
//                         placeholder="Enter a suggestion"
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

//                   {newSpecification.suggestions.length > 0 && (
//                     <div className="grid grid-cols-4 items-start gap-4">
//                       <div className="text-right">
//                         <Label>Current Suggestions</Label>
//                       </div>
//                       <div className="col-span-3 border rounded-md p-2 max-h-[150px] overflow-y-auto">
//                         {newSpecification.suggestions.map((suggestion, index) => (
//                           <div key={index} className="flex justify-between items-center py-1 border-b last:border-b-0">
//                             <span>{suggestion}</span>
//                             <Button
//                               variant="ghost"
//                               size="sm"
//                               onClick={() => {
//                                 setNewSpecification({
//                                   ...newSpecification,
//                                   suggestions: newSpecification.suggestions.filter((_, i) => i !== index),
//                                 })
//                               }}
//                             >
//                               Remove
//                             </Button>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}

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

//               {newSpecification.hasDimension && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <Label className="text-right pt-2">Units</Label>
//                   <div className="col-span-3">
//                     <div className="border rounded-md p-3">
//                       <div className="space-y-2">
//                         {availableUnits.map((unit) => (
//                           <div key={unit} className="flex items-center space-x-2">
//                             <Checkbox
//                               id={`unit-${unit}`}
//                               checked={(newSpecification.selectedUnits || []).includes(unit)}
//                               onCheckedChange={() => toggleUnitSelectionNew(unit)}
//                             />
//                             <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {(newSpecification.selectedUnits || []).join(", ") || "None"}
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
//             <div className="flex justify-end">
//               <Button onClick={handleAddSpecification}>Save Specification</Button>
//             </div>
//           </TabsContent>

//           {/* Subspecification Tab */}
//           <TabsContent value="subspecification" className="space-y-4 py-4">
//             {!subSpecParent ? (
//               <div className="space-y-4">
//                 {!hasSpecifications ? (
//                   <div className="space-y-4 text-center">
//                     <div className="text-sm text-muted-foreground py-4">
//                       No specifications are available to use as parents.
//                     </div>
//                     <Button onClick={() => setActiveTab("create")} className="w-full">
//                       Create Specification First
//                     </Button>
//                   </div>
//                 ) : (
//                   <>
//                     <div className="space-y-2">
//                       <Label htmlFor="search-parent">Search for Parent Specification</Label>
//                       <div className="flex space-x-2">
//                         <Input
//                           id="search-parent"
//                           value={searchParentTerm}
//                           onChange={(e) => {
//                             setSearchParentTerm(e.target.value)
//                             if (e.target.value.trim().length > 0) {
//                               searchForParentSpecs(e.target.value)
//                             } else {
//                               setSearchParentResults([])
//                             }
//                           }}
//                           placeholder="Search for a parent specification"
//                         />
//                       </div>
//                     </div>

//                     {isSearchingParents && <div className="text-sm text-muted-foreground">Searching...</div>}

//                     {searchParentTerm.trim().length > 0 && !isSearchingParents && (
//                       <>
//                         {searchParentResults.length > 0 ? (
//                           <div className="border rounded-md p-2 max-h-[300px] overflow-y-auto">
//                             {searchParentResults.map((spec) => (
//                               <div
//                                 key={spec.id}
//                                 className="flex items-center justify-between py-2 border-b last:border-b-0"
//                               >
//                                 <div>
//                                   <div className="font-medium">{spec.name}</div>
//                                   <div className="text-sm text-muted-foreground">
//                                     Type: {formatSpecificationType(spec.type)} | Service:{" "}
//                                     {spec.specificationGroupName || "None"}
//                                   </div>
//                                 </div>
//                                 <Button onClick={() => selectParentSpec(spec)} size="sm" variant="outline">
//                                   Select
//                                 </Button>
//                               </div>
//                             ))}
//                           </div>
//                         ) : (
//                           <div className="space-y-2">
//                             <div className="text-sm text-muted-foreground">
//                               No specifications found matching "{searchParentTerm}".
//                             </div>
//                             <div className="flex space-x-2 mt-2">
//                               <Button onClick={() => setSearchParentTerm("")} variant="outline" className="flex-1">
//                                 Clear Search
//                               </Button>
//                               <Button onClick={() => setActiveTab("create")} variant="outline" className="flex-1">
//                                 Create New
//                               </Button>
//                             </div>
//                           </div>
//                         )}
//                       </>
//                     )}
//                   </>
//                 )}
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 <div className="bg-muted p-3 rounded-md mb-4">
//                   <div className="font-medium">Parent: {subSpecParent.name}</div>
//                   <div className="text-sm text-muted-foreground">
//                     Type: {formatSpecificationType(subSpecParent.type)} | Service:{" "}
//                     {subSpecParent.specificationGroupName || "None"}
//                   </div>
//                   <Button variant="outline" size="sm" className="mt-2" onClick={() => setSubSpecParent(null)}>
//                     Change Parent
//                   </Button>
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-name" className="text-right">
//                     Name
//                   </Label>
//                   <Input
//                     id="subspec-name"
//                     value={subSpecification.name}
//                     onChange={(e) => setSubSpecification({ ...subSpecification, name: e.target.value })}
//                     className="col-span-3"
//                   />
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-type" className="text-right">
//                     Type
//                   </Label>
//                   <Select
//                     value={subSpecification.type}
//                     onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                       setSubSpecification({ ...subSpecification, type: value })
//                     }
//                   >
//                     <SelectTrigger className="col-span-3">
//                       <SelectValue placeholder="Select type" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="TEXT">Text</SelectItem>
//                       <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                       <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 {subSpecification.type === "DROPDOWN" && (
//                   <>
//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-suggestions" className="text-right">
//                         Suggestions
//                       </Label>
//                       <Input
//                         id="subspec-suggestions"
//                         value={subSpecification.suggestions.join(", ")}
//                         onChange={(e) =>
//                           setSubSpecification({
//                             ...subSpecification,
//                             suggestions: e.target.value.split(",").map((s) => s.trim()),
//                           })
//                         }
//                         className="col-span-3"
//                         placeholder="Comma-separated values"
//                       />
//                     </div>
//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-allow-custom" className="text-right">
//                         Allow Custom Input
//                       </Label>
//                       <div className="col-span-3 flex items-center gap-2">
//                         <Checkbox
//                           id="subspec-allow-custom"
//                           checked={subSpecification.allowCustom || false}
//                           onCheckedChange={(checked) =>
//                             setSubSpecification({ ...subSpecification, allowCustom: checked as boolean })
//                           }
//                         />
//                         <span className="text-sm text-muted-foreground">
//                           Allow users to enter custom values not in the suggestions list
//                         </span>
//                       </div>
//                     </div>
//                   </>
//                 )}

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-priority" className="text-right">
//                     Priority
//                   </Label>
//                   <Input
//                     id="subspec-priority"
//                     type="number"
//                     value={subSpecification.priority || 0}
//                     onChange={(e) =>
//                       setSubSpecification({ ...subSpecification, priority: Number.parseInt(e.target.value) || 0 })
//                     }
//                     className="col-span-3"
//                     min="0"
//                   />
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-has-dimension" className="text-right">
//                     Has Dimension
//                   </Label>
//                   <Checkbox
//                     id="subspec-has-dimension"
//                     checked={subSpecification.hasDimension || false}
//                     onCheckedChange={(checked) =>
//                       setSubSpecification({
//                         ...subSpecification,
//                         hasDimension: checked as boolean,
//                         unit: checked ? subSpecification.unit : null,
//                       })
//                     }
//                   />
//                 </div>

//                 {subSpecification.hasDimension && (
//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <Label className="text-right pt-2">Units</Label>
//                     <div className="col-span-3">
//                       <div className="border rounded-md p-3">
//                         <div className="space-y-2">
//                           {availableUnits.map((unit) => (
//                             <div key={unit} className="flex items-center space-x-2">
//                               <Checkbox
//                                 id={`subspec-unit-${unit}`}
//                                 checked={(subSpecification.selectedUnits || []).includes(unit)}
//                                 onCheckedChange={() => toggleUnitSelectionSubSpec(unit)}
//                               />
//                               <Label htmlFor={`subspec-unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {subSpecification.selectedUnits?.join(", ") || "None"}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-isRequired" className="text-right">
//                     Required
//                   </Label>
//                   <Checkbox
//                     id="subspec-isRequired"
//                     checked={subSpecification.isRequired}
//                     onCheckedChange={(checked) =>
//                       setSubSpecification({ ...subSpecification, isRequired: checked as boolean })
//                     }
//                   />
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-isActive" className="text-right">
//                     Active
//                   </Label>
//                   <Checkbox
//                     id="subspec-isActive"
//                     checked={subSpecification.isActive}
//                     onCheckedChange={(checked) =>
//                       setSubSpecification({ ...subSpecification, isActive: checked as boolean })
//                     }
//                   />
//                 </div>

//                 <div className="flex justify-end space-x-2 pt-4">
//                   <Button variant="outline" onClick={() => setSubSpecParent(null)}>
//                     Back
//                   </Button>
//                   <Button onClick={handleAddSubSpecification} disabled={isCheckingName}>
//                     {isCheckingName ? "Checking..." : "Save Subspecification"}
//                   </Button>
//                 </div>
//               </div>
//             )}
//           </TabsContent>
//         </Tabs>
//       </DialogContent>
//     </Dialog>
//   )
// }





// "use client"

// import { useState, useEffect } from "react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { toast } from "@/components/ui/toast"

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
// }

// interface SpecificationGroup {
//   id: string
//   name: string
// }

// interface TabsDialogProps {
//   isOpen: boolean
//   onOpenChange: (isOpen: boolean) => void
//   specGroups: SpecificationGroup[]
//   availableUnits: string[]
//   hasSpecifications: boolean
//   onAdd: () => void
//   initialName?: string
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function TabsDialog({
//   isOpen,
//   onOpenChange,
//   specGroups,
//   availableUnits,
//   hasSpecifications,
//   onAdd,
//   initialName = "",
// }: TabsDialogProps) {
//   console.log("[TabsDialog] Rendering with props:", {
//     isOpen,
//     specGroups,
//     availableUnits,
//     hasSpecifications,
//     initialName,
//   })

//   const [activeTab, setActiveTab] = useState("create")

//   // New Specification State
//   const [newSpecification, setNewSpecification] = useState({
//     name: initialName,
//     type: "TEXT" as "TEXT" | "CHECKBOX" | "DROPDOWN",
//     isRequired: false,
//     isActive: true,
//     suggestions: [] as string[],
//     allowCustom: true,
//     unit: null as string[] | null,
//     priority: 0,
//     hasDimension: false,
//     hasSubSpecification: false,
//     newSubSpecifications: [] as string[],
//     subSpecifications: [] as string[],
//     parentId: null as string | null,
//     selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : ([] as string[]),
//     groupId: "",
//   })

//   const [newSuggestion, setNewSuggestion] = useState("")

//   // Subspecification State
//   const [subSpecParent, setSubSpecParent] = useState<Specification | null>(null)
//   const [searchParentTerm, setSearchParentTerm] = useState("")
//   const [searchParentResults, setSearchParentResults] = useState<Specification[]>([])
//   const [isSearchingParents, setIsSearchingParents] = useState(false)
//   const [isCheckingName, setIsCheckingName] = useState(false)

//   const [subSpecification, setSubSpecification] = useState({
//     name: "",
//     type: "TEXT" as "TEXT" | "CHECKBOX" | "DROPDOWN",
//     isRequired: false,
//     isActive: true,
//     suggestions: [] as string[],
//     allowCustom: true,
//     unit: null as string[] | null,
//     priority: 0,
//     hasDimension: false,
//     hasSubSpecification: false,
//     newSubSpecifications: [] as string[],
//     subSpecifications: [] as string[],
//     parentId: null as string | null,
//     selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : ([] as string[]),
//     groupId: "",
//   })

//   // Function to toggle a unit selection for new specification
//   const toggleUnitSelectionNew = (unit: string) => {
//     console.log("[TabsDialog] Toggling unit selection for new spec:", unit)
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

//       console.log("[TabsDialog] Updated units for new spec:", updatedUnits)
//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits, // Store as array directly
//       }
//     })
//   }

//   // Function to toggle a unit selection for subspecification
//   const toggleUnitSelectionSubSpec = (unit: string) => {
//     console.log("[TabsDialog] Toggling unit selection for subspec:", unit)
//     setSubSpecification((prev) => {
//       const currentUnits = prev.selectedUnits || []
//       let updatedUnits: string[]

//       if (currentUnits.includes(unit)) {
//         updatedUnits = currentUnits.filter((u) => u !== unit)
//       } else {
//         updatedUnits = [...currentUnits, unit]
//       }

//       // Ensure at least one unit is selected
//       if (updatedUnits.length === 0 && availableUnits.length > 0) {
//         updatedUnits = [availableUnits[0]]
//       }

//       console.log("[TabsDialog] Updated units for subspec:", updatedUnits)
//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits,
//       }
//     })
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

//   // Format specification type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Handle adding a suggestion for new specification
//   const handleAddSuggestion = () => {
//     console.log("[TabsDialog] Adding suggestion:", newSuggestion)
//     if (newSuggestion.trim() !== "") {
//       setNewSpecification((prev) => ({
//         ...prev,
//         suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
//       }))
//       setNewSuggestion("")
//     }
//   }

//   // Modify the searchForParentSpecs function to ensure it returns complete specification objects
//   const searchForParentSpecs = async (term: string) => {
//     console.log("[TabsDialog] Searching for parent specs with term:", term)
//     if (!term.trim()) {
//       setSearchParentResults([])
//       return
//     }

//     setIsSearchingParents(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Log the search results for debugging
//       console.log("[TabsDialog] Parent spec search results:", results)

//       // Ensure we have complete specification objects
//       setSearchParentResults(results)
//     } catch (error) {
//       console.error("[TabsDialog] Error searching for parent specifications:", error)
//       toast.error("Failed to search for specifications")
//     } finally {
//       setIsSearchingParents(false)
//     }
//   }

//   // Modify the selectParentSpec function to add more logging and error handling
//   const selectParentSpec = (spec: Specification) => {
//     console.log("[TabsDialog] Attempting to select parent specification:", spec)

//     // Validate the specification object
//     if (!spec || !spec.id) {
//       console.error("[TabsDialog] Invalid specification object:", spec)
//       toast.error("Invalid specification selected")
//       return
//     }

//     // Check if this spec already has subspecifications
//     if (spec.hasSubSpecification) {
//       toast.warning(`"${spec.name}" already has subspecifications and cannot be a parent.`)
//       return
//     }

//     console.log("[TabsDialog] Selected parent specification:", spec)
//     setSubSpecParent(spec)
//     setSearchParentTerm("")
//     setSearchParentResults([])

//     // Initialize a new subspecification with the parent ID
//     setSubSpecification({
//       ...subSpecification,
//       name: "",
//       type: "TEXT",
//       isRequired: false,
//       isActive: true,
//       suggestions: [],
//       allowCustom: true,
//       unit: null,
//       priority: 0,
//       hasDimension: false,
//       hasSubSpecification: false,
//       newSubSpecifications: [],
//       subSpecifications: [],
//       parentId: spec.id, // Set the parentId from the selected parent
//       selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
//       groupId: spec.specificationGroupId || "",
//     })

//     console.log("[TabsDialog] Parent specification selected successfully:", spec.name)
//   }

//   // Update the checkNameExists function to be more thorough
//   const checkNameExists = async (name: string): Promise<boolean> => {
//     console.log("[TabsDialog] Checking if name exists:", name)
//     if (!name.trim()) return false

//     try {
//       setIsCheckingName(true)
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
//       if (!response.ok) throw new Error("Failed to check specification name")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []

//       // Check for exact name match (case insensitive)
//       const nameExists = results.some((spec: Specification) => spec.name.toLowerCase() === name.toLowerCase())
//       console.log("[TabsDialog] Name exists check result:", nameExists)

//       return nameExists
//     } catch (error) {
//       console.error("[TabsDialog] Error checking specification name:", error)
//       // If there's an error checking, assume it might exist to be safe
//       return true
//     } finally {
//       setIsCheckingName(false)
//     }
//   }

//   // Add a new function to search for specifications
//   const searchForSpecifications = async (term: string) => {
//     console.log("[TabsDialog] Searching for specifications with term:", term)
//     if (!term.trim()) {
//       return []
//     }

//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
//       if (!response.ok) throw new Error("Failed to search specifications")

//       const data = await response.json()
//       const results = Array.isArray(data) ? data : data.data || []
//       console.log("[TabsDialog] Search results:", results)
//       return results
//     } catch (error) {
//       console.error("[TabsDialog] Error searching for specifications:", error)
//       toast.error("Failed to search for specifications")
//       return []
//     }
//   }

//   // Update the handleAddSpecification function to handle unique constraint errors better
//   const handleAddSpecification = async () => {
//     console.log("[TabsDialog] Adding new specification:", newSpecification)
//     try {
//       // Check if the name is empty
//       if (!newSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
//       }

//       // Check if a specification with this name already exists
//       const nameExists = await checkNameExists(newSpecification.name)
//       if (nameExists) {
//         toast.error(
//           `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
//         )
//         return
//       }

//       // Prepare the specification data
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         allowedUnits: newSpecification.hasDimension ? newSpecification.selectedUnits || [] : [],
//         hasDimension: newSpecification.hasDimension,
//         hasSubSpecification: false,
//       }

//       // Add service ID if it exists
//       if (newSpecification.groupId) {
//         specData.serviceId = newSpecification.groupId
//       }

//       console.log("[TabsDialog] Sending specification data:", specData)

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       })

//       const responseData = await response.json()
//       console.log("[TabsDialog] API RESPONSE:", responseData)

//       if (!response.ok) {
//         // Check if it's a unique constraint error
//         if (
//           responseData.code === "P2002" ||
//           responseData.message?.includes("Unique constraint failed") ||
//           responseData.meta?.target?.includes("name")
//         ) {
//           throw new Error(
//             `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
//           )
//         }
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
//       }

//       toast.success("New specification added successfully.")
//       onOpenChange(false)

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
//       })

//       onAdd() // Refresh the list
//     } catch (error) {
//       console.error("[TabsDialog] Error adding specification:", error)
//       toast.error(`Failed to add new specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Also update the handleAddSubSpecification function with similar error handling
//   const handleAddSubSpecification = async () => {
//     console.log("[TabsDialog] Adding new subspecification:", subSpecification)
//     try {
//       if (!subSpecParent) {
//         toast.error("Please select a parent specification")
//         return
//       }

//       // Check if the name is empty
//       if (!subSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
//       }

//       // Double-check if a specification with this name already exists
//       const nameExists = await checkNameExists(subSpecification.name)
//       if (nameExists) {
//         toast.error(
//           `A specification with the name "${subSpecification.name}" already exists. Please use a different name.`,
//         )
//         return
//       }

//       // Verify that the parent specification still exists
//       try {
//         const checkResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecParent.id}`)
//         if (!checkResponse.ok) {
//           if (checkResponse.status === 404) {
//             toast.error("The parent specification no longer exists. It may have been deleted.")
//             onOpenChange(false)
//             return
//           }
//           throw new Error(`Failed to verify parent specification: HTTP error ${checkResponse.status}`)
//         }
//       } catch (checkError) {
//         console.error("[TabsDialog] Error verifying parent specification:", checkError)
//         toast.error("Failed to verify if the parent specification still exists. Please try again.")
//         return
//       }

//       // Create the subspecification with a direct parentId reference
//       const subSpecData = {
//         name: subSpecification.name,
//         type: subSpecification.type,
//         isRequired: subSpecification.isRequired,
//         isActive: subSpecification.isActive,
//         suggestions: subSpecification.suggestions,
//         allowCustom: subSpecification.allowCustom,
//         priority: subSpecification.priority || 0,
//         allowedUnits: subSpecification.hasDimension ? subSpecification.selectedUnits : [],
//         hasDimension: subSpecification.hasDimension,
//         hasSubSpecification: false, // Subspecs cannot have their own subspecs
//         parentId: subSpecParent.id, // Ensure parentId is included
//         serviceId: subSpecParent.specificationGroupId || null, // Use serviceId instead of specificationGroupId
//       }

//       console.log("[TabsDialog] Sending subspecification data with parentId:", subSpecData)

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(subSpecData),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("[TabsDialog] Error response from server:", errorData)

//         // Handle unique constraint error specifically
//         if (
//           errorData.code === "P2002" ||
//           errorData.message?.includes("Unique constraint failed") ||
//           errorData.meta?.target?.includes("name")
//         ) {
//           throw new Error(
//             `A specification with the name "${subSpecification.name}" already exists. Please use a different name.`,
//           )
//         }

//         throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//       }

//       const responseData = await response.json()
//       console.log("[TabsDialog] API RESPONSE:", responseData)

//       // Now update the parent to indicate it has subspecifications
//       // Only update the hasSubSpecification field, don't modify anything else
//       const updateParentResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecParent.id}`, {
//         method: "PUT", // Use PATCH to only update specific fields
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           hasSubSpecification: true,
//         }),
//       })

//       if (!updateParentResponse.ok) {
//         console.error("[TabsDialog] Warning: Failed to update parent specification's hasSubSpecification field")
//       }

//       toast.success("New subspecification added successfully.")
//       onOpenChange(false)
//       setSubSpecParent(null)

//       // Reset form
//       setSubSpecification({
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
//       })

//       onAdd() // Refresh the list
//     } catch (error) {
//       console.error("[TabsDialog] Error adding subspecification:", error)
//       toast.error(`Failed to add new subspecification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Reset state when dialog closes
//   const handleOpenChange = (open: boolean) => {
//     console.log("[TabsDialog] Dialog open state changed:", open)
//     if (!open) {
//       // Reset all state
//       setSubSpecParent(null)
//       setSearchParentTerm("")
//       setSearchParentResults([])
//       setActiveTab("create")
//     }
//     onOpenChange(open)
//   }

//   useEffect(() => {
//     // Check if we should open the subspecification tab
//     const shouldOpenSubspecTab = localStorage.getItem("openSubspecTab") === "true"
//     if (shouldOpenSubspecTab) {
//       console.log("[TabsDialog] Opening subspecification tab from localStorage flag")
//       setActiveTab("subspecification")
//       localStorage.removeItem("openSubspecTab")
//     }
//   }, [isOpen])

//   return (
//     <Dialog open={isOpen} onOpenChange={handleOpenChange}>
//       <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Add Specification</DialogTitle>
//         </DialogHeader>

//         <Tabs
//           value={activeTab}
//           onValueChange={(value) => {
//             console.log("[TabsDialog] Active tab changed to:", value)
//             setActiveTab(value)
//           }}
//           className="w-full"
//         >
//           <TabsList className="grid w-full grid-cols-2 mb-4">
//             <TabsTrigger value="create" className="px-4 py-2">
//               Create Specification
//             </TabsTrigger>
//             <TabsTrigger value="subspecification" className="px-4 py-2">
//               Add Subspecification
//             </TabsTrigger>
//           </TabsList>

//           {/* Create Specification Tab */}
//           <TabsContent value="create" className="space-y-4 py-4">
//             <div className="grid gap-4">
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="name" className="text-right">
//                   Name
//                 </Label>
//                 <Input
//                   id="name"
//                   value={newSpecification.name}
//                   onChange={(e) => {
//                     console.log("[TabsDialog] New spec name changed:", e.target.value)
//                     setNewSpecification({ ...newSpecification, name: e.target.value })
//                   }}
//                   className="col-span-3"
//                 />
//               </div>

//               <div className="grid grid-cols-4 items-centerr gap-4">
//                 <Label htmlFor="type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={newSpecification.type}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
//                     console.log("[TabsDialog] Type changed:", value)
//                     setNewSpecification({ ...newSpecification, type: value })
//                   }}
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
//                     <div className="col-span-3 flex space-x-2">
//                       <Input
//                         id="suggestions"
//                         value={newSuggestion}
//                         onChange={(e) => setNewSuggestion(e.target.value)}
//                         placeholder="Enter a suggestion"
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

//                   {newSpecification.suggestions.length > 0 && (
//                     <div className="grid grid-cols-4 items-start gap-4">
//                       <div className="text-right">
//                         <Label>Current Suggestions</Label>
//                       </div>
//                       <div className="col-span-3 border rounded-md p-2 max-h-[150px] overflow-y-auto">
//                         {newSpecification.suggestions.map((suggestion, index) => (
//                           <div key={index} className="flex justify-between items-center py-1 border-b last:border-b-0">
//                             <span>{suggestion}</span>
//                             <Button
//                               variant="ghost"
//                               size="sm"
//                               onClick={() => {
//                                 console.log("[TabsDialog] Removing suggestion at index:", index)
//                                 setNewSpecification({
//                                   ...newSpecification,
//                                   suggestions: newSpecification.suggestions.filter((_, i) => i !== index),
//                                 })
//                               }}
//                             >
//                               Remove
//                             </Button>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="new-allow-custom" className="text-right">
//                       Allow Custom Input
//                     </Label>
//                     <div className="col-span-3 flex items-center gap-2">
//                       <Checkbox
//                         id="new-allow-custom"
//                         checked={newSpecification.allowCustom || false}
//                         onCheckedChange={(checked) => {
//                           console.log("[TabsDialog] Allow custom changed:", checked)
//                           setNewSpecification({ ...newSpecification, allowCustom: checked as boolean })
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
//                 <Label htmlFor="group" className="text-right">
//                   Specification service
//                 </Label>
//                 <Select
//                   value={newSpecification.groupId || ""}
//                   onValueChange={(value) => {
//                     console.log("[TabsDialog] Group ID changed:", value)
//                     setNewSpecification({ ...newSpecification, groupId: value })
//                   }}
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
//                   onChange={(e) => {
//                     console.log("[TabsDialog] Priority changed:", e.target.value)
//                     setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
//                   }}
//                   className="col-span-3"
//                   min="0"
//                 />
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <Checkbox
//                   id="has-dimension"
//                   checked={newSpecification.hasDimension || false}
//                   onCheckedChange={(checked) => {
//                     console.log("[TabsDialog] Has dimension changed:", checked)
//                     setNewSpecification({
//                       ...newSpecification,
//                       hasDimension: checked as boolean,
//                       // If hasDimension is unchecked, clear the unit
//                       unit: checked ? newSpecification.unit : null,
//                     })
//                   }}
//                 />
//               </div>

//               {newSpecification.hasDimension && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <Label className="text-right pt-2">Units</Label>
//                   <div className="col-span-3">
//                     <div className="border rounded-md p-3">
//                       <div className="space-y-2">
//                         {availableUnits.map((unit) => (
//                           <div key={unit} className="flex items-center space-x-2">
//                             <Checkbox
//                               id={`unit-${unit}`}
//                               checked={(newSpecification.selectedUnits || []).includes(unit)}
//                               onCheckedChange={() => toggleUnitSelectionNew(unit)}
//                             />
//                             <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {(newSpecification.selectedUnits || []).join(", ") || "None"}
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
//                   onCheckedChange={(checked) => {
//                     console.log("[TabsDialog] isRequired changed:", checked)
//                     setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
//                   }}
//                 />
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="isActive" className="text-right">
//                   Active
//                 </Label>
//                 <Checkbox
//                   id="isActive"
//                   checked={newSpecification.isActive}
//                   onCheckedChange={(checked) => {
//                     console.log("[TabsDialog] isActive changed:", checked)
//                     setNewSpecification({ ...newSpecification, isActive: checked as boolean })
//                   }}
//                 />
//               </div>
//             </div>
//             <div className="flex justify-end">
//               <Button onClick={handleAddSpecification}>Save Specification</Button>
//             </div>
//           </TabsContent>

//           {/* Subspecification Tab */}
//           <TabsContent value="subspecification" className="space-y-4 py-4">
//             {!subSpecParent ? (
//               <div className="space-y-4">
//                 {!hasSpecifications ? (
//                   <div className="space-y-4 text-center">
//                     <div className="text-sm text-muted-foreground py-4">
//                       No specifications are available to use as parents.
//                     </div>
//                     <Button
//                       onClick={() => {
//                         console.log("[TabsDialog] Switching to create tab")
//                         setActiveTab("create")
//                       }}
//                       className="w-full"
//                     >
//                       Create Specification First
//                     </Button>
//                   </div>
//                 ) : (
//                   <>
//                     <div className="space-y-2">
//                       <Label htmlFor="search-parent">Search for Parent Specification</Label>
//                       <div className="flex space-x-2">
//                         <Input
//                           id="search-parent"
//                           value={searchParentTerm}
//                           onChange={(e) => {
//                             console.log("[TabsDialog] Parent search term changed:", e.target.value)
//                             setSearchParentTerm(e.target.value)
//                             if (e.target.value.trim().length > 0) {
//                               searchForParentSpecs(e.target.value)
//                             } else {
//                               setSearchParentResults([])
//                             }
//                           }}
//                           placeholder="Search for a parent specification"
//                         />
//                       </div>
//                     </div>

//                     {isSearchingParents && <div className="text-sm text-muted-foreground">Searching...</div>}

//                     {searchParentTerm.trim().length > 0 && !isSearchingParents && (
//                       <>
//                         {searchParentResults.length > 0 ? (
//                           <div className="border rounded-md p-2 max-h-[300px] overflow-y-auto">
//                             {searchParentResults.map((spec) => (
//                               <div
//                                 key={spec.id}
//                                 className="flex items-center justify-between py-2 border-b last:border-b-0"
//                               >
//                                 <div>
//                                   <div className="font-medium">{spec.name}</div>
//                                   <div className="text-sm text-muted-foreground">
//                                     Type: {formatSpecificationType(spec.type)} | Service:{" "}
//                                     {spec.specificationGroupName || "None"}
//                                   </div>
//                                 </div>
//                                 <Button
//                                   onClick={() => {
//                                     console.log("[TabsDialog] Select button clicked for:", spec.name)
//                                     selectParentSpec(spec)
//                                   }}
//                                   size="sm"
//                                   variant="outline"
//                                 >
//                                   Select
//                                 </Button>
//                               </div>
//                             ))}
//                           </div>
//                         ) : (
//                           <div className="space-y-2">
//                             <div className="text-sm text-muted-foreground">
//                               No specifications found matching "{searchParentTerm}".
//                             </div>
//                             <div className="flex space-x-2 mt-2">
//                               <Button
//                                 onClick={() => {
//                                   console.log("[TabsDialog] Clearing parent search")
//                                   setSearchParentTerm("")
//                                 }}
//                                 variant="outline"
//                                 className="flex-1"
//                               >
//                                 Clear Search
//                               </Button>
//                               <Button
//                                 onClick={() => {
//                                   console.log("[TabsDialog] Switching to create tab")
//                                   setActiveTab("create")
//                                 }}
//                                 variant="outline"
//                                 className="flex-1"
//                               >
//                                 Create New
//                               </Button>
//                             </div>
//                           </div>
//                         )}
//                       </>
//                     )}
//                   </>
//                 )}
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 <div className="bg-muted p-3 rounded-md mb-4">
//                   <div className="font-medium">Parent: {subSpecParent.name}</div>
//                   <div className="text-sm text-muted-foreground">
//                     Type: {formatSpecificationType(subSpecParent.type)} | Service:{" "}
//                     {subSpecParent.specificationGroupName || "None"}
//                   </div>
//                   <Button
//                     variant="outline"
//                     size="sm"
//                     className="mt-2"
//                     onClick={() => {
//                       console.log("[TabsDialog] Clearing parent selection")
//                       setSubSpecParent(null)
//                     }}
//                   >
//                     Change Parent
//                   </Button>
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-name" className="text-right">
//                     Name
//                   </Label>
//                   <Input
//                     id="subspec-name"
//                     value={subSpecification.name}
//                     onChange={(e) => {
//                       console.log("[TabsDialog] Subspec name changed:", e.target.value)
//                       setSubSpecification({ ...subSpecification, name: e.target.value })
//                     }}
//                     className="col-span-3"
//                   />
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-type" className="text-right">
//                     Type
//                   </Label>
//                   <Select
//                     value={subSpecification.type}
//                     onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
//                       console.log("[TabsDialog] Subspec type changed:", value)
//                       setSubSpecification({ ...subSpecification, type: value })
//                     }}
//                   >
//                     <SelectTrigger className="col-span-3">
//                       <SelectValue placeholder="Select type" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="TEXT">Text</SelectItem>
//                       <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                       <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 {subSpecification.type === "DROPDOWN" && (
//                   <>
//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-suggestions" className="text-right">
//                         Suggestions
//                       </Label>
//                       <Input
//                         id="subspec-suggestions"
//                         value={subSpecification.suggestions.join(", ")}
//                         onChange={(e) => {
//                           console.log("[TabsDialog] Subspec suggestions changed:", e.target.value)
//                           setSubSpecification({
//                             ...subSpecification,
//                             suggestions: e.target.value.split(",").map((s) => s.trim()),
//                           })
//                         }}
//                         className="col-span-3"
//                         placeholder="Comma-separated values"
//                       />
//                     </div>
//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="subspec-allow-custom" className="text-right">
//                         Allow Custom Input
//                       </Label>
//                       <div className="col-span-3 flex items-center gap-2">
//                         <Checkbox
//                           id="subspec-allow-custom"
//                           checked={subSpecification.allowCustom || false}
//                           onCheckedChange={(checked) => {
//                             console.log("[TabsDialog] Subspec allow custom changed:", checked)
//                             setSubSpecification({ ...subSpecification, allowCustom: checked as boolean })
//                           }}
//                         />
//                         <span className="text-sm text-muted-foreground">
//                           Allow users to enter custom values not in the suggestions list
//                         </span>
//                       </div>
//                     </div>
//                   </>
//                 )}

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-priority" className="text-right">
//                     Priority
//                   </Label>
//                   <Input
//                     id="subspec-priority"
//                     type="number"
//                     value={subSpecification.priority || 0}
//                     onChange={(e) => {
//                       console.log("[TabsDialog] Subspec priority changed:", e.target.value)
//                       setSubSpecification({ ...subSpecification, priority: Number.parseInt(e.target.value) || 0 })
//                     }}
//                     className="col-span-3"
//                     min="0"
//                   />
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-has-dimension" className="text-right">
//                     Has Dimension
//                   </Label>
//                   <Checkbox
//                     id="subspec-has-dimension"
//                     checked={subSpecification.hasDimension || false}
//                     onCheckedChange={(checked) => {
//                       console.log("[TabsDialog] Subspec has dimension changed:", checked)
//                       setSubSpecification({
//                         ...subSpecification,
//                         hasDimension: checked as boolean,
//                         unit: checked ? subSpecification.unit : null,
//                       })
//                     }}
//                   />
//                 </div>

//                 {subSpecification.hasDimension && (
//                   <div className="grid grid-cols-4 items-start gap-4">
//                     <Label className="text-right pt-2">Units</Label>
//                     <div className="col-span-3">
//                       <div className="border rounded-md p-3">
//                         <div className="space-y-2">
//                           {availableUnits.map((unit) => (
//                             <div key={unit} className="flex items-center space-x-2">
//                               <Checkbox
//                                 id={`subspec-unit-${unit}`}
//                                 checked={(subSpecification.selectedUnits || []).includes(unit)}
//                                 onCheckedChange={() => toggleUnitSelectionSubSpec(unit)}
//                               />
//                               <Label htmlFor={`subspec-unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {subSpecification.selectedUnits?.join(", ") || "None"}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-isRequired" className="text-right">
//                     Required
//                   </Label>
//                   <Checkbox
//                     id="subspec-isRequired"
//                     checked={subSpecification.isRequired}
//                     onCheckedChange={(checked) => {
//                       console.log("[TabsDialog] Subspec isRequired changed:", checked)
//                       setSubSpecification({ ...subSpecification, isRequired: checked as boolean })
//                     }}
//                   />
//                 </div>

//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-isActive" className="text-right">
//                     Active
//                   </Label>
//                   <Checkbox
//                     id="subspec-isActive"
//                     checked={subSpecification.isActive}
//                     onCheckedChange={(checked) => {
//                       console.log("[TabsDialog] Subspec isActive changed:", checked)
//                       setSubSpecification({ ...subSpecification, isActive: checked as boolean })
//                     }}
//                   />
//                 </div>

//                 <div className="flex justify-end space-x-2 pt-4">
//                   <Button
//                     variant="outline"
//                     onClick={() => {
//                       console.log("[TabsDialog] Going back to parent selection")
//                       setSubSpecParent(null)
//                     }}
//                   >
//                     Back
//                   </Button>
//                   <Button onClick={handleAddSubSpecification} disabled={isCheckingName}>
//                     {isCheckingName ? "Checking..." : "Save Subspecification"}
//                   </Button>
//                 </div>
//               </div>
//             )}
//           </TabsContent>
//         </Tabs>
//       </DialogContent>
//     </Dialog>
//   )
// }










"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/toast"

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
}

interface SpecificationGroup {
  id: string
  name: string
}

interface TabsDialogProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  specGroups: SpecificationGroup[]
  availableUnits: string[]
  hasSpecifications: boolean
  onAdd: () => void
  initialName?: string
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function TabsDialog({
  isOpen,
  onOpenChange,
  specGroups,
  availableUnits,
  hasSpecifications,
  onAdd,
  initialName = "",
}: TabsDialogProps) {
  console.log("[TabsDialog] Rendering with props:", {
    isOpen,
    specGroups,
    availableUnits,
    hasSpecifications,
    initialName,
  })

  const [activeTab, setActiveTab] = useState("create")

  // New Specification State
  const [newSpecification, setNewSpecification] = useState({
    name: initialName,
    type: "TEXT" as "TEXT" | "CHECKBOX" | "DROPDOWN",
    isRequired: false,
    isActive: true,
    suggestions: [] as string[],
    allowCustom: true,
    unit: null as string[] | null,
    priority: 0,
    hasDimension: false,
    hasSubSpecification: false,
    newSubSpecifications: [] as string[],
    subSpecifications: [] as string[],
    parentId: null as string | null,
    selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : ([] as string[]),
    groupId: "",
  })

  const [newSuggestion, setNewSuggestion] = useState("")

  // Subspecification State
  const [subSpecParent, setSubSpecParent] = useState<Specification | null>(null)
  const [searchParentTerm, setSearchParentTerm] = useState("")
  const [searchParentResults, setSearchParentResults] = useState<Specification[]>([])
  const [isSearchingParents, setIsSearchingParents] = useState(false)
  const [isCheckingName, setIsCheckingName] = useState(false)

  const [subSpecification, setSubSpecification] = useState({
    name: "",
    type: "TEXT" as "TEXT" | "CHECKBOX" | "DROPDOWN",
    isRequired: false,
    isActive: true,
    suggestions: [] as string[],
    allowCustom: true,
    unit: null as string[] | null,
    priority: 0,
    hasDimension: false,
    hasSubSpecification: false,
    newSubSpecifications: [] as string[],
    subSpecifications: [] as string[],
    parentId: null as string | null,
    selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : ([] as string[]),
    groupId: "",
  })

  // Function to toggle a unit selection for new specification
  const toggleUnitSelectionNew = (unit: string) => {
    console.log("[TabsDialog] Toggling unit selection for new spec:", unit)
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

      console.log("[TabsDialog] Updated units for new spec:", updatedUnits)
      return {
        ...prev,
        selectedUnits: updatedUnits,
        unit: updatedUnits, // Store as array directly
      }
    })
  }

  // Function to toggle a unit selection for subspecification
  const toggleUnitSelectionSubSpec = (unit: string) => {
    console.log("[TabsDialog] Toggling unit selection for subspec:", unit)
    setSubSpecification((prev) => {
      const currentUnits = prev.selectedUnits || []
      let updatedUnits: string[]

      if (currentUnits.includes(unit)) {
        updatedUnits = currentUnits.filter((u) => u !== unit)
      } else {
        updatedUnits = [...currentUnits, unit]
      }

      // Ensure at least one unit is selected
      if (updatedUnits.length === 0 && availableUnits.length > 0) {
        updatedUnits = [availableUnits[0]]
      }

      console.log("[TabsDialog] Updated units for subspec:", updatedUnits)
      return {
        ...prev,
        selectedUnits: updatedUnits,
        unit: updatedUnits,
      }
    })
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

  // Format specification type display
  const formatSpecificationType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  // Handle adding a suggestion for new specification
  const handleAddSuggestion = () => {
    console.log("[TabsDialog] Adding suggestion:", newSuggestion)
    if (newSuggestion.trim() !== "") {
      setNewSpecification((prev) => ({
        ...prev,
        suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
      }))
      setNewSuggestion("")
    }
  }

  // Modify the searchForParentSpecs function to ensure it returns complete specification objects
  const searchForParentSpecs = async (term: string) => {
    console.log("[TabsDialog] Searching for parent specs with term:", term)
    if (!term.trim()) {
      setSearchParentResults([])
      return
    }

    setIsSearchingParents(true)
    try {
      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
      if (!response.ok) throw new Error("Failed to search specifications")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []

      // Log the search results for debugging
      console.log("[TabsDialog] Parent spec search results:", results)

      // Ensure we have complete specification objects
      setSearchParentResults(results)
    } catch (error) {
      console.error("[TabsDialog] Error searching for parent specifications:", error)
      toast.error("Failed to search for specifications")
    } finally {
      setIsSearchingParents(false)
    }
  }

  // Modified selectParentSpec function to allow specifications with subspecifications to be parents
  const selectParentSpec = (spec: Specification) => {
    console.log("[TabsDialog] Attempting to select parent specification:", spec)

    // Validate the specification object
    if (!spec || !spec.id) {
      console.error("[TabsDialog] Invalid specification object:", spec)
      toast.error("Invalid specification selected")
      return
    }

    // Check for circular reference
    if (spec.id === subSpecification.id) {
      toast.warning("A specification cannot be its own parent.")
      return
    }

    console.log("[TabsDialog] Selected parent specification:", spec)
    setSubSpecParent(spec)
    setSearchParentTerm("")
    setSearchParentResults([])

    // Initialize a new subspecification with the parent ID
    setSubSpecification({
      ...subSpecification,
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
      parentId: spec.id, // Set the parentId from the selected parent
      selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
      groupId: spec.specificationGroupId || "",
    })

    console.log("[TabsDialog] Parent specification selected successfully:", spec.name)
  }

  // Update the checkNameExists function to be more thorough
  const checkNameExists = async (name: string): Promise<boolean> => {
    console.log("[TabsDialog] Checking if name exists:", name)
    if (!name.trim()) return false

    try {
      setIsCheckingName(true)
      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
      if (!response.ok) throw new Error("Failed to check specification name")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []

      // Check for exact name match (case insensitive)
      const nameExists = results.some((spec: Specification) => spec.name.toLowerCase() === name.toLowerCase())
      console.log("[TabsDialog] Name exists check result:", nameExists)

      return nameExists
    } catch (error) {
      console.error("[TabsDialog] Error checking specification name:", error)
      // If there's an error checking, assume it might exist to be safe
      return true
    } finally {
      setIsCheckingName(false)
    }
  }

  // Add a new function to search for specifications
  const searchForSpecifications = async (term: string) => {
    console.log("[TabsDialog] Searching for specifications with term:", term)
    if (!term.trim()) {
      return []
    }

    try {
      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
      if (!response.ok) throw new Error("Failed to search specifications")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []
      console.log("[TabsDialog] Search results:", results)
      return results
    } catch (error) {
      console.error("[TabsDialog] Error searching for specifications:", error)
      toast.error("Failed to search for specifications")
      return []
    }
  }

  // Update the handleAddSpecification function to handle unique constraint errors better
  const handleAddSpecification = async () => {
    console.log("[TabsDialog] Adding new specification:", newSpecification)
    try {
      // Check if the name is empty
      if (!newSpecification.name.trim()) {
        toast.error("Specification name cannot be empty")
        return
      }

      // Check if a specification with this name already exists
      const nameExists = await checkNameExists(newSpecification.name)
      if (nameExists) {
        toast.error(
          `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
        )
        return
      }

      // Prepare the specification data
      const specData = {
        name: newSpecification.name,
        type: newSpecification.type,
        isRequired: newSpecification.isRequired,
        isActive: newSpecification.isActive,
        suggestions: newSpecification.suggestions,
        allowCustom: newSpecification.allowCustom,
        priority: newSpecification.priority || 0,
        allowedUnits: newSpecification.hasDimension ? newSpecification.selectedUnits || [] : [],
        hasDimension: newSpecification.hasDimension,
        hasSubSpecification: false,
      }

      // Add service ID if it exists
      if (newSpecification.groupId) {
        specData.serviceId = newSpecification.groupId
      }

      console.log("[TabsDialog] Sending specification data:", specData)

      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(specData),
      })

      const responseData = await response.json()
      console.log("[TabsDialog] API RESPONSE:", responseData)

      if (!response.ok) {
        // Check if it's a unique constraint error
        if (
          responseData.code === "P2002" ||
          responseData.message?.includes("Unique constraint failed") ||
          responseData.meta?.target?.includes("name")
        ) {
          throw new Error(
            `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
          )
        }
        throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
      }

      toast.success("New specification added successfully.")
      onOpenChange(false)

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

      onAdd() // Refresh the list
    } catch (error) {
      console.error("[TabsDialog] Error adding specification:", error)
      toast.error(`Failed to add new specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  // Also update the handleAddSubSpecification function with similar error handling
  const handleAddSubSpecification = async () => {
    console.log("[TabsDialog] Adding new subspecification:", subSpecification)
    try {
      if (!subSpecParent) {
        toast.error("Please select a parent specification")
        return
      }

      // Check if the name is empty
      if (!subSpecification.name.trim()) {
        toast.error("Specification name cannot be empty")
        return
      }

      // Double-check if a specification with this name already exists
      const nameExists = await checkNameExists(subSpecification.name)
      if (nameExists) {
        toast.error(
          `A specification with the name "${subSpecification.name}" already exists. Please use a different name.`,
        )
        return
      }

      // Verify that the parent specification still exists
      try {
        const checkResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecParent.id}`)
        if (!checkResponse.ok) {
          if (checkResponse.status === 404) {
            toast.error("The parent specification no longer exists. It may have been deleted.")
            onOpenChange(false)
            return
          }
          throw new Error(`Failed to verify parent specification: HTTP error ${checkResponse.status}`)
        }
      } catch (checkError) {
        console.error("[TabsDialog] Error verifying parent specification:", checkError)
        toast.error("Failed to verify if the parent specification still exists. Please try again.")
        return
      }

      // Create the subspecification with a direct parentId reference
      const subSpecData = {
        name: subSpecification.name,
        type: subSpecification.type,
        isRequired: subSpecification.isRequired,
        isActive: subSpecification.isActive,
        suggestions: subSpecification.suggestions,
        allowCustom: subSpecification.allowCustom,
        priority: subSpecification.priority || 0,
        allowedUnits: subSpecification.hasDimension ? subSpecification.selectedUnits : [],
        hasDimension: subSpecification.hasDimension,
        hasSubSpecification: false, // Initialize with false, can be updated later
        parentId: subSpecParent.id, // Ensure parentId is included
        serviceId: subSpecParent.specificationGroupId || null, // Use serviceId instead of specificationGroupId
      }

      console.log("[TabsDialog] Sending subspecification data with parentId:", subSpecData)

      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(subSpecData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error("[TabsDialog] Error response from server:", errorData)

        // Handle unique constraint error specifically
        if (
          errorData.code === "P2002" ||
          errorData.message?.includes("Unique constraint failed") ||
          errorData.meta?.target?.includes("name")
        ) {
          throw new Error(
            `A specification with the name "${subSpecification.name}" already exists. Please use a different name.`,
          )
        }

        throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
      }

      const responseData = await response.json()
      console.log("[TabsDialog] API RESPONSE:", responseData)

      // Now update the parent to indicate it has subspecifications
      // Only update the hasSubSpecification field, don't modify anything else
      const updateParentResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecParent.id}`, {
        method: "PUT", // Use PATCH to only update specific fields
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          hasSubSpecification: true,
        }),
      })

      if (!updateParentResponse.ok) {
        console.error("[TabsDialog] Warning: Failed to update parent specification's hasSubSpecification field")
      }

      toast.success("New subspecification added successfully.")
      onOpenChange(false)
      setSubSpecParent(null)

      // Reset form
      setSubSpecification({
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

      onAdd() // Refresh the list
    } catch (error) {
      console.error("[TabsDialog] Error adding subspecification:", error)
      toast.error(`Failed to add new subspecification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  // Reset state when dialog closes
  const handleOpenChange = (open: boolean) => {
    console.log("[TabsDialog] Dialog open state changed:", open)
    if (!open) {
      // Reset all state
      setSubSpecParent(null)
      setSearchParentTerm("")
      setSearchParentResults([])
      setActiveTab("create")
    }
    onOpenChange(open)
  }

  useEffect(() => {
    // Check if we should open the subspecification tab
    const shouldOpenSubspecTab = localStorage.getItem("openSubspecTab") === "true"
    if (shouldOpenSubspecTab) {
      console.log("[TabsDialog] Opening subspecification tab from localStorage flag")
      setActiveTab("subspecification")
      localStorage.removeItem("openSubspecTab")
    }
  }, [isOpen])

  // Function to handle selecting a parent specification
  const handleSelectParentSpec = (spec: Specification) => {
    console.log("[TabsDialog] Select button clicked for:", spec.name)
    selectParentSpec(spec)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Specification</DialogTitle>
        </DialogHeader>

        <Tabs
          value={activeTab}
          onValueChange={(value) => {
            console.log("[TabsDialog] Active tab changed to:", value)
            setActiveTab(value)
          }}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="create" className="px-4 py-2">
              Create Specification
            </TabsTrigger>
            <TabsTrigger value="subspecification" className="px-4 py-2">
              Add Subspecification
            </TabsTrigger>
          </TabsList>

          {/* Create Specification Tab */}
          <TabsContent value="create" className="space-y-4 py-4">
            <div className="grid gap-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  value={newSpecification.name}
                  onChange={(e) => {
                    console.log("[TabsDialog] New spec name changed:", e.target.value)
                    setNewSpecification({ ...newSpecification, name: e.target.value })
                  }}
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-centerr gap-4">
                <Label htmlFor="type" className="text-right">
                  Type
                </Label>
                <Select
                  value={newSpecification.type}
                  onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
                    console.log("[TabsDialog] Type changed:", value)
                    setNewSpecification({ ...newSpecification, type: value })
                  }}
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
                    <div className="col-span-3 flex space-x-2">
                      <Input
                        id="suggestions"
                        value={newSuggestion}
                        onChange={(e) => setNewSuggestion(e.target.value)}
                        placeholder="Enter a suggestion"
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

                  {newSpecification.suggestions.length > 0 && (
                    <div className="grid grid-cols-4 items-start gap-4">
                      <div className="text-right">
                        <Label>Current Suggestions</Label>
                      </div>
                      <div className="col-span-3 border rounded-md p-2 max-h-[150px] overflow-y-auto">
                        {newSpecification.suggestions.map((suggestion, index) => (
                          <div key={index} className="flex justify-between items-center py-1 border-b last:border-b-0">
                            <span>{suggestion}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                console.log("[TabsDialog] Removing suggestion at index:", index)
                                setNewSpecification({
                                  ...newSpecification,
                                  suggestions: newSpecification.suggestions.filter((_, i) => i !== index),
                                })
                              }}
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="new-allow-custom" className="text-right">
                      Allow Custom Input
                    </Label>
                    <div className="col-span-3 flex items-center gap-2">
                      <Checkbox
                        id="new-allow-custom"
                        checked={newSpecification.allowCustom || false}
                        onCheckedChange={(checked) => {
                          console.log("[TabsDialog] Allow custom changed:", checked)
                          setNewSpecification({ ...newSpecification, allowCustom: checked as boolean })
                        }}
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
                  onValueChange={(value) => {
                    console.log("[TabsDialog] Group ID changed:", value)
                    setNewSpecification({ ...newSpecification, groupId: value })
                  }}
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
                  onChange={(e) => {
                    console.log("[TabsDialog] Priority changed:", e.target.value)
                    setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
                  }}
                  className="col-span-3"
                  min="0"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="has-dimension" className="text-right">
                  Has Dimension
                </Label>
                <Checkbox
                  id="has-dimension"
                  checked={newSpecification.hasDimension || false}
                  onCheckedChange={(checked) => {
                    console.log("[TabsDialog] Has dimension changed:", checked)
                    setNewSpecification({
                      ...newSpecification,
                      hasDimension: checked as boolean,
                      // If hasDimension is unchecked, clear the unit
                      unit: checked ? newSpecification.unit : null,
                    })
                  }}
                />
              </div>

              {newSpecification.hasDimension && (
                <div className="grid grid-cols-4 items-start gap-4">
                  <Label className="text-right pt-2">Units</Label>
                  <div className="col-span-3">
                    <div className="border rounded-md p-3">
                      <div className="space-y-2">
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
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Selected units: {(newSpecification.selectedUnits || []).join(", ") || "None"}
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
                  onCheckedChange={(checked) => {
                    console.log("[TabsDialog] isRequired changed:", checked)
                    setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
                  }}
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="isActive" className="text-right">
                  Active
                </Label>
                <Checkbox
                  id="isActive"
                  checked={newSpecification.isActive}
                  onCheckedChange={(checked) => {
                    console.log("[TabsDialog] isActive changed:", checked)
                    setNewSpecification({ ...newSpecification, isActive: checked as boolean })
                  }}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button onClick={handleAddSpecification}>Save Specification</Button>
            </div>
          </TabsContent>

          {/* Subspecification Tab */}
          <TabsContent value="subspecification" className="space-y-4 py-4">
            {!subSpecParent ? (
              <div className="space-y-4">
                {!hasSpecifications ? (
                  <div className="space-y-4 text-center">
                    <div className="text-sm text-muted-foreground py-4">
                      No specifications are available to use as parents.
                    </div>
                    <Button
                      onClick={() => {
                        console.log("[TabsDialog] Switching to create tab")
                        setActiveTab("create")
                      }}
                      className="w-full"
                    >
                      Create Specification First
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="search-parent">Search for Parent Specification</Label>
                      <div className="flex space-x-2">
                        <Input
                          id="search-parent"
                          value={searchParentTerm}
                          onChange={(e) => {
                            console.log("[TabsDialog] Parent search term changed:", e.target.value)
                            setSearchParentTerm(e.target.value)
                            if (e.target.value.trim().length > 0) {
                              searchForParentSpecs(e.target.value)
                            } else {
                              setSearchParentResults([])
                            }
                          }}
                          placeholder="Search for a parent specification"
                        />
                      </div>
                    </div>

                    {isSearchingParents && <div className="text-sm text-muted-foreground">Searching...</div>}

                    {searchParentTerm.trim().length > 0 && !isSearchingParents && (
                      <>
                        {searchParentResults.length > 0 ? (
                          <div className="border rounded-md p-2 max-h-[300px] overflow-y-auto">
                            {searchParentResults.map((spec) => (
                              <div
                                key={spec.id}
                                className="flex items-center justify-between py-2 border-b last:border-b-0"
                              >
                                <div>
                                  <div className="font-medium">{spec.name}</div>
                                  <div className="text-sm text-muted-foreground">
                                    Type: {formatSpecificationType(spec.type)} | Service:{" "}
                                    {spec.specificationGroupName || "None"}
                                    {spec.hasSubSpecification && (
                                      <span className="ml-2 text-blue-500">(Has subspecifications)</span>
                                    )}
                                  </div>
                                </div>
                                <Button onClick={() => handleSelectParentSpec(spec)} size="sm" variant="outline">
                                  Select
                                </Button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="text-sm text-muted-foreground">
                              No specifications found matching {searchParentTerm}.
                            </div>
                            <div className="flex space-x-2 mt-2">
                              <Button
                                onClick={() => {
                                  console.log("[TabsDialog] Clearing parent search")
                                  setSearchParentTerm("")
                                }}
                                variant="outline"
                                className="flex-1"
                              >
                                Clear Search
                              </Button>
                              <Button
                                onClick={() => {
                                  console.log("[TabsDialog] Switching to create tab")
                                  setActiveTab("create")
                                }}
                                variant="outline"
                                className="flex-1"
                              >
                                Create New
                              </Button>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-muted p-3 rounded-md mb-4">
                  <div className="font-medium">Parent: {subSpecParent.name}</div>
                  <div className="text-sm text-muted-foreground">
                    Type: {formatSpecificationType(subSpecParent.type)} | Service:{" "}
                    {subSpecParent.specificationGroupName || "None"}
                    {subSpecParent.hasSubSpecification && (
                      <span className="ml-2 text-blue-500">(Has subspecifications)</span>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2"
                    onClick={() => {
                      console.log("[TabsDialog] Clearing parent selection")
                      setSubSpecParent(null)
                    }}
                  >
                    Change Parent
                  </Button>
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="subspec-name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="subspec-name"
                    value={subSpecification.name}
                    onChange={(e) => {
                      console.log("[TabsDialog] Subspec name changed:", e.target.value)
                      setSubSpecification({ ...subSpecification, name: e.target.value })
                    }}
                    className="col-span-3"
                  />
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="subspec-type" className="text-right">
                    Type
                  </Label>
                  <Select
                    value={subSpecification.type}
                    onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => {
                      console.log("[TabsDialog] Subspec type changed:", value)
                      setSubSpecification({ ...subSpecification, type: value })
                    }}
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

                {subSpecification.type === "DROPDOWN" && (
                  <>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="subspec-suggestions" className="text-right">
                        Suggestions
                      </Label>
                      <Input
                        id="subspec-suggestions"
                        value={subSpecification.suggestions.join(", ")}
                        onChange={(e) => {
                          console.log("[TabsDialog] Subspec suggestions changed:", e.target.value)
                          setSubSpecification({
                            ...subSpecification,
                            suggestions: e.target.value.split(",").map((s) => s.trim()),
                          })
                        }}
                        className="col-span-3"
                        placeholder="Comma-separated values"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="subspec-allow-custom" className="text-right">
                        Allow Custom Input
                      </Label>
                      <div className="col-span-3 flex items-center gap-2">
                        <Checkbox
                          id="subspec-allow-custom"
                          checked={subSpecification.allowCustom || false}
                          onCheckedChange={(checked) => {
                            console.log("[TabsDialog] Subspec allow custom changed:", checked)
                            setSubSpecification({ ...subSpecification, allowCustom: checked as boolean })
                          }}
                        />
                        <span className="text-sm text-muted-foreground">
                          Allow users to enter custom values not in the suggestions list
                        </span>
                      </div>
                    </div>
                  </>
                )}

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="subspec-priority" className="text-right">
                    Priority
                  </Label>
                  <Input
                    id="subspec-priority"
                    type="number"
                    value={subSpecification.priority || 0}
                    onChange={(e) => {
                      console.log("[TabsDialog] Subspec priority changed:", e.target.value)
                      setSubSpecification({ ...subSpecification, priority: Number.parseInt(e.target.value) || 0 })
                    }}
                    className="col-span-3"
                    min="0"
                  />
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="subspec-has-dimension" className="text-right">
                    Has Dimension
                  </Label>
                  <Checkbox
                    id="subspec-has-dimension"
                    checked={subSpecification.hasDimension || false}
                    onCheckedChange={(checked) => {
                      console.log("[TabsDialog] Subspec has dimension changed:", checked)
                      setSubSpecification({
                        ...subSpecification,
                        hasDimension: checked as boolean,
                        unit: checked ? subSpecification.unit : null,
                      })
                    }}
                  />
                </div>

                {subSpecification.hasDimension && (
                  <div className="grid grid-cols-4 items-start gap-4">
                    <Label className="text-right pt-2">Units</Label>
                    <div className="col-span-3">
                      <div className="border rounded-md p-3">
                        <div className="space-y-2">
                          {availableUnits.map((unit) => (
                            <div key={unit} className="flex items-center space-x-2">
                              <Checkbox
                                id={`subspec-unit-${unit}`}
                                checked={(subSpecification.selectedUnits || []).includes(unit)}
                                onCheckedChange={() => toggleUnitSelectionSubSpec(unit)}
                              />
                              <Label htmlFor={`subspec-unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-2 text-sm text-muted-foreground">
                        Selected units: {subSpecification.selectedUnits?.join(", ") || "None"}
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="subspec-isRequired" className="text-right">
                    Required
                  </Label>
                  <Checkbox
                    id="subspec-isRequired"
                    checked={subSpecification.isRequired}
                    onCheckedChange={(checked) => {
                      console.log("[TabsDialog] Subspec isRequired changed:", checked)
                      setSubSpecification({ ...subSpecification, isRequired: checked as boolean })
                    }}
                  />
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="subspec-isActive" className="text-right">
                    Active
                  </Label>
                  <Checkbox
                    id="subspec-isActive"
                    checked={subSpecification.isActive}
                    onCheckedChange={(checked) => {
                      console.log("[TabsDialog] Subspec isActive changed:", checked)
                      setSubSpecification({ ...subSpecification, isActive: checked as boolean })
                    }}
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      console.log("[TabsDialog] Going back to parent selection")
                      setSubSpecParent(null)
                    }}
                  >
                    Back
                  </Button>
                  <Button onClick={handleAddSubSpecification} disabled={isCheckingName}>
                    {isCheckingName ? "Checking..." : "Save Subspecification"}
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}

