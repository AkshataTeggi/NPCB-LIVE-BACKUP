"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

interface NewSpecification {
  name: string
  type: "TEXT" | "CHECKBOX" | "DROPDOWN"
  isRequired: boolean
  isActive: boolean
  suggestions: string[]
  allowCustom: boolean
  unit?: string[] | null
  priority?: number
  hasDimension?: boolean
  selectedUnits?: string[]
  groupId?: string
}

interface CreateSpecificationFormProps {
  availableUnits: string[]
  specGroups: { id: string; name: string }[]
  onSuccess: () => void
  getUnitDisplayName: (unit: string) => string
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function CreateSpecificationForm({
  availableUnits,
  specGroups,
  onSuccess,
  getUnitDisplayName,
}: CreateSpecificationFormProps) {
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
    selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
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
        selectedUnits: availableUnits.length > 0 ? [availableUnits[0]] : [],
        groupId: "",
      })

      onSuccess()
    } catch (error) {
      console.log("Error adding specification:", error)
      toast.error("Failed to add new specification. Please try again.")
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
              value={newSpecification.selectedUnits?.length === 1 ? newSpecification.selectedUnits[0] : "multiple"}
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
                      ? `${newSpecification.selectedUnits[0]} (${getUnitDisplayName(newSpecification.selectedUnits[0])})`
                      : `${newSpecification.selectedUnits?.length} units selected`}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <div className="p-2 space-y-2">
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
      <Button onClick={handleAddSpecification}>Save</Button>
    </div>
  )
}

