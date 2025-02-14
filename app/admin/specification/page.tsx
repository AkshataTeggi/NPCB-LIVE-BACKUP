// "use client"

// import { useState, useCallback, useEffect } from "react"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { AlertCircle, Plus, Pencil, Trash } from "lucide-react"
// import { toast } from "@/components/ui/toast"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { Input } from "@/components/ui/input"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogTrigger,
// } from "@/components/ui/alert-dialog"
// import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"

// interface Specification {
//   id: string
//   name: string
//   description: string
//   createdAt: string
//   updatedAt: string
// }

// export default function SpecificationsPage() {
//   const [specifications, setSpecifications] = useState<Specification[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [searchQuery, setSearchQuery] = useState("")
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
//   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
//   const [currentSpecification, setCurrentSpecification] = useState<Specification | null>(null)
//   const [formData, setFormData] = useState({
//     name: "",
//     description: "",
//   })

//   const loadSpecifications = useCallback(async () => {
//     setLoading(true)
//     setError(null)
//     try {
//       const response = await fetch("https://server.networkpcb.com/specifications")
//       if (!response.ok) {
//         throw new Error("Failed to fetch specifications")
//       }
//       const data = await response.json()
//       if (Array.isArray(data)) {
//         setSpecifications(data)
//       } else {
//         throw new Error("Received invalid data format for specifications")
//       }
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       setError(errorMessage)
//       toast.error(`Error loading specifications: ${errorMessage}`)
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     loadSpecifications()
//   }, [loadSpecifications])

//   const handleAddSpecification = async (e: React.FormEvent) => {
//     e.preventDefault()
//     try {
//       const response = await fetch("https://server.networkpcb.com/specifications", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       })

//       if (!response.ok) {
//         throw new Error("Failed to add specification")
//       }

//       await loadSpecifications()
//       setIsAddDialogOpen(false)
//       setFormData({ name: "", description: "" })
//       toast.success("Specification added successfully")
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       toast.error(`Error adding specification: ${errorMessage}`)
//     }
//   }

//   const handleEditSpecification = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (!currentSpecification) return

//     try {
//       const response = await fetch(`https://server.networkpcb.com/specifications/${currentSpecification.id}`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       })

//       if (!response.ok) {
//         throw new Error("Failed to update specification")
//       }

//       await loadSpecifications()
//       setIsEditDialogOpen(false)
//       setCurrentSpecification(null)
//       setFormData({ name: "", description: "" })
//       toast.success("Specification updated successfully")
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       toast.error(`Error updating specification: ${errorMessage}`)
//     }
//   }

//   const handleDeleteSpecification = async (id: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/specifications/${id}`, {
//         method: "DELETE",
//       })

//       if (!response.ok) {
//         throw new Error("Failed to delete specification")
//       }

//       await loadSpecifications()
//       toast.success("Specification deleted successfully")
//     } catch (error) {
//       const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
//       toast.error(`Error deleting specification: ${errorMessage}`)
//     }
//   }

//   const filteredSpecifications = specifications.filter((spec) =>
//     spec.name.toLowerCase().includes(searchQuery.toLowerCase()),
//   )

//   if (loading) return <div>Loading...</div>
//   if (error)
//     return (
//       <Alert variant="destructive">
//         <AlertCircle className="h-4 w-4" />
//         <AlertTitle>Error</AlertTitle>
//         <AlertDescription>{error}</AlertDescription>
//       </Alert>
//     )

