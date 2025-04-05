

// "use client"

// import { useState } from "react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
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

// interface SubSpecificationDialogProps {
//   isOpen: boolean
//   onOpenChange: (isOpen: boolean) => void
//   specGroups: SpecificationGroup[]
//   availableUnits: string[]
//   hasSpecifications: boolean
//   onAdd: () => void
//   onOpenNewDialog: () => void
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function SubSpecificationDialog({
//   isOpen,
//   onOpenChange,
//   specGroups,
//   availableUnits,
//   hasSpecifications,
//   onAdd,
//   onOpenNewDialog,
// }: SubSpecificationDialogProps) {
//   const [subSpecParent, setSubSpecParent] = useState<Specification | null>(null)
//   const [searchParentTerm, setSearchParentTerm] = useState("")
//   const [searchParentResults, setSearchParentResults] = useState<Specification[]>([])
//   const [isSearchingParents, setIsSearchingParents] = useState(false)
//   const [isCheckingName, setIsCheckingName] = useState(false)

//   const [newSpecification, setNewSpecification] = useState({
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

//   // Format specification type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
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

//   // Select a parent specification
//   const selectParentSpec = (spec: Specification) => {
//     setSubSpecParent(spec)
//     setSearchParentTerm("")
//     setSearchParentResults([])

//     // Initialize a new subspecification with the parent ID
//     setNewSpecification({
//       ...newSpecification,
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

//   // Toggle unit selection
//   const toggleUnitSelectionNew = (unit: string) => {
//     setNewSpecification((prev) => {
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

//   // Modify the handleAddSubSpecification function to match backend expectations
//   const handleAddSubSpecification = async () => {
//     try {
//       if (!subSpecParent) {
//         toast.error("Please select a parent specification")
//         return
//       }

//       // Check if the name is empty
//       if (!newSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
//       }

//       // Double-check if a specification with this name already exists
//       const nameExists = await checkNameExists(newSpecification.name)
//       if (nameExists) {
//         toast.error(
//           `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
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
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         allowedUnits: newSpecification.hasDimension ? newSpecification.selectedUnits : [],
//         hasDimension: newSpecification.hasDimension,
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
//             `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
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
//       console.error("Error adding subspecification:", error)
//       toast.error(`Failed to add new subspecification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Reset parent when dialog closes
//   const handleOpenChange = (open: boolean) => {
//     if (!open) {
//       setSubSpecParent(null)
//       setSearchParentTerm("")
//       setSearchParentResults([])
//     }
//     onOpenChange(open)
//   }

//   return (
//     <Dialog open={isOpen} onOpenChange={handleOpenChange}>
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Add Subspecification</DialogTitle>
//         </DialogHeader>

//         {!subSpecParent ? (
//           <div className="space-y-4 py-4">
//             {!hasSpecifications ? (
//               <div className="space-y-4 text-center">
//                 <div className="text-sm text-muted-foreground py-4">
//                   No specifications are available to use as parents.
//                 </div>
//                 <Button
//                   onClick={() => {
//                     onOpenChange(false)
//                     onOpenNewDialog()
//                   }}
//                   className="w-full"
//                 >
//                   Create Specification
//                 </Button>
//               </div>
//             ) : (
//               <>
//                 <div className="space-y-2">
//                   <Label htmlFor="search-parent">Search for Parent Specification</Label>
//                   <div className="flex space-x-2">
//                     <Input
//                       id="search-parent"
//                       value={searchParentTerm}
//                       onChange={(e) => {
//                         setSearchParentTerm(e.target.value)
//                         if (e.target.value.trim().length > 0) {
//                           searchForParentSpecs(e.target.value)
//                         } else {
//                           setSearchParentResults([])
//                         }
//                       }}
//                       placeholder="Search for a parent specification"
//                     />
//                   </div>
//                 </div>

//                 {isSearchingParents && <div className="text-sm text-muted-foreground">Searching...</div>}

//                 {searchParentTerm.trim().length > 0 && !isSearchingParents && (
//                   <>
//                     {searchParentResults.length > 0 ? (
//                       <div className="border rounded-md p-2 max-h-[300px] overflow-y-auto">
//                         {searchParentResults.map((spec) => (
//                           <div
//                             key={spec.id}
//                             className="flex items-center justify-between py-2 border-b last:border-b-0"
//                           >
//                             <div>
//                               <div className="font-medium">{spec.name}</div>
//                               <div className="text-sm text-muted-foreground">
//                                 Type: {formatSpecificationType(spec.type)} | Service:{" "}
//                                 {spec.specificationGroupName || "None"}
//                               </div>
//                             </div>
//                             <Button onClick={() => selectParentSpec(spec)} size="sm" variant="outline">
//                               Select
//                             </Button>
//                           </div>
//                         ))}
//                       </div>
//                     ) : (
//                       <div className="space-y-2">
//                         <div className="text-sm text-muted-foreground">
//                           No specifications found matching "{searchParentTerm}".
//                         </div>
//                         <div className="flex space-x-2 mt-2">
//                           <Button onClick={() => setSearchParentTerm("")} variant="outline" className="flex-1">
//                             Clear Search
//                           </Button>
//                           <Button
//                             onClick={() => {
//                               onOpenChange(false)
//                               onOpenNewDialog()
//                             }}
//                             variant="outline"
//                             className="flex-1"
//                           >
//                             Create New
//                           </Button>
//                         </div>
//                       </div>
//                     )}
//                   </>
//                 )}
//               </>
//             )}
//           </div>
//         ) : (
//           <div className="space-y-4 py-4">
//             <div className="bg-muted p-3 rounded-md mb-4">
//               <div className="font-medium">Parent: {subSpecParent.name}</div>
//               <div className="text-sm text-muted-foreground">
//                 Type: {formatSpecificationType(subSpecParent.type)} | Service:{" "}
//                 {subSpecParent.specificationGroupName || "None"}
//               </div>
//               <Button variant="outline" size="sm" className="mt-2" onClick={() => setSubSpecParent(null)}>
//                 Change Parent
//               </Button>
//             </div>

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-name" className="text-right">
//                 Name
//               </Label>
//               <Input
//                 id="subspec-name"
//                 value={newSpecification.name}
//                 onChange={(e) => setNewSpecification({ ...newSpecification, name: e.target.value })}
//                 className="col-span-3"
//               />
//             </div>

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-type" className="text-right">
//                 Type
//               </Label>
//               <Select
//                 value={newSpecification.type}
//                 onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                   setNewSpecification({ ...newSpecification, type: value })
//                 }
//               >
//                 <SelectTrigger className="col-span-3">
//                   <SelectValue placeholder="Select type" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="TEXT">Text</SelectItem>
//                   <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                   <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             {newSpecification.type === "DROPDOWN" && (
//               <>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-suggestions" className="text-right">
//                     Suggestions
//                   </Label>
//                   <Input
//                     id="subspec-suggestions"
//                     value={newSpecification.suggestions.join(", ")}
//                     onChange={(e) =>
//                       setNewSpecification({
//                         ...newSpecification,
//                         suggestions: e.target.value.split(",").map((s) => s.trim()),
//                       })
//                     }
//                     className="col-span-3"
//                     placeholder="Comma-separated values"
//                   />
//                 </div>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-allow-custom" className="text-right">
//                     Allow Custom Input
//                   </Label>
//                   <div className="col-span-3 flex items-center gap-2">
//                     <Checkbox
//                       id="subspec-allow-custom"
//                       checked={newSpecification.allowCustom || false}
//                       onCheckedChange={(checked) =>
//                         setNewSpecification({ ...newSpecification, allowCustom: checked as boolean })
//                       }
//                     />
//                     <span className="text-sm text-muted-foreground">
//                       Allow users to enter custom values not in the suggestions list
//                     </span>
//                   </div>
//                 </div>
//               </>
//             )}

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-priority" className="text-right">
//                 Priority
//               </Label>
//               <Input
//                 id="subspec-priority"
//                 type="number"
//                 value={newSpecification.priority || 0}
//                 onChange={(e) =>
//                   setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
//                 }
//                 className="col-span-3"
//                 min="0"
//               />
//             </div>

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-has-dimension" className="text-right">
//                 Has Dimension
//               </Label>
//               <Checkbox
//                 id="subspec-has-dimension"
//                 checked={newSpecification.hasDimension || false}
//                 onCheckedChange={(checked) =>
//                   setNewSpecification({
//                     ...newSpecification,
//                     hasDimension: checked as boolean,
//                     unit: checked ? newSpecification.unit : null,
//                   })
//                 }
//               />
//             </div>

//             {newSpecification.hasDimension && (
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label className="text-right pt-2">Units</Label>
//                 <div className="col-span-3">
//                   <Select
//                     value={
//                       newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                     }
//                     onValueChange={(value) => {
//                       if (value !== "multiple") {
//                         setNewSpecification((prev) => ({
//                           ...prev,
//                           selectedUnits: [value],
//                           unit: [value],
//                         }))
//                       }
//                     }}
//                   >
//                     <SelectTrigger className="w-full">
//                       <SelectValue placeholder="Select units">
//                         {newSpecification.selectedUnits?.length === 0
//                           ? "Select units"
//                           : newSpecification.selectedUnits?.length === 1
//                             ? `${newSpecification.selectedUnits[0]} (${getUnitDisplayName(newSpecification.selectedUnits[0])})`
//                             : `${newSpecification.selectedUnits?.length} units selected`}
//                       </SelectValue>
//                     </SelectTrigger>
//                     <SelectContent>
//                       <div className="p-2 space-y-2">
//                         {availableUnits.map((unit) => (
//                           <div key={unit} className="flex items-center space-x-2">
//                             <Checkbox
//                               id={`subspec-unit-${unit}`}
//                               checked={(newSpecification.selectedUnits || []).includes(unit)}
//                               onCheckedChange={() => toggleUnitSelectionNew(unit)}
//                             />
//                             <Label htmlFor={`subspec-unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                           </div>
//                         ))}
//                       </div>
//                     </SelectContent>
//                   </Select>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
//                   </div>
//                 </div>
//               </div>
//             )}

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-isRequired" className="text-right">
//                 Required
//               </Label>
//               <Checkbox
//                 id="subspec-isRequired"
//                 checked={newSpecification.isRequired}
//                 onCheckedChange={(checked) =>
//                   setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
//                 }
//               />
//             </div>

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-isActive" className="text-right">
//                 Active
//               </Label>
//               <Checkbox
//                 id="subspec-isActive"
//                 checked={newSpecification.isActive}
//                 onCheckedChange={(checked) =>
//                   setNewSpecification({ ...newSpecification, isActive: checked as boolean })
//                 }
//               />
//             </div>

//             <div className="flex justify-end space-x-2 pt-4">
//               <Button variant="outline" onClick={() => onOpenChange(false)}>
//                 Cancel
//               </Button>
//               <Button onClick={handleAddSubSpecification} disabled={isCheckingName}>
//                 {isCheckingName ? "Checking..." : "Save Subspecification"}
//               </Button>
//             </div>
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   )
// }





















// "use client"

// import { useState } from "react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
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

// interface SubSpecificationDialogProps {
//   isOpen: boolean
//   onOpenChange: (isOpen: boolean) => void
//   specGroups: SpecificationGroup[]
//   availableUnits: string[]
//   hasSpecifications: boolean
//   onAdd: () => void
//   onOpenNewDialog: () => void
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function SubSpecificationDialog({
//   isOpen,
//   onOpenChange,
//   specGroups,
//   availableUnits,
//   hasSpecifications,
//   onAdd,
//   onOpenNewDialog,
// }: SubSpecificationDialogProps) {
//   const [subSpecParent, setSubSpecParent] = useState<Specification | null>(null)
//   const [searchParentTerm, setSearchParentTerm] = useState("")
//   const [searchParentResults, setSearchParentResults] = useState<Specification[]>([])
//   const [isSearchingParents, setIsSearchingParents] = useState(false)
//   const [isCheckingName, setIsCheckingName] = useState(false)

//   const [newSpecification, setNewSpecification] = useState({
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

//   // Format specification type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Modify the searchForParentSpecs function to ensure it returns complete specification objects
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

//       // Log the search results for debugging
//       console.log("Search results:", results)

//       // Ensure we have complete specification objects
//       setSearchParentResults(results)
//     } catch (error) {
//       console.error("Error searching for parent specifications:", error)
//       toast.error("Failed to search for specifications")
//     } finally {
//       setIsSearchingParents(false)
//     }
//   }

//   // Modify the selectParentSpec function to add more logging and error handling
//   const selectParentSpec = (spec: Specification) => {
//     console.log("Selecting parent specification:", spec)

//     // Validate the specification object
//     if (!spec || !spec.id) {
//       console.error("Invalid specification object:", spec)
//       toast.error("Invalid specification selected")
//       return
//     }

//     // Check if this spec already has subspecifications
//     if (spec.hasSubSpecification) {
//       toast.warning(`"${spec.name}" already has subspecifications and cannot be a parent.`)
//       return
//     }

//     // Check if this would create a circular reference
//     if (spec.id === newSpecification.id) {
//       toast.warning("A specification cannot be its own parent.")
//       return
//     }

//     setSubSpecParent(spec)
//     setSearchParentTerm("")
//     setSearchParentResults([])

//     // Initialize a new subspecification with the parent ID
//     setNewSpecification({
//       ...newSpecification,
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

//     console.log("Parent specification selected successfully:", spec.name)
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

//   // Toggle unit selection
//   const toggleUnitSelectionNew = (unit: string) => {
//     setNewSpecification((prev) => {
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

//   // Modify the handleAddSubSpecification function to match backend expectations
//   const handleAddSubSpecification = async () => {
//     try {
//       if (!subSpecParent) {
//         toast.error("Please select a parent specification")
//         return
//       }

//       // Check if the name is empty
//       if (!newSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
//       }

//       // Double-check if a specification with this name already exists
//       const nameExists = await checkNameExists(newSpecification.name)
//       if (nameExists) {
//         toast.error(
//           `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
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
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         allowedUnits: newSpecification.hasDimension ? newSpecification.selectedUnits : [],
//         hasDimension: newSpecification.hasDimension,
//         hasSubSpecification: false, // Subspecs cannot have their own subspecs
//         parentId: subSpecParent.id, // Ensure parentId is included
//         serviceId: subSpecParent.specificationGroupId || null, // Use serviceId instead of specificationGroupId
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
//             `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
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
//       console.error("Error adding subspecification:", error)
//       toast.error(`Failed to add new subspecification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Reset parent when dialog closes
//   const handleOpenChange = (open: boolean) => {
//     if (!open) {
//       setSubSpecParent(null)
//       setSearchParentTerm("")
//       setSearchParentResults([])
//     }
//     onOpenChange(open)
//   }

//   return (
//     <Dialog open={isOpen} onOpenChange={handleOpenChange}>
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Add Subspecification</DialogTitle>
//         </DialogHeader>

//         {!subSpecParent ? (
//           <div className="space-y-4 py-4">
//             {!hasSpecifications ? (
//               <div className="space-y-4 text-center">
//                 <div className="text-sm text-muted-foreground py-4">
//                   No specifications are available to use as parents.
//                 </div>
//                 <Button
//                   onClick={() => {
//                     onOpenChange(false)
//                     onOpenNewDialog()
//                   }}
//                   className="w-full"
//                 >
//                   Create Specification
//                 </Button>
//               </div>
//             ) : (
//               <>
//                 <div className="space-y-2">
//                   <Label htmlFor="search-parent">Search for Parent Specification</Label>
//                   <div className="flex space-x-2">
//                     <Input
//                       id="search-parent"
//                       value={searchParentTerm}
//                       onChange={(e) => {
//                         setSearchParentTerm(e.target.value)
//                         if (e.target.value.trim().length > 0) {
//                           searchForParentSpecs(e.target.value)
//                         } else {
//                           setSearchParentResults([])
//                         }
//                       }}
//                       placeholder="Search for a parent specification"
//                     />
//                   </div>
//                 </div>

//                 {isSearchingParents && <div className="text-sm text-muted-foreground">Searching...</div>}

//                 {searchParentTerm.trim().length > 0 && !isSearchingParents && (
//                   <>
//                     {searchParentResults.length > 0 ? (
//                       <div className="border rounded-md p-2 max-h-[300px] overflow-y-auto">
//                         {searchParentResults.map((spec) => (
//                           <div
//                             key={spec.id}
//                             className="flex items-center justify-between py-2 border-b last:border-b-0"
//                           >
//                             <div>
//                               <div className="font-medium">{spec.name}</div>
//                               <div className="text-sm text-muted-foreground">
//                                 Type: {formatSpecificationType(spec.type)} | Service:{" "}
//                                 {spec.specificationGroupName || "None"}
//                               </div>
//                             </div>
//                             <Button
//                               onClick={() => {
//                                 console.log("Select button clicked for:", spec.name)
//                                 selectParentSpec(spec)
//                               }}
//                               size="sm"
//                               variant="outline"
//                             >
//                               Select
//                             </Button>
//                           </div>
//                         ))}
//                       </div>
//                     ) : (
//                       <div className="space-y-2">
//                         <div className="text-sm text-muted-foreground">
//                           No specifications found matching "{searchParentTerm}".
//                         </div>
//                         <div className="flex space-x-2 mt-2">
//                           <Button onClick={() => setSearchParentTerm("")} variant="outline" className="flex-1">
//                             Clear Search
//                           </Button>
//                           <Button
//                             onClick={() => {
//                               onOpenChange(false)
//                               onOpenNewDialog()
//                             }}
//                             variant="outline"
//                             className="flex-1"
//                           >
//                             Create New
//                           </Button>
//                         </div>
//                       </div>
//                     )}
//                   </>
//                 )}
//               </>
//             )}
//           </div>
//         ) : (
//           <div className="space-y-4 py-4">
//             <div className="bg-muted p-3 rounded-md mb-4">
//               <div className="font-medium">Parent: {subSpecParent.name}</div>
//               <div className="text-sm text-muted-foreground">
//                 Type: {formatSpecificationType(subSpecParent.type)} | Service:{" "}
//                 {subSpecParent.specificationGroupName || "None"}
//               </div>
//               <Button variant="outline" size="sm" className="mt-2" onClick={() => setSubSpecParent(null)}>
//                 Change Parent
//               </Button>
//             </div>

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-name" className="text-right">
//                 Name
//               </Label>
//               <Input
//                 id="subspec-name"
//                 value={newSpecification.name}
//                 onChange={(e) => setNewSpecification({ ...newSpecification, name: e.target.value })}
//                 className="col-span-3"
//               />
//             </div>

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-type" className="text-right">
//                 Type
//               </Label>
//               <Select
//                 value={newSpecification.type}
//                 onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                   setNewSpecification({ ...newSpecification, type: value })
//                 }
//               >
//                 <SelectTrigger className="col-span-3">
//                   <SelectValue placeholder="Select type" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="TEXT">Text</SelectItem>
//                   <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                   <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             {newSpecification.type === "DROPDOWN" && (
//               <>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-suggestions" className="text-right">
//                     Suggestions
//                   </Label>
//                   <Input
//                     id="subspec-suggestions"
//                     value={newSpecification.suggestions.join(", ")}
//                     onChange={(e) =>
//                       setNewSpecification({
//                         ...newSpecification,
//                         suggestions: e.target.value.split(",").map((s) => s.trim()),
//                       })
//                     }
//                     className="col-span-3"
//                     placeholder="Comma-separated values"
//                   />
//                 </div>
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="subspec-allow-custom" className="text-right">
//                     Allow Custom Input
//                   </Label>
//                   <div className="col-span-3 flex items-center gap-2">
//                     <Checkbox
//                       id="subspec-allow-custom"
//                       checked={newSpecification.allowCustom || false}
//                       onCheckedChange={(checked) =>
//                         setNewSpecification({ ...newSpecification, allowCustom: checked as boolean })
//                       }
//                     />
//                     <span className="text-sm text-muted-foreground">
//                       Allow users to enter custom values not in the suggestions list
//                     </span>
//                   </div>
//                 </div>
//               </>
//             )}

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-priority" className="text-right">
//                 Priority
//               </Label>
//               <Input
//                 id="subspec-priority"
//                 type="number"
//                 value={newSpecification.priority || 0}
//                 onChange={(e) =>
//                   setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
//                 }
//                 className="col-span-3"
//                 min="0"
//               />
//             </div>

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-has-dimension" className="text-right">
//                 Has Dimension
//               </Label>
//               <Checkbox
//                 id="subspec-has-dimension"
//                 checked={newSpecification.hasDimension || false}
//                 onCheckedChange={(checked) =>
//                   setNewSpecification({
//                     ...newSpecification,
//                     hasDimension: checked as boolean,
//                     unit: checked ? newSpecification.unit : null,
//                   })
//                 }
//               />
//             </div>

//             {newSpecification.hasDimension && (
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label className="text-right pt-2">Units</Label>
//                 <div className="col-span-3">
//                   <Select
//                     value={
//                       newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                     }
//                     onValueChange={(value) => {
//                       if (value !== "multiple") {
//                         setNewSpecification((prev) => ({
//                           ...prev,
//                           selectedUnits: [value],
//                           unit: [value],
//                         }))
//                       }
//                     }}
//                   >
//                     <SelectTrigger className="w-full">
//                       <SelectValue placeholder="Select units">
//                         {newSpecification.selectedUnits?.length === 0
//                           ? "Select units"
//                           : newSpecification.selectedUnits?.length === 1
//                             ? `${newSpecification.selectedUnits[0]} (${getUnitDisplayName(newSpecification.selectedUnits[0])})`
//                             : `${newSpecification.selectedUnits?.length} units selected`}
//                       </SelectValue>
//                     </SelectTrigger>
//                     <SelectContent>
//                       <div className="p-2 space-y-2">
//                         {availableUnits.map((unit) => (
//                           <div key={unit} className="flex items-center space-x-2">
//                             <Checkbox
//                               id={`subspec-unit-${unit}`}
//                               checked={(newSpecification.selectedUnits || []).includes(unit)}
//                               onCheckedChange={() => toggleUnitSelectionNew(unit)}
//                             />
//                             <Label htmlFor={`subspec-unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                           </div>
//                         ))}
//                       </div>
//                     </SelectContent>
//                   </Select>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
//                   </div>
//                 </div>
//               </div>
//             )}

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-isRequired" className="text-right">
//                 Required
//               </Label>
//               <Checkbox
//                 id="subspec-isRequired"
//                 checked={newSpecification.isRequired}
//                 onCheckedChange={(checked) =>
//                   setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
//                 }
//               />
//             </div>

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="subspec-isActive" className="text-right">
//                 Active
//               </Label>
//               <Checkbox
//                 id="subspec-isActive"
//                 checked={newSpecification.isActive}
//                 onCheckedChange={(checked) =>
//                   setNewSpecification({ ...newSpecification, isActive: checked as boolean })
//                 }
//               />
//             </div>

//             <div className="flex justify-end space-x-2 pt-4">
//               <Button variant="outline" onClick={() => onOpenChange(false)}>
//                 Cancel
//               </Button>
//               <Button onClick={handleAddSubSpecification} disabled={isCheckingName}>
//                 {isCheckingName ? "Checking..." : "Save Subspecification"}
//               </Button>
//             </div>
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   )
// }











"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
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

interface SubSpecificationDialogProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  specGroups: SpecificationGroup[]
  availableUnits: string[]
  hasSpecifications: boolean
  onAdd: () => void
  onOpenNewDialog: () => void
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function SubSpecificationDialog({
  isOpen,
  onOpenChange,
  specGroups,
  availableUnits,
  hasSpecifications,
  onAdd,
  onOpenNewDialog,
}: SubSpecificationDialogProps) {
  const [subSpecParent, setSubSpecParent] = useState<Specification | null>(null)
  const [searchParentTerm, setSearchParentTerm] = useState("")
  const [searchParentResults, setSearchParentResults] = useState<Specification[]>([])
  const [isSearchingParents, setIsSearchingParents] = useState(false)
  const [isCheckingName, setIsCheckingName] = useState(false)

  const [newSpecification, setNewSpecification] = useState({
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

  // Format specification type display
  const formatSpecificationType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  // Modify the searchForParentSpecs function to ensure it returns complete specification objects
  const searchForParentSpecs = async (term: string) => {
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
      console.log("Search results:", results)

      // Ensure we have complete specification objects
      setSearchParentResults(results)
    } catch (error) {
      console.error("Error searching for parent specifications:", error)
      toast.error("Failed to search for specifications")
    } finally {
      setIsSearchingParents(false)
    }
  }

  // Modify the selectParentSpec function to remove the restriction on specifications with subspecifications
  const selectParentSpec = (spec: Specification) => {
    console.log("Selecting parent specification:", spec)

    // Validate the specification object
    if (!spec || !spec.id) {
      console.error("Invalid specification object:", spec)
      toast.error("Invalid specification selected")
      return
    }

    // Check if this would create a circular reference
    if (spec.id === newSpecification.id) {
      toast.warning("A specification cannot be its own parent.")
      return
    }

    setSubSpecParent(spec)
    setSearchParentTerm("")
    setSearchParentResults([])

    // Initialize a new subspecification with the parent ID
    setNewSpecification({
      ...newSpecification,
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

    console.log("Parent specification selected successfully:", spec.name)
  }

  // Check if a specification name already exists
  const checkNameExists = async (name: string): Promise<boolean> => {
    try {
      setIsCheckingName(true)
      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
      if (!response.ok) throw new Error("Failed to check specification name")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []

      // Check if any specification has the exact same name (case insensitive)
      const nameExists = results.some((spec: Specification) => spec.name.toLowerCase() === name.toLowerCase())

      return nameExists
    } catch (error) {
      console.error("Error checking specification name:", error)
      return false
    } finally {
      setIsCheckingName(false)
    }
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

  // Toggle unit selection
  const toggleUnitSelectionNew = (unit: string) => {
    setNewSpecification((prev) => {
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

      return {
        ...prev,
        selectedUnits: updatedUnits,
        unit: updatedUnits,
      }
    })
  }

  // Modify the handleAddSubSpecification function to match backend expectations
  const handleAddSubSpecification = async () => {
    try {
      if (!subSpecParent) {
        toast.error("Please select a parent specification")
        return
      }

      // Check if the name is empty
      if (!newSpecification.name.trim()) {
        toast.error("Specification name cannot be empty")
        return
      }

      // Double-check if a specification with this name already exists
      const nameExists = await checkNameExists(newSpecification.name)
      if (nameExists) {
        toast.error(
          `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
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
        console.error("Error verifying parent specification:", checkError)
        toast.error("Failed to verify if the parent specification still exists. Please try again.")
        return
      }

      // Create the subspecification with a direct parentId reference
      const subSpecData = {
        name: newSpecification.name,
        type: newSpecification.type,
        isRequired: newSpecification.isRequired,
        isActive: newSpecification.isActive,
        suggestions: newSpecification.suggestions,
        allowCustom: newSpecification.allowCustom,
        priority: newSpecification.priority || 0,
        allowedUnits: newSpecification.hasDimension ? newSpecification.selectedUnits : [],
        hasDimension: newSpecification.hasDimension,
        hasSubSpecification: false, // Subspecs cannot have their own subspecs
        parentId: subSpecParent.id, // Ensure parentId is included
        serviceId: subSpecParent.specificationGroupId || null, // Use serviceId instead of specificationGroupId
      }

      console.log("Sending subspecification data with parentId:", subSpecData)

      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(subSpecData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error("Error response from server:", errorData)

        // Handle unique constraint error specifically
        if (response.status === 400 && errorData.code === "P2002") {
          throw new Error(
            `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
          )
        }

        throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
      }

      const responseData = await response.json()
      console.log("API RESPONSE:", responseData)

      // Now update the parent to indicate it has subspecifications
      // Only update the hasSubSpecification field, don't modify anything else
      const updateParentResponse = await fetch(`${API_BASE_URL}/specifications/${subSpecParent.id}`, {
        method: "PATCH", // Use PATCH to only update specific fields
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          hasSubSpecification: true,
        }),
      })

      if (!updateParentResponse.ok) {
        console.error("Warning: Failed to update parent specification's hasSubSpecification field")
      }

      toast.success("New subspecification added successfully.")
      onOpenChange(false)
      setSubSpecParent(null)

      // Reset form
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
      console.error("Error adding subspecification:", error)
      toast.error(`Failed to add new subspecification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  // Reset parent when dialog closes
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setSubSpecParent(null)
      setSearchParentTerm("")
      setSearchParentResults([])
    }
    onOpenChange(open)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Subspecification</DialogTitle>
        </DialogHeader>

        {!subSpecParent ? (
          <div className="space-y-4 py-4">
            {!hasSpecifications ? (
              <div className="space-y-4 text-center">
                <div className="text-sm text-muted-foreground py-4">
                  No specifications are available to use as parents.
                </div>
                <Button
                  onClick={() => {
                    onOpenChange(false)
                    onOpenNewDialog()
                  }}
                  className="w-full"
                >
                  Create Specification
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
                              </div>
                            </div>
                            <Button
                              onClick={() => {
                                console.log("Select button clicked for:", spec.name)
                                selectParentSpec(spec)
                              }}
                              size="sm"
                              variant="outline"
                            >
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
                          <Button onClick={() => setSearchParentTerm("")} variant="outline" className="flex-1">
                            Clear Search
                          </Button>
                          <Button
                            onClick={() => {
                              onOpenChange(false)
                              onOpenNewDialog()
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
          <div className="space-y-4 py-4">
            <div className="bg-muted p-3 rounded-md mb-4">
              <div className="font-medium">Parent: {subSpecParent.name}</div>
              <div className="text-sm text-muted-foreground">
                Type: {formatSpecificationType(subSpecParent.type)} | Service:{" "}
                {subSpecParent.specificationGroupName || "None"}
              </div>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => setSubSpecParent(null)}>
                Change Parent
              </Button>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="subspec-name" className="text-right">
                Name
              </Label>
              <Input
                id="subspec-name"
                value={newSpecification.name}
                onChange={(e) => setNewSpecification({ ...newSpecification, name: e.target.value })}
                className="col-span-3"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="subspec-type" className="text-right">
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
                  <Label htmlFor="subspec-suggestions" className="text-right">
                    Suggestions
                  </Label>
                  <Input
                    id="subspec-suggestions"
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
                  <Label htmlFor="subspec-allow-custom" className="text-right">
                    Allow Custom Input
                  </Label>
                  <div className="col-span-3 flex items-center gap-2">
                    <Checkbox
                      id="subspec-allow-custom"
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
              <Label htmlFor="subspec-priority" className="text-right">
                Priority
              </Label>
              <Input
                id="subspec-priority"
                type="number"
                value={newSpecification.priority || 0}
                onChange={(e) =>
                  setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
                }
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
                checked={newSpecification.hasDimension || false}
                onCheckedChange={(checked) =>
                  setNewSpecification({
                    ...newSpecification,
                    hasDimension: checked as boolean,
                    unit: checked ? newSpecification.unit : null,
                  })
                }
              />
            </div>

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
                        setNewSpecification((prev) => ({
                          ...prev,
                          selectedUnits: [value],
                          unit: [value],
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
                              id={`subspec-unit-${unit}`}
                              checked={(newSpecification.selectedUnits || []).includes(unit)}
                              onCheckedChange={() => toggleUnitSelectionNew(unit)}
                            />
                            <Label htmlFor={`subspec-unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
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
              <Label htmlFor="subspec-isRequired" className="text-right">
                Required
              </Label>
              <Checkbox
                id="subspec-isRequired"
                checked={newSpecification.isRequired}
                onCheckedChange={(checked) =>
                  setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
                }
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="subspec-isActive" className="text-right">
                Active
              </Label>
              <Checkbox
                id="subspec-isActive"
                checked={newSpecification.isActive}
                onCheckedChange={(checked) =>
                  setNewSpecification({ ...newSpecification, isActive: checked as boolean })
                }
              />
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddSubSpecification} disabled={isCheckingName}>
                {isCheckingName ? "Checking..." : "Save Subspecification"}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

