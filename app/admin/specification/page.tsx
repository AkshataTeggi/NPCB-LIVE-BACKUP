// "use client"

// import { useEffect, useState } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Pencil, Trash2 } from "lucide-react"

// interface Specification {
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
//   unit: string | null
// }

// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
// }

// interface ApiResponse {
//   status: string
//   data: Specification[]
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [editingId, setEditingId] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   const [editingSpecification, setEditingSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//   })

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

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
//       setSpecifications(specificationsArray)
//       console.log("Specifications set in state:", specificationsArray)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     setEditingId(spec.id)
//     setEditingSpecification({
//       name: spec.name,
//       type: spec.type,
//       isRequired: spec.isRequired,
//       isActive: spec.isActive,
//       suggestions: [...spec.suggestions], // Ensure all suggestions are loaded
//     })
//     setIsEditDialogOpen(true)
//   }

//   const handleCancel = () => {
//     setEditingId(null)
//     setIsEditDialogOpen(false)
//     setEditingSpecification({
//       name: "",
//       type: "TEXT",
//       isRequired: false,
//       isActive: true,
//       suggestions: [],
//     })
//   }

//   const handleUpdate = async () => {
//     if (!editingId) return

//     try {
//       console.log("Updating specification:", editingSpecification)
//       const response = await fetch(`${API_BASE_URL}/specifications/${editingId}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           name: editingSpecification.name,
//           type: editingSpecification.type,
//           isRequired: editingSpecification.isRequired,
//           isActive: editingSpecification.isActive,
//           suggestions: editingSpecification.suggestions,
//         }),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("Error response from server:", errorData)
//         throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//       }

//       const updatedSpec = await response.json()
//       console.log("Update response from server:", updatedSpec)

//       // Update the local state with the updated specification
//       setSpecifications((prevSpecs) =>
//         prevSpecs.map((spec) =>
//           spec.id === editingId
//             ? {
//               ...spec,
//               name: editingSpecification.name,
//               type: editingSpecification.type,
//               isRequired: editingSpecification.isRequired,
//               isActive: editingSpecification.isActive,
//               suggestions: editingSpecification.suggestions,
//             }
//             : spec,
//         ),
//       )

//       console.log("Local state updated after edit")
//       toast.success("Specification updated successfully.")
//       setIsEditDialogOpen(false)
//       setEditingId(null)
//       setEditingSpecification({
//         name: "",
//         type: "TEXT",
//         isRequired: false,
//         isActive: true,
//         suggestions: [],
//       })

//       // Fetch specifications again to ensure we have the latest data
//       await fetchSpecifications()
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

//   const handleChange = (id: string, field: keyof Specification, value: any) => {
//     setSpecifications((specs) =>
//       specs.map((spec) => {
//         if (spec.id === id) {
//           if (field === "suggestions" && typeof value === "string") {
//             const newSuggestions: string[] = value
//               .split(",")
//               .map((s) => s.trim())
//               .filter((s) => s !== "")
//             return { ...spec, suggestions: Array.from(new Set(newSuggestions)) }
//           }
//           return { ...spec, [field]: value }
//         }
//         return spec
//       }),
//     )
//   }

//   const handleAddSpecification = async () => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(newSpecification),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("Server error response:", errorData)
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const result = await response.json()
//       console.log("Server response:", result)

//       // Add the new specification to the local state
//       setSpecifications((prevSpecs) => [...prevSpecs, result.data])

//       toast.success("New specification added successfully.")
//       setIsAddDialogOpen(false)
//       setNewSpecification({
//         name: "",
//         type: "TEXT",
//         isRequired: false,
//         isActive: true,
//         suggestions: [],
//       })
//     } catch (error) {
//       console.error("Error adding new specification:", error)
//       toast.error("Failed to add new specification. Please try again.")
//     }
//   }

//   const handleDelete = async (id: string) => {
//     if (window.confirm("Are you sure you want to delete this specification?")) {
//       try {
//         console.log("Deleting specification with ID:", id)
//         const response = await fetch(`${API_BASE_URL}/specifications/${id}/delete`, {
//           method: "DELETE",
//         })

//         if (!response.ok) {
//           const errorData = await response.json()
//           console.error("Error response from server:", errorData)
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }

//         console.log("Specification deleted successfully")
//         toast.success("Specification deleted successfully.")

//         // Fetch specifications again to ensure we have the latest data
//         await fetchSpecifications()
//       } catch (error) {
//         console.error("Error deleting specification:", error)
//         toast.error(`Failed to delete specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//       }
//     }
//   }

