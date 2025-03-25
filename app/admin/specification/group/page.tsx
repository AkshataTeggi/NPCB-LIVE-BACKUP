"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Pencil, Trash2, Plus, ArrowLeft } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface SpecificationGroup {
  id: string
  name: string
  description: string
  priority: number
  createdAt: string
  updatedAt: string
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function SpecificationGroups() {
  const [groups, setGroups] = useState<SpecificationGroup[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [groupName, setGroupName] = useState("")
  const [groupDescription, setGroupDescription] = useState("")
  const [priority, setPriority] = useState<number | "">("")
  const [editGroupId, setEditGroupId] = useState<string | null>(null)

  useEffect(() => {
    fetchGroups()
  }, [])

  const fetchGroups = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`${API_BASE_URL}/specifications/groups`)
      if (!response.ok) throw new Error("Failed to fetch groups")

      const data = await response.json()
      console.log("API RESPONSE:",data)

      setGroups(data.data || [])
    } catch (error) {
      console.error("Error fetching groups:", error)
      setError("Failed to fetch specification groups")
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateOrUpdateGroup = async () => {
    try {
      const method = editGroupId ? "PUT" : "POST"
      const url = editGroupId
        ? `${API_BASE_URL}/specifications/group/${editGroupId}`
        : `${API_BASE_URL}/specifications/group`

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: groupName }),
      })

      if (!response.ok) throw new Error("Failed to save group")

      toast.success(`Specification Group ${editGroupId ? "updated" : "created"} successfully`)
      setGroupName("")
      // setGroupDescription("")
      // setPriority("")
      setIsDialogOpen(false)
      setEditGroupId(null)
      fetchGroups()
    } catch (error) {
      console.error("Error saving group:", error)
      toast.error("Failed to save Specification Group")
    }
  }

  const handleEditGroup = (group: SpecificationGroup) => {
    setGroupName(group.name)
    setGroupDescription(group.description)
    setPriority(group.priority)
    setEditGroupId(group.id)
    setIsDialogOpen(true)
  }



  const handleClick = () => {
    console.log("Navigating to Archive RFQs");
    window.location.href = "/admin/specification";
  };

  const handleDeleteGroup = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this group?")) return

    try {
      const response = await fetch(`${API_BASE_URL}/specifications/group/${id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete group")

      toast.success("Specification Group deleted successfully")
      fetchGroups()
    } catch (error) {
      console.error("Error deleting group:", error)
      toast.error("Failed to delete Specification Group")
    }
  }

  if (isLoading) return <div className="container mx-auto py-10">Loading specification categories...</div>
  if (error) return <div className="container mx-auto py-10 text-red-500">{error}</div>

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="md:text-2xl text-lg font-bold">Specification Category</h1>
        <Button className="flex items-center gap-2 -mr-[630px]" onClick={handleClick}>
           <ArrowLeft className="h-4 w-4 " />
              Back to specifications
            </Button>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              New Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editGroupId ? "Edit Specification Group" : "Create Specification Category"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="group-name">Category Name</Label>
                <Input
                  id="group-name"
                  className="mt-3"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="Enter category name"
                />
              </div>
              {/* <div>
                <Label htmlFor="group-description">Description</Label>
                <Input
                  id="group-description"
                  value={groupDescription}
                  onChange={(e) => setGroupDescription(e.target.value)}
                  placeholder="Enter group description"
                />
              </div> */}
              {/* <div>
                <Label htmlFor="group-priority">Priority</Label>
                <Input
                  id="group-priority"
                  type="number"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value ? parseInt(e.target.value, 10) : "")}
                  placeholder="Set priority (optional)"
                />
              </div> */}
              <Button onClick={handleCreateOrUpdateGroup}>
                {editGroupId ? "Update Group" : "Create"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            {/* <TableHead>Description</TableHead>
            <TableHead>Priority</TableHead> */}
            <TableHead className="ml-96">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {groups.length > 0 ? (
            groups.map((group) => (
              <TableRow key={group.id}>
                <TableCell>{group.name}</TableCell>
                {/* <TableCell>{group.description || "No description"}</TableCell>
                <TableCell>{group.priority}</TableCell> */}
                <TableCell>
                  <div className="flex space-x-2">
                    <Button className="bg-gray-500 text-white  "  onClick={() => handleEditGroup(group)}>
                      Edit
                    </Button>
                    <Button className="bg-gray-500 text-white  "  onClick={() => handleDeleteGroup(group.id)}>
                     Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="text-center">
                No specification groups found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
