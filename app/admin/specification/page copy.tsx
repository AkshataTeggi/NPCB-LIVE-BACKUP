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
//   allowCustom?: boolean
// }

// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom?: boolean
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
//     allowCustom: false,
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   const [editingSpecification, setEditingSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: false,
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
//       allowCustom: spec.allowCustom || false,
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
//       allowCustom: false,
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
//           allowCustom: editingSpecification.allowCustom || false,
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
//                 ...spec,
//                 name: editingSpecification.name,
//                 type: editingSpecification.type,
//                 isRequired: editingSpecification.isRequired,
//                 isActive: editingSpecification.isActive,
//                 suggestions: editingSpecification.suggestions,
//                 allowCustom: editingSpecification.allowCustom || false,
//               }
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
//         allowCustom: false,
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
//         allowCustom: false,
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
//         allowCustom: prev.allowCustom,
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
//               {newSpecification.type === "DROPDOWN" && (
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="new-allow-custom" className="text-right">
//                     Allow Custom Input
//                   </Label>
//                   <div className="col-span-3 flex items-center gap-2">
//                     <Checkbox
//                       id="new-allow-custom"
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
//                           style={{ maxHeight: "150px", overflowY: "auto" }}
//                           className={`border rounded-md p-2 ${
//                             editingSpecification.suggestions.length > 2
//                               ? " scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
//                               : "max-h-none"
//                           }`}
//                         >
//                           {editingSpecification.suggestions.map((suggestion, index) => (
//                             <div
//                               key={index}
//                               className="flex items-center justify-between py-1 border-b last:border-b-0 text-sm"
//                             >
//                               <span className="truncate w-[85%]">{suggestion}</span>{" "}
//                               {/* Prevents long text from increasing height */}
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
//               <TableCell colSpan={7} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>
//     </div>
//   )
// }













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

// // Remove the isSubcategory and parentId fields from the Specification interface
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
//   unit: "MM" | "CM" | "INCH" | null
//   allowCustom?: boolean
//   supportedUnits?: ("MM" | "CM" | "INCH")[]
//   showConversion?: boolean
//   hasDimension?: boolean
// }

// // Remove the isSubcategory and parentId fields from the NewSpecification interface
// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom?: boolean
//   unit?: "MM" | "CM" | "INCH" | null
//   supportedUnits?: ("MM" | "CM" | "INCH")[]
//   showConversion?: boolean
//   hasDimension?: boolean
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
//   // Update the initial state for newSpecification to remove isSubcategory and parentId
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: false,
//     unit: "INCH",
//     supportedUnits: ["INCH", "CM", "MM"],
//     showConversion: false,
//     hasDimension: false,
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   // Update the initial state for editingSpecification to remove isSubcategory and parentId
//   const [editingSpecification, setEditingSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: false,
//     unit: "INCH",
//     supportedUnits: ["INCH", "CM", "MM"],
//     showConversion: false,
//     hasDimension: false,
//   })

//   // Remove the availableParents state
//   // Remove this line: const [availableParents, setAvailableParents] = useState<Specification[]>([])

//   // Add a new state for editing suggestions
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Update the fetchSpecifications function to organize specifications hierarchically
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

//   // Update the handleEdit function to handle dimensions separately
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     setEditingId(spec.id)
//     setEditingSpecification({
//       name: spec.name,
//       type: spec.type,
//       isRequired: spec.isRequired,
//       isActive: spec.isActive,
//       suggestions: [...spec.suggestions],
//       allowCustom: spec.allowCustom || false,
//       unit: spec.unit || "INCH",
//       supportedUnits: spec.supportedUnits || ["INCH", "CM", "MM"],
//       showConversion: spec.showConversion || false,
//       hasDimension: spec.hasDimension || false,
//     })
//     setIsEditDialogOpen(true)
//   }

//   // Add this function to handle editing suggestions
//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

//   // Add this function to save edited suggestions
//   const handleSaveSuggestionEdit = () => {
//     if (editingSuggestionIndex !== null && editingSuggestionValue.trim() !== "") {
//       setEditingSpecification((prev) => ({
//         ...prev,
//         suggestions: prev.suggestions.map((suggestion, i) =>
//           i === editingSuggestionIndex ? editingSuggestionValue.trim() : suggestion,
//         ),
//       }))
//       setEditingSuggestionIndex(null)
//       setEditingSuggestionValue("")
//     }
//   }

//   // Add this function to cancel suggestion editing
//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

//   // Update the handleCancel function
//   const handleCancel = () => {
//     setEditingId(null)
//     setIsEditDialogOpen(false)
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//     setEditingSpecification({
//       name: "",
//       type: "TEXT",
//       isRequired: false,
//       isActive: true,
//       suggestions: [],
//       allowCustom: false,
//       unit: "INCH",
//       supportedUnits: ["INCH", "CM", "MM"],
//       showConversion: false,
//       hasDimension: false,
//     })
//   }

//   // Update the handleUpdate function to include dimension information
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
//           allowCustom: editingSpecification.allowCustom || false,
//           unit: editingSpecification.hasDimension ? editingSpecification.unit : null,
//           supportedUnits: editingSpecification.hasDimension ? editingSpecification.supportedUnits : null,
//           showConversion: editingSpecification.hasDimension ? editingSpecification.showConversion : false,
//           hasDimension: editingSpecification.hasDimension,
//         }),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("Error response from server:", errorData)
//         throw new Error(errorData.message || `HTTP error! Status: ${response.status}`)
//       }

//       const updatedSpec = await response.json()
//       console.log("Update response from server:", updatedSpec)

//       // Fetch specifications again to ensure we have the latest data
//       await fetchSpecifications()

//       toast.success("Specification updated successfully.")
//       setIsEditDialogOpen(false)
//       setEditingId(null)
//       setEditingSpecification({
//         name: "",
//         type: "TEXT",
//         isRequired: false,
//         isActive: true,
//         suggestions: [],
//         allowCustom: false,
//         unit: "INCH",
//         supportedUnits: ["INCH", "CM", "MM"],
//         showConversion: false,
//         hasDimension: false,
//       })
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

//   // Update the handleAddSpecification function
//   const handleAddSpecification = async () => {
//     try {
//       const specToAdd = {
//         ...newSpecification,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//         supportedUnits: newSpecification.hasDimension ? newSpecification.supportedUnits : null,
//         showConversion: newSpecification.hasDimension ? newSpecification.showConversion : false,
//       }

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specToAdd),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("Server error response:", errorData)
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const result = await response.json()
//       console.log("Server response:", result)

//       // Fetch specifications again to ensure we have the latest data
//       await fetchSpecifications()

//       toast.success("New specification added successfully.")
//       setIsAddDialogOpen(false)
//       setNewSpecification({
//         name: "",
//         type: "TEXT",
//         isRequired: false,
//         isActive: true,
//         suggestions: [],
//         allowCustom: false,
//         unit: "INCH",
//         supportedUnits: ["INCH", "CM", "MM"],
//         showConversion: false,
//         hasDimension: false,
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
//         allowCustom: prev.allowCustom,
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

//   // Update the unit labels
//   const unitLabels = {
//     INCH: "inches",
//     CM: "centimeters",
//     MM: "millimeters",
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
//               {/* Has Dimension option */}
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <Checkbox
//                   id="has-dimension"
//                   checked={newSpecification.hasDimension || false}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({ ...newSpecification, hasDimension: checked as boolean })
//                   }
//                 />
//               </div>
//               {newSpecification.hasDimension && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="default-unit" className="text-right">
//                       Default Unit
//                     </Label>
//                     <Select
//                       value={newSpecification.unit || "INCH"}
//                       onValueChange={(value) =>
//                         setNewSpecification({ ...newSpecification, unit: value as "MM" | "CM" | "INCH" })
//                       }
//                     >
//                       <SelectTrigger className="col-span-3">
//                         <SelectValue placeholder="Select default unit" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="INCH">inches</SelectItem>
//                         <SelectItem value="CM">centimeters</SelectItem>
//                         <SelectItem value="MM">millimeters</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="supported-units" className="text-right">
//                       Supported Units
//                     </Label>
//                     <div className="col-span-3 flex flex-wrap gap-2">
//                       <div className="flex items-center space-x-2">
//                         <Checkbox
//                           id="unit-INCH"
//                           checked={newSpecification.supportedUnits?.includes("INCH") ?? true}
//                           onCheckedChange={(checked) => {
//                             const current = newSpecification.supportedUnits || ["INCH", "CM", "MM"]
//                             setNewSpecification({
//                               ...newSpecification,
//                               supportedUnits: checked
//                                 ? [...current.filter((u) => u !== "INCH"), "INCH"]
//                                 : current.filter((u) => u !== "INCH"),
//                             })
//                           }}
//                         />
//                         <label htmlFor="unit-INCH">inches</label>
//                       </div>
//                       <div className="flex items-center space-x-2">
//                         <Checkbox
//                           id="unit-CM"
//                           checked={newSpecification.supportedUnits?.includes("CM") ?? true}
//                           onCheckedChange={(checked) => {
//                             const current = newSpecification.supportedUnits || ["INCH", "CM", "MM"]
//                             setNewSpecification({
//                               ...newSpecification,
//                               supportedUnits: checked
//                                 ? [...current.filter((u) => u !== "CM"), "CM"]
//                                 : current.filter((u) => u !== "CM"),
//                             })
//                           }}
//                         />
//                         <label htmlFor="unit-CM">centimeters</label>
//                       </div>
//                       <div className="flex items-center space-x-2">
//                         <Checkbox
//                           id="unit-MM"
//                           checked={newSpecification.supportedUnits?.includes("MM") ?? true}
//                           onCheckedChange={(checked) => {
//                             const current = newSpecification.supportedUnits || ["INCH", "CM", "MM"]
//                             setNewSpecification({
//                               ...newSpecification,
//                               supportedUnits: checked
//                                 ? [...current.filter((u) => u !== "MM"), "MM"]
//                                 : current.filter((u) => u !== "MM"),
//                             })
//                           }}
//                         />
//                         <label htmlFor="unit-MM">millimeters</label>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="show-conversion" className="text-right">
//                       Show Conversions
//                     </Label>
//                     <Checkbox
//                       id="show-conversion"
//                       checked={newSpecification.showConversion || false}
//                       onCheckedChange={(checked) =>
//                         setNewSpecification({ ...newSpecification, showConversion: checked as boolean })
//                       }
//                     />
//                   </div>
//                 </>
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
//               {newSpecification.type === "DROPDOWN" && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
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
//               {/* Has Dimension option */}
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <Checkbox
//                   id="edit-has-dimension"
//                   checked={editingSpecification.hasDimension || false}
//                   onCheckedChange={(checked) =>
//                     setEditingSpecification({ ...editingSpecification, hasDimension: checked as boolean })
//                   }
//                 />
//               </div>
//               {/* Remove Subcategory options */}

