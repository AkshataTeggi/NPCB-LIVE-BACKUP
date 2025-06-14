
// "use client"

// import { useEffect, useState } from "react"
// import { useRouter } from "next/navigation"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Pencil, Trash2, ArrowLeft } from 'lucide-react'
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"


// // Update the EditingSpecification interface
// interface EditingSpecification {
//   specificationGroupId: string | null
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

// const API_BASE_URL = "https://server.networkpcb.com";

// export default function EditSpecification({ params }: { params: { id: string } }) {
//   const router = useRouter()
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [specId, setSpecId] = useState<string>("")
//   const [specification, setSpecification] = useState<EditingSpecification>({
//     specificationGroupId: null,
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
//   const [availableUnits, setAvailableUnits] = useState<string[]>([]);

//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([]);

//   useEffect(() => {
//     const fetchSpecGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`);
//         if (!response.ok) throw new Error("Failed to fetch specification groups");

//         const data = await response.json();
//         setSpecGroups(data.data || []);
//       } catch (error) {
//         console.error("Error fetching specification groups:", error);
//       }
//     };

//     fetchSpecGroups();
//   }, []);


//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`);
//         if (!response.ok) throw new Error("Failed to fetch units");

//         const data = await response.json();
//         setAvailableUnits(data.data || []);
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
//       // Move fetchSpecification inside the useEffect
//       const fetchSpecification = async () => {
//         try {
//           setIsLoading(true);
//           const response = await fetch(`${API_BASE_URL}/specifications/${specId}`);
//           if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    
//           const data = await response.json();
//           console.log("Fetched specification:", data);
    
//           const specData = data.data || data;
    
//           // Parse units correctly
//           const hasDimension = specData.hasDimension || false;
//           let selectedUnits: string[] = [];
    
//           if (hasDimension) {
//             if (Array.isArray(specData.units) && specData.units.length > 0) {
//               selectedUnits = [...specData.units]; // Use units array if available
//             } else if (typeof specData.unit === "string" && specData.unit.length > 0) {
//               selectedUnits = specData.unit.split(",");
//             }
//           }
    
//           // If hasDimension is true and no units are selected, use the first available unit
//           if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
//             selectedUnits = [availableUnits[0]]; // Dynamically set the first unit
//           }
    
    
//           setSpecification({
//             ...specData,
//             name: specData.name,
//             type: specData.type,
//             isRequired: specData.isRequired,
//             isActive: specData.isActive,
//             suggestions: [...specData.suggestions],
//             allowCustom: specData.allowCustom || false,
//             unit: hasDimension ? selectedUnits : null,
//             priority: specData.priority || 0,
//             hasDimension,
//             selectedUnits, // Set selectedUnits properly
//           });
//         } catch (error) {
//           console.error("Error fetching specification:", error);
//           setError(`Failed to fetch specification: ${error instanceof Error ? error.message : "Unknown error"}`);
//         } finally {
//           setIsLoading(false);
//         }
//       };

//       fetchSpecification()
//     }
//   }, [specId, availableUnits])

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
//     setSpecification((prev) => {
//       const currentUnits = prev.selectedUnits || [];
//       let updatedUnits: string[];

//       if (currentUnits.includes(unit)) {
//         updatedUnits = currentUnits.filter((u) => u !== unit);
//       } else {
//         updatedUnits = [...currentUnits, unit];
//       }

//       return {
//         ...prev,
//         selectedUnits: updatedUnits,
//         unit: updatedUnits.length > 0 ? updatedUnits : null, // Ensure at least one unit is stored
//       };
//     });
//   };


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
//       console.log("Updating specification:", specification);

//       // Ensure `unit` (single string) & `units` (array) are sent correctly
//       const updateData = {
//         name: specification.name,
//         type: specification.type,
//         isRequired: specification.isRequired,
//         isActive: specification.isActive,
//         suggestions: specification.suggestions,
//         specificationGroupId: specification.specificationGroupId || null,
//         allowCustom: specification.allowCustom,
//         priority: specification.priority || 0,
//         hasDimension: specification.hasDimension,
//         unit: specification.hasDimension
//           ? (specification.selectedUnits ?? []).length > 0
//             ? specification.selectedUnits?.[0] ?? null // Send first unit as string or null if undefined
//             : null
//           : null,
//         units: specification.hasDimension ? specification.selectedUnits : [], // Send full array in `units`
//       };

