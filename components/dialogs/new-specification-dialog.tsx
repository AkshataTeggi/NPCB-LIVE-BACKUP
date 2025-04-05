// "use client"

// import { useState } from "react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { toast } from "@/components/ui/toast"

// interface SpecificationGroup {
//   id: string
//   name: string
// }

// interface NewSpecificationProps {
//   isOpen: boolean
//   onOpenChange: (isOpen: boolean) => void
//   specGroups: SpecificationGroup[]
//   availableUnits: string[]
//   onAdd: () => void
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function NewSpecificationDialog({
//   isOpen,
//   onOpenChange,
//   specGroups,
//   availableUnits,
//   onAdd,
// }: NewSpecificationProps) {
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
//     linkedSubSpecs: [] as string[],
//     groupId: "",
//   })

//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [newSubSpec, setNewSubSpec] = useState("")
//   const [searchSubSpecTerm, setSearchSubSpecTerm] = useState("")
//   const [searchSubSpecResults, setSearchSubSpecResults] = useState<any[]>([])
//   const [isSearchingSubSpecs, setIsSearchingSubSpecs] = useState(false)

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

//   // Add function to remove a sub specification from new specification
//   const handleRemoveNewSubSpec = (index: number) => {
//     setNewSpecification((prev) => ({
//       ...prev,
//       newSubSpecifications: (prev.newSubSpecifications || []).filter((_, i) => i !== index),
//     }))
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

//   // Update the handleAddSpecification function to include subSpecs
//   const handleAddSpecification = async () => {
//     try {
//       console.log("Adding new specification with data:", newSpecification)
//       console.log("Linked subspecs:", newSpecification.subSpecifications)
//       console.log("New subspec names:", newSpecification.newSubSpecifications)

//       // Check if the name is empty
//       if (!newSpecification.name.trim()) {
//         toast.error("Specification name cannot be empty")
//         return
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
//         // Update to use allowedUnits for multiple unit selection
//         allowedUnits: newSpecification.hasDimension ? newSpecification.selectedUnits || [] : [],
//         hasDimension: newSpecification.hasDimension,
//         hasSubSpecification: false, // We no longer set this in the New dialog
//         parentId: null, // New specs created here are not subspecs
//         specificationGroupId: newSpecification.groupId || null,
//       }

//       console.log("SPEC ID:", newSpecification.groupId)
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
//         hasSubSpecification: false, // Always false for new specs now
//         newSubSpecifications: [],
//         subSpecifications: [],
//         parentId: null,
//         selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
//         linkedSubSpecs: [],
//         groupId: "",
//       })

//       onAdd() // Refresh the list
//     } catch (error) {
//       console.error("Error adding specification:", error)
//       toast.error(`Failed to add new specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   return (
//     <Dialog open={isOpen} onOpenChange={onOpenChange}>
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Add Board Specification</DialogTitle>
//         </DialogHeader>
//         <div className="grid gap-4 py-4">
//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="name" className="text-right">
//               Name
//             </Label>
//             <Input
//               id="name"
//               value={newSpecification.name}
//               onChange={(e) => setNewSpecification({ ...newSpecification, name: e.target.value })}
//               className="col-span-3"
//             />
//           </div>
//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="type" className="text-right">
//               Type
//             </Label>
//             <Select
//               value={newSpecification.type}
//               onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                 setNewSpecification({ ...newSpecification, type: value })
//               }
//             >
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="TEXT">Text</SelectItem>
//                 <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                 <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           {newSpecification.type === "DROPDOWN" && (
//             <>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="suggestions" className="text-right">
//                   Suggestions
//                 </Label>
//                 <Input
//                   id="suggestions"
//                   value={newSpecification.suggestions.join(", ")}
//                   onChange={(e) =>
//                     setNewSpecification({
//                       ...newSpecification,
//                       suggestions: e.target.value.split(",").map((s) => s.trim()),
//                     })
//                   }
//                   className="col-span-3"
//                   placeholder="Comma-separated values"
//                 />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="new-allow-custom" className="text-right">
//                   Allow Custom Input
//                 </Label>
//                 <div className="col-span-3 flex items-center gap-2">
//                   <Checkbox
//                     id="new-allow-custom"
//                     checked={newSpecification.allowCustom || false}
//                     onCheckedChange={(checked) =>
//                       setNewSpecification({ ...newSpecification, allowCustom: checked as boolean })
//                     }
//                   />
//                   <span className="text-sm text-muted-foreground">
//                     Allow users to enter custom values not in the suggestions list
//                   </span>
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="group" className="text-right">
//               Specification service
//             </Label>
//             <Select
//               value={newSpecification.groupId || ""}
//               onValueChange={(value) => setNewSpecification({ ...newSpecification, groupId: value })}
//             >
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select a service" />
//               </SelectTrigger>
//               <SelectContent>
//                 {specGroups && specGroups.length > 0 ? (
//                   specGroups.map((group) => (
//                     <SelectItem key={group.id} value={group.id}>
//                       {group.name}
//                     </SelectItem>
//                   ))
//                 ) : (
//                   <div className="p-2 text-muted-foreground">No groups available</div>
//                 )}
//               </SelectContent>
//             </Select>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="priority" className="text-right">
//               Priority
//             </Label>
//             <Input
//               id="priority"
//               type="number"
//               value={newSpecification.priority || 0}
//               onChange={(e) =>
//                 setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
//               }
//               className="col-span-3"
//               min="0"
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="has-dimension" className="text-right">
//               Has Dimension
//             </Label>
//             <Checkbox
//               id="has-dimension"
//               checked={newSpecification.hasDimension || false}
//               onCheckedChange={(checked) =>
//                 setNewSpecification({
//                   ...newSpecification,
//                   hasDimension: checked as boolean,
//                   // If hasDimension is unchecked, clear the unit
//                   unit: checked ? newSpecification.unit : null,
//                 })
//               }
//             />
//           </div>

//           {newSpecification.hasDimension && (
//             <div className="grid grid-cols-4 items-start gap-4">
//               <Label className="text-right pt-2">Units</Label>
//               <div className="col-span-3">
//                 <div className="border rounded-md p-3">
//                   <div className="space-y-2">
//                     {availableUnits.map((unit) => (
//                       <div key={unit} className="flex items-center space-x-2">
//                         <Checkbox
//                           id={`unit-${unit}`}
//                           checked={(newSpecification.selectedUnits || []).includes(unit)}
//                           onCheckedChange={() => toggleUnitSelectionNew(unit)}
//                         />
//                         <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//                 <div className="mt-2 text-sm text-muted-foreground">
//                   Selected units: {(newSpecification.selectedUnits || []).join(", ") || "None"}
//                 </div>
//               </div>
//             </div>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isRequired" className="text-right">
//               Required
//             </Label>
//             <Checkbox
//               id="isRequired"
//               checked={newSpecification.isRequired}
//               onCheckedChange={(checked) =>
//                 setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
//               }
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isActive" className="text-right">
//               Active
//             </Label>
//             <Checkbox
//               id="isActive"
//               checked={newSpecification.isActive}
//               onCheckedChange={(checked) => setNewSpecification({ ...newSpecification, isActive: checked as boolean })}
//             />
//           </div>
//         </div>
//         <Button onClick={handleAddSpecification}>Save</Button>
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

interface SpecificationGroup {
  id: string
  name: string
}

interface NewSpecificationProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  specGroups: SpecificationGroup[]
  availableUnits: string[]
  onAdd: () => void
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function NewSpecificationDialog({
  isOpen,
  onOpenChange,
  specGroups,
  availableUnits,
  onAdd,
}: NewSpecificationProps) {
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
    linkedSubSpecs: [] as string[],
    groupId: "",
  })

  const [newSuggestion, setNewSuggestion] = useState("")
  const [newSubSpec, setNewSubSpec] = useState("")
  const [searchSubSpecTerm, setSearchSubSpecTerm] = useState("")
  const [searchSubSpecResults, setSearchSubSpecResults] = useState<any[]>([])
  const [isSearchingSubSpecs, setIsSearchingSubSpecs] = useState(false)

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

  // Add function to remove a sub specification from new specification
  const handleRemoveNewSubSpec = (index: number) => {
    setNewSpecification((prev) => ({
      ...prev,
      newSubSpecifications: (prev.newSubSpecifications || []).filter((_, i) => i !== index),
    }))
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
        // Update to use allowedUnits for multiple unit selection
        allowedUnits: newSpecification.hasDimension ? newSpecification.selectedUnits || [] : [],
        hasDimension: newSpecification.hasDimension,
        hasSubSpecification: false, // We no longer set this in the New dialog
        parentId: null, // New specs created here are not subspecs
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
        hasSubSpecification: false, // Always false for new specs now
        newSubSpecifications: [],
        subSpecifications: [],
        parentId: null,
        selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
        linkedSubSpecs: [],
        groupId: "",
      })

      onAdd() // Refresh the list
    } catch (error) {
      console.error("Error adding specification:", error)
      toast.error(`Failed to add new specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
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
              onCheckedChange={(checked) => setNewSpecification({ ...newSpecification, isActive: checked as boolean })}
            />
          </div>
        </div>
        <Button onClick={handleAddSpecification}>Save</Button>
      </DialogContent>
    </Dialog>
  )
}