//               {editingSpecification.hasDimension && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="edit-default-unit" className="text-right">
//                       Default Unit
//                     </Label>
//                     <Select
//                       value={editingSpecification.unit || "INCH"}
//                       onValueChange={(value) =>
//                         setEditingSpecification({ ...editingSpecification, unit: value as "MM" | "CM" | "INCH" })
//                       }
//                     >
//                       <SelectTrigger className="col-span-3">
//                         <SelectValue placeholder="Select default unit" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="INCH">inches</SelectItem>
//                         <SelectItem value="CM">centimeters</SelectItem>
//                         <SelectItem value="MM">millimeters</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="edit-supported-units" className="text-right">
//                       Supported Units
//                     </Label>
//                     <div className="col-span-3 flex flex-wrap gap-2">
//                       <div className="flex items-center space-x-2">
//                         <Checkbox
//                           id="edit-unit-INCH"
//                           checked={editingSpecification.supportedUnits?.includes("INCH") ?? true}
//                           onCheckedChange={(checked) => {
//                             const current = editingSpecification.supportedUnits || ["INCH", "CM", "MM"]
//                             setEditingSpecification({
//                               ...editingSpecification,
//                               supportedUnits: checked
//                                 ? [...current.filter((u) => u !== "INCH"), "INCH"]
//                                 : current.filter((u) => u !== "INCH"),
//                             })
//                           }}
//                         />
//                         <label htmlFor="edit-unit-INCH">inches</label>
//                       </div>
//                       <div className="flex items-center space-x-2">
//                         <Checkbox
//                           id="edit-unit-CM"
//                           checked={editingSpecification.supportedUnits?.includes("CM") ?? true}
//                           onCheckedChange={(checked) => {
//                             const current = editingSpecification.supportedUnits || ["INCH", "CM", "MM"]
//                             setEditingSpecification({
//                               ...editingSpecification,
//                               supportedUnits: checked
//                                 ? [...current.filter((u) => u !== "CM"), "CM"]
//                                 : current.filter((u) => u !== "CM"),
//                             })
//                           }}
//                         />
//                         <label htmlFor="edit-unit-CM">centimeters</label>
//                       </div>
//                       <div className="flex items-center space-x-2">
//                         <Checkbox
//                           id="edit-unit-MM"
//                           checked={editingSpecification.supportedUnits?.includes("MM") ?? true}
//                           onCheckedChange={(checked) => {
//                             const current = editingSpecification.supportedUnits || ["INCH", "CM", "MM"]
//                             setEditingSpecification({
//                               ...editingSpecification,
//                               supportedUnits: checked
//                                 ? [...current.filter((u) => u !== "MM"), "MM"]
//                                 : current.filter((u) => u !== "MM"),
//                             })
//                           }}
//                         />
//                         <label htmlFor="edit-unit-MM">millimeters</label>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="edit-show-conversion" className="text-right">
//                       Show Conversions
//                     </Label>
//                     <Checkbox
//                       id="edit-show-conversion"
//                       checked={editingSpecification.showConversion || false}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({ ...editingSpecification, showConversion: checked as boolean })
//                       }
//                     />
//                   </div>
//                 </>
//               )}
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
//                 <>
//                   <div className="space-y-4">
//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="edit-allow-custom" className="text-right">
//                         Allow Custom Input
//                       </Label>
//                       <div className="col-span-3 flex items-center gap-2">
//                         <Checkbox
//                           id="edit-allow-custom"
//                           checked={editingSpecification.allowCustom || false}
//                           onCheckedChange={(checked) =>
//                             setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                           }
//                         />
//                         <span className="text-sm text-muted-foreground">
//                           Allow users to enter custom values not in the suggestions list
//                         </span>
//                       </div>
//                     </div>
//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <div className="col-span-3 col-start-2 flex space-x-2">
//                         <Input
//                           value={newSuggestion}
//                           onChange={(e) => setNewSuggestion(e.target.value)}
//                           placeholder="Enter a new suggestion"
//                           onKeyPress={(e) => {
//                             if (e.key === "Enter") {
//                               e.preventDefault()
//                               handleAddSuggestion()
//                             }
//                           }}
//                         />
//                         <Button onClick={handleAddSuggestion} type="button">
//                           Add
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                   {editingSpecification.suggestions.length > 0 && (
//                     <div className="grid grid-cols-4 items-start gap-4">
//                       <Label className="text-right pt-2">Suggestions</Label>
//                       <div className="col-span-3">
//                         <div
//                           style={{ maxHeight: "150px", overflowY: "auto" }}
//                           className={`border rounded-md p-2 ${
//                             editingSpecification.suggestions.length > 2
//                               ? " scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
//                               : "max-h-none"
//                           }`}
//                         >
//                           {editingSpecification.suggestions.map((suggestion, index) => (
//                             <div
//                               key={index}
//                               className="flex items-center justify-between py-1 border-b last:border-b-0 text-sm"
//                             >
//                               {editingSuggestionIndex === index ? (
//                                 <div className="flex items-center w-full pr-2">
//                                   <Input
//                                     value={editingSuggestionValue}
//                                     onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                                     className="mr-2"
//                                     autoFocus
//                                     onKeyPress={(e) => {
//                                       if (e.key === "Enter") {
//                                         e.preventDefault()
//                                         handleSaveSuggestionEdit()
//                                       }
//                                     }}
//                                   />
//                                   <div className="flex space-x-1">
//                                     <Button
//                                       onClick={handleSaveSuggestionEdit}
//                                       size="sm"
//                                       variant="outline"
//                                       className="h-7 px-2"
//                                     >
//                                       Save
//                                     </Button>
//                                     <Button
//                                       onClick={handleCancelSuggestionEdit}
//                                       size="sm"
//                                       variant="outline"
//                                       className="h-7 px-2"
//                                     >
//                                       Cancel
//                                     </Button>
//                                   </div>
//                                 </div>
//                               ) : (
//                                 <>
//                                   <span className="truncate w-[70%]">{suggestion}</span>
//                                   <div className="flex space-x-1">
//                                     <button
//                                       onClick={() => handleEditSuggestion(index, suggestion)}
//                                       className="text-blue-500 hover:text-blue-700 focus:outline-none"
//                                       title="Edit suggestion"
//                                     >
//                                       <Pencil className="h-3.5 w-3.5" />
//                                     </button>
//                                     <button
//                                       onClick={() => {
//                                         setEditingSpecification((prev) => ({
//                                           ...prev,
//                                           suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                         }))
//                                       }}
//                                       className="text-red-500 hover:text-red-700 focus:outline-none"
//                                       title="Delete suggestion"
//                                     >
//                                       ×
//                                     </button>
//                                   </div>
//                                 </>
//                               )}
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </>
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
//             <TableHead>Suggestions/Units</TableHead>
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
//                       {spec.allowCustom && (
//                         <p className="text-sm text-green-600 mt-1 font-medium">Custom input allowed</p>
//                       )}
//                     </div>
//                   )}
//                   {spec.hasDimension && (
//                     <div>
//                       <p className="text-sm">
//                         Default: <span className="font-medium">{unitLabels[spec.unit || "INCH"]}</span>
//                       </p>
//                       <p className="text-sm">
//                         Supported:{" "}
//                         <span className="font-medium">
//                           {(spec.supportedUnits || ["INCH", "CM", "MM"]).map((unit) => unitLabels[unit]).join(", ")}
//                         </span>
//                       </p>
//                       <p className="text-sm">
//                         Show conversions: <span className="font-medium">{spec.showConversion ? "Yes" : "No"}</span>
//                       </p>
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
//               <TableCell colSpan={7} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>
//     </div>
//   )
// }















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

// // Update the Specification interface to match the server response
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
//   isDeleted: boolean
//   unit: "MM" | "CM" | "INCH" | null
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: "MM" | "CM" | "INCH" | null
//   priority?: number
//   hasDimension?: boolean
// }

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [editingId, setEditingId] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: false,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   // Update the initial state for editingSpecification
//   const [editingSpecification, setEditingSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: false,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//   })

//   // Add a new state for editing suggestions
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Update the fetchSpecifications function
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

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     setEditingId(spec.id)
//     setEditingSpecification({
//       name: spec.name,
//       type: spec.type,
//       isRequired: spec.isRequired,
//       isActive: spec.isActive,
//       suggestions: [...spec.suggestions],
//       allowCustom: spec.allowCustom,
//       unit: spec.unit,
//       priority: spec.priority || 0,
//       hasDimension: spec.unit !== null,
//     })
//     setIsEditDialogOpen(true)
//   }

//   // Add this function to handle editing suggestions
//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

//   // Add this function to save edited suggestions
//   const handleSaveSuggestionEdit = () => {
//     if (editingSuggestionIndex !== null && editingSuggestionValue.trim() !== "") {
//       setEditingSpecification((prev) => ({
//         ...prev,
//         suggestions: prev.suggestions.map((suggestion, i) =>
//           i === editingSuggestionIndex ? editingSuggestionValue.trim() : suggestion,
//         ),
//       }))
//       setEditingSuggestionIndex(null)
//       setEditingSuggestionValue("")
//     }
//   }

//   // Add this function to cancel suggestion editing
//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

//   // Update the handleCancel function
//   const handleCancel = () => {
//     setEditingId(null)
//     setIsEditDialogOpen(false)
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//     setEditingSpecification({
//       name: "",
//       type: "TEXT",
//       isRequired: false,
//       isActive: true,
//       suggestions: [],
//       allowCustom: false,
//       unit: null,
//       priority: 0,
//       hasDimension: false,
//     })
//   }

//   // Update the handleUpdate function
//   const handleUpdate = async () => {
//     if (!editingId) return

//     try {
//       console.log("Updating specification:", editingSpecification)

//       // Create a data object with all required fields
//       const updateData = {
//         name: editingSpecification.name,
//         type: editingSpecification.type,
//         isRequired: editingSpecification.isRequired,
//         isActive: editingSpecification.isActive,
//         suggestions: editingSpecification.suggestions,
//         allowCustom: editingSpecification.allowCustom,
//         priority: editingSpecification.priority || 0,
//         unit: editingSpecification.hasDimension ? editingSpecification.unit : null,
//       }

//       const response = await fetch(`${API_BASE_URL}/specifications/${editingId}`, {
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

//       // Fetch specifications again to ensure we have the latest data
//       await fetchSpecifications()

//       toast.success("Specification updated successfully.")
//       setIsEditDialogOpen(false)
//       setEditingId(null)
//       setEditingSpecification({
//         name: "",
//         type: "TEXT",
//         isRequired: false,
//         isActive: true,
//         suggestions: [],
//         allowCustom: false,
//         unit: null,
//         priority: 0,
//         hasDimension: false,
//       })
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

//   // Update the handleAddSpecification function
//   const handleAddSpecification = async () => {
//     try {
//       // Create a data object with all required fields
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//       }

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("Server error response:", errorData)
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const result = await response.json()
//       console.log("Server response:", result)

//       // Fetch specifications again to ensure we have the latest data
//       await fetchSpecifications()

//       toast.success("New specification added successfully.")
//       setIsAddDialogOpen(false)
//       setNewSpecification({
//         name: "",
//         type: "TEXT",
//         isRequired: false,
//         isActive: true,
//         suggestions: [],
//         allowCustom: false,
//         unit: null,
//         priority: 0,
//         hasDimension: false,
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

//   // Update the unit labels
//   const unitLabels = {
//     INCH: "inches",
//     CM: "centimeters",
//     MM: "millimeters",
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
//               {/* Has Dimension option */}
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <Checkbox
//                   id="has-dimension"
//                   checked={newSpecification.hasDimension || false}
//                   onCheckedChange={(checked) =>
//                     setNewSpecification({ ...newSpecification, hasDimension: checked as boolean })
//                   }
//                 />
//               </div>
//               {newSpecification.hasDimension && (
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="default-unit" className="text-right">
//                     Unit
//                   </Label>
//                   <Select
//                     value={newSpecification.unit || "INCH"}
//                     onValueChange={(value) =>
//                       setNewSpecification({ ...newSpecification, unit: value as "MM" | "CM" | "INCH" })
//                     }
//                   >
//                     <SelectTrigger className="col-span-3">
//                       <SelectValue placeholder="Select unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="INCH">inches</SelectItem>
//                       <SelectItem value="CM">centimeters</SelectItem>
//                       <SelectItem value="MM">millimeters</SelectItem>
//                     </SelectContent>
//                   </Select>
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
//               {newSpecification.type === "DROPDOWN" && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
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
//                 <Label htmlFor="edit-priority" className="text-right">
//                   Priority
//                 </Label>
//                 <Input
//                   id="edit-priority"
//                   type="number"
//                   value={editingSpecification.priority || 0}
//                   onChange={(e) =>
//                     setEditingSpecification({ ...editingSpecification, priority: Number.parseInt(e.target.value) || 0 })
//                   }
//                   className="col-span-3"
//                   min="0"
//                 />
//               </div>
//               {/* Has Dimension option */}
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="edit-has-dimension" className="text-right">
//                   Has Dimension
//                 </Label>
//                 <Checkbox
//                   id="edit-has-dimension"
//                   checked={editingSpecification.hasDimension || false}
//                   onCheckedChange={(checked) =>
//                     setEditingSpecification({ ...editingSpecification, hasDimension: checked as boolean })
//                   }
//                 />
//               </div>
//               {editingSpecification.hasDimension && (
//                 <div className="grid grid-cols-4 items-center gap-4">
//                   <Label htmlFor="edit-unit" className="text-right">
//                     Unit
//                   </Label>
//                   <Select
//                     value={editingSpecification.unit || "INCH"}
//                     onValueChange={(value) =>
//                       setEditingSpecification({ ...editingSpecification, unit: value as "MM" | "CM" | "INCH" })
//                     }
//                   >
//                     <SelectTrigger className="col-span-3">
//                       <SelectValue placeholder="Select unit" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="INCH">inches</SelectItem>
//                       <SelectItem value="CM">centimeters</SelectItem>
//                       <SelectItem value="MM">millimeters</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               )}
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
//                 <>
//                   <div className="space-y-4">
//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <Label htmlFor="edit-allow-custom" className="text-right">
//                         Allow Custom Input
//                       </Label>
//                       <div className="col-span-3 flex items-center gap-2">
//                         <Checkbox
//                           id="edit-allow-custom"
//                           checked={editingSpecification.allowCustom || false}
//                           onCheckedChange={(checked) =>
//                             setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                           }
//                         />
//                         <span className="text-sm text-muted-foreground">
//                           Allow users to enter custom values not in the suggestions list
//                         </span>
//                       </div>
//                     </div>
//                     <div className="grid grid-cols-4 items-center gap-4">
//                       <div className="col-span-3 col-start-2 flex space-x-2">
//                         <Input
//                           value={newSuggestion}
//                           onChange={(e) => setNewSuggestion(e.target.value)}
//                           placeholder="Enter a new suggestion"
//                           onKeyPress={(e) => {
//                             if (e.key === "Enter") {
//                               e.preventDefault()
//                               handleAddSuggestion()
//                             }
//                           }}
//                         />
//                         <Button onClick={handleAddSuggestion} type="button">
//                           Add
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                   {editingSpecification.suggestions.length > 0 && (
//                     <div className="grid grid-cols-4 items-start gap-4">
//                       <Label className="text-right pt-2">Suggestions</Label>
//                       <div className="col-span-3">
//                         <div
//                           style={{ maxHeight: "150px", overflowY: "auto" }}
//                           className={`border rounded-md p-2 ${
//                             editingSpecification.suggestions.length > 2
//                               ? " scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
//                               : "max-h-none"
//                           }`}
//                         >
//                           {editingSpecification.suggestions.map((suggestion, index) => (
//                             <div
//                               key={index}
//                               className="flex items-center justify-between py-1 border-b last:border-b-0 text-sm"
//                             >
//                               {editingSuggestionIndex === index ? (
//                                 <div className="flex items-center w-full pr-2">
//                                   <Input
//                                     value={editingSuggestionValue}
//                                     onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                                     className="mr-2"
//                                     autoFocus
//                                     onKeyPress={(e) => {
//                                       if (e.key === "Enter") {
//                                         e.preventDefault()
//                                         handleSaveSuggestionEdit()
//                                       }
//                                     }}
//                                   />
//                                   <div className="flex space-x-1">
//                                     <Button
//                                       onClick={handleSaveSuggestionEdit}
//                                       size="sm"
//                                       variant="outline"
//                                       className="h-7 px-2"
//                                     >
//                                       Save
//                                     </Button>
//                                     <Button
//                                       onClick={handleCancelSuggestionEdit}
//                                       size="sm"
//                                       variant="outline"
//                                       className="h-7 px-2"
//                                     >
//                                       Cancel
//                                     </Button>
//                                   </div>
//                                 </div>
//                               ) : (
//                                 <>
//                                   <span className="truncate w-[70%]">{suggestion}</span>
//                                   <div className="flex space-x-1">
//                                     <button
//                                       onClick={() => handleEditSuggestion(index, suggestion)}
//                                       className="text-blue-500 hover:text-blue-700 focus:outline-none"
//                                       title="Edit suggestion"
//                                     >
//                                       <Pencil className="h-3.5 w-3.5" />
//                                     </button>
//                                     <button
//                                       onClick={() => {
//                                         setEditingSpecification((prev) => ({
//                                           ...prev,
//                                           suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                         }))
//                                       }}
//                                       className="text-red-500 hover:text-red-700 focus:outline-none"
//                                       title="Delete suggestion"
//                                     >
//                                       ×
//                                     </button>
//                                   </div>
//                                 </>
//                               )}
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </>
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
//             <TableHead>Priority</TableHead>
//             <TableHead>Suggestions/Units</TableHead>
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
//                 <TableCell>{spec.priority}</TableCell>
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
//                       {spec.allowCustom && (
//                         <p className="text-sm text-green-600 mt-1 font-medium">Custom input allowed</p>
//                       )}
//                     </div>
//                   )}
//                   {spec.unit && (
//                     <div>
//                       <p className="text-sm">
//                         Unit: <span className="font-medium">{unitLabels[spec.unit] || spec.unit}</span>
//                       </p>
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
//               <TableCell colSpan={7} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>
//     </div>
//   )
// }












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

// // Update the Specification interface to allow unit to be an array
// interface Specification {
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   suggestions: string[]
//   createdAt: string
//   updatedAt: string
//   isDeleted: boolean
//   unit: string[] | string | null // This can be an array of units or a string
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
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

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"], // Default to MM
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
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

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec) => {
//         const hasDimension = spec.unit !== null && spec.unit !== undefined
//         let selectedUnits: string[] = []

//         if (hasDimension) {
//           if (Array.isArray(spec.unit)) {
//             // If unit is already an array, use it directly
//             selectedUnits = [...spec.unit]
//           } else if (typeof spec.unit === "string") {
//             // If unit is a string like "MM,CM,INCH", split it into an array
//             selectedUnits = spec.unit.split(",")
//           } else {
//             // If unit is something else, convert it to a string and use as a single unit
//             selectedUnits = [String(spec.unit)]
//           }
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits,
//         }
//       })

//       setSpecifications(specificationsWithHasDimension)
//       console.log("Specifications set in state:", specificationsWithHasDimension)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     // Navigate to the edit page with the specification ID
//     window.location.href = `/admin/specification/edit/${spec.id}`
//   }

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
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

//   // Update the handleAddSpecification function to handle unit as an array
//   const handleAddSpecification = async () => {
//     try {
//       // Create a data object with all required fields
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//       }

//       console.log("Sending specification data:", specData)

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("Server error response:", errorData)
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const result = await response.json()
//       console.log("Server response:", result)

//       // Fetch specifications again to ensure we have the latest data
//       await fetchSpecifications()

//       toast.success("New specification added successfully.")
//       setIsAddDialogOpen(false)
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
//         selectedUnits: ["MM"],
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

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }

//   // Update the unit labels
//   const unitLabels = {
//     INCH: "inches",
//     CM: "centimeters",
//     MM: "millimeters",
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
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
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
//                     <SelectItem value="SELECT">Select</SelectItem>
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
//               {/* Has Dimension option */}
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
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-mm"
//                               checked={(newSpecification.selectedUnits || []).includes("MM")}
//                               onCheckedChange={() => toggleUnitSelection("MM")}
//                             />
//                             <Label htmlFor="unit-mm">millimeters (MM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-cm"
//                               checked={(newSpecification.selectedUnits || []).includes("CM")}
//                               onCheckedChange={() => toggleUnitSelection("CM")}
//                             />
//                             <Label htmlFor="unit-cm">centimeters (CM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-inch"
//                               checked={(newSpecification.selectedUnits || []).includes("INCH")}
//                               onCheckedChange={() => toggleUnitSelection("INCH")}
//                             />
//                             <Label htmlFor="unit-inch">inches (INCH)</Label>
//                           </div>
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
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
//               {(newSpecification.type === "DROPDOWN" || newSpecification.type === "SELECT") && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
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
//             </div>
//             <Button onClick={handleAddSpecification}>Save</Button>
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
//             <TableHead>Priority</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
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
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || "MM"}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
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
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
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
//               <TableCell colSpan={9} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>
//     </div>
//   )
// }





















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

// // Update the Specification interface to allow unit to be an array
// interface Specification {
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   suggestions: string[]
//   createdAt: string
//   updatedAt: string
//   isDeleted: boolean
//   unit: string[] | string | null // This can be an array of units or a string
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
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

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"], // Default to MM
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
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

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec) => {
//         const hasDimension = spec.unit !== null && spec.unit !== undefined
//         let selectedUnits: string[] = []

//         if (hasDimension) {
//           if (Array.isArray(spec.unit)) {
//             // If unit is already an array, use it directly
//             selectedUnits = [...spec.unit]
//           } else if (typeof spec.unit === "string") {
//             // If unit is a string like "MM,CM,INCH", split it into an array
//             selectedUnits = spec.unit.split(",")
//           } else {
//             // If unit is something else, convert it to a string and use as a single unit
//             selectedUnits = [String(spec.unit)]
//           }
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits,
//         }
//       })

//       setSpecifications(specificationsWithHasDimension)
//       console.log("Specifications set in state:", specificationsWithHasDimension)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     // Navigate to the edit page with the specification ID
//     window.location.href = `/admin/specification/edit/${spec.id}`
//   }

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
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

//   // Update the handleAddSpecification function to handle unit as an array
//   const handleAddSpecification = async () => {
//     try {
//       // Create a data object with all required fields
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//       }

//       console.log("Sending specification data:", specData)

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("Server error response:", errorData)
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const result = await response.json()
//       console.log("Server response:", result)

//       // Fetch specifications again to ensure we have the latest data
//       await fetchSpecifications()

//       toast.success("New specification added successfully.")
//       setIsAddDialogOpen(false)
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
//         selectedUnits: ["MM"],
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

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }

//   // Update the unit labels
//   const unitLabels = {
//     INCH: "inches",
//     CM: "centimeters",
//     MM: "millimeters",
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
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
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
//                     <SelectItem value="SELECT">Select</SelectItem>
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
//               {/* Has Dimension option */}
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
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-mm"
//                               checked={(newSpecification.selectedUnits || []).includes("MM")}
//                               onCheckedChange={() => toggleUnitSelection("MM")}
//                             />
//                             <Label htmlFor="unit-mm">millimeters (MM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-cm"
//                               checked={(newSpecification.selectedUnits || []).includes("CM")}
//                               onCheckedChange={() => toggleUnitSelection("CM")}
//                             />
//                             <Label htmlFor="unit-cm">centimeters (CM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-inch"
//                               checked={(newSpecification.selectedUnits || []).includes("INCH")}
//                               onCheckedChange={() => toggleUnitSelection("INCH")}
//                             />
//                             <Label htmlFor="unit-inch">inches (INCH)</Label>
//                           </div>
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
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
//               {(newSpecification.type === "DROPDOWN" || newSpecification.type === "SELECT") && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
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
//             </div>
//             <Button onClick={handleAddSpecification}>Save</Button>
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
//             <TableHead>Priority</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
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
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || "MM"}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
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
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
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
//               <TableCell colSpan={9} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>
//     </div>
//   )
// }




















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