//       console.log("Sending update data:", updateData);

//       const response = await fetch(`${API_BASE_URL}/specifications/${specId}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(updateData),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         console.error("Error response from server:", errorData);
//         throw new Error(errorData.message || `HTTP error! Status: ${response.status}`);
//       }

//       const updatedSpec = await response.json();
//       console.log("Update response from server:", updatedSpec);

//       toast.success("Specification updated successfully.");
//       router.push("/admin/specification");
//     } catch (error) {
//       console.error("Error updating specification:", error);
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`);
//     }
//   };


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
//                 <Label htmlFor="edit-group">Category</Label>
//                 <Select
//                   value={specification.specificationGroupId || ""}
//                   onValueChange={(value) =>
//                     setSpecification((prev) => ({ ...prev, specificationGroupId: value }))
//                   }
//                 >
//                   <SelectTrigger id="edit-group" className="mt-1">
//                     <SelectValue placeholder="Select a category" />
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
//                   <Select>
//                     <SelectTrigger className="w-full">
//                       <SelectValue placeholder="Select units">
//                         {(specification.selectedUnits ?? []).length > 0
//                           ? (specification.selectedUnits ?? []).join(", ")
//                           : "Select units"}
//                       </SelectValue>
//                     </SelectTrigger>
//                     <SelectContent>
//                       <div className="p-2 space-y-2">
//                         {availableUnits.map((unit) => (
//                           <div key={unit} className="flex items-center space-x-2 px-3 py-1 hover:bg-gray-100 rounded">
//                             <Checkbox
//                               id={`unit-${unit}`}
//                               checked={specification.selectedUnits?.includes(unit) || false}
//                               onCheckedChange={() => toggleUnitSelection(unit)}
//                             />
//                             <Label htmlFor={`unit-${unit}`} className="cursor-pointer">
//                               {unit}
//                             </Label>
//                           </div>
//                         ))}
//                       </div>
//                     </SelectContent>
//                   </Select>
//                   <div className="mt-2 text-sm text-muted-foreground">
//                     Selected units: {(specification.selectedUnits?.join(", ") || "None")}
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
  specificationGroupId: string | null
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
    specificationGroupId: null,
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
  const [units, setUnits] = useState<string[]>([])
  const [availableUnits, setAvailableUnits] = useState<string[]>([])

  const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

  useEffect(() => {
    const fetchSpecGroups = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/groups`)
        if (!response.ok) throw new Error("Failed to fetch specification groups")

        const data = await response.json()
        setSpecGroups(data.data || [])
      } catch (error) {
        console.error("Error fetching specification groups:", error)
      }
    }

    fetchSpecGroups()
  }, [])

  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/units`)
        if (!response.ok) throw new Error("Failed to fetch units")

        const data = await response.json()
        setAvailableUnits(data.data || [])
      } catch (error) {
        console.error("Error fetching units:", error)
      }
    }

    fetchUnits()
  }, [])

  useEffect(() => {
    // Store the ID in state to avoid the async params issue
    if (params.id) {
      setSpecId(params.id as string)
    }
  }, [params])

  useEffect(() => {
    // Only fetch when we have a valid ID
    if (specId) {
      // Move fetchSpecification inside the useEffect
      const fetchSpecification = async () => {
        try {
          setIsLoading(true)
          const response = await fetch(`${API_BASE_URL}/specifications/${specId}`)
          if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`)

          const data = await response.json()
          console.log("Fetched specification:", data)

          const specData = data.data || data

          // Parse units correctly
          const hasDimension = specData.hasDimension || false
          let selectedUnits: string[] = []

          if (hasDimension) {
            if (Array.isArray(specData.units) && specData.units.length > 0) {
              selectedUnits = [...specData.units] // Use units array if available
            } else if (typeof specData.unit === "string" && specData.unit.length > 0) {
              selectedUnits = specData.unit.split(",")
            }
          }

          // If hasDimension is true and no units are selected, use the first available unit
          if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
            selectedUnits = [availableUnits[0]] // Dynamically set the first unit
          }

          setSpecification({
            ...specData,
            name: specData.name,
            type: specData.type,
            isRequired: specData.isRequired,
            isActive: specData.isActive,
            suggestions: [...specData.suggestions],
            allowCustom: specData.allowCustom || false,
            unit: hasDimension ? selectedUnits : null,
            priority: specData.priority || 0,
            hasDimension,
            selectedUnits, // Set selectedUnits properly
          })
        } catch (error) {
          console.error("Error fetching specification:", error)
          setError(`Failed to fetch specification: ${error instanceof Error ? error.message : "Unknown error"}`)
        } finally {
          setIsLoading(false)
        }
      }

      fetchSpecification()
    }
  }, [specId, availableUnits])

  // Function to toggle a unit selection
  const toggleUnitSelection = (unit: string) => {
    setSpecification((prev) => {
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
        unit: updatedUnits.length > 0 ? updatedUnits : null, // Ensure at least one unit is stored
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

      // Ensure `unit` (single string) & `units` (array) are sent correctly
      const updateData = {
        name: specification.name,
        type: specification.type,
        isRequired: specification.isRequired,
        isActive: specification.isActive,
        suggestions: specification.suggestions,
        specificationGroupId: specification.specificationGroupId || null,
        allowCustom: specification.allowCustom,
        priority: specification.priority || 0,
        hasDimension: specification.hasDimension,
        unit: specification.hasDimension
          ? (specification.selectedUnits ?? []).length > 0
            ? (specification.selectedUnits?.[0] ?? null) // Send first unit as string or null if undefined
            : null
          : null,
        units: specification.hasDimension ? specification.selectedUnits : [], // Send full array in `units`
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
    return <div className="container mx-auto py-4 px-4 sm:py-10 text-sm sm:text-base">Loading specification...</div>
  }

  if (error) {
    return <div className="container mx-auto py-4 px-4 sm:py-10 text-red-500 text-sm sm:text-base">{error}</div>
  }

  return (
    <div className="container mx-auto py-4 px-4 sm:py-10">
      
      <div className="mb-4 sm:mb-6">
        <Button variant="outline" onClick={handleCancel} className="flex items-center gap-2 text-sm sm:text-base">
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Back to Specifications</span>
          <span className="sm:hidden">Back</span>
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-4 sm:pb-6">
          <CardTitle className="text-lg sm:text-xl">Edit Specification</CardTitle>
          <CardDescription className="text-sm sm:text-base">Update the details of this specification</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-3 sm:space-y-4">
              <div>
                <Label htmlFor="edit-name" className="text-sm sm:text-base">
                  Name
                </Label>
                <Input
                  id="edit-name"
                  value={specification.name}
                  onChange={(e) => setSpecification({ ...specification, name: e.target.value })}
                  className="mt-1 text-sm sm:text-base"
                />
              </div>

              <div>
                <Label htmlFor="edit-type" className="text-sm sm:text-base">
                  Type
                </Label>
                <Select
                  value={specification.type}
                  onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
                    setSpecification({ ...specification, type: value })
                  }
                >
                  <SelectTrigger id="edit-type" className="mt-1 text-sm sm:text-base">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TEXT" className="text-sm sm:text-base">
                      Text
                    </SelectItem>
                    <SelectItem value="CHECKBOX" className="text-sm sm:text-base">
                      Checkbox
                    </SelectItem>
                    <SelectItem value="DROPDOWN" className="text-sm sm:text-base">
                      Dropdown
                    </SelectItem>
                    <SelectItem value="SELECT" className="text-sm sm:text-base">
                      Select
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="edit-group" className="text-sm sm:text-base">
                  Category
                </Label>
                <Select
                  value={specification.specificationGroupId || ""}
                  onValueChange={(value) => setSpecification((prev) => ({ ...prev, specificationGroupId: value }))}
                >
                  <SelectTrigger id="edit-group" className="mt-1 text-sm sm:text-base">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {specGroups.map((group) => (
                      <SelectItem key={group.id} value={group.id} className="text-sm sm:text-base">
                        {group.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="edit-priority" className="text-sm sm:text-base">
                  Priority
                </Label>
                <Input
                  id="edit-priority"
                  type="number"
                  value={specification.priority || 0}
                  onChange={(e) =>
                    setSpecification({ ...specification, priority: Number.parseInt(e.target.value) || 0 })
                  }
                  className="mt-1 text-sm sm:text-base"
                  min="0"
                />
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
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
                <Label htmlFor="edit-has-dimension" className="text-sm sm:text-base">
                  Has Dimension
                </Label>
              </div>

              {specification.hasDimension && (
                <div className="space-y-2 mt-2">
                  <Label className="text-sm sm:text-base">Units</Label>
                  <Select>
                    <SelectTrigger className="w-full text-sm sm:text-base">
                      <SelectValue placeholder="Select units">
                        {(specification.selectedUnits ?? []).length > 0
                          ? (specification.selectedUnits ?? []).join(", ")
                          : "Select units"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <div className="p-2 space-y-2">
                        {availableUnits.map((unit) => (
                          <div key={unit} className="flex items-center space-x-2 px-3 py-1 hover:bg-gray-100 rounded">
                            <Checkbox
                              id={`unit-${unit}`}
                              checked={specification.selectedUnits?.includes(unit) || false}
                              onCheckedChange={() => toggleUnitSelection(unit)}
                            />
                            <Label htmlFor={`unit-${unit}`} className="cursor-pointer text-sm sm:text-base">
                              {unit}
                            </Label>
                          </div>
                        ))}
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
                <Label htmlFor="edit-isRequired" className="text-sm sm:text-base">
                  Required
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="edit-isActive"
                  checked={specification.isActive}
                  onCheckedChange={(checked) => setSpecification({ ...specification, isActive: checked as boolean })}
                />
                <Label htmlFor="edit-isActive" className="text-sm sm:text-base">
                  Active
                </Label>
              </div>
            </div>
          </div>

          {(specification.type === "DROPDOWN" || specification.type === "SELECT") && (
            <div className="space-y-3 sm:space-y-4 pt-4 border-t">
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="edit-allow-custom"
                  checked={specification.allowCustom || false}
                  onCheckedChange={(checked) => setSpecification({ ...specification, allowCustom: checked as boolean })}
                  className="mt-1"
                />
                <Label htmlFor="edit-allow-custom" className="font-medium text-sm sm:text-base">
                  Allow Custom Input
                  <span className="block text-xs sm:text-sm text-muted-foreground font-normal">
                    Allow users to enter custom values not in the suggestions list
                  </span>
                </Label>
              </div>

              <div>
                <Label htmlFor="suggestions" className="text-sm sm:text-base">
                  Suggestions
                </Label>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 mt-1">
                  <Input
                    id="suggestions"
                    value={newSuggestion}
                    onChange={(e) => setNewSuggestion(e.target.value)}
                    placeholder="Enter a new suggestion"
                    className="text-sm sm:text-base flex-1"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        handleAddSuggestion()
                      }
                    }}
                  />
                  <Button onClick={handleAddSuggestion} type="button" className="text-sm sm:text-base w-full sm:w-auto">
                    Add
                  </Button>
                </div>
              </div>

              {specification.suggestions.length > 0 && (
                <div>
                  <Label className="block mb-2 text-sm sm:text-base">Current Suggestions</Label>
                  <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
                    {specification.suggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                        {editingSuggestionIndex === index ? (
                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center w-full space-y-2 sm:space-y-0 sm:pr-2">
                            <Input
                              value={editingSuggestionValue}
                              onChange={(e) => setEditingSuggestionValue(e.target.value)}
                              className="text-sm sm:text-base sm:mr-2 flex-1"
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
                                className="h-7 px-2 text-xs sm:text-sm flex-1 sm:flex-none"
                              >
                                Save
                              </Button>
                              <Button
                                onClick={handleCancelSuggestionEdit}
                                size="sm"
                                variant="outline"
                                className="h-7 px-2 text-xs sm:text-sm flex-1 sm:flex-none"
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <span className="truncate flex-1 pr-2 text-sm sm:text-base">{suggestion}</span>
                            <div className="flex space-x-1 sm:space-x-2 flex-shrink-0">
                              <Button
                                onClick={() => handleEditSuggestion(index, suggestion)}
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0"
                              >
                                <Pencil className="h-3 w-3 sm:h-4 sm:w-4" />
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
                                <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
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
        <CardFooter className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2 pt-4 sm:pt-6">
          <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto text-sm sm:text-base">
            Cancel
          </Button>
          <Button onClick={handleUpdate} className="w-full sm:w-auto text-sm sm:text-base">
            Save Changes
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
