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
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingSpecification, setEditingSpecification] = useState<NewSpecification>({
    name: "",
    type: "TEXT",
    isRequired: false,
    isActive: true,
    suggestions: [],
  })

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

  const handleEdit = (spec: Specification) => {
    setEditingId(spec.id)
    setEditingSpecification({
      name: spec.name,
      type: spec.type,
      isRequired: spec.isRequired,
      isActive: spec.isActive,
      suggestions: [...spec.suggestions], // Spread the existing suggestions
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
    })
  }

  const handleSave = async (id: string) => {
    const specToUpdate = specifications.find((spec) => spec.id === id)
    if (!specToUpdate) {
      toast.error("Specification not found")
      return
    }

    if (newSuggestion.trim() === "") {
      toast.warning("Please enter a suggestion before saving")
      return
    }

    try {
      const updatedSuggestions = [newSuggestion.trim(), ...specToUpdate.suggestions]
      const response = await fetch(`${API_BASE_URL}/specifications/${id}/suggestions`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ suggestions: updatedSuggestions }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      toast.success("Suggestion added successfully")
      setSpecifications((specs) =>
        specs.map((spec) => (spec.id === id ? { ...spec, suggestions: updatedSuggestions } : spec)),
      )
      setNewSuggestion("")
    } catch (error) {
      console.error("Error updating specification:", error)
      toast.error("Failed to add suggestion. Please try again.")
    }
  }

  const handleUpdate = async () => {
    if (!editingId) return

    try {
      // Find the current specification
      const currentSpec = specifications.find((spec) => spec.id === editingId)
      if (!currentSpec) {
        throw new Error("Specification not found")
      }

      // Merge the current suggestions with the edited suggestions
      const updatedSuggestions = Array.from(new Set([...currentSpec.suggestions, ...editingSpecification.suggestions]))

      const updatedSpecification = {
        ...editingSpecification,
        suggestions: updatedSuggestions,
      }

      const response = await fetch(`${API_BASE_URL}/specifications/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedSpecification),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      toast.success("Specification updated successfully.")
      setIsEditDialogOpen(false)
      setEditingId(null)
      setEditingSpecification({
        name: "",
        type: "TEXT",
        isRequired: false,
        isActive: true,
        suggestions: [],
      })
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
                  onValueChange={(value: "TEXT" | "BOOLEAN" | "SELECT") =>
                    setEditingSpecification({ ...editingSpecification, type: value })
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
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-suggestions" className="text-right">
                  Suggestions
                </Label>
                <Input
                  id="edit-suggestions"
                  value={editingSpecification.suggestions.join(", ")}
                  onChange={(e) => {
                    const newSuggestions = e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean)
                    setEditingSpecification({
                      ...editingSpecification,
                      suggestions: newSuggestions,
                    })
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Backspace" && e.currentTarget.value.trim() === "") {
                      e.preventDefault()
                      setEditingSpecification({
                        ...editingSpecification,
                        suggestions: [],
                      })
                    }
                  }}
                  className="col-span-3"
                  placeholder="Comma-separated values"
                />
              </div>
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
        <TableBody>
          {specifications.map((spec) => (
            <TableRow key={spec.id}>
              <TableCell>{spec.name}</TableCell>
              <TableCell>{spec.type}</TableCell>
              <TableCell>{spec.isRequired ? "Yes" : "No"}</TableCell>
              <TableCell>{spec.isActive ? "Yes" : "No"}</TableCell>
              <TableCell>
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
      </Table>
    </div>
  )
}