// // Update the Specification interface to allow unit to be an array
// interface Specification {
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   suggestions: string[]
//   createdAt: string
//   updatedAt: string
//   isDeleted: boolean
//   unit: string[] | string | null // This can be an array of units or a string
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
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

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"], // Default to MM
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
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

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec) => {
//         const hasDimension = spec.hasDimension || false;
//         let selectedUnits: string[] = [];

//         // Ensure unit selection is correctly parsed
//         if (Array.isArray(spec.units) && spec.units.length > 0) {
//           selectedUnits = spec.units;
//         } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//           selectedUnits = [spec.unit];
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"], // Default to "MM" if empty
//         };
//       });

//       setSpecifications(specificationsWithHasDimension)
//       console.log("Specifications set in state:", specificationsWithHasDimension)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     // Navigate to the edit page with the specification ID
//     window.location.href = `/admin/specification/edit/${spec.id}`
//   }

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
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

//   // Update the handleAddSpecification function to handle unit as an array
//   const handleAddSpecification = async () => {
//     try {
//       // Create a data object with all required fields
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//       }

//       console.log("Sending specification data:", specData)

//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       })

//       if (!response.ok) {
//         const errorData = await response.json()
//         console.error("Server error response:", errorData)
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const result = await response.json()
//       console.log("Server response:", result)

//       // Fetch specifications again to ensure we have the latest data
//       await fetchSpecifications()

//       toast.success("New specification added successfully.")
//       setIsAddDialogOpen(false)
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
//         selectedUnits: ["MM"],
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

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }



//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold ">PCB Specifications</h1>
//        <Button 
//       className="bg-gray-600 text-white hover:bg-gray-700 -mr-[800px]" 
//       onClick={() => (window.location.href = "/admin/specification/group")}
//     >
//       Specification Group
//     </Button>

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
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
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
//                     <SelectItem value="SELECT">Select</SelectItem>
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
//               {/* Has Dimension option */}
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
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-mm"
//                               checked={(newSpecification.selectedUnits || []).includes("MM")}
//                               onCheckedChange={() => toggleUnitSelection("MM")}
//                             />
//                             <Label htmlFor="unit-mm">millimeters (MM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-cm"
//                               checked={(newSpecification.selectedUnits || []).includes("CM")}
//                               onCheckedChange={() => toggleUnitSelection("CM")}
//                             />
//                             <Label htmlFor="unit-cm">centimeters (CM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-inch"
//                               checked={(newSpecification.selectedUnits || []).includes("INCH")}
//                               onCheckedChange={() => toggleUnitSelection("INCH")}
//                             />
//                             <Label htmlFor="unit-inch">inches (INCH)</Label>
//                           </div>
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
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
//               {(newSpecification.type === "DROPDOWN" || newSpecification.type === "SELECT") && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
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
//             </div>
//             <Button onClick={handleAddSpecification}>Save</Button>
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
//             <TableHead>Priority</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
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
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || "MM"}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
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
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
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
//               <TableCell colSpan={9} className="text-center">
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

// Update the Specification interface to allow unit to be an array
interface Specification {
  units: any
  id: string
  name: string
  slug: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
  isRequired: boolean
  isActive: boolean
  serviceId: string | null
  suggestions: string[]
  createdAt: string
  updatedAt: string
  isDeleted: boolean
  unit: string[] | string | null // This can be an array of units or a string
  priority: number
  allowCustom: boolean
  hasDimension?: boolean
  selectedUnits?: string[] // For UI purposes only
}

