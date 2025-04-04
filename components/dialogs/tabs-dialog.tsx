"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/toast"

interface Specification {
  id: string
  name: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN"
  isRequired: boolean
  isActive: boolean
  suggestions: string[]
  allowCustom: boolean
  unit?: string[] | string | null
  priority?: number
  hasDimension?: boolean
  hasSubSpecification?: boolean
  parentId?: string | null
  subSpecifications?: string[] | Specification[]
  selectedUnits?: string[]
  specificationGroupId?: string
  specificationGroupName?: string
}

interface SpecificationGroup {
  id: string
  name: string
}

interface TabsDialogProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  specGroups: SpecificationGroup[]
  availableUnits: string[]
  hasSpecifications: boolean
  onAdd: () => void
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function TabsDialog({
  isOpen,
  onOpenChange,
  specGroups,
  availableUnits,
  hasSpecifications,
  onAdd,
}: TabsDialogProps) {
  const [activeTab, setActiveTab] = useState("new")

  // Handle dialog close
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      // Reset to default tab when closing
      setActiveTab("new")
    }
    onOpenChange(open)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Specification</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="new">New Specification</TabsTrigger>
            <TabsTrigger value="sub" disabled={!hasSpecifications}>
              Subspecification
            </TabsTrigger>
          </TabsList>

          <TabsContent value="new" className="mt-4">
            <NewSpecificationTab
              specGroups={specGroups}
              availableUnits={availableUnits}
              onAdd={() => {
                onAdd()
                onOpenChange(false)
              }}
            />
          </TabsContent>

          <TabsContent value="sub" className="mt-4">
            <SubSpecificationTab
              specGroups={specGroups}
              availableUnits={availableUnits}
              hasSpecifications={hasSpecifications}
              onAdd={() => {
                onAdd()
                onOpenChange(false)
              }}
              onOpenNewTab={() => setActiveTab("new")}
            />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}

