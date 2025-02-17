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

//   useEffect(() => {
//     fetchSpecifications()
//   }, [])

//   // const fetchSpecifications = async () => {
//   //   try {
//   //     const response = await fetch("https://server.networkpcb.com/specifications")
//   //     if (!response.ok) {
//   //       throw new Error(`HTTP error! Status: ${response.status}`)
//   //     }
//   //     const data = await response.json()
//   //     console.log("Fetched data:", data)
//   //     if (Array.isArray(data)) {
//   //       setSpecifications(data)
//   //     } else if (data && Array.isArray(data.data)) {
//   //       setSpecifications(data.data)
//   //     } else {
//   //       throw new Error("Received data is not in the expected format")
//   //     }
//   //   } catch (error) {
//   //     setError("Failed to fetch specifications. Please try again later.")
//   //     console.error("Error fetching specifications:", error)
//   //   } finally {
//   //     setIsLoading(false)
//   //   }
//   // }


//   const fetchSpecifications = async () => {
//     try {
//       const response = await fetch("https://server.networkpcb.com/specifications")
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`)
//       }
  
//       const data: ApiResponse = await response.json()
//       console.log("Fetched data:", data)
  
//       if (data.status === "success" && Array.isArray(data.data)) {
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
//       const response = await fetch(`https://server.networkpcb.com/specifications/${id}/suggestions`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ suggestions: specToUpdate.suggestions }),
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
//       console.log("Sending new specification:", newSpecification)
//       const response = await fetch("https://server.networkpcb.com/specifications", {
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

//       // Add a slight delay before fetching to ensure server has updated
//       setTimeout(() => {
//         fetchSpecifications()
//       }, 500)
//     } catch (error) {
//       console.error("Error adding new specification:", error)
//       toast.error("Failed to add new specification. Please try again.")
//     }
//   }

//   const handleDelete = async (id: string) => {
//     if (window.confirm("Are you sure you want to delete this specification?")) {
//       try {
//         const response = await fetch(`https://server.networkpcb.com/specifications/${id}`, {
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
//     <div className="container mx-auto py-10">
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
//               <TableCell>{spec.name}</TableCell>
//               <TableCell>{spec.type}</TableCell>
//               <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
//               <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
//               <TableCell>
//                 {editingId === spec.id ? (
//                   <Input
//                     value={spec.suggestions.join(", ")}
//                     onChange={(e) => handleChange(spec.id, "suggestions", e.target.value)}
//                   />
//                 ) : (
//                   spec.suggestions?.join(", ") || "N/A"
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


















"use client"

import { useEffect, useState } from "react"
import axios from "axios"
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

  
  

  useEffect(() => {
    const fetchSpecifications = async () => {
      setIsLoading(true);
      try {
        // Explicitly type the response to ApiResponse
        const response = await axios.get<ApiResponse>("/specifications");

        // Type guard to make sure the response is of expected type
        if (response.data && response.data.status === "success") {
          setSpecifications(response.data.data);
        } else {
          setError("Received data is not in the expected format.");
        }
      } catch (error) {
        // Handle any errors that occur during the request
        setError("Failed to fetch specifications. Please try again later.");
        console.error("Error fetching specifications:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSpecifications();
  }, []);




  const fetchSpecifications = async () => {
    setIsLoading(true)
    try {
      const response = await axios.get<ApiResponse>("/specifications")
      if (response.data.status === "success") {
        setSpecifications(response.data.data)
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
    const specToUpdate = specifications.find((spec) => spec.id === id)
    if (!specToUpdate) return

    try {
      const response = await axios.put(`/specifications/${id}/suggestions`, {
        suggestions: specToUpdate.suggestions,
      })

      if (response.status === 200) {
        setEditingId(null)
        toast.success("Specification updated successfully.")
        await fetchSpecifications()
      } else {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }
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
      const response = await axios.post("/specifications", newSpecification)

      if (response.status === 201) {
        console.log("Server response:", response.data)
        toast.success("New specification added successfully.")
        setIsAddDialogOpen(false)
        setNewSpecification({
          name: "",
          type: "TEXT",
          isRequired: false,
          isActive: true,
          suggestions: [],
        })
        // Add a slight delay before fetching to ensure server has updated
        setTimeout(() => {
          fetchSpecifications()
        }, 500)
      } else {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }
    } catch (error) {
      console.error("Error adding new specification:", error)
      toast.error("Failed to add new specification. Please try again.")
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this specification?")) {
      try {
        const response = await axios.delete(`/specifications/${id}`)

        if (response.status === 200) {
          toast.success("Specification deleted successfully.")
          await fetchSpecifications()
        } else {
          throw new Error(`HTTP error! Status: ${response.status}`)
        }
      } catch (error) {
        console.error("Error deleting specification:", error)
        toast.error("Failed to delete specification. Please try again.")
      }
    }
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
                  <Input
                    value={spec.suggestions.join(", ")}
                    onChange={(e) => handleChange(spec.id, "suggestions", e.target.value)}
                  />
                ) : (
                  spec.suggestions?.join(", ") || "N/A"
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