// Update the NewSpecification interface similarly
interface NewSpecification {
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

interface ApiResponse {
  statusCode: number
  status: string
  timestamp: string
  version: {
    appVersion: string
    apiVersion: string
  }
  data: Specification | Specification[]
  error: null | string
}


interface NewSpecification {
  name: string;
  type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT";
  isRequired: boolean;
  isActive: boolean;
  suggestions: string[];
  allowCustom: boolean;
  unit?: string[] | null;
  priority?: number;
  hasDimension?: boolean;
  selectedUnits?: string[];
  groupId?: string; // Add this for specification group selection
}


const API_BASE_URL = "https://server.networkpcb.com"

export default function PCBSpecifications() {
  const [specifications, setSpecifications] = useState<Specification[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  // Update the initial state for newSpecification
  const [newSpecification, setNewSpecification] = useState<NewSpecification>({
    name: "",
    type: "TEXT",
    isRequired: false,
    isActive: true,
    suggestions: [],
    allowCustom: true,
    unit: null,
    priority: 0,
    hasDimension: false,
    selectedUnits: ["MM"], // Default to MM
  })
  const [newSuggestion, setNewSuggestion] = useState("")


  const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    const fetchSpecificationGroups = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/groups`);
        if (!response.ok) throw new Error("Failed to fetch specification groups");

        const data = await response.json();
        console.log("Fetched Specification Groups:", data); // Log response to debug
        setSpecGroups(data.data || []);
      } catch (error) {
        console.error("Error fetching specification groups:", error);
      }
    };

    fetchSpecificationGroups();
  }, []);



  useEffect(() => {
    fetchSpecifications()
  }, [])

  // Fix the fetchSpecifications function to handle unit as an array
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

      // Add hasDimension property and parse unit into selectedUnits array
      const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
        const hasDimension = spec.hasDimension || false;
        let selectedUnits: string[] = [];

        // Ensure unit selection is correctly parsed
        if (Array.isArray(spec.units) && spec.units.length > 0) {
          selectedUnits = spec.units;
        } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
          selectedUnits = [spec.unit];
        }

        return {
          ...spec,
          hasDimension,
          selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"], // Default to "MM" if empty
        };
      });

      setSpecifications(specificationsWithHasDimension)
      console.log("Specifications set in state:", specificationsWithHasDimension)
    } catch (error) {
      console.error("Error fetching specifications:", error)
      setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setIsLoading(false)
    }
  }

  // Update the handleEdit function
  const handleEdit = (spec: Specification) => {
    console.log("Editing specification:", spec)
    // Navigate to the edit page with the specification ID
    window.location.href = `/admin/specification/edit/${spec.id}`
  }

  // Function to toggle a unit selection
  const toggleUnitSelection = (unit: string) => {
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

  // Update the handleAddSpecification function to handle unit as an array
  const handleAddSpecification = async () => {
    try {
      const specData = {
        name: newSpecification.name,
        type: newSpecification.type,
        isRequired: newSpecification.isRequired,
        isActive: newSpecification.isActive,
        suggestions: newSpecification.suggestions,
        allowCustom: newSpecification.allowCustom,
        priority: newSpecification.priority || 0,
        unit: newSpecification.hasDimension ? newSpecification.unit : null,
        groupId: newSpecification.groupId || null, // Include the selected group
      };

      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(specData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      toast.success("New specification added successfully.");
      setIsAddDialogOpen(false);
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
        selectedUnits: ["MM"],
        groupId: "",
      });

      fetchSpecifications(); // Refresh the list
    } catch (error) {
      toast.error("Failed to add new specification. Please try again.");
    }
  };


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

  if (isLoading) {
    return <div>Loading specifications...</div>
  }

  if (error) {
    return <div className="text-red-500">{error}</div>
  }



  return (
    <div className="container mx-auto py-10 overflow-hidden">
      <div className="flex justify-between items-center mb-5">
        <h1 className="md:text-2xl text-lg font-bold ">PCB Specifications</h1>
        <Button
          className="bg-primary text-white  -mr-[800px]"
          onClick={() => (window.location.href = "/admin/specification/group")}
        >
          Specification Group
        </Button>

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
                  onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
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
                    <SelectItem value="SELECT">Select</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="group" className="text-right">
                  Specification Group
                </Label>
                <Select
                  value={newSpecification.groupId || ""}
                  onValueChange={(value) =>
                    setNewSpecification({ ...newSpecification, groupId: value })
                  }
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a group" />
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
              {/* Has Dimension option */}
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
                    <Select
                      value={
                        newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
                      }
                      onValueChange={(value) => {
                        if (value !== "multiple") {
                          // If a single unit is selected, update the selectedUnits array
                          setNewSpecification((prev) => ({
                            ...prev,
                            selectedUnits: [value],
                            unit: [value], // Store as array
                          }))
                        }
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select units">
                          {newSpecification.selectedUnits?.length === 0
                            ? "Select units"
                            : newSpecification.selectedUnits?.length === 1
                              ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
                              : `${newSpecification.selectedUnits?.length} units selected`}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <div className="p-2 space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="unit-mm"
                              checked={(newSpecification.selectedUnits || []).includes("MM")}
                              onCheckedChange={() => toggleUnitSelection("MM")}
                            />
                            <Label htmlFor="unit-mm">millimeters (MM)</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="unit-cm"
                              checked={(newSpecification.selectedUnits || []).includes("CM")}
                              onCheckedChange={() => toggleUnitSelection("CM")}
                            />
                            <Label htmlFor="unit-cm">centimeters (CM)</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="unit-inch"
                              checked={(newSpecification.selectedUnits || []).includes("INCH")}
                              onCheckedChange={() => toggleUnitSelection("INCH")}
                            />
                            <Label htmlFor="unit-inch">inches (INCH)</Label>
                          </div>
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
              {(newSpecification.type === "DROPDOWN" || newSpecification.type === "SELECT") && (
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
            </div>
            <Button onClick={handleAddSpecification}>Save</Button>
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
            <TableHead>Priority</TableHead>
            <TableHead>Unit</TableHead>
            <TableHead>Suggestions</TableHead>
            <TableHead>Custom Input</TableHead>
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
                <TableCell>{spec.priority}</TableCell>
                <TableCell>
                  {spec.hasDimension ? (
                    <div>
                      {spec.selectedUnits && spec.selectedUnits.length > 0
                        ? spec.selectedUnits.join(", ")
                        : Array.isArray(spec.unit)
                          ? spec.unit.join(", ")
                          : spec.unit || "MM"}
                    </div>
                  ) : (
                    "No"
                  )}
                </TableCell>
                <TableCell>
                  {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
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
                  {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
                    <p className="text-sm">
                      {spec.allowCustom ? (
                        <span className="text-green-600 font-medium">Allowed</span>
                      ) : (
                        <span className="text-red-600 font-medium">Not allowed</span>
                      )}
                    </p>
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
              <TableCell colSpan={9} className="text-center">
                No specifications found.
              </TableCell>
            </TableRow>
          </TableBody>
        )}
      </Table>
    </div>
  )
}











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

// // Update the Specification interface to allow unit to be an array
// interface Specification {
//   units: any
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   suggestions: string[]
//   createdAt: string
//   updatedAt: string
//   isDeleted: boolean
//   unit: string[] | string | null // This can be an array of units or a string
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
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

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }


// interface NewSpecification {
//   name: string;
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT";
//   isRequired: boolean;
//   isActive: boolean;
//   suggestions: string[];
//   allowCustom: boolean;
//   unit?: string[] | null;
//   priority?: number;
//   hasDimension?: boolean;
//   selectedUnits?: string[];
//   groupId?: string; // Add this for specification group selection
// }


// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"], // Default to MM
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")


//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([]);

//   useEffect(() => {
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`);
//         if (!response.ok) throw new Error("Failed to fetch specification groups");

//         const data = await response.json();
//         console.log("Fetched Specification Groups:", data); // Log response to debug
//         setSpecGroups(data.data || []);
//       } catch (error) {
//         console.error("Error fetching specification groups:", error);
//       }
//     };

//     fetchSpecificationGroups();
//   }, []);



//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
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

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
//         const hasDimension = spec.hasDimension || false;
//         let selectedUnits: string[] = [];

//         // Ensure unit selection is correctly parsed
//         if (Array.isArray(spec.units) && spec.units.length > 0) {
//           selectedUnits = spec.units;
//         } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//           selectedUnits = [spec.unit];
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"], // Default to "MM" if empty
//         };
//       });

//       setSpecifications(specificationsWithHasDimension)
//       console.log("Specifications set in state:", specificationsWithHasDimension)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     // Navigate to the edit page with the specification ID
//     window.location.href = `/admin/specification/edit/${spec.id}`
//   }

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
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

//   // Update the handleAddSpecification function to handle unit as an array
//   // const handleAddSpecification = async () => {
//   //   try {
//   //     const specData = {
//   //       name: newSpecification.name,
//   //       type: newSpecification.type,
//   //       isRequired: newSpecification.isRequired,
//   //       isActive: newSpecification.isActive,
//   //       suggestions: newSpecification.suggestions,
//   //       allowCustom: newSpecification.allowCustom,
//   //       priority: newSpecification.priority || 0,
//   //       unit: newSpecification.hasDimension ? newSpecification.unit : null,
//   //       specificationGroupId: newSpecification.groupId || null, // Include the selected group
//   //     };
//   //     console.log("SPEC ID:",newSpecification.groupId)
//   //     console.log("Sending specification data:", specData);


//   //     const response = await fetch(`${API_BASE_URL}/specifications`, {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //       },
//   //       body: JSON.stringify(specData),
//   //     });
//   //     console.log("RESPONSE:",response)

//   //     if (!response.ok) {
//   //       const errorData = await response.json();
//   //       throw new Error(`HTTP error! Status: ${response.status}`);
//   //     }

//   //     toast.success("New specification added successfully.");
//   //     setIsAddDialogOpen(false);
//   //     setNewSpecification({
//   //       name: "",
//   //       type: "TEXT",
//   //       isRequired: false,
//   //       isActive: true,
//   //       suggestions: [],
//   //       allowCustom: true,
//   //       unit: null,
//   //       priority: 0,
//   //       hasDimension: false,
//   //       selectedUnits: ["MM"],
//   //       groupId: "",
//   //     });

//   //     fetchSpecifications(); // Refresh the list
//   //   } catch (error) {
//   //     toast.error("Failed to add new specification. Please try again.");
//   //   }
//   // };








//   const handleAddSpecification = async () => {
//     try {
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//         specificationGroupId: newSpecification.groupId || null, // Ensure it's included
//       };
  
//       console.log("SPEC ID:", newSpecification.groupId);
//       console.log("Sending specification data:", specData);
  
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       });
  
//       const responseData = await response.json();
//       console.log("API RESPONSE:", responseData); // Log full API response
  
//       if (!response.ok) {
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`);
//       }
  
//       toast.success("New specification added successfully.");
//       setIsAddDialogOpen(false);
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
//         selectedUnits: [],
//         groupId: "",
//       });
  
//       fetchSpecifications(); // Refresh the list
//     } catch (error) {
//       console.error("Error adding specification:", error);
//       toast.error("Failed to add new specification. Please try again.");
//     }
//   };
  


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

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }



//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold ">PCB Specifications</h1>
//         <Button
//           className="bg-primary text-white  -mr-[800px]"
//           onClick={() => (window.location.href = "/admin/specification/group")}
//         >
//           Specification Group
//         </Button>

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
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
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
//                     <SelectItem value="SELECT">Select</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="group" className="text-right">
//                   Specification Group
//                 </Label>
//                 <Select
//                   value={newSpecification.groupId || ""}
//                   onValueChange={(value) =>
//                     setNewSpecification({ ...newSpecification, groupId: value })
//                   }
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select a group" />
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
//               {/* Has Dimension option */}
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
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-mm"
//                               checked={(newSpecification.selectedUnits || []).includes("MM")}
//                               onCheckedChange={() => toggleUnitSelection("MM")}
//                             />
//                             <Label htmlFor="unit-mm">millimeters (MM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-cm"
//                               checked={(newSpecification.selectedUnits || []).includes("CM")}
//                               onCheckedChange={() => toggleUnitSelection("CM")}
//                             />
//                             <Label htmlFor="unit-cm">centimeters (CM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-inch"
//                               checked={(newSpecification.selectedUnits || []).includes("INCH")}
//                               onCheckedChange={() => toggleUnitSelection("INCH")}
//                             />
//                             <Label htmlFor="unit-inch">inches (INCH)</Label>
//                           </div>
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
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
//               {(newSpecification.type === "DROPDOWN" || newSpecification.type === "SELECT") && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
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
//             </div>
//             <Button onClick={handleAddSpecification}>Save</Button>
//           </DialogContent>
//         </Dialog>
//       </div>
//       <Table className="border border-gray-300 rounded-lg shadow-sm">
//         <TableHeader>
//           <TableRow>
//             <TableHead>Name</TableHead>
//             <TableHead>Type</TableHead>
//             <TableHead>Required</TableHead>
//             <TableHead>Active</TableHead>
//             <TableHead>Priority</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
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
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || "MM"}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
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
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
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
//               <TableCell colSpan={9} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>
//     </div>
//   )
// }











// "use client"

// import { ReactNode, useEffect, useState } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Pencil, Trash2 } from "lucide-react"

// // Update the Specification interface to allow unit to be an array
// interface Specification {
//   specificationGroupName: ReactNode
//   units: any
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   suggestions: string[]
//   createdAt: string
//   updatedAt: string
//   isDeleted: boolean
//   unit: string[] | string | null // This can be an array of units or a string
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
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

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }


// interface NewSpecification {
//   name: string;
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT";
//   isRequired: boolean;
//   isActive: boolean;
//   suggestions: string[];
//   allowCustom: boolean;
//   unit?: string[] | null;
//   priority?: number;
//   hasDimension?: boolean;
//   selectedUnits?: string[];
//   groupId?: string; // Add this for specification group selection
// }


// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"], // Default to MM
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")


//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([]);

//   useEffect(() => {
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`);
//         if (!response.ok) throw new Error("Failed to fetch specification groups");

//         const data = await response.json();
//         console.log("Fetched Specification Groups:", data); // Log response to debug
//         setSpecGroups(data.data || []);
//       } catch (error) {
//         console.error("Error fetching specification groups:", error);
//       }
//     };

//     fetchSpecificationGroups();
//   }, []);



//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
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

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
//         const hasDimension = spec.hasDimension || false;
//         let selectedUnits: string[] = [];

//         // Ensure unit selection is correctly parsed
//         if (Array.isArray(spec.units) && spec.units.length > 0) {
//           selectedUnits = spec.units;
//         } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//           selectedUnits = [spec.unit];
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"], // Default to "MM" if empty
//         };
//       });

//       setSpecifications(specificationsWithHasDimension)
//       console.log("Specifications set in state:", specificationsWithHasDimension)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     // Navigate to the edit page with the specification ID
//     window.location.href = `/admin/specification/edit/${spec.id}`
//   }

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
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


//   const handleAddSpecification = async () => {
//     try {
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//         specificationGroupId: newSpecification.groupId || null, // Ensure it's included
//       };
  
//       console.log("SPEC ID:", newSpecification.groupId);
//       console.log("Sending specification data:", specData);
  
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specData),
//       });
  
//       const responseData = await response.json();
//       console.log("API RESPONSE:", responseData); // Log full API response
  
//       if (!response.ok) {
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`);
//       }
  
//       toast.success("New specification added successfully.");
//       setIsAddDialogOpen(false);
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
//         selectedUnits: [],
//         groupId: "",
//       });
  
//       fetchSpecifications(); // Refresh the list
//     } catch (error) {
//       console.error("Error adding specification:", error);
//       toast.error("Failed to add new specification. Please try again.");
//     }
//   };
  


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

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }



//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold ">PCB Specifications</h1>
//         <Button
//           className="bg-primary text-white  -mr-[780px]"
//           onClick={() => (window.location.href = "/admin/specification/group")}
//         >
//           Specification Category
//         </Button>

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
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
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
//                     <SelectItem value="SELECT">Select</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="group" className="text-right">
//                   Specification Category
//                 </Label>
//                 <Select
//                   value={newSpecification.groupId || ""}
//                   onValueChange={(value) =>
//                     setNewSpecification({ ...newSpecification, groupId: value })
//                   }
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select a category" />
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
//               {/* Has Dimension option */}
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
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-mm"
//                               checked={(newSpecification.selectedUnits || []).includes("MM")}
//                               onCheckedChange={() => toggleUnitSelection("MM")}
//                             />
//                             <Label htmlFor="unit-mm">millimeters (MM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-cm"
//                               checked={(newSpecification.selectedUnits || []).includes("CM")}
//                               onCheckedChange={() => toggleUnitSelection("CM")}
//                             />
//                             <Label htmlFor="unit-cm">centimeters (CM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-inch"
//                               checked={(newSpecification.selectedUnits || []).includes("INCH")}
//                               onCheckedChange={() => toggleUnitSelection("INCH")}
//                             />
//                             <Label htmlFor="unit-inch">inches (INCH)</Label>
//                           </div>
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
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
//               {(newSpecification.type === "DROPDOWN" || newSpecification.type === "SELECT") && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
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
//             </div>
//             <Button onClick={handleAddSpecification}>Save</Button>
//           </DialogContent>
//         </Dialog>
//       </div>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead>Name</TableHead>
//             <TableHead>Type</TableHead>
//             <TableHead>Category</TableHead>
//             <TableHead>Required</TableHead>
//             <TableHead>Active</TableHead>
//             <TableHead>Priority</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         {Array.isArray(specifications) && specifications.length > 0 ? (
//           <TableBody>
//             {specifications.map((spec) => (
//               <TableRow key={spec.id}>
//                 <TableCell>{spec.name}</TableCell>
//                 <TableCell>{formatSpecificationType(spec.type)}</TableCell>
//                 <TableCell>{spec.specificationGroupName}</TableCell>
//                 <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || "MM"}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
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
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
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
//               <TableCell colSpan={9} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>
//     </div>
//   )
// }









// "use client"

// import { type ReactNode, useEffect, useState } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Pencil, Trash2 } from "lucide-react"

// // Update the Specification interface to allow unit to be an array
// interface Specification {
//   specificationGroupName: ReactNode
//   units: any
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   serviceId: string | null
//   suggestions: string[]
//   createdAt: string
//   updatedAt: string
//   isDeleted: boolean
//   unit: string[] | string | null // This can be an array of units or a string
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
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

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }

// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[]
//   groupId?: string // Add this for specification group selection
// }

// const API_BASE_URL = "https://server.networkpcb.com";

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"], // Default to MM
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")

//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

//   useEffect(() => {
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`)
//         if (!response.ok) throw new Error("Failed to fetch specification groups")

//         const data = await response.json()
//         console.log("Fetched Specification Groups:", data) // Log response to debug
//         setSpecGroups(data.data || [])
//       } catch (error) {
//         console.error("Error fetching specification groups:", error)
//       }
//     }

//     fetchSpecificationGroups()
//   }, [])

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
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

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
//         const hasDimension = spec.hasDimension || false
//         let selectedUnits: string[] = []

//         // Ensure unit selection is correctly parsed
//         if (Array.isArray(spec.units) && spec.units.length > 0) {
//           selectedUnits = spec.units
//         } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//           selectedUnits = [spec.unit]
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"], // Default to "MM" if empty
//         }
//       })

//       // Sort specifications: priorities 1-4 first (in ascending order), then others
//       const sortedSpecifications = specificationsWithHasDimension.sort((a: { priority: number }, b: { priority: number }) => {
//         const priorityA = a.priority || 0
//         const priorityB = b.priority || 0