//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   const handleAddSuggestion = () => {
//     if (newSuggestion.trim() !== "") {
//       setEditingSpecification((prev) => ({
//         ...prev,
//         suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
//       }))
//       setNewSuggestion("")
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
//         <h1 className="md:text-2xl text-lg font-bold">PCB Specifications</h1>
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
//               {newSpecification.type === "DROPDOWN" && (
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="suggestions" className="text-right">
//                     Suggestions
//                   </Label>
//                   <Input
//                     id="suggestions"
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
//               )}
//             </div>
//             <Button onClick={handleAddSpecification}>Save</Button>
//           </DialogContent>
//         </Dialog>
//         <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>Edit Specification</DialogTitle>
//             </DialogHeader>
//             <div className="grid gap-4 py-4">
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-name" className="text-right">
//                   Name
//                 </Label>
//                 <Input
//                   id="edit-name"
//                   value={editingSpecification.name}
//                   onChange={(e) => setEditingSpecification({ ...editingSpecification, name: e.target.value })}
//                   className="col-span-3"
//                 />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={editingSpecification.type}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                     setEditingSpecification({ ...editingSpecification, type: value })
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
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-isRequired" className="text-right">
//                   Required
//                 </Label>
//                 <Checkbox
//                   id="edit-isRequired"
//                   checked={editingSpecification.isRequired}
//                   onCheckedChange={(checked) =>
//                     setEditingSpecification({ ...editingSpecification, isRequired: checked as boolean })
//                   }
//                 />
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-isActive" className="text-right">
//                   Active
//                 </Label>
//                 <Checkbox
//                   id="edit-isActive"
//                   checked={editingSpecification.isActive}
//                   onCheckedChange={(checked) =>
//                     setEditingSpecification({ ...editingSpecification, isActive: checked as boolean })
//                   }
//                 />
//               </div>
//               {editingSpecification.type === "DROPDOWN" && (
//                 <div className="space-y-4">
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <div className="col-span-3 col-start-2 flex space-x-2">
//                       <Input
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
//                       <Label className="text-right pt-2">Suggestions</Label>
//                       <div className="col-span-3">
//                         <div
//                         style={{ maxHeight: "40px", overflowY: "auto" }}

//                           className={`border rounded-md p-2 ${editingSpecification.suggestions.length > 2
//                               ? " scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
//                               : "max-h-none"
//                             }`}
//                         >
//                           {editingSpecification.suggestions.map((suggestion, index) => (
//                             <div
//                               key={index}
//                               className="flex items-center justify-between py-1 border-b last:border-b-0 text-sm"
//                             >
//                               <span className="truncate w-[85%]">{suggestion}</span> {/* Prevents long text from increasing height */}
//                               <button
//                                 onClick={() => {
//                                   setEditingSpecification((prev) => ({
//                                     ...prev,
//                                     suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                   }))
//                                 }}
//                                 className="text-red-500 hover:text-red-700 focus:outline-none"
//                               >
//                                 ×
//                               </button>
//                             </div>
//                           ))}
//                         </div>

//                       </div>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//             <div className="flex justify-end space-x-2 mt-4">
//               <Button onClick={handleCancel} variant="outline">
//                 Cancel
//               </Button>
//               <Button onClick={handleUpdate}>Update</Button>
//             </div>
//           </DialogContent>
//         </Dialog>
//       </div>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead>Name</TableHead>
//             <TableHead>Type</TableHead>
//             <TableHead>Required</TableHead>
//             <TableHead>Active</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         {Array.isArray(specifications) && specifications.length > 0 ? (
//           <TableBody>
//             {specifications.map((spec) => (
//               <TableRow key={spec.id}>
//                 <TableCell>{spec.name}</TableCell>
//                 <TableCell>{formatSpecificationType(spec.type)}</TableCell>
//                 <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
//                 <TableCell>
//                   {spec.type === "DROPDOWN" && (
//                     <div className={`${spec.suggestions.length > 2 ? "max-h-10 overflow-y-auto pr-2" : "max-h-none"}`}>
//                       <ul className="list-disc pl-5">
//                         {spec.suggestions.map((suggestion, index) => (
//                           <li key={index} className="text-sm text-gray-600">
//                             {suggestion}
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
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
//               <TableCell colSpan={6} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>
//     </div>
//   )
// }
















"use client"

import { useEffect, useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Pencil, Trash2 } from "lucide-react"

interface Specification {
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
  unit: string | null
  allowCustom?: boolean
}