//   return (
//     <Card>
//       <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
//         <CardTitle>Specifications</CardTitle>
//         <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
//           <DialogTrigger asChild>
//             <Button>
//               <Plus className="mr-2 h-4 w-4" />
//               Add Specification
//             </Button>
//           </DialogTrigger>
//           <DialogContent>
//             <form onSubmit={handleAddSpecification}>
//               <DialogHeader>
//                 <DialogTitle>Add New Specification</DialogTitle>
//                 <DialogDescription>Create a new specification for RFQs.</DialogDescription>
//               </DialogHeader>
//               <div className="grid gap-4 py-4">
//                 <div className="grid gap-2">
//                   <Label htmlFor="name">Name</Label>
//                   <Input
//                     id="name"
//                     value={formData.name}
//                     onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
//                     placeholder="Enter specification name"
//                   />
//                 </div>
//                 <div className="grid gap-2">
//                   <Label htmlFor="description">Description</Label>
//                   <Textarea
//                     id="description"
//                     value={formData.description}
//                     onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
//                     placeholder="Enter specification description"
//                   />
//                 </div>
//               </div>
//               <DialogFooter>
//                 <Button type="submit">Add Specification</Button>
//               </DialogFooter>
//             </form>
//           </DialogContent>
//         </Dialog>
//       </CardHeader>
//       <CardContent>
//         <div className="mb-4">
//           <Input
//             placeholder="Search specifications..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="max-w-sm"
//           />
//         </div>
//         {specifications.length === 0 ? (
//           <Alert>
//             <AlertCircle className="h-4 w-4" />
//             <AlertTitle>No Specifications</AlertTitle>
//             <AlertDescription>There are no specifications available. Add a new one to get started.</AlertDescription>
//           </Alert>
//         ) : (
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>Name</TableHead>
//                 <TableHead>Description</TableHead>
//                 <TableHead>Created At</TableHead>
//                 <TableHead>Updated At</TableHead>
//                 <TableHead>Actions</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {filteredSpecifications.map((spec) => (
//                 <TableRow key={spec.id}>
//                   <TableCell className="font-medium">{spec.name}</TableCell>
//                   <TableCell>{spec.description}</TableCell>
//                   <TableCell>{new Date(spec.createdAt).toLocaleString()}</TableCell>
//                   <TableCell>{new Date(spec.updatedAt).toLocaleString()}</TableCell>
//                   <TableCell>
//                     <div className="flex space-x-2">
//                       <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
//                         <DialogTrigger asChild>
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             onClick={() => {
//                               setCurrentSpecification(spec)
//                               setFormData({
//                                 name: spec.name,
//                                 description: spec.description,
//                               })
//                             }}
//                           >
//                             <Pencil className="h-4 w-4" />
//                             <span className="sr-only">Edit</span>
//                           </Button>
//                         </DialogTrigger>
//                         <DialogContent>
//                           <form onSubmit={handleEditSpecification}>
//                             <DialogHeader>
//                               <DialogTitle>Edit Specification</DialogTitle>
//                               <DialogDescription>Make changes to the specification.</DialogDescription>
//                             </DialogHeader>
//                             <div className="grid gap-4 py-4">
//                               <div className="grid gap-2">
//                                 <Label htmlFor="edit-name">Name</Label>
//                                 <Input
//                                   id="edit-name"
//                                   value={formData.name}
//                                   onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
//                                 />
//                               </div>
//                               <div className="grid gap-2">
//                                 <Label htmlFor="edit-description">Description</Label>
//                                 <Textarea
//                                   id="edit-description"
//                                   value={formData.description}
//                                   onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
//                                 />
//                               </div>
//                             </div>
//                             <DialogFooter>
//                               <Button type="submit">Save Changes</Button>
//                             </DialogFooter>
//                           </form>
//                         </DialogContent>
//                       </Dialog>
//                       <AlertDialog>
//                         <AlertDialogTrigger asChild>
//                           <Button variant="ghost" size="icon">
//                             <Trash className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </AlertDialogTrigger>
//                         <AlertDialogContent>
//                           <AlertDialogHeader>
//                             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//                             <AlertDialogDescription>
//                               This action cannot be undone. This will permanently delete the specification.
//                             </AlertDialogDescription>
//                           </AlertDialogHeader>
//                           <AlertDialogFooter>
//                             <AlertDialogCancel>Cancel</AlertDialogCancel>
//                             <AlertDialogAction onClick={() => handleDeleteSpecification(spec.id)}>
//                               Delete
//                             </AlertDialogAction>
//                           </AlertDialogFooter>
//                         </AlertDialogContent>
//                       </AlertDialog>
//                     </div>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         )}
//       </CardContent>
//     </Card>
//   )
// }



















"use client"

import { useState, useCallback, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { AlertCircle, Plus, Pencil, Trash } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface Specification {
  id: string
  name: string
  description: string
  createdAt: string
  updatedAt: string
}

// Mock data
const mockSpecifications: Specification[] = [
  {
    id: "1",
    name: "PCB Layer Count",
    description: "Specifies the number of layers in the PCB design",
    createdAt: "2023-01-15T10:00:00Z",
    updatedAt: "2023-01-15T10:00:00Z",
  },
  {
    id: "2",
    name: "Board Material",
    description: "Defines the material used for the PCB substrate",
    createdAt: "2023-02-20T14:30:00Z",
    updatedAt: "2023-02-20T14:30:00Z",
  },
  {
    id: "3",
    name: "Copper Weight",
    description: "Specifies the thickness of the copper layers",
    createdAt: "2023-03-10T09:15:00Z",
    updatedAt: "2023-03-10T09:15:00Z",
  },
]

export default function SpecificationsPage() {
  const [specifications, setSpecifications] = useState<Specification[]>(mockSpecifications)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [currentSpecification, setCurrentSpecification] = useState<Specification | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  })

  const loadSpecifications = useCallback(() => {
    setLoading(true)
    setError(null)
    try {
      // In a real application, this would be an API call
      setSpecifications(mockSpecifications)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred"
      setError(errorMessage)
      toast.error(`Error loading specifications: ${errorMessage}`)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadSpecifications()
  }, [loadSpecifications])

  const handleAddSpecification = (e: React.FormEvent) => {
    e.preventDefault()
    const newSpecification: Specification = {
      id: (specifications.length + 1).toString(),
      name: formData.name,
      description: formData.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setSpecifications([...specifications, newSpecification])
    setIsAddDialogOpen(false)
    setFormData({ name: "", description: "" })
    toast.success("Specification added successfully")
  }

  const handleEditSpecification = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentSpecification) return

    const updatedSpecifications = specifications.map((spec) =>
      spec.id === currentSpecification.id ? { ...spec, ...formData, updatedAt: new Date().toISOString() } : spec,
    )
    setSpecifications(updatedSpecifications)
    setIsEditDialogOpen(false)
    setCurrentSpecification(null)
    setFormData({ name: "", description: "" })
    toast.success("Specification updated successfully")
  }

  const handleDeleteSpecification = (id: string) => {
    const updatedSpecifications = specifications.filter((spec) => spec.id !== id)
    setSpecifications(updatedSpecifications)
    toast.success("Specification deleted successfully")
  }

  const filteredSpecifications = specifications.filter((spec) =>
    spec.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  if (loading) return <div>Loading...</div>
  if (error)
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle>Specifications</CardTitle>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Specification
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleAddSpecification}>
              <DialogHeader>
                <DialogTitle>Add New Specification</DialogTitle>
                <DialogDescription>Create a new specification for RFQs.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter specification name"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Enter specification description"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Add Specification</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <Input
            placeholder="Search specifications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-sm"
          />
        </div>
        {specifications.length === 0 ? (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>No Specifications</AlertTitle>
            <AlertDescription>There are no specifications available. Add a new one to get started.</AlertDescription>
          </Alert>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead>Updated At</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSpecifications.map((spec) => (
                <TableRow key={spec.id}>
                  <TableCell className="font-medium">{spec.name}</TableCell>
                  <TableCell>{spec.description}</TableCell>
                  <TableCell>{new Date(spec.createdAt).toLocaleString()}</TableCell>
                  <TableCell>{new Date(spec.updatedAt).toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setCurrentSpecification(spec)
                              setFormData({
                                name: spec.name,
                                description: spec.description,
                              })
                            }}
                          >
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Edit</span>
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <form onSubmit={handleEditSpecification}>
                            <DialogHeader>
                              <DialogTitle>Edit Specification</DialogTitle>
                              <DialogDescription>Make changes to the specification.</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="grid gap-2">
                                <Label htmlFor="edit-name">Name</Label>
                                <Input
                                  id="edit-name"
                                  value={formData.name}
                                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                                />
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="edit-description">Description</Label>
                                <Textarea
                                  id="edit-description"
                                  value={formData.description}
                                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button type="submit">Save Changes</Button>
                            </DialogFooter>
                          </form>
                        </DialogContent>
                      </Dialog>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <Trash className="h-4 w-4" />
                            <span className="sr-only">Delete</span>
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete the specification.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteSpecification(spec.id)}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}