//         // If both priorities are between 1-4, sort them in ascending order
//         if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//           return priorityA - priorityB
//         }
//         // If only A's priority is between 1-4, A comes first
//         else if (priorityA >= 1 && priorityA <= 4) {
//           return -1
//         }
//         // If only B's priority is between 1-4, B comes first
//         else if (priorityB >= 1 && priorityB <= 4) {
//           return 1
//         }
//         // For all other cases (like 0 or other values), sort by priority as usual
//         else {
//           return priorityA - priorityB
//         }
//       })

//       setSpecifications(sortedSpecifications)
//       console.log("Specifications set in state:", sortedSpecifications)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)
//     // Navigate to the edit page with the specification ID
//     window.location.href = `/admin/specification/edit/${spec.id}`
//   }

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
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

//   const handleAddSpecification = async () => {
//     try {
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//         specificationGroupId: newSpecification.groupId || null, // Ensure it's included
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
//       console.log("API RESPONSE:", responseData) // Log full API response

//       if (!response.ok) {
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
//       }

//       toast.success("New specification added successfully.")
//       setIsAddDialogOpen(false)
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
//         selectedUnits: [],
//         groupId: "",
//       })

//       fetchSpecifications() // Refresh the list
//     } catch (error) {
//       console.error("Error adding specification:", error)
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

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }

//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold ">Specifications</h1>
//         <Button
//           className="bg-primary text-white  -mr-[930px]"
//           onClick={() => (window.location.href = "/admin/specification/group")}
//         >
//          services
//         </Button>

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
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" | "SELECT") =>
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
//                     <SelectItem value="SELECT">Select</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="group" className="text-right">
//                   Specification Category
//                 </Label>
//                 <Select
//                   value={newSpecification.groupId || ""}
//                   onValueChange={(value) => setNewSpecification({ ...newSpecification, groupId: value })}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select a category" />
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
//               {/* Has Dimension option */}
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
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-mm"
//                               checked={(newSpecification.selectedUnits || []).includes("MM")}
//                               onCheckedChange={() => toggleUnitSelection("MM")}
//                             />
//                             <Label htmlFor="unit-mm">millimeters (MM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-cm"
//                               checked={(newSpecification.selectedUnits || []).includes("CM")}
//                               onCheckedChange={() => toggleUnitSelection("CM")}
//                             />
//                             <Label htmlFor="unit-cm">centimeters (CM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-inch"
//                               checked={(newSpecification.selectedUnits || []).includes("INCH")}
//                               onCheckedChange={() => toggleUnitSelection("INCH")}
//                             />
//                             <Label htmlFor="unit-inch">inches (INCH)</Label>
//                           </div>
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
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
//               {(newSpecification.type === "DROPDOWN" || newSpecification.type === "SELECT") && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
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
//             </div>
//             <Button onClick={handleAddSpecification}>Save</Button>
//           </DialogContent>
//         </Dialog>
//       </div>
//       <Table>
//         <TableHeader>
//           <TableRow>
//           <TableHead>Priority</TableHead>
//             <TableHead>Name</TableHead>
//             <TableHead>Type</TableHead>
//             <TableHead>Services</TableHead>
//             <TableHead>Required</TableHead>
//             <TableHead>Active</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         {Array.isArray(specifications) && specifications.length > 0 ? (
//           <TableBody>
//             {specifications.map((spec) => (
//               <TableRow key={spec.id}>
                
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>{spec.name}</TableCell>
//                 <TableCell>{formatSpecificationType(spec.type)}</TableCell>
//                 <TableCell>{spec.specificationGroupName}</TableCell>
//                 <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || "MM"}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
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
//                   {(spec.type === "DROPDOWN" || spec.type === "SELECT") && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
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
//               <TableCell colSpan={9} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>
//     </div>
//   )
// }





// "use client"

// import { type ReactNode, useEffect, useState } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Pencil, Trash2 } from "lucide-react"

// // Update the Specification interface to allow unit to be an array
// interface Specification {
//   specificationGroupName: ReactNode
//   units: any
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
//   isDeleted: boolean
//   unit: string[] | string | null // This can be an array of units or a string
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
//   specificationGroupId?: string
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" 
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null // This will be an array of units
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }

// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN" 
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[]
//   groupId?: string // Add this for specification group selection
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Add these state variables inside the PCBSpecifications component, near the other useState declarations
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"], // Default to MM
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")

//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

//   // Add this useEffect to fetch available units
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`)
//         if (!response.ok) throw new Error("Failed to fetch units")

//         const data = await response.json()
//         setAvailableUnits(data.data || ["MM", "CM", "INCH"])
//       } catch (error) {
//         console.error("Error fetching units:", error)
//       }
//     }

//     fetchUnits()
//   }, [])

//   useEffect(() => {
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`)
//         if (!response.ok) throw new Error("Failed to fetch specification groups")

//         const data = await response.json()
//         console.log("Fetched Specification Groups:", data) // Log response to debug
//         setSpecGroups(data.data || [])
//       } catch (error) {
//         console.error("Error fetching specification groups:", error)
//       }
//     }

//     fetchSpecificationGroups()
//   }, [])

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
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

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
//         const hasDimension = spec.hasDimension || false
//         let selectedUnits: string[] = []

//         // Ensure unit selection is correctly parsed
//         if (Array.isArray(spec.units) && spec.units.length > 0) {
//           selectedUnits = spec.units
//         } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//           selectedUnits = [spec.unit]
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"], // Default to "MM" if empty
//         }
//       })

//       // Sort specifications: priorities 1-4 first (in ascending order), then others
//       const sortedSpecifications = specificationsWithHasDimension.sort(
//         (a: { priority: number }, b: { priority: number }) => {
//           const priorityA = a.priority || 0
//           const priorityB = b.priority || 0

//           // If both priorities are between 1-4, sort them in ascending order
//           if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//             return priorityA - priorityB
//           }
//           // If only A's priority is between 1-4, A comes first
//           else if (priorityA >= 1 && priorityA <= 4) {
//             return -1
//           }
//           // If only B's priority is between 1-4, B comes first
//           else if (priorityB >= 1 && priorityB <= 4) {
//             return 1
//           }
//           // For all other cases (like 0 or other values), sort by priority as usual
//           else {
//             return priorityA - priorityB
//           }
//         },
//       )

//       setSpecifications(sortedSpecifications)
//       console.log("Specifications set in state:", sortedSpecifications)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)

//     // Parse units correctly
//     const hasDimension = spec.hasDimension || false
//     let selectedUnits: string[] = []

//     if (hasDimension) {
//       if (Array.isArray(spec.units) && spec.units.length > 0) {
//         selectedUnits = [...spec.units]
//       } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//         selectedUnits = [spec.unit]
//       }
//     }

//     // If hasDimension is true and no units are selected, use the first available unit
//     if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
//       selectedUnits = [availableUnits[0]]
//     }

//     // Set the editing specification with properly parsed units
//     setEditingSpecification({
//       ...spec,
//       selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"],
//       specificationGroupId: spec.specificationGroupId || undefined,
//     })

//     setIsEditDialogOpen(true)
//   }

//   // Add these functions for editing suggestions
//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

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

//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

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

//   // Add this function to toggle unit selection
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

//   // Add this function to update the specification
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
//         specificationGroupId: editingSpecification.specificationGroupId || null,
//         allowCustom: editingSpecification.allowCustom,
//         priority: editingSpecification.priority || 0,
//         hasDimension: editingSpecification.hasDimension,
//         unit: editingSpecification.hasDimension
//           ? (editingSpecification.selectedUnits ?? []).length > 0
//             ? (editingSpecification.selectedUnits?.[0] ?? null)
//             : null
//           : null,
//         units: editingSpecification.hasDimension ? editingSpecification.selectedUnits : [],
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

//       toast.success("Specification updated successfully.")
//       setIsEditDialogOpen(false)
//       fetchSpecifications() // Refresh the list
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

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

//   const handleAddSpecification = async () => {
//     try {
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//         specificationGroupId: newSpecification.groupId || null, // Ensure it's included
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
//       console.log("API RESPONSE:", responseData) // Log full API response

//       if (!response.ok) {
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
//       }

//       toast.success("New specification added successfully.")
//       setIsAddDialogOpen(false)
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
//         selectedUnits: [],
//         groupId: "",
//       })

//       fetchSpecifications() // Refresh the list
//     } catch (error) {
//       console.error("Error adding specification:", error)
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

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }

//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold ">Specifications</h1>
//         <Button
//           className="bg-primary text-white  -mr-[930px]"
//           onClick={() => (window.location.href = "/admin/specification/group")}
//         >
//           services
//         </Button>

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
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" ) =>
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

//               {(newSpecification.type === "DROPDOWN" ) && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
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
//               {/* Has Dimension option */}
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
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-mm"
//                               checked={(newSpecification.selectedUnits || []).includes("MM")}
//                               onCheckedChange={() => toggleUnitSelectionNew("MM")}
//                             />
//                             <Label htmlFor="unit-mm">millimeters (MM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-cm"
//                               checked={(newSpecification.selectedUnits || []).includes("CM")}
//                               onCheckedChange={() => toggleUnitSelectionNew("CM")}
//                             />
//                             <Label htmlFor="unit-cm">centimeters (CM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-inch"
//                               checked={(newSpecification.selectedUnits || []).includes("INCH")}
//                               onCheckedChange={() => toggleUnitSelectionNew("INCH")}
//                             />
//                             <Label htmlFor="unit-inch">inches (INCH)</Label>
//                           </div>
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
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
//             <Button onClick={handleAddSpecification}>Save</Button>
//           </DialogContent>
//         </Dialog>
//       </div>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead>Priority</TableHead>
//             <TableHead>Name</TableHead>
//             <TableHead>Type</TableHead>
//             <TableHead>Services</TableHead>
//             <TableHead>Required</TableHead>
//             <TableHead>Active</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         {Array.isArray(specifications) && specifications.length > 0 ? (
//           <TableBody>
//             {specifications.map((spec) => (
//               <TableRow key={spec.id}>
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>{spec.name}</TableCell>
//                 <TableCell>{formatSpecificationType(spec.type)}</TableCell>
//                 <TableCell>{spec.specificationGroupName}</TableCell>
//                 <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || "MM"}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {(spec.type === "DROPDOWN" ) && (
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
//                   {(spec.type === "DROPDOWN") && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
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
//               <TableCell colSpan={9} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>

//       {/* Edit Specification Dialog */}
//       {editingSpecification && (
//         <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
//           <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//             <DialogHeader>
//               <DialogTitle>Edit Specification</DialogTitle>
//             </DialogHeader>
//             <div className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="space-y-4">
//                   <div>
//                     <Label htmlFor="edit-name">Name</Label>
//                     <Input
//                       id="edit-name"
//                       value={editingSpecification.name}
//                       onChange={(e) => setEditingSpecification({ ...editingSpecification, name: e.target.value })}
//                       className="mt-1"
//                     />
//                   </div>

//                   <div className="space-y-4">
//                     <div>
//                       <Label htmlFor="edit-type">Type</Label>
//                       <Select
//                         value={editingSpecification.type}
//                         onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN" ) =>
//                           setEditingSpecification({ ...editingSpecification, type: value })
//                         }
//                       >
//                         <SelectTrigger id="edit-type" className="mt-1">
//                           <SelectValue placeholder="Select type" />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value="TEXT">Text</SelectItem>
//                           <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                           <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     {(editingSpecification.type === "DROPDOWN" ) && (
//                       <div className="space-y-4">
//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="edit-allow-custom"
//                             checked={editingSpecification.allowCustom || false}
//                             onCheckedChange={(checked) =>
//                               setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                             }
//                           />
//                           <Label htmlFor="edit-allow-custom" className="font-medium">
//                             Allow Custom Input
//                             <span className="block text-sm text-muted-foreground">
//                               Allow users to enter custom values not in the suggestions list
//                             </span>
//                           </Label>
//                         </div>

//                         <div>
//                           <Label htmlFor="suggestions">Suggestions</Label>
//                           <div className="flex space-x-2 mt-1">
//                             <Input
//                               id="suggestions"
//                               value={newSuggestion}
//                               onChange={(e) => setNewSuggestion(e.target.value)}
//                               placeholder="Enter a new suggestion"
//                               onKeyPress={(e) => {
//                                 if (e.key === "Enter") {
//                                   e.preventDefault()
//                                   handleAddSuggestion()
//                                 }
//                               }}
//                             />
//                             <Button onClick={handleAddSuggestion} type="button">
//                               Add
//                             </Button>
//                           </div>
//                         </div>

//                         {editingSpecification.suggestions.length > 0 && (
//                           <div>
//                             <Label className="block mb-2">Current Suggestions</Label>
//                             <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                               {editingSpecification.suggestions.map((suggestion, index) => (
//                                 <div
//                                   key={index}
//                                   className="flex items-center justify-between py-2 border-b last:border-b-0"
//                                 >
//                                   {editingSuggestionIndex === index ? (
//                                     <div className="flex items-center w-full pr-2">
//                                       <Input
//                                         value={editingSuggestionValue}
//                                         onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                                         className="mr-2"
//                                         autoFocus
//                                         onKeyPress={(e) => {
//                                           if (e.key === "Enter") {
//                                             e.preventDefault()
//                                             handleSaveSuggestionEdit()
//                                           }
//                                         }}
//                                       />
//                                       <div className="flex space-x-1">
//                                         <Button
//                                           onClick={handleSaveSuggestionEdit}
//                                           size="sm"
//                                           variant="outline"
//                                           className="h-7 px-2"
//                                         >
//                                           Save
//                                         </Button>
//                                         <Button
//                                           onClick={handleCancelSuggestionEdit}
//                                           size="sm"
//                                           variant="outline"
//                                           className="h-7 px-2"
//                                         >
//                                           Cancel
//                                         </Button>
//                                       </div>
//                                     </div>
//                                   ) : (
//                                     <>
//                                       <span className="truncate w-[70%]">{suggestion}</span>
//                                       <div className="flex space-x-2">
//                                         <Button
//                                           onClick={() => handleEditSuggestion(index, suggestion)}
//                                           size="sm"
//                                           variant="ghost"
//                                           className="h-8 w-8 p-0"
//                                         >
//                                           <Pencil className="h-4 w-4" />
//                                           <span className="sr-only">Edit</span>
//                                         </Button>
//                                         <Button
//                                           onClick={() => {
//                                             setEditingSpecification((prev) => {
//                                               if (!prev) return prev
//                                               return {
//                                                 ...prev,
//                                                 suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                               }
//                                             })
//                                           }}
//                                           size="sm"
//                                           variant="ghost"
//                                           className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                                         >
//                                           <Trash2 className="h-4 w-4" />
//                                           <span className="sr-only">Delete</span>
//                                         </Button>
//                                       </div>
//                                     </>
//                                   )}
//                                 </div>
//                               ))}
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                   </div>