// New Specification Tab Content
function NewSpecificationTab({
  specGroups,
  availableUnits,
  onAdd,
}: {
  specGroups: SpecificationGroup[]
  availableUnits: string[]
  onAdd: () => void
}) {
  const [newSpecification, setNewSpecification] = useState({
    name: "",
    type: "TEXT" as "TEXT" | "CHECKBOX" | "DROPDOWN",
    isRequired: false,
    isActive: true,
    suggestions: [] as string[],
    allowCustom: true,
    unit: null as string[] | null,
    priority: 0,
    hasDimension: false,
    hasSubSpecification: false,
    newSubSpecifications: [] as string[],
    subSpecifications: [] as string[],
    parentId: null as string | null,
    selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : ([] as string[]),
    linkedSubSpecs: [] as string[],
    groupId: "",
  })

  // Function to toggle a unit selection
  const toggleUnitSelectionNew = (unit: string) => {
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
      if (updatedUnits.length === 0 && availableUnits.length > 0) {
        updatedUnits = [availableUnits[0]] // Default to first available unit if no units are selected
      }

      return {
        ...prev,
        selectedUnits: updatedUnits,
        unit: updatedUnits, // Store as array directly
      }
    })
  }

  // Get unit display name (for showing in UI)
  const getUnitDisplayName = (unit: string) => {
    switch (unit) {
      case "MM":
        return "millimeters (MM)"
      case "CM":
        return "centimeters (CM)"
      case "INCH":
        return "inches (INCH)"
      default:
        return unit
    }
  }

  // Update the handleAddSpecification function to include subSpecs
  const handleAddSpecification = async () => {
    try {
      console.log("Adding new specification with data:", newSpecification)
      console.log("Linked subspecs:", newSpecification.subSpecifications)
      console.log("New subspec names:", newSpecification.newSubSpecifications)

      // Check if the name is empty
      if (!newSpecification.name.trim()) {
        toast.error("Specification name cannot be empty")
        return
      }

      // We don't send subSpecifications directly in the API call
      // The backend will handle creating child specifications separately
      const specData = {
        name: newSpecification.name,
        type: newSpecification.type,
        isRequired: newSpecification.isRequired,
        isActive: newSpecification.isActive,
        suggestions: newSpecification.suggestions,
        allowCustom: newSpecification.allowCustom,
        priority: newSpecification.priority || 0,
        // Update to use allowedUnits for multiple unit selection
        allowedUnits: newSpecification.hasDimension ? newSpecification.selectedUnits || [] : [],
        hasDimension: newSpecification.hasDimension,
        hasSubSpecification: false, // We no longer set this in the New dialog
        parentId: null, // New specs created here are not subspecs
        specificationGroupId: newSpecification.groupId || null,
      }

      console.log("SPEC ID:", newSpecification.groupId)
      console.log("Sending specification data:", specData)

      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(specData),
      })

      const responseData = await response.json()
      console.log("API RESPONSE:", responseData)

      if (!response.ok) {
        // Check if it's a unique constraint error
        if (responseData.code === "P2002" || responseData.message?.includes("Unique constraint failed")) {
          throw new Error(
            `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
          )
        }
        throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
      }

      toast.success("New specification added successfully.")

      // Reset form with default unit from available units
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
        hasSubSpecification: false, // Always false for new specs now
        newSubSpecifications: [],
        subSpecifications: [],
        parentId: null,
        selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
        linkedSubSpecs: [],
        groupId: "",
      })

      onAdd() // Refresh the list
    } catch (error) {
      console.error("Error adding specification:", error)
      toast.error(`Failed to add new specification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  return (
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

      {newSpecification.type === "DROPDOWN" && (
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

      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="group" className="text-right">
          Specification service
        </Label>
        <Select
          value={newSpecification.groupId || ""}
          onValueChange={(value) => setNewSpecification({ ...newSpecification, groupId: value })}
        >
          <SelectTrigger className="col-span-3">
            <SelectValue placeholder="Select a service" />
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
          onChange={(e) => setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })}
          className="col-span-3"
          min="0"
        />
      </div>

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
            <div className="border rounded-md p-3">
              <div className="space-y-2">
                {availableUnits.map((unit) => (
                  <div key={unit} className="flex items-center space-x-2">
                    <Checkbox
                      id={`unit-${unit}`}
                      checked={(newSpecification.selectedUnits || []).includes(unit)}
                      onCheckedChange={() => toggleUnitSelectionNew(unit)}
                    />
                    <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              Selected units: {(newSpecification.selectedUnits || []).join(", ") || "None"}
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
          onCheckedChange={(checked) => setNewSpecification({ ...newSpecification, isRequired: checked as boolean })}
        />
      </div>

      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="isActive" className="text-right">
          Active
        </Label>
        <Checkbox
          id="isActive"
          checked={newSpecification.isActive}
          onCheckedChange={(checked) => setNewSpecification({ ...newSpecification, isActive: checked as boolean })}
        />
      </div>

      <div className="flex justify-end mt-4">
        <Button onClick={handleAddSpecification}>Save</Button>
      </div>
    </div>
  )
}

// Subspecification Tab Content
function SubSpecificationTab({
  specGroups,
  availableUnits,
  hasSpecifications,
  onAdd,
  onOpenNewTab,
}: {
  specGroups: SpecificationGroup[]
  availableUnits: string[]
  hasSpecifications: boolean
  onAdd: () => void
  onOpenNewTab: () => void
}) {
  const [subSpecParent, setSubSpecParent] = useState<Specification | null>(null)
  const [searchParentTerm, setSearchParentTerm] = useState("")
  const [searchParentResults, setSearchParentResults] = useState<Specification[]>([])
  const [isSearchingParents, setIsSearchingParents] = useState(false)

  const [newSpecification, setNewSpecification] = useState({
    name: "",
    type: "TEXT" as "TEXT" | "CHECKBOX" | "DROPDOWN",
    isRequired: false,
    isActive: true,
    suggestions: [] as string[],
    allowCustom: true,
    unit: null as string[] | null,
    priority: 0,
    hasDimension: false,
    hasSubSpecification: false,
    newSubSpecifications: [] as string[],
    subSpecifications: [] as string[],
    parentId: null as string | null,
    selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : ([] as string[]),
    groupId: "",
  })

  // Format specification type display
  const formatSpecificationType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  // Search for potential parent specifications
  const searchForParentSpecs = async (term: string) => {
    if (!term.trim()) {
      setSearchParentResults([])
      return
    }

    setIsSearchingParents(true)
    try {
      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(term)}`)
      if (!response.ok) throw new Error("Failed to search specifications")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []

      // Filter out specifications that are already subspecs of something else
      const filteredResults = results.filter((spec: Specification) => !spec.parentId)

      setSearchParentResults(filteredResults)
    } catch (error) {
      console.error("Error searching for parent specifications:", error)
      toast.error("Failed to search for specifications")
    } finally {
      setIsSearchingParents(false)
    }
  }

  // Select a parent specification
  const selectParentSpec = (spec: Specification) => {
    setSubSpecParent(spec)
    setSearchParentTerm("")
    setSearchParentResults([])

    // Initialize a new subspecification with the parent ID
    setNewSpecification({
      ...newSpecification,
      name: "",
      type: "TEXT",
      isRequired: false,
      isActive: true,
      suggestions: [],
      allowCustom: true,
      unit: null,
      priority: 0,
      hasDimension: false,
      hasSubSpecification: false,
      newSubSpecifications: [],
      subSpecifications: [],
      parentId: spec.id,
      selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
      groupId: spec.specificationGroupId || "",
    })
  }

  // Get unit display name (for showing in UI)
  const getUnitDisplayName = (unit: string) => {
    switch (unit) {
      case "MM":
        return "millimeters (MM)"
      case "CM":
        return "centimeters (CM)"
      case "INCH":
        return "inches (INCH)"
      default:
        return unit
    }
  }

  // Toggle unit selection
  const toggleUnitSelectionNew = (unit: string) => {
    setNewSpecification((prev) => {
      const currentUnits = prev.selectedUnits || []
      let updatedUnits: string[]

      if (currentUnits.includes(unit)) {
        updatedUnits = currentUnits.filter((u) => u !== unit)
      } else {
        updatedUnits = [...currentUnits, unit]
      }

      // Ensure at least one unit is selected
      if (updatedUnits.length === 0 && availableUnits.length > 0) {
        updatedUnits = [availableUnits[0]]
      }

      return {
        ...prev,
        selectedUnits: updatedUnits,
        unit: updatedUnits,
      }
    })
  }

  // Handle adding a subspecification
  const handleAddSubSpecification = async () => {
    try {
      if (!subSpecParent) {
        toast.error("Please select a parent specification")
        return
      }

      // Check if the name is empty
      if (!newSpecification.name.trim()) {
        toast.error("Specification name cannot be empty")
        return
      }

      const subSpecData = {
        name: newSpecification.name,
        type: newSpecification.type,
        isRequired: newSpecification.isRequired,
        isActive: newSpecification.isActive,
        suggestions: newSpecification.suggestions,
        allowCustom: newSpecification.allowCustom,
        priority: newSpecification.priority || 0,
        unit: newSpecification.hasDimension ? newSpecification.unit : null,
        hasSubSpecification: false, // Subspecs cannot have their own subspecs
        parentId: subSpecParent.id,
        specificationGroupId: subSpecParent.specificationGroupId || null,
      }

      console.log("Sending subspecification data:", subSpecData)

      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(subSpecData),
      })

      const responseData = await response.json()
      console.log("API RESPONSE:", responseData)

      if (!response.ok) {
        if (responseData.code === "P2002" || responseData.message?.includes("Unique constraint failed")) {
          throw new Error(
            `A specification with the name "${newSpecification.name}" already exists. Please use a different name.`,
          )
        }
        throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
      }

      toast.success("New subspecification added successfully.")
      setSubSpecParent(null)

      // Reset form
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
        hasSubSpecification: false,
        newSubSpecifications: [],
        subSpecifications: [],
        parentId: null,
        selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
        groupId: "",
      })

      onAdd() // Refresh the list
    } catch (error) {
      console.error("Error adding subspecification:", error)
      toast.error(`Failed to add new subspecification: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  if (!hasSpecifications) {
    return (
      <div className="space-y-4 text-center py-4">
        <div className="text-sm text-muted-foreground py-4">No specifications are available to use as parents.</div>
        <Button onClick={onOpenNewTab} className="w-full">
          Create Specification
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4 py-4">
      {!subSpecParent ? (
        <>
          <div className="space-y-2">
            <Label htmlFor="search-parent">Search for Parent Specification</Label>
            <div className="flex space-x-2">
              <Input
                id="search-parent"
                value={searchParentTerm}
                onChange={(e) => {
                  setSearchParentTerm(e.target.value)
                  if (e.target.value.trim().length > 0) {
                    searchForParentSpecs(e.target.value)
                  } else {
                    setSearchParentResults([])
                  }
                }}
                placeholder="Search for a parent specification"
              />
            </div>
          </div>

          {isSearchingParents && <div className="text-sm text-muted-foreground">Searching...</div>}

          {searchParentTerm.trim().length > 0 && !isSearchingParents && (
            <>
              {searchParentResults.length > 0 ? (
                <div className="border rounded-md p-2 max-h-[300px] overflow-y-auto">
                  {searchParentResults.map((spec) => (
                    <div key={spec.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                      <div>
                        <div className="font-medium">{spec.name}</div>
                        <div className="text-sm text-muted-foreground">
                          Type: {formatSpecificationType(spec.type)} | Service: {spec.specificationGroupName || "None"}
                        </div>
                      </div>
                      <Button onClick={() => selectParentSpec(spec)} size="sm" variant="outline">
                        Select
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">
                    No specifications found matching {searchParentTerm}.
                  </div>
                  <div className="flex space-x-2 mt-2">
                    <Button onClick={() => setSearchParentTerm("")} variant="outline" className="flex-1">
                      Clear Search
                    </Button>
                    <Button onClick={onOpenNewTab} variant="outline" className="flex-1">
                      Create New
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      ) : (
        <div className="space-y-4">
          <div className="bg-muted p-3 rounded-md mb-4">
            <div className="font-medium">Parent: {subSpecParent.name}</div>
            <div className="text-sm text-muted-foreground">
              Type: {formatSpecificationType(subSpecParent.type)} | Service:{" "}
              {subSpecParent.specificationGroupName || "None"}
            </div>
            <Button variant="outline" size="sm" className="mt-2" onClick={() => setSubSpecParent(null)}>
              Change Parent
            </Button>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="subspec-name" className="text-right">
              Name
            </Label>
            <Input
              id="subspec-name"
              value={newSpecification.name}
              onChange={(e) => setNewSpecification({ ...newSpecification, name: e.target.value })}
              className="col-span-3"
            />
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="subspec-type" className="text-right">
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

          {newSpecification.type === "DROPDOWN" && (
            <>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="subspec-suggestions" className="text-right">
                  Suggestions
                </Label>
                <Input
                  id="subspec-suggestions"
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
                <Label htmlFor="subspec-allow-custom" className="text-right">
                  Allow Custom Input
                </Label>
                <div className="col-span-3 flex items-center gap-2">
                  <Checkbox
                    id="subspec-allow-custom"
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

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="subspec-priority" className="text-right">
              Priority
            </Label>
            <Input
              id="subspec-priority"
              type="number"
              value={newSpecification.priority || 0}
              onChange={(e) =>
                setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
              }
              className="col-span-3"
              min="0"
            />
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="subspec-has-dimension" className="text-right">
              Has Dimension
            </Label>
            <Checkbox
              id="subspec-has-dimension"
              checked={newSpecification.hasDimension || false}
              onCheckedChange={(checked) =>
                setNewSpecification({
                  ...newSpecification,
                  hasDimension: checked as boolean,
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
                  value={newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"}
                  onValueChange={(value) => {
                    if (value !== "multiple") {
                      setNewSpecification((prev) => ({
                        ...prev,
                        selectedUnits: [value],
                        unit: [value],
                      }))
                    }
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select units">
                      {newSpecification.selectedUnits?.length === 0
                        ? "Select units"
                        : newSpecification.selectedUnits?.length === 1
                          ? `${newSpecification.selectedUnits[0]} (${getUnitDisplayName(newSpecification.selectedUnits[0])})`
                          : `${newSpecification.selectedUnits?.length} units selected`}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <div className="p-2 space-y-2">
                      {availableUnits.map((unit) => (
                        <div key={unit} className="flex items-center space-x-2">
                          <Checkbox
                            id={`subspec-unit-${unit}`}
                            checked={(newSpecification.selectedUnits || []).includes(unit)}
                            onCheckedChange={() => toggleUnitSelectionNew(unit)}
                          />
                          <Label htmlFor={`subspec-unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
                        </div>
                      ))}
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
            <Label htmlFor="subspec-isRequired" className="text-right">
              Required
            </Label>
            <Checkbox
              id="subspec-isRequired"
              checked={newSpecification.isRequired}
              onCheckedChange={(checked) =>
                setNewSpecification({ ...newSpecification, isRequired: checked as boolean })
              }
            />
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="subspec-isActive" className="text-right">
              Active
            </Label>
            <Checkbox
              id="subspec-isActive"
              checked={newSpecification.isActive}
              onCheckedChange={(checked) => setNewSpecification({ ...newSpecification, isActive: checked as boolean })}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => setSubSpecParent(null)}>
              Cancel
            </Button>
            <Button onClick={handleAddSubSpecification}>Save Subspecification</Button>
          </div>
        </div>
      )}
    </div>
  )
}

