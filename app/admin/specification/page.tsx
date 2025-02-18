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
import { Pencil, Trash2, X } from "lucide-react"

interface Specification {
  id: string
  name: string
  slug: string
  type: "TEXT" | "BOOLEAN" | "SELECT"
  isRequired: boolean
  isActive: boolean
  serviceId: string | null
  suggestions: string[]
  createdAt: string
  updatedAt: string
  unit: string | null
}

interface NewSpecification {
  name: string
  type: "TEXT" | "BOOLEAN" | "SELECT"
  isRequired: boolean
  isActive: boolean
  suggestions: string[]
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
  })
  const [newSuggestion, setNewSuggestion] = useState("")

  useEffect(() => {
    fetchSpecifications()
  }, [])

  const fetchSpecifications = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/specifications`)
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      const data: ApiResponse = await response.json()
      console.log("Fetched data:", data)

      if (Array.isArray(data)) {
        setSpecifications(data)
      } else if (data.status === "success" && Array.isArray(data.data)) {
        setSpecifications(data.data)
      } else {
        throw new Error("Received data is not in the expected format")
      }
    } catch (error) {
      setError("Failed to fetch specifications. Please try again later.")
      console.error("Error fetching specifications:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (id: string) => {
    setEditingId(id)
  }

  const handleCancel = () => {
    setEditingId(null)
  }

  const handleSave = async (id: string) => {
    const specToUpdate: any = specifications.find((spec) => spec.id === id)
    if (newSuggestion === "") {
      setEditingId(null)
      setNewSuggestion("")
      return
    }
    specToUpdate.suggestions = [newSuggestion, ...specToUpdate.suggestions]
    if (!specToUpdate) {
      setEditingId(null)
      setNewSuggestion("")
      return
    }

    try {
      const response = await fetch(`${API_BASE_URL}/specifications/${id}/suggestions`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ suggestions: specToUpdate.suggestions }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      setEditingId(null)
      setNewSuggestion("")
      toast.success("Specification updated successfully.")
      await fetchSpecifications()
    } catch (error) {
      console.error("Error updating specification:", error)
      toast.error("Failed to update specification. Please try again.")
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
      console.log("Sending new specification:", newSpecification)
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

      toast.success("New specification added successfully.")
      setIsAddDialogOpen(false)
      setNewSpecification({
        name: "",
        type: "TEXT",
        isRequired: false,
        isActive: true,
        suggestions: [],
      })

      await fetchSpecifications()
    } catch (error) {
      console.error("Error adding new specification:", error)
      toast.error("Failed to add new specification. Please try again.")
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this specification?")) {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/${id}/delete`, {
          method: "DELETE",
        })

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`)
        }

        toast.success("Specification deleted successfully.")
        await fetchSpecifications()
      } catch (error) {
        console.error("Error deleting specification:", error)
        toast.error("Failed to delete specification. Please try again.")
      }
    }
  }

  const handleAddSuggestion = (id: string, suggestion: string) => {
    setSpecifications((specs) =>
      specs.map((spec) => {
        if (spec.id === id) {
          return { ...spec, suggestions: [...spec.suggestions, suggestion] }
        }
        return spec
      }),
    )
  }

  const handleRemoveSuggestion = (id: string, suggestionToRemove: string) => {
    setSpecifications((specs) =>
      specs.map((spec) => {
        if (spec.id === id) {
          return { ...spec, suggestions: spec.suggestions.filter((s) => s !== suggestionToRemove) }
        }
        return spec
      }),
    )
  }

  if (isLoading) {
    return <div>Loading specifications...</div>
  }

  if (error) {
    return <div className="text-red-500">{error}</div>
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">PCB Specifications</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>New</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Specification</DialogTitle>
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
                  onValueChange={(value: "TEXT" | "BOOLEAN" | "SELECT") =>
                    setNewSpecification({ ...newSpecification, type: value })
                  }
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TEXT">Text</SelectItem>
                    <SelectItem value="BOOLEAN">Boolean</SelectItem>
                    <SelectItem value="SELECT">Select</SelectItem>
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
            <TableHead>Suggestions</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {specifications.map((spec) => (
            <TableRow key={spec.id}>
              <TableCell>{spec.name}</TableCell>
              <TableCell>{spec.type}</TableCell>
              <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
              <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
              <TableCell>
                {editingId === spec.id ? (
                  <div>
                    <Input
                      value={newSuggestion}
                      onChange={(e) => setNewSuggestion(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && newSuggestion.trim() !== "") {
                          handleAddSuggestion(spec.id, newSuggestion.trim())
                          setNewSuggestion("")
                        }
                      }}
                      placeholder="Enter a suggestion and press Enter"
                    />
                    <div className="mt-2 flex flex-wrap gap-2">
                      {spec.suggestions.map((suggestion, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center bg-gray-200 rounded-full px-2 py-1 text-xs font-semibold text-gray-700"
                        >
                          {suggestion}
                          <button
                            title="delete"
                            onClick={() => handleRemoveSuggestion(spec.id, suggestion)}
                            className="ml-1 text-gray-500 hover:text-gray-700"
                          >
                            <X size={12} />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1">
                    {spec.suggestions.map((suggestion, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center bg-gray-200 rounded-full px-2 py-1 text-xs font-semibold text-gray-700"
                      >
                        {suggestion}
                      </span>
                    ))}
                  </div>
                )}
              </TableCell>
              <TableCell>
                {editingId === spec.id ? (
                  <>
                    <Button onClick={() => handleSave(spec.id)} className="mr-2">
                      Save
                    </Button>
                    <Button onClick={handleCancel} variant="outline">
                      Cancel
                    </Button>
                  </>
                ) : (
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(spec.id)}>
                      <Pencil className="h-4 w-4" />
                      <span className="sr-only">Edit</span>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(spec.id)}>
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Delete</span>
                    </Button>
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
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
// import { Pencil, Trash2, X } from "lucide-react"

// interface Specification {
//   id: string
//   name: string
//   slug: string
//   type: "TEXT" | "BOOLEAN" | "SELECT"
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
//   type: "TEXT" | "BOOLEAN" | "SELECT"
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

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   const fetchSpecifications = async () => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       const data: ApiResponse = await response.json()
//       console.log("Fetched data:", data)

//       if (Array.isArray(data)) {
//         setSpecifications(data)
//       } else if (data.status === "success" && Array.isArray(data.data)) {
//         setSpecifications(data.data)
//       } else {
//         throw new Error("Received data is not in the expected format")
//       }
//     } catch (error) {
//       setError("Failed to fetch specifications. Please try again later.")
//       console.error("Error fetching specifications:", error)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   const handleEdit = (id: string) => {
//     setEditingId(id)
//   }

//   const handleCancel = () => {
//     setEditingId(null)
//   }

//   const handleSave = async (id: string) => {
//     const specToUpdate = specifications.find((spec) => spec.id === id)
//     if (!specToUpdate) return

//     try {
//       const response = await fetch(`${API_BASE_URL}/specifications/${id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(specToUpdate),
//       })

//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }

//       setEditingId(null)
//       toast.success("Specification updated successfully.")
//       await fetchSpecifications()
//     } catch (error) {
//       console.error("Error updating specification:", error)
//       toast.error("Failed to update specification. Please try again.")
//     }
//   }

//   const handleChange = (id: string, field: keyof Specification, value: any) => {
//     setSpecifications((specs) =>
//       specs.map((spec) => {
//         if (spec.id === id) {
//           return { ...spec, [field]: value }
//         }
//         return spec
//       }),
//     )
//   }

//   const handleAddSuggestion = (id: string, suggestion: string) => {
//     setSpecifications((specs) =>
//       specs.map((spec) => {
//         if (spec.id === id) {
//           return { ...spec, suggestions: [...spec.suggestions, suggestion] }
//         }
//         return spec
//       }),
//     )
//   }

//   const handleRemoveSuggestion = (id: string, suggestionToRemove: string) => {
//     setSpecifications((specs) =>
//       specs.map((spec) => {
//         if (spec.id === id) {
//           return { ...spec, suggestions: spec.suggestions.filter((s) => s !== suggestionToRemove) }
//         }
//         return spec
//       }),
//     )
//   }

//   const handleAddSpecification = async () => {
//     try {
//       console.log("Sending new specification:", newSpecification)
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

//       toast.success("New specification added successfully.")
//       setIsAddDialogOpen(false)
//       setNewSpecification({
//         name: "",
//         type: "TEXT",
//         isRequired: false,
//         isActive: true,
//         suggestions: [],
//       })

//       await fetchSpecifications()
//     } catch (error) {
//       console.error("Error adding new specification:", error)
//       toast.error("Failed to add new specification. Please try again.")
//     }
//   }

//   const handleDelete = async (id: string) => {
//     if (window.confirm("Are you sure you want to delete this specification?")) {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/${id}/delete`, {
//           method: "DELETE",
//         })

//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`)
//         }

//         toast.success("Specification deleted successfully.")
//         await fetchSpecifications()
//       } catch (error) {
//         console.error("Error deleting specification:", error)
//         toast.error("Failed to delete specification. Please try again.")
//       }
//     }
//   }

//   if (isLoading) {
//     return <div>Loading specifications...</div>
//   }

//   if (error) {
//     return <div className="text-red-500">{error}</div>
//   }

//   return (
//     <div className="mx-auto py-10">
//       <div className="flex justify-between items-center mb-5">
//         <h1 className="text-2xl font-bold">PCB Specifications</h1>
//         <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
//           <DialogTrigger asChild>
//             <Button>New</Button>
//           </DialogTrigger>
//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>Add New Specification</DialogTitle>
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
//                   onValueChange={(value: "TEXT" | "BOOLEAN" | "SELECT") =>
//                     setNewSpecification({ ...newSpecification, type: value })
//                   }
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="BOOLEAN">Boolean</SelectItem>
//                     <SelectItem value="SELECT">Select</SelectItem>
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
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="suggestions" className="text-right">
//                   Suggestions
//                 </Label>
//                 <div className="col-span-3">
//                   <Input
//                     id="suggestions"
//                     value={newSuggestion}
//                     onChange={(e) => setNewSuggestion(e.target.value)}
//                     onKeyPress={(e) => {
//                       if (e.key === "Enter" && newSuggestion.trim() !== "") {
//                         setNewSpecification({
//                           ...newSpecification,
//                           suggestions: [...newSpecification.suggestions, newSuggestion.trim()],
//                         })
//                         setNewSuggestion("")
//                       }
//                     }}
//                     placeholder="Enter a suggestion and press Enter"
//                   />
//                   <div className="mt-2 flex flex-wrap gap-2">
//                     {newSpecification.suggestions.map((suggestion, index) => (
//                       <span
//                         key={index}
//                         className="inline-flex items-center bg-gray-200 rounded-full px-2 py-1 text-xs font-semibold text-gray-700"
//                       >
//                         {suggestion}
//                         <button
//                           onClick={() =>
//                             setNewSpecification({
//                               ...newSpecification,
//                               suggestions: newSpecification.suggestions.filter((_, i) => i !== index),
//                             })
//                           }
//                           className="ml-1 text-gray-500 hover:text-gray-700"
//                         >
//                           <X size={12} />
//                         </button>
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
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
//             <TableHead>Suggestions</TableHead>
//             <TableHead>Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {specifications.map((spec) => (
//             <TableRow key={spec.id}>
//               <TableCell>
//                 {editingId === spec.id ? (
//                   <Input value={spec.name} onChange={(e) => handleChange(spec.id, "name", e.target.value)} />
//                 ) : (
//                   spec.name
//                 )}
//               </TableCell>
//               <TableCell>
//                 {editingId === spec.id ? (
//                   <Select value={spec.type} onValueChange={(value) => handleChange(spec.id, "type", value)}>
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select type" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="TEXT">Text</SelectItem>
//                       <SelectItem value="BOOLEAN">Boolean</SelectItem>
//                       <SelectItem value="SELECT">Select</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 ) : (
//                   spec.type
//                 )}
//               </TableCell>
//               <TableCell>
//                 {editingId === spec.id ? (
//                   <Checkbox
//                     checked={spec.isRequired}
//                     onCheckedChange={(checked) => handleChange(spec.id, "isRequired", checked)}
//                   />
//                 ) : spec.isRequired ? (
//                   "Yes"
//                 ) : (
//                   "No"
//                 )}
//               </TableCell>
//               <TableCell>
//                 {editingId === spec.id ? (
//                   <Checkbox
//                     checked={spec.isActive}
//                     onCheckedChange={(checked) => handleChange(spec.id, "isActive", checked)}
//                   />
//                 ) : spec.isActive ? (
//                   "Yes"
//                 ) : (
//                   "No"
//                 )}
//               </TableCell>
//               <TableCell>
//                 {editingId === spec.id ? (
//                   <div>
//                     <Input
//                       value={newSuggestion}
//                       onChange={(e) => setNewSuggestion(e.target.value)}
//                       onKeyPress={(e) => {
//                         if (e.key === "Enter" && newSuggestion.trim() !== "") {
//                           handleAddSuggestion(spec.id, newSuggestion.trim())
//                           setNewSuggestion("")
//                         }
//                       }}
//                       placeholder="Enter a suggestion and press Enter"
//                     />
//                     <div className="mt-2 flex flex-wrap gap-2">
//                       {spec.suggestions.map((suggestion, index) => (
//                         <span
//                           key={index}
//                           className="inline-flex items-center bg-gray-200 rounded-full px-2 py-1 text-xs font-semibold text-gray-700"
//                         >
//                           {suggestion}
//                           <button
//                             onClick={() => handleRemoveSuggestion(spec.id, suggestion)}
//                             className="ml-1 text-gray-500 hover:text-gray-700"
//                           >
//                             <X size={12} />
//                           </button>
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="flex flex-wrap gap-1">
//                     {spec.suggestions.map((suggestion, index) => (
//                       <span
//                         key={index}
//                         className="inline-flex items-center bg-gray-200 rounded-full px-2 py-1 text-xs font-semibold text-gray-700"
//                       >
//                         {suggestion}
//                       </span>
//                     ))}
//                   </div>
//                 )}
//               </TableCell>
//               <TableCell>
//                 {editingId === spec.id ? (
//                   <>
//                     <Button onClick={() => handleSave(spec.id)} className="mr-2">
//                       Save
//                     </Button>
//                     <Button onClick={handleCancel} variant="outline">
//                       Cancel
//                     </Button>
//                   </>
//                 ) : (
//                   <div className="flex space-x-2">
//                     <Button variant="ghost" size="icon" onClick={() => handleEdit(spec.id)}>
//                       <Pencil className="h-4 w-4" />
//                       <span className="sr-only">Edit</span>
//                     </Button>
//                     <Button variant="ghost" size="icon" onClick={() => handleDelete(spec.id)}>
//                       <Trash2 className="h-4 w-4" />
//                       <span className="sr-only">Delete</span>
//                     </Button>
//                   </div>
//                 )}
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </div>
//   )
// }