//                   <div>
//                     <Label htmlFor="edit-group">Services</Label>
//                     <Select
//                       value={editingSpecification.specificationGroupId || ""}
//                       onValueChange={(value) =>
//                         setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
//                       }
//                     >
//                       <SelectTrigger id="edit-group" className="mt-1">
//                         <SelectValue placeholder="Select a services" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         {specGroups.map((group) => (
//                           <SelectItem key={group.id} value={group.id}>
//                             {group.name}
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <div>
//                     <Label htmlFor="edit-priority">Priority</Label>
//                     <Input
//                       id="edit-priority"
//                       type="number"
//                       value={editingSpecification.priority || 0}
//                       onChange={(e) =>
//                         setEditingSpecification({
//                           ...editingSpecification,
//                           priority: Number.parseInt(e.target.value) || 0,
//                         })
//                       }
//                       className="mt-1"
//                       min="0"
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-has-dimension"
//                       checked={editingSpecification.hasDimension || false}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({
//                           ...editingSpecification,
//                           hasDimension: checked as boolean,
//                           unit: checked ? editingSpecification.unit : null,
//                         })
//                       }
//                     />
//                     <Label htmlFor="edit-has-dimension">Has Dimension</Label>
//                   </div>

//                   {editingSpecification.hasDimension && (
//                     <div className="space-y-2 mt-2">
//                       <Label>Units</Label>
//                       <Select>
//                         <SelectTrigger className="w-full">
//                           <SelectValue placeholder="Select units">
//                             {(editingSpecification.selectedUnits ?? []).length > 0
//                               ? (editingSpecification.selectedUnits ?? []).join(", ")
//                               : "Select units"}
//                           </SelectValue>
//                         </SelectTrigger>
//                         <SelectContent>
//                           <div className="p-2 space-y-2">
//                             {availableUnits.map((unit) => (
//                               <div
//                                 key={unit}
//                                 className="flex items-center space-x-2 px-3 py-1 hover:bg-gray-100 rounded"
//                               >
//                                 <Checkbox
//                                   id={`unit-${unit}`}
//                                   checked={editingSpecification.selectedUnits?.includes(unit) || false}
//                                   onCheckedChange={() => toggleUnitSelection(unit)}
//                                 />
//                                 <Label htmlFor={`unit-${unit}`} className="cursor-pointer">
//                                   {unit}
//                                 </Label>
//                               </div>
//                             ))}
//                           </div>
//                         </SelectContent>
//                       </Select>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {editingSpecification.selectedUnits?.join(", ") || "None"}
//                       </div>
//                     </div>
//                   )}

//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-isRequired"
//                       checked={editingSpecification.isRequired}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({ ...editingSpecification, isRequired: checked as boolean })
//                       }
//                     />
//                     <Label htmlFor="edit-isRequired">Required</Label>
//                   </div>

//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-isActive"
//                       checked={editingSpecification.isActive}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({ ...editingSpecification, isActive: checked as boolean })
//                       }
//                     />
//                     <Label htmlFor="edit-isActive">Active</Label>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end space-x-2 pt-4">
//                 <Button onClick={() => setIsEditDialogOpen(false)} variant="outline">
//                   Cancel
//                 </Button>
//                 <Button onClick={handleUpdateSpecification}>Save Changes</Button>
//               </div>
//             </div>
//           </DialogContent>
//         </Dialog>
//       )}
//     </div>
//   )
// }








// "use client"

// import { type ReactNode, useEffect, useState } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Pencil, Trash2 } from "lucide-react"

// // Update the Specification interface to allow unit to be an array
// interface Specification {
//   specificationGroupName: ReactNode
//   units: any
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
//   isDeleted: boolean
//   unit: string[] | string | null // This can be an array of units or a string
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
//   specificationGroupId?: string
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null // This will be an array of units
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }

// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[]
//   groupId?: string // Add this for specification group selection
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Add these state variables inside the PCBSpecifications component, near the other useState declarations
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: ["MM"], // Default to MM
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")

//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

//   // Add this useEffect to fetch available units
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`)
//         if (!response.ok) throw new Error("Failed to fetch units")

//         const data = await response.json()
//         setAvailableUnits(data.data || [])
//       } catch (error) {
//         console.error("Error fetching units:", error)
//       }
//     }

//     fetchUnits()
//   }, [])

//   useEffect(() => {
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`)
//         if (!response.ok) throw new Error("Failed to fetch specification groups")

//         const data = await response.json()
//         console.log("Fetched Specification Groups:", data) // Log response to debug
//         setSpecGroups(data.data || [])
//       } catch (error) {
//         console.error("Error fetching specification groups:", error)
//       }
//     }

//     fetchSpecificationGroups()
//   }, [])

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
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

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
//         const hasDimension = spec.hasDimension || false
//         let selectedUnits: string[] = []

//         // Ensure unit selection is correctly parsed
//         if (Array.isArray(spec.units) && spec.units.length > 0) {
//           selectedUnits = spec.units
//         } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//           selectedUnits = [spec.unit]
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"], // Default to "MM" if empty
//         }
//       })

//       // Sort specifications: priorities 1-4 first (in ascending order), then others
//       const sortedSpecifications = specificationsWithHasDimension.sort(
//         (a: { priority: number }, b: { priority: number }) => {
//           const priorityA = a.priority || 0
//           const priorityB = b.priority || 0

//           // If both priorities are between 1-4, sort them in ascending order
//           if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//             return priorityA - priorityB
//           }
//           // If only A's priority is between 1-4, A comes first
//           else if (priorityA >= 1 && priorityA <= 4) {
//             return -1
//           }
//           // If only B's priority is between 1-4, B comes first
//           else if (priorityB >= 1 && priorityB <= 4) {
//             return 1
//           }
//           // For all other cases (like 0 or other values), sort by priority as usual
//           else {
//             return priorityA - priorityB
//           }
//         },
//       )

//       setSpecifications(sortedSpecifications)
//       console.log("Specifications set in state:", sortedSpecifications)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)

//     // Parse units correctly
//     const hasDimension = spec.hasDimension || false
//     let selectedUnits: string[] = []

//     if (hasDimension) {
//       if (Array.isArray(spec.units) && spec.units.length > 0) {
//         selectedUnits = [...spec.units]
//       } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//         selectedUnits = [spec.unit]
//       }
//     }

//     // If hasDimension is true and no units are selected, use the first available unit
//     if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
//       selectedUnits = [availableUnits[0]]
//     }

//     // Set the editing specification with properly parsed units
//     setEditingSpecification({
//       ...spec,
//       selectedUnits: selectedUnits.length > 0 ? selectedUnits : ["MM"],
//       specificationGroupId: spec.specificationGroupId || undefined,
//     })

//     setIsEditDialogOpen(true)
//   }

//   // Add these functions for editing suggestions
//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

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

//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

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

//   // Add this function to toggle unit selection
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

//   // Add this function to update the specification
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
//         specificationGroupId: editingSpecification.specificationGroupId || null,
//         allowCustom: editingSpecification.allowCustom,
//         priority: editingSpecification.priority || 0,
//         hasDimension: editingSpecification.hasDimension,
//         unit: editingSpecification.hasDimension
//           ? (editingSpecification.selectedUnits ?? []).length > 0
//             ? (editingSpecification.selectedUnits?.[0] ?? null)
//             : null
//           : null,
//         units: editingSpecification.hasDimension ? editingSpecification.selectedUnits : [],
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

//       toast.success("Specification updated successfully.")
//       setIsEditDialogOpen(false)
//       fetchSpecifications() // Refresh the list
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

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

//   const handleAddSpecification = async () => {
//     try {
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//         specificationGroupId: newSpecification.groupId || null, // Ensure it's included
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
//       console.log("API RESPONSE:", responseData) // Log full API response

//       if (!response.ok) {
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
//       }

//       toast.success("New specification added successfully.")
//       setIsAddDialogOpen(false)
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
//         selectedUnits: [],
//         groupId: "",
//       })

//       fetchSpecifications() // Refresh the list
//     } catch (error) {
//       console.error("Error adding specification:", error)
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

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }

//   return (
//     <div className="container mx-auto py-10 overflow-hidden">
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="md:text-2xl text-lg font-bold ">Specifications</h1>
//         <Button
//           className="bg-primary text-white  -mr-[930px]"
//           onClick={() => (window.location.href = "/admin/specification/group")}
//         >
//           services
//         </Button>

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

