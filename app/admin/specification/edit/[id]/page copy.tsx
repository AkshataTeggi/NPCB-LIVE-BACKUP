

// "use client"

// import { useEffect, useState } from "react"
// import { useRouter } from "next/navigation"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Pencil, Trash2, ArrowLeft } from "lucide-react"
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"


// // Update the EditingSpecification interface
// interface EditingSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null // This will be an array of units
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function EditSpecification({ params }: { params: { id: string } }) {
//   const router = useRouter()
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [specId, setSpecId] = useState<string>("")
//   const [specification, setSpecification] = useState<EditingSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"],
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")

//   useEffect(() => {
//     // Store the ID in state to avoid the async params issue
//     if (params.id) {
//       setSpecId(params.id as string)
//     }
//   }, [params])

//   useEffect(() => {
//     // Only fetch when we have a valid ID
//     if (specId) {
//       fetchSpecification()
//     }
//   }, [specId])

//   // Update the fetchSpecification function to handle unit as an array
//   const fetchSpecification = async () => {
//     try {
//       setIsLoading(true)
//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const data = await response.json()
//       console.log("Fetched specification:", data)

//       const specData = data.data || data

//       // Parse the unit into an array of selected units
//       const hasDimension = specData.unit !== null && specData.unit !== undefined
//       let selectedUnits: string[] = []

//       if (hasDimension) {
//         if (Array.isArray(specData.unit)) {
//           // If unit is already an array, use it directly
//           selectedUnits = [...specData.unit]
//         } else if (typeof specData.unit === "string") {
//           // If unit is a string like "MM,CM,INCH", split it into an array
//           selectedUnits = specData.unit.split(",")
//         } else {
//           // If unit is something else, convert it to a string and use as a single unit
//           selectedUnits = [String(specData.unit)]
//         }
//       }

//       setSpecification({
//         name: specData.name,
//         type: specData.type,
//         isRequired: specData.isRequired,
//         isActive: specData.isActive,
//         suggestions: [...specData.suggestions],
//         allowCustom: specData.allowCustom || false,
//         unit: hasDimension ? selectedUnits : null,
//         priority: specData.priority || 0,
//         hasDimension,
//         selectedUnits,
//       })
//     } catch (error) {
//       console.error("Error fetching specification:", error)
//       setError(`Failed to fetch specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
//     setSpecification((prev) => {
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
//       if (updatedUnits.length === 0) {
//         updatedUnits = ["MM"] // Default to MM if no units are selected
//       }

//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits, // Store as array directly
//       }
//     })
//   }

//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

//   const handleSaveSuggestionEdit = () => {
//     if (editingSuggestionIndex !== null && editingSuggestionValue.trim() !== "") {
//       setSpecification((prev) => ({
//         ...prev,
//         suggestions: prev.suggestions.map((suggestion, i) =>
//           i === editingSuggestionIndex ? editingSuggestionValue.trim() : suggestion,
//         ),
//       }))
//       setEditingSuggestionIndex(null)
//       setEditingSuggestionValue("")
//     }
//   }

//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

//   const handleAddSuggestion = () => {
//     if (newSuggestion.trim() !== "") {
//       setSpecification((prev) => ({
//         ...prev,
//         suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
//       }))
//       setNewSuggestion("")
//     }
//   }

//   // Update the handleUpdate function to handle unit as an array
//   const handleUpdate = async () => {
//     try {
//       console.log("Updating specification:", specification)

//       // Create a data object with all required fields
//       const updateData = {
//         name: specification.name,
//         type: specification.type,
//         isRequired: specification.isRequired,
//         isActive: specification.isActive,
//         suggestions: specification.suggestions,
//         allowCustom: specification.allowCustom,
//         priority: specification.priority || 0,
//         unit: specification.hasDimension ? specification.unit : null,
//       }

//       console.log("Sending update data:", updateData)

//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`, {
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

//       toast.success("Specification updated successfully.")

//       // Navigate back to the specifications list - updated path
//       router.push("/admin/specification")
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Update the handleCancel function to redirect to the specifications page
//   const handleCancel = () => {
//     router.push("/admin/specification")
//   }

//   if (isLoading) {
//     return <div className="container mx-auto py-10">Loading specification...</div>
//   }

//   if (error) {
//     return <div className="container mx-auto py-10 text-red-500">{error}</div>
//   }

//   // Unit labels
//   const unitLabels = {
//     INCH: "inches",
//     CM: "centimeters",
//     MM: "millimeters",
//   }

//   return (
//     <div className="container mx-auto py-10">
//       <div className="mb-6">
//         <Button variant="outline" onClick={handleCancel} className="flex items-center gap-2">
//           <ArrowLeft className="h-4 w-4" />
//           Back to Specifications
//         </Button>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle>Edit Specification</CardTitle>
//           <CardDescription>Update the details of this specification</CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="space-y-4">
//               <div>
//                 <Label htmlFor="edit-name">Name</Label>
//                 <Input
//                   id="edit-name"
//                   value={specification.name}
//                   onChange={(e) => setSpecification({ ...specification, name: e.target.value })}
//                   className="mt-1"
//                 />
//               </div>

//               <div>
//                 <Label htmlFor="edit-type">Type</Label>
//                 <Select
//                   value={specification.type}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
//                     setSpecification({ ...specification, type: value })
//                   }
//                 >
//                   <SelectTrigger id="edit-type" className="mt-1">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                     <SelectItem value="SELECT">Select</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div>
//                 <Label htmlFor="edit-priority">Priority</Label>
//                 <Input
//                   id="edit-priority"
//                   type="number"
//                   value={specification.priority || 0}
//                   onChange={(e) =>
//                     setSpecification({ ...specification, priority: Number.parseInt(e.target.value) || 0 })
//                   }
//                   className="mt-1"
//                   min="0"
//                 />
//               </div>
//             </div>

//             <div className="space-y-4">
//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-has-dimension"
//                   checked={specification.hasDimension || false}
//                   onCheckedChange={(checked) =>
//                     setSpecification({
//                       ...specification,
//                       hasDimension: checked as boolean,
//                       // If hasDimension is unchecked, clear the unit
//                       unit: checked ? specification.unit : null,
//                     })
//                   }
//                 />
//                 <Label htmlFor="edit-has-dimension">Has Dimension</Label>
//               </div>

//               {specification.hasDimension && (
//                 <div className="space-y-2 mt-2">
//                   <Label>Units</Label>
//                   <Select
//                     value={specification.selectedUnits?.length === 1 ? specification.selectedUnits[0] : "multiple"}
//                     onValueChange={(value) => {
//                       if (value !== "multiple") {
//                         // If a single unit is selected, update the selectedUnits array
//                         setSpecification((prev) => ({
//                           ...prev,
//                           selectedUnits: [value],
//                           unit: [value], // Store as array
//                         }))
//                       }
//                     }}
//                   >
//                     <SelectTrigger className="w-full">
//                       <SelectValue placeholder="Select units">
//                         {specification.selectedUnits?.length === 0
//                           ? "Select units"
//                           : specification.selectedUnits?.length === 1
//                             ? `${specification.selectedUnits[0]} (${specification.selectedUnits[0] === "MM" ? "millimeters" : specification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                             : `${specification.selectedUnits?.length} units selected`}
//                       </SelectValue>
//                     </SelectTrigger>
//                     <SelectContent>
//                       <div className="p-2 space-y-2">
//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="edit-unit-mm"
//                             checked={(specification.selectedUnits || []).includes("MM")}
//                             onCheckedChange={(checked) => toggleUnitSelection("MM")}
//                           />
//                           <Label htmlFor="edit-unit-mm">millimeters (MM)</Label>
//                         </div>
//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="edit-unit-cm"
//                             checked={(specification.selectedUnits || []).includes("CM")}
//                             onCheckedChange={(checked) => toggleUnitSelection("CM")}
//                           />
//                           <Label htmlFor="edit-unit-cm">centimeters (CM)</Label>
//                         </div>
//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="edit-unit-inch"
//                             checked={(specification.selectedUnits || []).includes("INCH")}
//                             onCheckedChange={() => toggleUnitSelection("INCH")}
//                           />
//                           <Label htmlFor="edit-unit-inch">inches (INCH)</Label>
//                         </div>
//                       </div>
//                     </SelectContent>
//                   </Select>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {specification.selectedUnits?.join(", ") || "None"}
//                   </div>
//                 </div>
//               )}

//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-isRequired"
//                   checked={specification.isRequired}
//                   onCheckedChange={(checked) => setSpecification({ ...specification, isRequired: checked as boolean })}
//                 />
//                 <Label htmlFor="edit-isRequired">Required</Label>
//               </div>

//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-isActive"
//                   checked={specification.isActive}
//                   onCheckedChange={(checked) => setSpecification({ ...specification, isActive: checked as boolean })}
//                 />
//                 <Label htmlFor="edit-isActive">Active</Label>
//               </div>
//             </div>
//           </div>

//           {(specification.type === "DROPDOWN" || specification.type === "SELECT") && (
//             <div className="space-y-4 pt-4 border-t">
//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-allow-custom"
//                   checked={specification.allowCustom || false}
//                   onCheckedChange={(checked) => setSpecification({ ...specification, allowCustom: checked as boolean })}
//                 />
//                 <Label htmlFor="edit-allow-custom" className="font-medium">
//                   Allow Custom Input
//                   <span className="block text-sm text-muted-foreground">
//                     Allow users to enter custom values not in the suggestions list
//                   </span>
//                 </Label>
//               </div>

//               <div>
//                 <Label htmlFor="suggestions">Suggestions</Label>
//                 <div className="flex space-x-2 mt-1">
//                   <Input
//                     id="suggestions"
//                     value={newSuggestion}
//                     onChange={(e) => setNewSuggestion(e.target.value)}
//                     placeholder="Enter a new suggestion"
//                     onKeyPress={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault()
//                         handleAddSuggestion()
//                       }
//                     }}
//                   />
//                   <Button onClick={handleAddSuggestion} type="button">
//                     Add
//                   </Button>
//                 </div>
//               </div>

//               {specification.suggestions.length > 0 && (
//                 <div>
//                   <Label className="block mb-2">Current Suggestions</Label>
//                   <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                     {specification.suggestions.map((suggestion, index) => (
//                       <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
//                         {editingSuggestionIndex === index ? (
//                           <div className="flex items-center w-full pr-2">
//                             <Input
//                               value={editingSuggestionValue}
//                               onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                               className="mr-2"
//                               autoFocus
//                               onKeyPress={(e) => {
//                                 if (e.key === "Enter") {
//                                   e.preventDefault()
//                                   handleSaveSuggestionEdit()
//                                 }
//                               }}
//                             />
//                             <div className="flex space-x-1">
//                               <Button
//                                 onClick={handleSaveSuggestionEdit}
//                                 size="sm"
//                                 variant="outline"
//                                 className="h-7 px-2"
//                               >
//                                 Save
//                               </Button>
//                               <Button
//                                 onClick={handleCancelSuggestionEdit}
//                                 size="sm"
//                                 variant="outline"
//                                 className="h-7 px-2"
//                               >
//                                 Cancel
//                               </Button>
//                             </div>
//                           </div>
//                         ) : (
//                           <>
//                             <span className="truncate w-[70%]">{suggestion}</span>
//                             <div className="flex space-x-2">
//                               <Button
//                                 onClick={() => handleEditSuggestion(index, suggestion)}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0"
//                               >
//                                 <Pencil className="h-4 w-4" />
//                                 <span className="sr-only">Edit</span>
//                               </Button>
//                               <Button
//                                 onClick={() => {
//                                   setSpecification((prev) => ({
//                                     ...prev,
//                                     suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                   }))
//                                 }}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </div>
//                           </>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}
//         </CardContent>
//         <CardFooter className="flex justify-end space-x-2">
//           <Button onClick={handleCancel} variant="outline">
//             Cancel
//           </Button>
//           <Button onClick={handleUpdate}>Save Changes</Button>
//         </CardFooter>
//       </Card>
//     </div>
//   )
// }









"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Pencil, Trash2, ArrowLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"


// Update the EditingSpecification interface
interface EditingSpecification {
  name: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
  isRequired: boolean
  isActive: boolean
  suggestions: string[]
  allowCustom: boolean
  unit?: string[] | null // This will be an array of units
  priority?: number
  hasDimension?: boolean
  selectedUnits?: string[] // For UI purposes only
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function EditSpecification({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [specId, setSpecId] = useState<string>("")
  const [specification, setSpecification] = useState<EditingSpecification>({
    name: "",
    type: "TEXT",
    isRequired: false,
    isActive: true,
    suggestions: [],
    allowCustom: true,
    unit: null,
    priority: 0,
    hasDimension: false,
    selectedUnits: ["MM"],
  })
  const [newSuggestion, setNewSuggestion] = useState("")
  const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
  const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
  const [units, setUnits] = useState<string[]>([]);
    const [selectedUnit, setSelectedUnit] = useState<string>("");
  
    useEffect(() => {
      const fetchUnits = async () => {
        try {
          const response = await fetch(`${API_BASE_URL}/specifications/units`);
          const result = await response.json();
          if (result.status === "success") {
            setUnits(result.data);
          }
        } catch (error) {
          console.error("Error fetching units:", error);
        }
      };
  
      fetchUnits();
    }, []);

  useEffect(() => {
    // Store the ID in state to avoid the async params issue
    if (params.id) {
      setSpecId(params.id as string)
    }
  }, [params])

  useEffect(() => {
    // Only fetch when we have a valid ID
    if (specId) {
      fetchSpecification()
    }
  }, [specId])

  // Update the fetchSpecification function to handle unit as an array
  const fetchSpecification = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      const data = await response.json()
      console.log("Fetched specification:", data)

      const specData = data.data || data

      // Parse the unit into an array of selected units
      const hasDimension = specData.unit !== null && specData.unit !== undefined
      let selectedUnits: string[] = []

      if (hasDimension) {
        if (Array.isArray(specData.unit)) {
          // If unit is already an array, use it directly
          selectedUnits = [...specData.unit]
        } else if (typeof specData.unit === "string") {
          // If unit is a string like "MM,CM,INCH", split it into an array
          selectedUnits = specData.unit.split(",")
        } else {
          // If unit is something else, convert it to a string and use as a single unit
          selectedUnits = [String(specData.unit)]
        }
      }

      setSpecification({
        name: specData.name,
        type: specData.type,
        isRequired: specData.isRequired,
        isActive: specData.isActive,
        suggestions: [...specData.suggestions],
        allowCustom: specData.allowCustom || false,
        unit: hasDimension ? selectedUnits : null,
        priority: specData.priority || 0,
        hasDimension,
        selectedUnits,
      })
    } catch (error) {
      console.error("Error fetching specification:", error)
      setError(`Failed to fetch specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsLoading(false)
    }
  }

  // Function to toggle a unit selection
  const toggleUnitSelection = (unit: string) => {
    setSpecification((prev) => {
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
      if (updatedUnits.length === 0) {
        updatedUnits = ["MM"] // Default to MM if no units are selected
      }

      return {
        ...prev,
        selectedUnits: updatedUnits,
        unit: updatedUnits, // Store as array directly
      }
    })
  }

  const handleEditSuggestion = (index: number, value: string) => {
    setEditingSuggestionIndex(index)
    setEditingSuggestionValue(value)
  }

  const handleSaveSuggestionEdit = () => {
    if (editingSuggestionIndex !== null && editingSuggestionValue.trim() !== "") {
      setSpecification((prev) => ({
        ...prev,
        suggestions: prev.suggestions.map((suggestion, i) =>
          i === editingSuggestionIndex ? editingSuggestionValue.trim() : suggestion,
        ),
      }))
      setEditingSuggestionIndex(null)
      setEditingSuggestionValue("")
    }
  }

  const handleCancelSuggestionEdit = () => {
    setEditingSuggestionIndex(null)
    setEditingSuggestionValue("")
  }

  const handleAddSuggestion = () => {
    if (newSuggestion.trim() !== "") {
      setSpecification((prev) => ({
        ...prev,
        suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
      }))
      setNewSuggestion("")
    }
  }

  // Update the handleUpdate function to handle unit as an array
  const handleUpdate = async () => {
    try {
      console.log("Updating specification:", specification)

      // Create a data object with all required fields
      const updateData = {
        name: specification.name,
        type: specification.type,
        isRequired: specification.isRequired,
        isActive: specification.isActive,
        suggestions: specification.suggestions,
        allowCustom: specification.allowCustom,
        priority: specification.priority || 0,
        unit: specification.hasDimension ? specification.unit : null,
      }

      console.log("Sending update data:", updateData)

      const response = await fetch(`${API_BASE_URL}/specifications/${specId}`, {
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

      toast.success("Specification updated successfully.")

      // Navigate back to the specifications list - updated path
      router.push("/admin/specification")
    } catch (error) {
      console.error("Error updating specification:", error)
      toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  // Update the handleCancel function to redirect to the specifications page
  const handleCancel = () => {
    router.push("/admin/specification")
  }

  if (isLoading) {
    return <div className="container mx-auto py-10">Loading specification...</div>
  }

  if (error) {
    return <div className="container mx-auto py-10 text-red-500">{error}</div>
  }

  // Unit labels
  const unitLabels = {
    INCH: "inches",
    CM: "centimeters",
    MM: "millimeters",
  }

  return (
    <div className="container mx-auto py-10">
      <div className="mb-6">
        <Button variant="outline" onClick={handleCancel} className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Specifications
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Edit Specification</CardTitle>
          <CardDescription>Update the details of this specification</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-name">Name</Label>
                <Input
                  id="edit-name"
                  value={specification.name}
                  onChange={(e) => setSpecification({ ...specification, name: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="edit-type">Type</Label>
                <Select
                  value={specification.type}
                  onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
                    setSpecification({ ...specification, type: value })
                  }
                >
                  <SelectTrigger id="edit-type" className="mt-1">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TEXT">Text</SelectItem>
                    <SelectItem value="CHECKBOX">Checkbox</SelectItem>
                    <SelectItem value="DROPDOWN">Dropdown</SelectItem>
                    <SelectItem value="SELECT">Select</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="edit-priority">Priority</Label>
                <Input
                  id="edit-priority"
                  type="number"
                  value={specification.priority || 0}
                  onChange={(e) =>
                    setSpecification({ ...specification, priority: Number.parseInt(e.target.value) || 0 })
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
                  checked={specification.hasDimension || false}
                  onCheckedChange={(checked) =>
                    setSpecification({
                      ...specification,
                      hasDimension: checked as boolean,
                      // If hasDimension is unchecked, clear the unit
                      unit: checked ? specification.unit : null,
                    })
                  }
                />
                <Label htmlFor="edit-has-dimension">Has Dimension</Label>
              </div>

              {specification.hasDimension && (
                <div className="space-y-2 mt-2">
                  <Label>Units</Label>
                  <Select
                    value={specification.selectedUnits?.length === 1 ? specification.selectedUnits[0] : "multiple"}
                    onValueChange={(value) => {
                      if (value !== "multiple") {
                        // If a single unit is selected, update the selectedUnits array
                        setSpecification((prev) => ({
                          ...prev,
                          selectedUnits: [value],
                          unit: [value], // Store as array
                        }))
                      }
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select units">
                        {specification.selectedUnits?.length === 0
                          ? "Select units"
                          : specification.selectedUnits?.length === 1
                            ? `${specification.selectedUnits[0]} (${specification.selectedUnits[0] === "MM" ? "millimeters" : specification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
                            : `${specification.selectedUnits?.length} units selected`}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <div className="p-2 space-y-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="edit-unit-mm"
                            checked={(specification.selectedUnits || []).includes("MM")}
                            onCheckedChange={(checked) => toggleUnitSelection("MM")}
                          />
                          <Label htmlFor="edit-unit-mm">millimeters (MM)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="edit-unit-cm"
                            checked={(specification.selectedUnits || []).includes("CM")}
                            onCheckedChange={(checked) => toggleUnitSelection("CM")}
                          />
                          <Label htmlFor="edit-unit-cm">centimeters (CM)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="edit-unit-inch"
                            checked={(specification.selectedUnits || []).includes("INCH")}
                            onCheckedChange={() => toggleUnitSelection("INCH")}
                          />
                          <Label htmlFor="edit-unit-inch">inches (INCH)</Label>
                        </div>
                      </div>
                    </SelectContent>
                  </Select>
                  <div className="mt-2 text-sm text-muted-foreground">
                    Selected units: {specification.selectedUnits?.join(", ") || "None"}
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="edit-isRequired"
                  checked={specification.isRequired}
                  onCheckedChange={(checked) => setSpecification({ ...specification, isRequired: checked as boolean })}
                />
                <Label htmlFor="edit-isRequired">Required</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="edit-isActive"
                  checked={specification.isActive}
                  onCheckedChange={(checked) => setSpecification({ ...specification, isActive: checked as boolean })}
                />
                <Label htmlFor="edit-isActive">Active</Label>
              </div>
            </div>
          </div>

          {(specification.type === "DROPDOWN" || specification.type === "SELECT") && (
            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="edit-allow-custom"
                  checked={specification.allowCustom || false}
                  onCheckedChange={(checked) => setSpecification({ ...specification, allowCustom: checked as boolean })}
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

              {specification.suggestions.length > 0 && (
                <div>
                  <Label className="block mb-2">Current Suggestions</Label>
                  <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
                    {specification.suggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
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
                                  setSpecification((prev) => ({
                                    ...prev,
                                    suggestions: prev.suggestions.filter((_, i) => i !== index),
                                  }))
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
        </CardContent>
        <CardFooter className="flex justify-end space-x-2">
          <Button onClick={handleCancel} variant="outline">
            Cancel
          </Button>
          <Button onClick={handleUpdate}>Save Changes</Button>
        </CardFooter>
      </Card>
    </div>
  )
}





























// "use client"

// import { useEffect, useState } from "react"
// import { useRouter } from "next/navigation"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Pencil, Trash2, ArrowLeft } from "lucide-react"
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"


// // Update the EditingSpecification interface
// interface EditingSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null // This will be an array of units
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function EditSpecification({ params }: { params: { id: string } }) {
//   const router = useRouter()
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [specId, setSpecId] = useState<string>("")
//   const [specification, setSpecification] = useState<EditingSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"],
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
//   const [units, setUnits] = useState<string[]>([]);
//   const [selectedUnit, setSelectedUnit] = useState<string>("");

//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`);
//         const result = await response.json();
//         if (result.status === "success") {
//           setUnits(result.data);
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error);
//       }
//     };

//     fetchUnits();
//   }, []);

//   useEffect(() => {
//     // Store the ID in state to avoid the async params issue
//     if (params.id) {
//       setSpecId(params.id as string)
//     }
//   }, [params])

//   useEffect(() => {
//     // Only fetch when we have a valid ID
//     if (specId) {
//       fetchSpecification()
//     }
//   }, [specId])

//   // Update the fetchSpecification function to handle unit as an array
//   const fetchSpecification = async () => {
//     try {
//       setIsLoading(true)
//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const data = await response.json()
//       console.log("Fetched specification:", data)

//       const specData = data.data || data

//       // Parse the unit into an array of selected units
//       const hasDimension = specData.unit !== null && specData.unit !== undefined
//       let selectedUnits: string[] = []

//       if (hasDimension) {
//         if (Array.isArray(specData.unit)) {
//           // If unit is already an array, use it directly
//           selectedUnits = [...specData.unit]
//         } else if (typeof specData.unit === "string") {
//           // If unit is a string like "MM,CM,INCH", split it into an array
//           selectedUnits = specData.unit.split(",")
//         } else {
//           // If unit is something else, convert it to a string and use as a single unit
//           selectedUnits = [String(specData.unit)]
//         }
//       }

//       setSpecification({
//         name: specData.name,
//         type: specData.type,
//         isRequired: specData.isRequired,
//         isActive: specData.isActive,
//         suggestions: [...specData.suggestions],
//         allowCustom: specData.allowCustom || false,
//         unit: hasDimension ? selectedUnits : null,
//         priority: specData.priority || 0,
//         hasDimension,
//         selectedUnits,
//       })
//     } catch (error) {
//       console.error("Error fetching specification:", error)
//       setError(`Failed to fetch specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }


//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

//   const handleSaveSuggestionEdit = () => {
//     if (editingSuggestionIndex !== null && editingSuggestionValue.trim() !== "") {
//       setSpecification((prev) => ({
//         ...prev,
//         suggestions: prev.suggestions.map((suggestion, i) =>
//           i === editingSuggestionIndex ? editingSuggestionValue.trim() : suggestion,
//         ),
//       }))
//       setEditingSuggestionIndex(null)
//       setEditingSuggestionValue("")
//     }
//   }

//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

//   const handleAddSuggestion = () => {
//     if (newSuggestion.trim() !== "") {
//       setSpecification((prev) => ({
//         ...prev,
//         suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
//       }))
//       setNewSuggestion("")
//     }
//   }

//   // Update the handleUpdate function to handle unit as an array
//   const handleUpdate = async () => {
//     try {
//       console.log("Updating specification:", specification)

//       // Create a data object with all required fields
//       const updateData = {
//         name: specification.name,
//         type: specification.type,
//         isRequired: specification.isRequired,
//         isActive: specification.isActive,
//         suggestions: specification.suggestions,
//         allowCustom: specification.allowCustom,
//         priority: specification.priority || 0,
//         unit: specification.hasDimension ? specification.unit : null,
//       }

//       console.log("Sending update data:", updateData)

//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`, {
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

//       toast.success("Specification updated successfully.")

//       // Navigate back to the specifications list - updated path
//       router.push("/admin/specification")
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Update the handleCancel function to redirect to the specifications page
//   const handleCancel = () => {
//     router.push("/admin/specification")
//   }

//   if (isLoading) {
//     return <div className="container mx-auto py-10">Loading specification...</div>
//   }

//   if (error) {
//     return <div className="container mx-auto py-10 text-red-500">{error}</div>
//   }


//   return (
//     <div className="container mx-auto py-10">
//       <div className="mb-6">
//         <Button variant="outline" onClick={handleCancel} className="flex items-center gap-2">
//           <ArrowLeft className="h-4 w-4" />
//           Back to Specifications
//         </Button>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle>Edit Specification</CardTitle>
//           <CardDescription>Update the details of this specification</CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="space-y-4">
//               <div>
//                 <Label htmlFor="edit-name">Name</Label>
//                 <Input
//                   id="edit-name"
//                   value={specification.name}
//                   onChange={(e) => setSpecification({ ...specification, name: e.target.value })}
//                   className="mt-1"
//                 />
//               </div>

//               <div>
//                 <Label htmlFor="edit-type">Type</Label>
//                 <Select
//                   value={specification.type}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
//                     setSpecification({ ...specification, type: value })
//                   }
//                 >
//                   <SelectTrigger id="edit-type" className="mt-1">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                     <SelectItem value="SELECT">Select</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div>
//                 <Label htmlFor="edit-priority">Priority</Label>
//                 <Input
//                   id="edit-priority"
//                   type="number"
//                   value={specification.priority || 0}
//                   onChange={(e) =>
//                     setSpecification({ ...specification, priority: Number.parseInt(e.target.value) || 0 })
//                   }
//                   className="mt-1"
//                   min="0"
//                 />
//               </div>
//             </div>

//             <div className="space-y-4">
//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-has-dimension"
//                   checked={specification.hasDimension || false}
//                   onCheckedChange={(checked) =>
//                     setSpecification({
//                       ...specification,
//                       hasDimension: checked as boolean,
//                       // If hasDimension is unchecked, clear the unit
//                       unit: checked ? specification.unit : null,
//                     })
//                   }
//                 />
//                 <Label htmlFor="edit-has-dimension">Has Dimension</Label>
//               </div>

//               {specification.hasDimension && (
//                 <div className="space-y-2 mt-2">
//                   <Label>Units</Label>
//                   <select
//                     id="unit"
//                     value={selectedUnit}
//                     onChange={(e) => setSelectedUnit(e.target.value)}
//                   >
//                     <option value="" disabled>
//                       Choose a unit
//                     </option>
//                     {units.map((unit) => (
//                       <option key={unit} value={unit}>
//                         {unit}
//                       </option>
//                     ))}
//                   </select>

//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {specification.selectedUnits?.join(", ") || "None"}
//                   </div>
//                 </div>
//               )}

//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-isRequired"
//                   checked={specification.isRequired}
//                   onCheckedChange={(checked) => setSpecification({ ...specification, isRequired: checked as boolean })}
//                 />
//                 <Label htmlFor="edit-isRequired">Required</Label>
//               </div>

//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-isActive"
//                   checked={specification.isActive}
//                   onCheckedChange={(checked) => setSpecification({ ...specification, isActive: checked as boolean })}
//                 />
//                 <Label htmlFor="edit-isActive">Active</Label>
//               </div>
//             </div>
//           </div>

//           {(specification.type === "DROPDOWN" || specification.type === "SELECT") && (
//             <div className="space-y-4 pt-4 border-t">
//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-allow-custom"
//                   checked={specification.allowCustom || false}
//                   onCheckedChange={(checked) => setSpecification({ ...specification, allowCustom: checked as boolean })}
//                 />
//                 <Label htmlFor="edit-allow-custom" className="font-medium">
//                   Allow Custom Input
//                   <span className="block text-sm text-muted-foreground">
//                     Allow users to enter custom values not in the suggestions list
//                   </span>
//                 </Label>
//               </div>

//               <div>
//                 <Label htmlFor="suggestions">Suggestions</Label>
//                 <div className="flex space-x-2 mt-1">
//                   <Input
//                     id="suggestions"
//                     value={newSuggestion}
//                     onChange={(e) => setNewSuggestion(e.target.value)}
//                     placeholder="Enter a new suggestion"
//                     onKeyPress={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault()
//                         handleAddSuggestion()
//                       }
//                     }}
//                   />
//                   <Button onClick={handleAddSuggestion} type="button">
//                     Add
//                   </Button>
//                 </div>
//               </div>

//               {specification.suggestions.length > 0 && (
//                 <div>
//                   <Label className="block mb-2">Current Suggestions</Label>
//                   <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                     {specification.suggestions.map((suggestion, index) => (
//                       <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
//                         {editingSuggestionIndex === index ? (
//                           <div className="flex items-center w-full pr-2">
//                             <Input
//                               value={editingSuggestionValue}
//                               onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                               className="mr-2"
//                               autoFocus
//                               onKeyPress={(e) => {
//                                 if (e.key === "Enter") {
//                                   e.preventDefault()
//                                   handleSaveSuggestionEdit()
//                                 }
//                               }}
//                             />
//                             <div className="flex space-x-1">
//                               <Button
//                                 onClick={handleSaveSuggestionEdit}
//                                 size="sm"
//                                 variant="outline"
//                                 className="h-7 px-2"
//                               >
//                                 Save
//                               </Button>
//                               <Button
//                                 onClick={handleCancelSuggestionEdit}
//                                 size="sm"
//                                 variant="outline"
//                                 className="h-7 px-2"
//                               >
//                                 Cancel
//                               </Button>
//                             </div>
//                           </div>
//                         ) : (
//                           <>
//                             <span className="truncate w-[70%]">{suggestion}</span>
//                             <div className="flex space-x-2">
//                               <Button
//                                 onClick={() => handleEditSuggestion(index, suggestion)}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0"
//                               >
//                                 <Pencil className="h-4 w-4" />
//                                 <span className="sr-only">Edit</span>
//                               </Button>
//                               <Button
//                                 onClick={() => {
//                                   setSpecification((prev) => ({
//                                     ...prev,
//                                     suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                   }))
//                                 }}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </div>
//                           </>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}
//         </CardContent>
//         <CardFooter className="flex justify-end space-x-2">
//           <Button onClick={handleCancel} variant="outline">
//             Cancel
//           </Button>
//           <Button onClick={handleUpdate}>Save Changes</Button>
//         </CardFooter>
//       </Card>
//     </div>
//   )
// }















// "use client"

// import { useEffect, useState } from "react"
// import { useRouter } from "next/navigation"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Pencil, Trash2, ArrowLeft } from "lucide-react"
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"


// // Update the EditingSpecification interface
// interface EditingSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null // This will be an array of units
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function EditSpecification({ params }: { params: { id: string } }) {
//   const router = useRouter()
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [specId, setSpecId] = useState<string>("")
//   const [specification, setSpecification] = useState<EditingSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"],
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
//   const [units, setUnits] = useState<string[]>([]);
//     const [selectedUnit, setSelectedUnit] = useState<string>("");

//     useEffect(() => {
//       const fetchUnits = async () => {
//         try {
//           const response = await fetch(`${API_BASE_URL}/specifications/units`);
//           const result = await response.json();
//           if (result.status === "success") {
//             setUnits(result.data);
//           }
//         } catch (error) {
//           console.error("Error fetching units:", error);
//         }
//       };

//       fetchUnits();
//     }, []);

//   useEffect(() => {
//     // Store the ID in state to avoid the async params issue
//     if (params.id) {
//       setSpecId(params.id as string)
//     }
//   }, [params])

//   useEffect(() => {
//     // Only fetch when we have a valid ID
//     if (specId) {
//       fetchSpecification()
//     }
//   }, [specId])

//   // Update the fetchSpecification function to handle unit as an array
//   const fetchSpecification = async () => {
//     try {
//       setIsLoading(true)
//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const data = await response.json()
//       console.log("Fetched specification:", data)

//       const specData = data.data || data

//       // Parse the unit into an array of selected units
//       const hasDimension = specData.unit !== null && specData.unit !== undefined
//       let selectedUnits: string[] = []

//       if (hasDimension) {
//         if (Array.isArray(specData.unit)) {
//           // If unit is already an array, use it directly
//           selectedUnits = [...specData.unit]
//         } else if (typeof specData.unit === "string") {
//           // If unit is a string like "MM,CM,INCH", split it into an array
//           selectedUnits = specData.unit.split(",")
//         } else {
//           // If unit is something else, convert it to a string and use as a single unit
//           selectedUnits = [String(specData.unit)]
//         }
//       }

//       setSpecification({
//         name: specData.name,
//         type: specData.type,
//         isRequired: specData.isRequired,
//         isActive: specData.isActive,
//         suggestions: [...specData.suggestions],
//         allowCustom: specData.allowCustom || false,
//         unit: hasDimension ? selectedUnits : null,
//         priority: specData.priority || 0,
//         hasDimension,
//         selectedUnits,
//       })
//     } catch (error) {
//       console.error("Error fetching specification:", error)
//       setError(`Failed to fetch specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
//     setSpecification((prev) => {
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
//       if (updatedUnits.length === 0) {
//         updatedUnits = ["MM"] // Default to MM if no units are selected
//       }

//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits, // Store as array directly
//       }
//     })
//   }

//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

//   const handleSaveSuggestionEdit = () => {
//     if (editingSuggestionIndex !== null && editingSuggestionValue.trim() !== "") {
//       setSpecification((prev) => ({
//         ...prev,
//         suggestions: prev.suggestions.map((suggestion, i) =>
//           i === editingSuggestionIndex ? editingSuggestionValue.trim() : suggestion,
//         ),
//       }))
//       setEditingSuggestionIndex(null)
//       setEditingSuggestionValue("")
//     }
//   }

//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

//   const handleAddSuggestion = () => {
//     if (newSuggestion.trim() !== "") {
//       setSpecification((prev) => ({
//         ...prev,
//         suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
//       }))
//       setNewSuggestion("")
//     }
//   }

//   // Update the handleUpdate function to handle unit as an array
//   const handleUpdate = async () => {
//     try {
//       console.log("Updating specification:", specification)

//       // Create a data object with all required fields
//       const updateData = {
//         name: specification.name,
//         type: specification.type,
//         isRequired: specification.isRequired,
//         isActive: specification.isActive,
//         suggestions: specification.suggestions,
//         allowCustom: specification.allowCustom,
//         priority: specification.priority || 0,
//         unit: specification.hasDimension ? specification.unit : null,
//       }

//       console.log("Sending update data:", updateData)

//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`, {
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

//       toast.success("Specification updated successfully.")

//       // Navigate back to the specifications list - updated path
//       router.push("/admin/specification")
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   // Update the handleCancel function to redirect to the specifications page
//   const handleCancel = () => {
//     router.push("/admin/specification")
//   }

//   if (isLoading) {
//     return <div className="container mx-auto py-10">Loading specification...</div>
//   }

//   if (error) {
//     return <div className="container mx-auto py-10 text-red-500">{error}</div>
//   }

//   // Unit labels
//   const unitLabels = {
//     INCH: "inches",
//     CM: "centimeters",
//     MM: "millimeters",
//   }

//   return (
//     <div className="container mx-auto py-10">
//       <div className="mb-6">
//         <Button variant="outline" onClick={handleCancel} className="flex items-center gap-2">
//           <ArrowLeft className="h-4 w-4" />
//           Back to Specifications
//         </Button>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle>Edit Specification</CardTitle>
//           <CardDescription>Update the details of this specification</CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="space-y-4">
//               <div>
//                 <Label htmlFor="edit-name">Name</Label>
//                 <Input
//                   id="edit-name"
//                   value={specification.name}
//                   onChange={(e) => setSpecification({ ...specification, name: e.target.value })}
//                   className="mt-1"
//                 />
//               </div>

//               <div>
//                 <Label htmlFor="edit-type">Type</Label>
//                 <Select
//                   value={specification.type}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
//                     setSpecification({ ...specification, type: value })
//                   }
//                 >
//                   <SelectTrigger id="edit-type" className="mt-1">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                     <SelectItem value="SELECT">Select</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div>
//                 <Label htmlFor="edit-priority">Priority</Label>
//                 <Input
//                   id="edit-priority"
//                   type="number"
//                   value={specification.priority || 0}
//                   onChange={(e) =>
//                     setSpecification({ ...specification, priority: Number.parseInt(e.target.value) || 0 })
//                   }
//                   className="mt-1"
//                   min="0"
//                 />
//               </div>
//             </div>

//             <div className="space-y-4">
//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-has-dimension"
//                   checked={specification.hasDimension || false}
//                   onCheckedChange={(checked) =>
//                     setSpecification({
//                       ...specification,
//                       hasDimension: checked as boolean,
//                       // If hasDimension is unchecked, clear the unit
//                       unit: checked ? specification.unit : null,
//                     })
//                   }
//                 />
//                 <Label htmlFor="edit-has-dimension">Has Dimension</Label>
//               </div>

//               {specification.hasDimension && (
//                 <div className="space-y-2 mt-2">
//                   <Label>Units</Label>
//                   <Select
//                     value={specification.selectedUnits?.length === 1 ? specification.selectedUnits[0] : "multiple"}
//                     onValueChange={(value) => {
//                       if (value !== "multiple") {
//                         // If a single unit is selected, update the selectedUnits array
//                         setSpecification((prev) => ({
//                           ...prev,
//                           selectedUnits: [value],
//                           unit: [value], // Store as array
//                         }))
//                       }
//                     }}
//                   >
//                     <SelectTrigger className="w-full">
//                       <SelectValue placeholder="Select units">
//                         {specification.selectedUnits?.length === 0
//                           ? "Select units"
//                           : specification.selectedUnits?.length === 1
//                             ? `${specification.selectedUnits[0]} (${specification.selectedUnits[0] === "MM" ? "millimeters" : specification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                             : `${specification.selectedUnits?.length} units selected`}
//                       </SelectValue>
//                     </SelectTrigger>
//                     <SelectContent>
//                       <div className="p-2 space-y-2">
//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="edit-unit-mm"
//                             checked={(specification.selectedUnits || []).includes("MM")}
//                             onCheckedChange={(checked) => toggleUnitSelection("MM")}
//                           />
//                           <Label htmlFor="edit-unit-mm">millimeters (MM)</Label>
//                         </div>
//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="edit-unit-cm"
//                             checked={(specification.selectedUnits || []).includes("CM")}
//                             onCheckedChange={(checked) => toggleUnitSelection("CM")}
//                           />
//                           <Label htmlFor="edit-unit-cm">centimeters (CM)</Label>
//                         </div>
//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="edit-unit-inch"
//                             checked={(specification.selectedUnits || []).includes("INCH")}
//                             onCheckedChange={() => toggleUnitSelection("INCH")}
//                           />
//                           <Label htmlFor="edit-unit-inch">inches (INCH)</Label>
//                         </div>
//                       </div>
//                     </SelectContent>
//                   </Select>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {specification.selectedUnits?.join(", ") || "None"}
//                   </div>
//                 </div>
//               )}

//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-isRequired"
//                   checked={specification.isRequired}
//                   onCheckedChange={(checked) => setSpecification({ ...specification, isRequired: checked as boolean })}
//                 />
//                 <Label htmlFor="edit-isRequired">Required</Label>
//               </div>

//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-isActive"
//                   checked={specification.isActive}
//                   onCheckedChange={(checked) => setSpecification({ ...specification, isActive: checked as boolean })}
//                 />
//                 <Label htmlFor="edit-isActive">Active</Label>
//               </div>
//             </div>
//           </div>

//           {(specification.type === "DROPDOWN" || specification.type === "SELECT") && (
//             <div className="space-y-4 pt-4 border-t">
//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="edit-allow-custom"
//                   checked={specification.allowCustom || false}
//                   onCheckedChange={(checked) => setSpecification({ ...specification, allowCustom: checked as boolean })}
//                 />
//                 <Label htmlFor="edit-allow-custom" className="font-medium">
//                   Allow Custom Input
//                   <span className="block text-sm text-muted-foreground">
//                     Allow users to enter custom values not in the suggestions list
//                   </span>
//                 </Label>
//               </div>

//               <div>
//                 <Label htmlFor="suggestions">Suggestions</Label>
//                 <div className="flex space-x-2 mt-1">
//                   <Input
//                     id="suggestions"
//                     value={newSuggestion}
//                     onChange={(e) => setNewSuggestion(e.target.value)}
//                     placeholder="Enter a new suggestion"
//                     onKeyPress={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault()
//                         handleAddSuggestion()
//                       }
//                     }}
//                   />
//                   <Button onClick={handleAddSuggestion} type="button">
//                     Add
//                   </Button>
//                 </div>
//               </div>

//               {specification.suggestions.length > 0 && (
//                 <div>
//                   <Label className="block mb-2">Current Suggestions</Label>
//                   <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                     {specification.suggestions.map((suggestion, index) => (
//                       <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
//                         {editingSuggestionIndex === index ? (
//                           <div className="flex items-center w-full pr-2">
//                             <Input
//                               value={editingSuggestionValue}
//                               onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                               className="mr-2"
//                               autoFocus
//                               onKeyPress={(e) => {
//                                 if (e.key === "Enter") {
//                                   e.preventDefault()
//                                   handleSaveSuggestionEdit()
//                                 }
//                               }}
//                             />
//                             <div className="flex space-x-1">
//                               <Button
//                                 onClick={handleSaveSuggestionEdit}
//                                 size="sm"
//                                 variant="outline"
//                                 className="h-7 px-2"
//                               >
//                                 Save
//                               </Button>
//                               <Button
//                                 onClick={handleCancelSuggestionEdit}
//                                 size="sm"
//                                 variant="outline"
//                                 className="h-7 px-2"
//                               >
//                                 Cancel
//                               </Button>
//                             </div>
//                           </div>
//                         ) : (
//                           <>
//                             <span className="truncate w-[70%]">{suggestion}</span>
//                             <div className="flex space-x-2">
//                               <Button
//                                 onClick={() => handleEditSuggestion(index, suggestion)}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0"
//                               >
//                                 <Pencil className="h-4 w-4" />
//                                 <span className="sr-only">Edit</span>
//                               </Button>
//                               <Button
//                                 onClick={() => {
//                                   setSpecification((prev) => ({
//                                     ...prev,
//                                     suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                   }))
//                                 }}
//                                 size="sm"
//                                 variant="ghost"
//                                 className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                                 <span className="sr-only">Delete</span>
//                               </Button>
//                             </div>
//                           </>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}
//         </CardContent>
//         <CardFooter className="flex justify-end space-x-2">
//           <Button onClick={handleCancel} variant="outline">
//             Cancel
//           </Button>
//           <Button onClick={handleUpdate}>Save Changes</Button>
//         </CardFooter>
//       </Card>
//     </div>
//   )
// }










