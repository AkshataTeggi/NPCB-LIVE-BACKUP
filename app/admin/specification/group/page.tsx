
"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Plus, ArrowLeft } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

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
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    fetchGroups()
  }, [])

  const fetchGroups = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`${API_BASE_URL}/specifications/groups`)
      if (!response.ok) throw new Error("Failed to fetch groups")
      const data = await response.json()
      setGroups(data.data || [])
    } catch (error) {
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
      setIsDialogOpen(false)
      setEditGroupId(null)
      fetchGroups()
    } catch (error) {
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
    window.location.href = "/admin/specification"
  }

  const handleDeleteGroup = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this group?")) return
    try {
      const response = await fetch(`${API_BASE_URL}/specifications/group/${id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete group")
      toast.success("Specification Group deleted successfully")
      fetchGroups()
    } catch (error) {
      toast.error("Failed to delete Specification Group")
    }
  }

  const GroupCard = ({ group }: { group: SpecificationGroup }) => (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base font-semibold truncate">{group.name}</CardTitle>
          </div>
          <div className="flex gap-1 ml-2">
            <Button variant="ghost" size="sm" onClick={() => handleEditGroup(group)} className="h-8 px-2 text-xs">
              Edit
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleDeleteGroup(group.id)}
              className="h-8 px-2 text-xs text-red-500 hover:text-red-700"
            >
              Delete
            </Button>
          </div>
        </div>
      </CardHeader>
    </Card>
  )

  if (isLoading) return <div className="px-4 py-6">Loading specification Services...</div>
  if (error) return <div className="px-4 py-6 text-red-500">{error}</div>

  return (
    <div className="px-4 py-4 sm:py-6 lg:py-10">
    <div className="flex justify-between items-center flex-wrap gap-2 mb-4 sm:mb-6">
  {/* Title */}
  <h1 className="text-lg font-bold sm:text-2xl">Service Types</h1>

  {/* Buttons */}
  <div className="flex gap-2">
    <Button
      className="sm:flex hidden items-center gap-2"
      onClick={handleClick}
      variant="outline"
      size="sm"
    >
      <ArrowLeft className="h-4 w-4" />
      Back
    </Button>
    <Button
      className="sm:hidden"
      onClick={handleClick}
      variant="outline"
      size="sm"
    >
      Back
    </Button>

    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <>
          <Button className="sm:flex hidden items-center gap-2" size="sm">
            <Plus className="h-4 w-4" />
            New
          </Button>
          <Button className="sm:hidden" size="sm">
            New
          </Button>
        </>
      </DialogTrigger>
      <DialogContent className="mx-4 sm:mx-0">
        <DialogHeader>
          <DialogTitle>{editGroupId ? "Edit Specification Group" : "Create Service Types"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="group-name" className="text-sm font-medium">
              Service Name
            </Label>
            <Input
              id="group-name"
              className="mt-2 w-full"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="Enter service name"
            />
          </div>
          <Button onClick={handleCreateOrUpdateGroup} className="w-full" disabled={!groupName.trim()}>
            {editGroupId ? "Update Group" : "Create"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  </div>
</div>


      {isMobile ? (
        <div className="space-y-4">
          {groups.length > 0 ? (
            groups.map((group) => <GroupCard key={group.id} group={group} />)
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-muted-foreground">No specification groups found.</p>
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[200px]">Name</TableHead>
                <TableHead className="w-[150px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {groups.length > 0 ? (
                groups.map((group) => (
                  <TableRow key={group.id}>
                    <TableCell className="font-medium">{group.name}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" onClick={() => handleEditGroup(group)} className="text-xs">
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteGroup(group.id)}
                          className="text-xs "
                        >
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} className="text-center py-8">
                    No specification groups found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