//               {newSpecification.type === "DROPDOWN" && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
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
//               {/* Has Dimension option */}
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
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${newSpecification.selectedUnits[0] === "MM" ? "millimeters" : newSpecification.selectedUnits[0] === "CM" ? "centimeters" : "inches"})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-mm"
//                               checked={(newSpecification.selectedUnits || []).includes("MM")}
//                               onCheckedChange={() => toggleUnitSelectionNew("MM")}
//                             />
//                             <Label htmlFor="unit-mm">millimeters (MM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-cm"
//                               checked={(newSpecification.selectedUnits || []).includes("CM")}
//                               onCheckedChange={() => toggleUnitSelectionNew("CM")}
//                             />
//                             <Label htmlFor="unit-cm">centimeters (CM)</Label>
//                           </div>
//                           <div className="flex items-center space-x-2">
//                             <Checkbox
//                               id="unit-inch"
//                               checked={(newSpecification.selectedUnits || []).includes("INCH")}
//                               onCheckedChange={() => toggleUnitSelectionNew("INCH")}
//                             />
//                             <Label htmlFor="unit-inch">inches (INCH)</Label>
//                           </div>
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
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
//             <Button onClick={handleAddSpecification}>Save</Button>
//           </DialogContent>
//         </Dialog>
//       </div>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead>Priority</TableHead>
//             <TableHead>Name</TableHead>
//             <TableHead>Type</TableHead>
//             <TableHead>Services</TableHead>
//             <TableHead>Required</TableHead>
//             <TableHead>Active</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         {Array.isArray(specifications) && specifications.length > 0 ? (
//           <TableBody>
//             {specifications.map((spec) => (
//               <TableRow key={spec.id}>
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>{spec.name}</TableCell>
//                 <TableCell>{formatSpecificationType(spec.type)}</TableCell>
//                 <TableCell>{spec.specificationGroupName}</TableCell>
//                 <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || "MM"}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {spec.type === "DROPDOWN" && (
//                     <div
//                       className={`${spec.suggestions.length > 2 ? "max-w-[200px] overflow-x-auto whitespace-nowrap" : ""}`}
//                       style={{ scrollbarWidth: "thin" }}
//                     >
//                       <span className="text-sm text-gray-600 ">{spec.suggestions.join(", ")}</span>
//                     </div>
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {spec.type === "DROPDOWN" && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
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
//               <TableCell colSpan={9} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>

//       {/* Edit Specification Dialog */}
//       {editingSpecification && (
//         <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
//           <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//             <DialogHeader>
//               <DialogTitle>Edit Specification</DialogTitle>
//             </DialogHeader>
//             <div className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="space-y-4">
//                   <div>
//                     <Label htmlFor="edit-name">Name</Label>
//                     <Input
//                       id="edit-name"
//                       value={editingSpecification.name}
//                       onChange={(e) => setEditingSpecification({ ...editingSpecification, name: e.target.value })}
//                       className="mt-1"
//                     />
//                   </div>

//                   <div className="space-y-4">
//                     <div>
//                       <Label htmlFor="edit-type">Type</Label>
//                       <Select
//                         value={editingSpecification.type}
//                         onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                           setEditingSpecification({ ...editingSpecification, type: value })
//                         }
//                       >
//                         <SelectTrigger id="edit-type" className="mt-1">
//                           <SelectValue placeholder="Select type" />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value="TEXT">Text</SelectItem>
//                           <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                           <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     {editingSpecification.type === "DROPDOWN" && (
//                       <div className="space-y-4">
//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="edit-allow-custom"
//                             checked={editingSpecification.allowCustom || false}
//                             onCheckedChange={(checked) =>
//                               setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                             }
//                           />
//                           <Label htmlFor="edit-allow-custom" className="font-medium">
//                             Allow Custom Input
//                             <span className="block text-sm text-muted-foreground">
//                               Allow users to enter custom values not in the suggestions list
//                             </span>
//                           </Label>
//                         </div>

//                         <div>
//                           <Label htmlFor="suggestions">Suggestions</Label>
//                           <div className="flex space-x-2 mt-1">
//                             <Input
//                               id="suggestions"
//                               value={newSuggestion}
//                               onChange={(e) => setNewSuggestion(e.target.value)}
//                               placeholder="Enter a new suggestion"
//                               onKeyPress={(e) => {
//                                 if (e.key === "Enter") {
//                                   e.preventDefault()
//                                   handleAddSuggestion()
//                                 }
//                               }}
//                             />
//                             <Button onClick={handleAddSuggestion} type="button">
//                               Add
//                             </Button>
//                           </div>
//                         </div>

//                         {editingSpecification.suggestions.length > 0 && (
//                           <div>
//                             <Label className="block mb-2">Current Suggestions</Label>
//                             <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                               {editingSpecification.suggestions.map((suggestion, index) => (
//                                 <div
//                                   key={index}
//                                   className="flex items-center justify-between py-2 border-b last:border-b-0"
//                                 >
//                                   {editingSuggestionIndex === index ? (
//                                     <div className="flex items-center w-full pr-2">
//                                       <Input
//                                         value={editingSuggestionValue}
//                                         onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                                         className="mr-2"
//                                         autoFocus
//                                         onKeyPress={(e) => {
//                                           if (e.key === "Enter") {
//                                             e.preventDefault()
//                                             handleSaveSuggestionEdit()
//                                           }
//                                         }}
//                                       />
//                                       <div className="flex space-x-1">
//                                         <Button
//                                           onClick={handleSaveSuggestionEdit}
//                                           size="sm"
//                                           variant="outline"
//                                           className="h-7 px-2"
//                                         >
//                                           Save
//                                         </Button>
//                                         <Button
//                                           onClick={handleCancelSuggestionEdit}
//                                           size="sm"
//                                           variant="outline"
//                                           className="h-7 px-2"
//                                         >
//                                           Cancel
//                                         </Button>
//                                       </div>
//                                     </div>
//                                   ) : (
//                                     <>
//                                       <span className="truncate w-[70%]">{suggestion}</span>
//                                       <div className="flex space-x-2">
//                                         <Button
//                                           onClick={() => handleEditSuggestion(index, suggestion)}
//                                           size="sm"
//                                           variant="ghost"
//                                           className="h-8 w-8 p-0"
//                                         >
//                                           <Pencil className="h-4 w-4" />
//                                           <span className="sr-only">Edit</span>
//                                         </Button>
//                                         <Button
//                                           onClick={() => {
//                                             setEditingSpecification((prev) => {
//                                               if (!prev) return prev
//                                               return {
//                                                 ...prev,
//                                                 suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                               }
//                                             })
//                                           }}
//                                           size="sm"
//                                           variant="ghost"
//                                           className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                                         >
//                                           <Trash2 className="h-4 w-4" />
//                                           <span className="sr-only">Delete</span>
//                                         </Button>
//                                       </div>
//                                     </>
//                                   )}
//                                 </div>
//                               ))}
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                   </div>

//                   <div>
//                     <Label htmlFor="edit-group">Services</Label>
//                     <Select
//                       value={editingSpecification.specificationGroupId || ""}
//                       onValueChange={(value) =>
//                         setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
//                       }
//                     >
//                       <SelectTrigger id="edit-group" className="mt-1">
//                         <SelectValue placeholder="Select a services" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         {specGroups.map((group) => (
//                           <SelectItem key={group.id} value={group.id}>
//                             {group.name}
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <div>
//                     <Label htmlFor="edit-priority">Priority</Label>
//                     <Input
//                       id="edit-priority"
//                       type="number"
//                       value={editingSpecification.priority || 0}
//                       onChange={(e) =>
//                         setEditingSpecification({
//                           ...editingSpecification,
//                           priority: Number.parseInt(e.target.value) || 0,
//                         })
//                       }
//                       className="mt-1"
//                       min="0"
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-has-dimension"
//                       checked={editingSpecification.hasDimension || false}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({
//                           ...editingSpecification,
//                           hasDimension: checked as boolean,
//                           unit: checked ? editingSpecification.unit : null,
//                         })
//                       }
//                     />
//                     <Label htmlFor="edit-has-dimension">Has Dimension</Label>
//                   </div>

//                   {editingSpecification.hasDimension && (
//                     <div className="space-y-2 mt-2">
//                       <Label>Units</Label>
//                       <Select>
//                         <SelectTrigger className="w-full">
//                           <SelectValue placeholder="Select units">
//                             {(editingSpecification.selectedUnits ?? []).length > 0
//                               ? (editingSpecification.selectedUnits ?? []).join(", ")
//                               : "Select units"}
//                           </SelectValue>
//                         </SelectTrigger>
//                         <SelectContent>
//                           <div className="p-2 space-y-2">
//                             {availableUnits.map((unit) => (
//                               <div
//                                 key={unit}
//                                 className="flex items-center space-x-2 px-3 py-1 hover:bg-gray-100 rounded"
//                               >
//                                 <Checkbox
//                                   id={`unit-${unit}`}
//                                   checked={editingSpecification.selectedUnits?.includes(unit) || false}
//                                   onCheckedChange={() => toggleUnitSelection(unit)}
//                                 />
//                                 <Label htmlFor={`unit-${unit}`} className="cursor-pointer">
//                                   {unit}
//                                 </Label>
//                               </div>
//                             ))}
//                           </div>
//                         </SelectContent>
//                       </Select>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {editingSpecification.selectedUnits?.join(", ") || "None"}
//                       </div>
//                     </div>
//                   )}

//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-isRequired"
//                       checked={editingSpecification.isRequired}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({ ...editingSpecification, isRequired: checked as boolean })
//                       }
//                     />
//                     <Label htmlFor="edit-isRequired">Required</Label>
//                   </div>

//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-isActive"
//                       checked={editingSpecification.isActive}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({ ...editingSpecification, isActive: checked as boolean })
//                       }
//                     />
//                     <Label htmlFor="edit-isActive">Active</Label>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end space-x-2 pt-4">
//                 <Button onClick={() => setIsEditDialogOpen(false)} variant="outline">
//                   Cancel
//                 </Button>
//                 <Button onClick={handleUpdateSpecification}>Save Changes</Button>
//               </div>
//             </div>
//           </DialogContent>
//         </Dialog>
//       )}
//     </div>
//   )
// }












// "use client"

// import { type ReactNode, useEffect, useState } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { toast } from "@/components/ui/toast"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { ChevronLeft, ChevronRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react"

// // Update the Specification interface to allow unit to be an array
// interface Specification {
//   specificationGroupName: ReactNode
//   units: any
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
//   isDeleted: boolean
//   unit: string[] | string | null // This can be an array of units or a string
//   priority: number
//   allowCustom: boolean
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
//   specificationGroupId?: string
// }

// // Update the NewSpecification interface similarly
// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null // This will be an array of units
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[] // For UI purposes only
// }

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Specification | Specification[]
//   error: null | string
// }

// interface NewSpecification {
//   name: string
//   type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//   isRequired: boolean
//   isActive: boolean
//   suggestions: string[]
//   allowCustom: boolean
//   unit?: string[] | null
//   priority?: number
//   hasDimension?: boolean
//   selectedUnits?: string[]
//   groupId?: string // Add this for specification group selection
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function PCBSpecifications() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   // Add these state variables inside the PCBSpecifications component, near the other useState declarations
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   const [editingSpecification, setEditingSpecification] = useState<Specification | null>(null)
//   const [editingSuggestionIndex, setEditingSuggestionIndex] = useState<number | null>(null)
//   const [editingSuggestionValue, setEditingSuggestionValue] = useState<string>("")
//   const [availableUnits, setAvailableUnits] = useState<string[]>([])
//   // Update the initial state for newSpecification
//   const [newSpecification, setNewSpecification] = useState<NewSpecification>({
//     name: "",
//     type: "TEXT",
//     isRequired: false,
//     isActive: true,
//     suggestions: [],
//     allowCustom: true,
//     unit: null,
//     priority: 0,
//     hasDimension: false,
//     selectedUnits: [], // Will be populated with first unit from API
//   })
//   const [newSuggestion, setNewSuggestion] = useState("")

//   const [specGroups, setSpecGroups] = useState<{ id: string; name: string }[]>([])

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1)
//   const itemsPerPage = 10 // Fixed at 10 items per page

//   // Add this useEffect to fetch available units
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`)
//         if (!response.ok) throw new Error("Failed to fetch units")

//         const data = await response.json()
//         const units = data.data || []
//         setAvailableUnits(units)

//         // Set default unit for new specification if units are available
//         if (units.length > 0) {
//           setNewSpecification((prev) => ({
//             ...prev,
//             selectedUnits: [units[0]],
//           }))
//         }
//       } catch (error) {
//         console.error("Error fetching units:", error)
//       }
//     }

//     fetchUnits()
//   }, [])

//   useEffect(() => {
//     const fetchSpecificationGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`)
//         if (!response.ok) throw new Error("Failed to fetch specification groups")

//         const data = await response.json()
//         console.log("Fetched Specification Groups:", data) // Log response to debug
//         setSpecGroups(data.data || [])
//       } catch (error) {
//         console.error("Error fetching specification groups:", error)
//       }
//     }

//     fetchSpecificationGroups()
//   }, [])

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // Fix the fetchSpecifications function to handle unit as an array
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

//       // Add hasDimension property and parse unit into selectedUnits array
//       const specificationsWithHasDimension = specificationsArray.map((spec: Specification) => {
//         const hasDimension = spec.hasDimension || false
//         let selectedUnits: string[] = []

//         // Ensure unit selection is correctly parsed
//         if (Array.isArray(spec.units) && spec.units.length > 0) {
//           selectedUnits = spec.units
//         } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//           selectedUnits = [spec.unit]
//         }

//         return {
//           ...spec,
//           hasDimension,
//           selectedUnits:
//             selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
//         }
//       })

//       // Sort specifications: priorities 1-4 first (in ascending order), then others
//       const sortedSpecifications = specificationsWithHasDimension.sort(
//         (a: { priority: number }, b: { priority: number }) => {
//           const priorityA = a.priority || 0
//           const priorityB = b.priority || 0

//           // If both priorities are between 1-4, sort them in ascending order
//           if (priorityA >= 1 && priorityA <= 4 && priorityB >= 1 && priorityB <= 4) {
//             return priorityA - priorityB
//           }
//           // If only A's priority is between 1-4, A comes first
//           else if (priorityA >= 1 && priorityA <= 4) {
//             return -1
//           }
//           // If only B's priority is between 1-4, B comes first
//           else if (priorityB >= 1 && priorityB <= 4) {
//             return 1
//           }
//           // For all other cases (like 0 or other values), sort by priority as usual
//           else {
//             return priorityA - priorityB
//           }
//         },
//       )

//       setSpecifications(sortedSpecifications)
//       console.log("Specifications set in state:", sortedSpecifications)
//     } catch (error) {
//       console.error("Error fetching specifications:", error)
//       setError(`Failed to fetch specifications: ${error instanceof Error ? error.message : "Unknown error"}`)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Update the handleEdit function
//   const handleEdit = (spec: Specification) => {
//     console.log("Editing specification:", spec)

//     // Parse units correctly
//     const hasDimension = spec.hasDimension || false
//     let selectedUnits: string[] = []

//     if (hasDimension) {
//       if (Array.isArray(spec.units) && spec.units.length > 0) {
//         selectedUnits = [...spec.units]
//       } else if (typeof spec.unit === "string" && spec.unit.trim() !== "") {
//         selectedUnits = [spec.unit]
//       }
//     }

//     // If hasDimension is true and no units are selected, use the first available unit
//     if (hasDimension && selectedUnits.length === 0 && availableUnits.length > 0) {
//       selectedUnits = [availableUnits[0]]
//     }

//     // Set the editing specification with properly parsed units
//     setEditingSpecification({
//       ...spec,
//       selectedUnits: selectedUnits.length > 0 ? selectedUnits : availableUnits.length > 0 ? [availableUnits[0]] : [],
//       specificationGroupId: spec.specificationGroupId || undefined,
//     })

//     setIsEditDialogOpen(true)
//   }

//   // Add these functions for editing suggestions
//   const handleEditSuggestion = (index: number, value: string) => {
//     setEditingSuggestionIndex(index)
//     setEditingSuggestionValue(value)
//   }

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

//   const handleCancelSuggestionEdit = () => {
//     setEditingSuggestionIndex(null)
//     setEditingSuggestionValue("")
//   }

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

//   // Add this function to toggle unit selection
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

//   // Add this function to update the specification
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
//         specificationGroupId: editingSpecification.specificationGroupId || null,
//         allowCustom: editingSpecification.allowCustom,
//         priority: editingSpecification.priority || 0,
//         hasDimension: editingSpecification.hasDimension,
//         unit: editingSpecification.hasDimension
//           ? (editingSpecification.selectedUnits ?? []).length > 0
//             ? (editingSpecification.selectedUnits?.[0] ?? null)
//             : null
//           : null,
//         units: editingSpecification.hasDimension ? editingSpecification.selectedUnits : [],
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