interface NewSpecification {
  name: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN"
  isRequired: boolean
  isActive: boolean
  suggestions: string[]
  allowCustom?: boolean
}

interface ApiResponse {
  status: string
  data: Specification[]
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function PCBSpecifications() {
  const [specifications, setSpecifications] = useState<Specification[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newSpecification, setNewSpecification] = useState<NewSpecification>({
    name: "",
    type: "TEXT",
    isRequired: false,
    isActive: true,
    suggestions: [],
    allowCustom: false,
  })
  const [newSuggestion, setNewSuggestion] = useState("")
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingSpecification, setEditingSpecification] = useState<NewSpecification>({
    name: "",
    type: "TEXT",
    isRequired: false,
    isActive: true,
    suggestions: [],
    allowCustom: false,
  })

  useEffect(() => {
    fetchSpecifications()
  }, [])

  const fetchSpecifications = async () => {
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
      setSpecifications(specificationsArray)
      console.log("Specifications set in state:", specificationsArray)
    } catch (error) {
      console.error("Error fetching specifications:", error)
      setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (spec: Specification) => {
    console.log("Editing specification:", spec)
    setEditingId(spec.id)
    setEditingSpecification({
      name: spec.name,
      type: spec.type,
      isRequired: spec.isRequired,
      isActive: spec.isActive,
      suggestions: [...spec.suggestions], // Ensure all suggestions are loaded
      allowCustom: spec.allowCustom || false,
    })
    setIsEditDialogOpen(true)
  }

  const handleCancel = () => {
    setEditingId(null)
    setIsEditDialogOpen(false)
    setEditingSpecification({
      name: "",
      type: "TEXT",
      isRequired: false,
      isActive: true,
      suggestions: [],
      allowCustom: false,
    })
  }

  const handleUpdate = async () => {
    if (!editingId) return

    try {
      console.log("Updating specification:", editingSpecification)
      const response = await fetch(`${API_BASE_URL}/specifications/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: editingSpecification.name,
          type: editingSpecification.type,
          isRequired: editingSpecification.isRequired,
          isActive: editingSpecification.isActive,
          suggestions: editingSpecification.suggestions,
          allowCustom: editingSpecification.allowCustom || false,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error("Error response from server:", errorData)
        throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
      }

      const updatedSpec = await response.json()
      console.log("Update response from server:", updatedSpec)

      // Update the local state with the updated specification
      setSpecifications((prevSpecs) =>
        prevSpecs.map((spec) =>
          spec.id === editingId
            ? {
                ...spec,
                name: editingSpecification.name,
                type: editingSpecification.type,
                isRequired: editingSpecification.isRequired,
                isActive: editingSpecification.isActive,
                suggestions: editingSpecification.suggestions,
                allowCustom: editingSpecification.allowCustom || false,
              }
            : spec,
        ),
      )

      console.log("Local state updated after edit")
      toast.success("Specification updated successfully.")
      setIsEditDialogOpen(false)
      setEditingId(null)
      setEditingSpecification({
        name: "",
        type: "TEXT",
        isRequired: false,
        isActive: true,
        suggestions: [],
        allowCustom: false,
      })

      // Fetch specifications again to ensure we have the latest data
      await fetchSpecifications()
    } catch (error) {
      console.error("Error updating specification:", error)
      toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  const handleChange = (id: string, field: keyof Specification, value: any) => {
    setSpecifications((specs) =>
      specs.map((spec) => {
        if (spec.id === id) {
          if (field === "suggestions" && typeof value === "string") {
            const newSuggestions: string[] = value
              .split(",")
              .map((s) => s.trim())
              .filter((s) => s !== "")
            return { ...spec, suggestions: Array.from(new Set(newSuggestions)) }
          }
          return { ...spec, [field]: value }
        }
        return spec
      }),
    )
  }

  const handleAddSpecification = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newSpecification),
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error("Server error response:", errorData)
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      const result = await response.json()
      console.log("Server response:", result)

      // Add the new specification to the local state
      setSpecifications((prevSpecs) => [...prevSpecs, result.data])

      toast.success("New specification added successfully.")
      setIsAddDialogOpen(false)
      setNewSpecification({
        name: "",
        type: "TEXT",
        isRequired: false,
        isActive: true,
        suggestions: [],
        allowCustom: false,
      })
    } catch (error) {
      console.error("Error adding new specification:", error)
      toast.error("Failed to add new specification. Please try again.")
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this specification?")) {
      try {
        console.log("Deleting specification with ID:", id)
        const response = await fetch(`${API_BASE_URL}/specifications/${id}/delete`, {
          method: "DELETE",
        })

        if (!response.ok) {
          const errorData = await response.json()
          console.error("Error response from server:", errorData)
          throw new Error(`HTTP error! Status: ${response.status}`)
        }

        console.log("Specification deleted successfully")
        toast.success("Specification deleted successfully.")

        // Fetch specifications again to ensure we have the latest data
        await fetchSpecifications()
      } catch (error) {
        console.error("Error deleting specification:", error)
        toast.error(`Failed to delete specification: ${error instanceof Error ? error.message : "Unknown error"}`)
      }
    }
  }

  const formatSpecificationType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  const handleAddSuggestion = () => {
    if (newSuggestion.trim() !== "") {
      setEditingSpecification((prev) => ({
        ...prev,
        suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
        allowCustom: prev.allowCustom,
      }))
      setNewSuggestion("")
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
        <h1 className="md:text-2xl text-lg font-bold">PCB Specifications</h1>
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
              {newSpecification.type === "DROPDOWN" && (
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
              )}
              {newSpecification.type === "DROPDOWN" && (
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
              )}
            </div>
            <Button onClick={handleAddSpecification}>Save</Button>
          </DialogContent>
        </Dialog>
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Specification</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-name" className="text-right">
                  Name
                </Label>
                <Input
                  id="edit-name"
                  value={editingSpecification.name}
                  onChange={(e) => setEditingSpecification({ ...editingSpecification, name: e.target.value })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-type" className="text-right">
                  Type
                </Label>
                <Select
                  value={editingSpecification.type}
                  onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
                    setEditingSpecification({ ...editingSpecification, type: value })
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
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-isRequired" className="text-right">
                  Required
                </Label>
                <Checkbox
                  id="edit-isRequired"
                  checked={editingSpecification.isRequired}
                  onCheckedChange={(checked) =>
                    setEditingSpecification({ ...editingSpecification, isRequired: checked as boolean })
                  }
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-isActive" className="text-right">
                  Active
                </Label>
                <Checkbox
                  id="edit-isActive"
                  checked={editingSpecification.isActive}
                  onCheckedChange={(checked) =>
                    setEditingSpecification({ ...editingSpecification, isActive: checked as boolean })
                  }
                />
              </div>
              {editingSpecification.type === "DROPDOWN" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <div className="col-span-3 col-start-2 flex space-x-2">
                      <Input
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
                      <Label className="text-right pt-2">Suggestions</Label>
                      <div className="col-span-3">
                        <div
                          style={{ maxHeight: "150px", overflowY: "auto" }}
                          className={`border rounded-md p-2 ${
                            editingSpecification.suggestions.length > 2
                              ? " scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
                              : "max-h-none"
                          }`}
                        >
                          {editingSpecification.suggestions.map((suggestion, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between py-1 border-b last:border-b-0 text-sm"
                            >
                              <span className="truncate w-[85%]">{suggestion}</span>{" "}
                              {/* Prevents long text from increasing height */}
                              <button
                                onClick={() => {
                                  setEditingSpecification((prev) => ({
                                    ...prev,
                                    suggestions: prev.suggestions.filter((_, i) => i !== index),
                                  }))
                                }}
                                className="text-red-500 hover:text-red-700 focus:outline-none"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
            </div>
            <div className="flex justify-end space-x-2 mt-4">
              <Button onClick={handleCancel} variant="outline">
                Cancel
              </Button>
              <Button onClick={handleUpdate}>Update</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Required</TableHead>
            <TableHead>Active</TableHead>
            <TableHead>Suggestions</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        {Array.isArray(specifications) && specifications.length > 0 ? (
          <TableBody>
            {specifications.map((spec) => (
              <TableRow key={spec.id}>
                <TableCell>{spec.name}</TableCell>
                <TableCell>{formatSpecificationType(spec.type)}</TableCell>
                <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
                <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
                <TableCell>
                  {spec.type === "DROPDOWN" && (
                    <div className={`${spec.suggestions.length > 2 ? "max-h-10 overflow-y-auto pr-2" : "max-h-none"}`}>
                      <ul className="list-disc pl-5">
                        {spec.suggestions.map((suggestion, index) => (
                          <li key={index} className="text-sm text-gray-600">
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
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
              <TableCell colSpan={7} className="text-center">
                No specifications found.
              </TableCell>
            </TableRow>
          </TableBody>
        )}
      </Table>
    </div>
  )
}