//       toast.success("Specification updated successfully.")
//       setIsEditDialogOpen(false)
//       fetchSpecifications() // Refresh the list
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error(`Failed to update specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//     }
//   }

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

//   const handleAddSpecification = async () => {
//     try {
//       const specData = {
//         name: newSpecification.name,
//         type: newSpecification.type,
//         isRequired: newSpecification.isRequired,
//         isActive: newSpecification.isActive,
//         suggestions: newSpecification.suggestions,
//         allowCustom: newSpecification.allowCustom,
//         priority: newSpecification.priority || 0,
//         unit: newSpecification.hasDimension ? newSpecification.unit : null,
//         specificationGroupId: newSpecification.groupId || null, // Ensure it's included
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
//       console.log("API RESPONSE:", responseData) // Log full API response

//       if (!response.ok) {
//         throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
//       }

//       toast.success("New specification added successfully.")
//       setIsAddDialogOpen(false)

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
//         selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
//         groupId: "",
//       })

//       fetchSpecifications() // Refresh the list
//     } catch (error) {
//       console.log("Error adding specification:", error)
//       toast.error("Failed to add new specification. Please try again.")
//     }
//   }

//   const handleDelete = async (id: string) => {
//     if (window.confirm("Are you sure you want to delete this specification?")) {
//       try {
//         console.log("Deleting specification with ID:", id)
//         const response = await fetch(`${API_BASE_URL}/specifications/${id}`, {
//           method: "DELETE",
//         })

//         if (!response.ok) {
//           const errorData = await response.json()
//           console.log("Error response from server:", errorData)
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }

//         console.log("Specification deleted successfully")
//         toast.success("Specification deleted successfully.")

//         // Fetch specifications again to ensure we have the latest data
//         await fetchSpecifications()
//       } catch (error) {
//         console.log("Error deleting specification:", error)
//         toast.error(`Failed to delete specification: ${error instanceof Error ? error.message : "Unknown error"}`)
//       }
//     }
//   }

//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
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

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage
//   const currentItems = specifications.slice(indexOfFirstItem, indexOfLastItem)
//   const totalPages = Math.ceil(specifications.length / itemsPerPage)

//   const getPageNumbers = () => {
//     const pagesPerGroup = 4 // Number of pages to show in a group
//     const result = []

//     // When clicking on page 4, we want to show pages 4, 5, 6, 7
//     // So we need to make the current page the first page of its group
//     let startPage

//     // If current page is a multiple of pagesPerGroup, it should be the first page of the next group
//     if (currentPage % pagesPerGroup === 0) {
//       startPage = currentPage
//     } else {
//       // Otherwise, find the first page of the current group
//       startPage = Math.floor((currentPage - 1) / pagesPerGroup) * pagesPerGroup + 1
//     }

//     const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages)

//     // Add first page if we're not in the first group
//     if (startPage > 1) {
//       result.push(1)
//       // Add ellipsis if there's a gap
//       if (startPage > 2) {
//         result.push("ellipsis-start")
//       }
//     }

//     // Add pages for the current group
//     for (let i = startPage; i <= endPage; i++) {
//       result.push(i)
//     }

//     // Add ellipsis and last page if there are more groups after this one
//     if (endPage < totalPages) {
//       if (endPage < totalPages - 1) {
//         result.push("ellipsis-end")
//       }
//       if (endPage !== totalPages) {
//         result.push(totalPages)
//       }
//     }

//     return result
//   }

//   // Update the paginate function to ensure it updates the page correctly
//   const paginate = (pageNumber: number) => {
//     if (pageNumber > 0 && pageNumber <= totalPages) {
//       setCurrentPage(pageNumber)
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
//         <h1 className="md:text-2xl text-lg font-bold ">Specifications</h1>
//         <Button
//           className="bg-primary text-white  -mr-[930px]"
//           onClick={() => (window.location.href = "/admin/specification/group")}
//         >
//           services
//         </Button>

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

//               {newSpecification.type === "DROPDOWN" && (
//                 <>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="suggestions" className="text-right">
//                       Suggestions
//                     </Label>
//                     <Input
//                       id="suggestions"
//                       value={newSpecification.suggestions.join(", ")}
//                       onChange={(e) =>
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: e.target.value.split(",").map((s) => s.trim()),
//                         })
//                       }
//                       className="col-span-3"
//                       placeholder="Comma-separated values"
//                     />
//                   </div>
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
//               {/* Has Dimension option */}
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
//                     <Select
//                       value={
//                         newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"
//                       }
//                       onValueChange={(value) => {
//                         if (value !== "multiple") {
//                           // If a single unit is selected, update the selectedUnits array
//                           setNewSpecification((prev) => ({
//                             ...prev,
//                             selectedUnits: [value],
//                             unit: [value], // Store as array
//                           }))
//                         }
//                       }}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select units">
//                           {newSpecification.selectedUnits?.length === 0
//                             ? "Select units"
//                             : newSpecification.selectedUnits?.length === 1
//                               ? `${newSpecification.selectedUnits[0]} (${getUnitDisplayName(newSpecification.selectedUnits[0])})`
//                               : `${newSpecification.selectedUnits?.length} units selected`}
//                         </SelectValue>
//                       </SelectTrigger>
//                       <SelectContent>
//                         <div className="p-2 space-y-2">
//                           {availableUnits.map((unit) => (
//                             <div key={unit} className="flex items-center space-x-2">
//                               <Checkbox
//                                 id={`unit-${unit}`}
//                                 checked={(newSpecification.selectedUnits || []).includes(unit)}
//                                 onCheckedChange={() => toggleUnitSelectionNew(unit)}
//                               />
//                               <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </SelectContent>
//                     </Select>
//                     <div className="mt-2 text-sm text-muted-foreground">
//                       Selected units: {newSpecification.selectedUnits?.join(", ") || "None"}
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
//             <Button onClick={handleAddSpecification}>Save</Button>
//           </DialogContent>
//         </Dialog>
//       </div>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead>Priority</TableHead>
//             <TableHead>Name</TableHead>
//             <TableHead>Type</TableHead>
//             <TableHead>Services</TableHead>
//             <TableHead>Required</TableHead>
//             <TableHead>Active</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Custom Input</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         {Array.isArray(currentItems) && currentItems.length > 0 ? (
//           <TableBody>
//             {currentItems.map((spec) => (
//               <TableRow key={spec.id}>
//                 <TableCell>{spec.priority}</TableCell>
//                 <TableCell>{spec.name}</TableCell>
//                 <TableCell>{formatSpecificationType(spec.type)}</TableCell>
//                 <TableCell>{spec.specificationGroupName}</TableCell>
//                 <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
//                 <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
//                 <TableCell>
//                   {spec.hasDimension ? (
//                     <div>
//                       {spec.selectedUnits && spec.selectedUnits.length > 0
//                         ? spec.selectedUnits.join(", ")
//                         : Array.isArray(spec.unit)
//                           ? spec.unit.join(", ")
//                           : spec.unit || (availableUnits.length > 0 ? availableUnits[0] : "")}
//                     </div>
//                   ) : (
//                     "No"
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {spec.type === "DROPDOWN" && (
//                     <div
//                       className={`${spec.suggestions.length > 2 ? "max-w-[200px] overflow-x-auto whitespace-nowrap" : ""}`}
//                       style={{ scrollbarWidth: "thin" }}
//                     >
//                       <span className="text-sm text-gray-600">{spec.suggestions.join(", ")}</span>
//                     </div>
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {spec.type === "DROPDOWN" && (
//                     <p className="text-sm">
//                       {spec.allowCustom ? (
//                         <span className="text-green-600 font-medium">Allowed</span>
//                       ) : (
//                         <span className="text-red-600 font-medium">Not allowed</span>
//                       )}
//                     </p>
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
//               <TableCell colSpan={9} className="text-center">
//                 No specifications found.
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         )}
//       </Table>

//       {/* Pagination info */}
//       {specifications.length > 0 && (
//         <div className="text-sm text-muted-foreground text-center mt-2 mb-1">
//           Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, specifications.length)} of {specifications.length}{" "}
//           specifications
//         </div>
//       )}

//       {/* Pagination */}
//       {specifications.length > 0 && (
//         <div className="flex items-center justify-center space-x-2 mt-4">
//           <Button
//             variant="outline"
//             size="sm"
//             onClick={() => paginate(currentPage - 1)}
//             disabled={currentPage === 1}
//             className="px-2"
//           >
//             <ChevronLeft className="h-4 w-4" />
//           </Button>

//           {getPageNumbers().map((number, index) =>
//             number === "ellipsis-start" || number === "ellipsis-end" ? (
//               <div key={`ellipsis-${index}`} className="px-3 py-1">
//                 <MoreHorizontal className="h-4 w-4 text-gray-400" />
//               </div>
//             ) : (
//               <Button
//                 key={number}
//                 variant={currentPage === number ? "default" : "outline"}
//                 size="sm"
//                 onClick={() => paginate(number as number)}
//                 className="px-3"
//               >
//                 {number}
//               </Button>
//             ),
//           )}

//           <Button
//             variant="outline"
//             size="sm"
//             onClick={() => paginate(currentPage + 1)}
//             disabled={currentPage === totalPages}
//             className="px-2"
//           >
//             <ChevronRight className="h-4 w-4" />
//           </Button>
//         </div>
//       )}

//       {/* Edit Specification Dialog */}
//       {editingSpecification && (
//         <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
//           <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//             <DialogHeader>
//               <DialogTitle>Edit Specification</DialogTitle>
//             </DialogHeader>
//             <div className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="space-y-4">
//                   <div>
//                     <Label htmlFor="edit-name">Name</Label>
//                     <Input
//                       id="edit-name"
//                       value={editingSpecification.name}
//                       onChange={(e) => setEditingSpecification({ ...editingSpecification, name: e.target.value })}
//                       className="mt-1"
//                     />
//                   </div>

//                   <div className="space-y-4">
//                     <div>
//                       <Label htmlFor="edit-type">Type</Label>
//                       <Select
//                         value={editingSpecification.type}
//                         onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") =>
//                           setEditingSpecification({ ...editingSpecification, type: value })
//                         }
//                       >
//                         <SelectTrigger id="edit-type" className="mt-1">
//                           <SelectValue placeholder="Select type" />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value="TEXT">Text</SelectItem>
//                           <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                           <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>

//                     {editingSpecification.type === "DROPDOWN" && (
//                       <div className="space-y-4">
//                         <div className="flex items-center space-x-2">
//                           <Checkbox
//                             id="edit-allow-custom"
//                             checked={editingSpecification.allowCustom || false}
//                             onCheckedChange={(checked) =>
//                               setEditingSpecification({ ...editingSpecification, allowCustom: checked as boolean })
//                             }
//                           />
//                           <Label htmlFor="edit-allow-custom" className="font-medium">
//                             Allow Custom Input
//                             <span className="block text-sm text-muted-foreground">
//                               Allow users to enter custom values not in the suggestions list
//                             </span>
//                           </Label>
//                         </div>

//                         <div>
//                           <Label htmlFor="suggestions">Suggestions</Label>
//                           <div className="flex space-x-2 mt-1">
//                             <Input
//                               id="suggestions"
//                               value={newSuggestion}
//                               onChange={(e) => setNewSuggestion(e.target.value)}
//                               placeholder="Enter a new suggestion"
//                               onKeyPress={(e) => {
//                                 if (e.key === "Enter") {
//                                   e.preventDefault()
//                                   handleAddSuggestion()
//                                 }
//                               }}
//                             />
//                             <Button onClick={handleAddSuggestion} type="button">
//                               Add
//                             </Button>
//                           </div>
//                         </div>

//                         {editingSpecification.suggestions.length > 0 && (
//                           <div>
//                             <Label className="block mb-2">Current Suggestions</Label>
//                             <div style={{ maxHeight: "200px", overflowY: "auto" }} className="border rounded-md p-2">
//                               {editingSpecification.suggestions.map((suggestion, index) => (
//                                 <div
//                                   key={index}
//                                   className="flex items-center justify-between py-2 border-b last:border-b-0"
//                                 >
//                                   {editingSuggestionIndex === index ? (
//                                     <div className="flex items-center w-full pr-2">
//                                       <Input
//                                         value={editingSuggestionValue}
//                                         onChange={(e) => setEditingSuggestionValue(e.target.value)}
//                                         className="mr-2"
//                                         autoFocus
//                                         onKeyPress={(e) => {
//                                           if (e.key === "Enter") {
//                                             e.preventDefault()
//                                             handleSaveSuggestionEdit()
//                                           }
//                                         }}
//                                       />
//                                       <div className="flex space-x-1">
//                                         <Button
//                                           onClick={handleSaveSuggestionEdit}
//                                           size="sm"
//                                           variant="outline"
//                                           className="h-7 px-2"
//                                         >
//                                           Save
//                                         </Button>
//                                         <Button
//                                           onClick={handleCancelSuggestionEdit}
//                                           size="sm"
//                                           variant="outline"
//                                           className="h-7 px-2"
//                                         >
//                                           Cancel
//                                         </Button>
//                                       </div>
//                                     </div>
//                                   ) : (
//                                     <>
//                                       <span className="truncate w-[70%]">{suggestion}</span>
//                                       <div className="flex space-x-2">
//                                         <Button
//                                           onClick={() => handleEditSuggestion(index, suggestion)}
//                                           size="sm"
//                                           variant="ghost"
//                                           className="h-8 w-8 p-0"
//                                         >
//                                           <Pencil className="h-4 w-4" />
//                                           <span className="sr-only">Edit</span>
//                                         </Button>
//                                         <Button
//                                           onClick={() => {
//                                             setEditingSpecification((prev) => {
//                                               if (!prev) return prev
//                                               return {
//                                                 ...prev,
//                                                 suggestions: prev.suggestions.filter((_, i) => i !== index),
//                                               }
//                                             })
//                                           }}
//                                           size="sm"
//                                           variant="ghost"
//                                           className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                                         >
//                                           <Trash2 className="h-4 w-4" />
//                                           <span className="sr-only">Delete</span>
//                                         </Button>
//                                       </div>
//                                     </>
//                                   )}
//                                 </div>
//                               ))}
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                   </div>

//                   <div>
//                     <Label htmlFor="edit-group">Services</Label>
//                     <Select
//                       value={editingSpecification.specificationGroupId || ""}
//                       onValueChange={(value) =>
//                         setEditingSpecification({ ...editingSpecification, specificationGroupId: value })
//                       }
//                     >
//                       <SelectTrigger id="edit-group" className="mt-1">
//                         <SelectValue placeholder="Select a services" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         {specGroups.map((group) => (
//                           <SelectItem key={group.id} value={group.id}>
//                             {group.name}
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <div>
//                     <Label htmlFor="edit-priority">Priority</Label>
//                     <Input
//                       id="edit-priority"
//                       type="number"
//                       value={editingSpecification.priority || 0}
//                       onChange={(e) =>
//                         setEditingSpecification({
//                           ...editingSpecification,
//                           priority: Number.parseInt(e.target.value) || 0,
//                         })
//                       }
//                       className="mt-1"
//                       min="0"
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-has-dimension"
//                       checked={editingSpecification.hasDimension || false}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({
//                           ...editingSpecification,
//                           hasDimension: checked as boolean,
//                           unit: checked ? editingSpecification.unit : null,
//                         })
//                       }
//                     />
//                     <Label htmlFor="edit-has-dimension">Has Dimension</Label>
//                   </div>

//                   {editingSpecification.hasDimension && (
//                     <div className="space-y-2 mt-2">
//                       <Label>Units</Label>
//                       <Select>
//                         <SelectTrigger className="w-full">
//                           <SelectValue placeholder="Select units">
//                             {(editingSpecification.selectedUnits ?? []).length > 0
//                               ? (editingSpecification.selectedUnits ?? []).join(", ")
//                               : "Select units"}
//                           </SelectValue>
//                         </SelectTrigger>
//                         <SelectContent>
//                           <div className="p-2 space-y-2">
//                             {availableUnits.map((unit) => (
//                               <div
//                                 key={unit}
//                                 className="flex items-center space-x-2 px-3 py-1 hover:bg-gray-100 rounded"
//                               >
//                                 <Checkbox
//                                   id={`unit-${unit}`}
//                                   checked={editingSpecification.selectedUnits?.includes(unit) || false}
//                                   onCheckedChange={() => toggleUnitSelection(unit)}
//                                 />
//                                 <Label htmlFor={`unit-${unit}`} className="cursor-pointer">
//                                   {getUnitDisplayName(unit)}
//                                 </Label>
//                               </div>
//                             ))}
//                           </div>
//                         </SelectContent>
//                       </Select>
//                       <div className="mt-2 text-sm text-muted-foreground">
//                         Selected units: {editingSpecification.selectedUnits?.join(", ") || "None"}
//                       </div>
//                     </div>
//                   )}

//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-isRequired"
//                       checked={editingSpecification.isRequired}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({ ...editingSpecification, isRequired: checked as boolean })
//                       }
//                     />
//                     <Label htmlFor="edit-isRequired">Required</Label>
//                   </div>

//                   <div className="flex items-center space-x-2">
//                     <Checkbox
//                       id="edit-isActive"
//                       checked={editingSpecification.isActive}
//                       onCheckedChange={(checked) =>
//                         setEditingSpecification({ ...editingSpecification, isActive: checked as boolean })
//                       }
//                     />
//                     <Label htmlFor="edit-isActive">Active</Label>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end space-x-2 pt-4">
//                 <Button onClick={() => setIsEditDialogOpen(false)} variant="outline">
//                   Cancel
//                 </Button>
//                 <Button onClick={handleUpdateSpecification}>Save Changes</Button>
//               </div>
//             </div>
//           </DialogContent>
//         </Dialog>
//       )}
//     </div>
//   )
// }



