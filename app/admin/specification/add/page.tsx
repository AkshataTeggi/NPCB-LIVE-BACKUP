"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/app/hooks/use-toast"
import { Trash2, Plus, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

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

const API_BASE_URL = "https://server.networkpcb.com"

export default function AddSpecificationPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [specGroups, setSpecGroups] = useState<SpecificationGroup[]>([])
  const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])
  const [specType, setSpecType] = useState<"regular" | "subspecification">("regular")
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
    selectedUnits: [] as string[],
    groupId: "",
    parentId: null as string | null,
  })

  // Subspecification parent state
  const [subSpecParent, setSubSpecParent] = useState<Specification | null>(null)
  const [searchParentTerm, setSearchParentTerm] = useState("")
  const [searchParentResults, setSearchParentResults] = useState<Specification[]>([])
  const [isSearchingParents, setIsSearchingParents] = useState(false)
  const [parentSelectionStep, setParentSelectionStep] = useState(true)

  const [newSuggestion, setNewSuggestion] = useState("")
  const [isCheckingName, setIsCheckingName] = useState(false)
  const [nameError, setNameError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Add a new state for specification options
  const [specOptions, setSpecOptions] = useState<
    Array<{
      name: string
      type: "TEXT" | "CHECKBOX" | "DROPDOWN"
      required: boolean
      parentId?: string
      parentName?: string
      isActive: boolean
    }>
  >([])
  const [newSubSpecName, setNewSubSpecName] = useState("")
  const [newSubSpecType, setNewSubSpecType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
  const [newSubSpecRequired, setNewSubSpecRequired] = useState(false)
  const [newSubSpecParentId, setNewSubSpecParentId] = useState<string | null>(null)
  const [newSubSpecParentName, setNewSubSpecParentName] = useState<string>("")

  // Add state for the new active field
  const [newSubSpecActive, setNewSubSpecActive] = useState(true)

  // Add state to control visibility of subspecification form
  const [showSubSpecForm, setShowSubSpecForm] = useState(false)

  // Fetch available units and specification groups on component mount
  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/units`)
        if (!response.ok) throw new Error("Failed to fetch units")

        const data = await response.json()
        const units = data.data || []
        setAvailableUnits(units.length > 0 ? units : ["MM", "CM", "INCH"])

        // Initialize selectedUnits with the first available unit
        setNewSpecification((prev) => ({
          ...prev,
          selectedUnits: units.length > 0 ? [units[0]] : ["MM"],
        }))
      } catch (error) {
        console.error("Error fetching units:", error)
      }
    }

    const fetchSpecGroups = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/groups`)
        if (!response.ok) throw new Error("Failed to fetch specification groups")

        const data = await response.json()
        setSpecGroups(data.data || [])
      } catch (error) {
        console.error("Error fetching specification groups:", error)
      }
    }

    fetchUnits()
    fetchSpecGroups()
  }, [])

  // Add a function to check if a subspecification name already exists
  const checkSubSpecNameExists = async (name: string): Promise<boolean> => {
    try {
      if (!name.trim()) {
        return true
      }

      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
      if (!response.ok) throw new Error("Failed to check specification name")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []

      // Check for exact name match (case insensitive)
      const nameExists = results.some((spec: any) => spec.name.toLowerCase() === name.toLowerCase())
      return nameExists
    } catch (error) {
      console.error("Error checking subspecification name:", error)
      // If there's an error checking, assume it might exist to be safe
      return true
    }
  }

  // Update the handleAddSubSpecField function to check for name uniqueness
  const handleAddSubSpecField = async () => {
    // Validate that name is not empty
    if (!newSubSpecName.trim()) {
      toast({
        title: "Error",
        description: "Subspecification name cannot be empty",
        variant: "destructive",
      })
      return
    }

    // Check if a subspecification with this name already exists
    const nameExists = await checkSubSpecNameExists(newSubSpecName)
    if (nameExists) {
      toast({
        title: "Error",
        description: `A specification with the name "${newSubSpecName}" already exists. Please use a different name.`,
        variant: "destructive",
      })
      return
    }

    // Add the new subspecification
    setSpecOptions([
      ...specOptions,
      {
        name: newSubSpecName,
        type: newSubSpecType,
        required: newSubSpecRequired,
        parentId: newSubSpecParentId || undefined,
        parentName: newSubSpecParentName || undefined,
        isActive: newSubSpecActive,
      },
    ])

    // Reset form
    setNewSubSpecName("")
    setNewSubSpecType("TEXT")
    setNewSubSpecRequired(false)
    setNewSubSpecParentId(null)
    setNewSubSpecParentName("")
    setNewSubSpecActive(true)

    // Hide the form after adding
    setShowSubSpecForm(false)
  }

  // Function to remove an option
  const handleRemoveSubSpecField = (index: number) => {
    setSpecOptions(specOptions.filter((_, i) => i !== index))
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

  // Handle adding a suggestion
  const handleAddSuggestion = () => {
    if (newSuggestion.trim() !== "") {
      setNewSpecification((prev) => ({
        ...prev,
        suggestions: [...new Set([...prev.suggestions, newSuggestion.trim()])],
      }))
      setNewSuggestion("")
    }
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

  // Format specification type display
  const formatSpecificationType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  // Check if a specification name already exists
  const checkNameExists = async (name: string): Promise<boolean> => {
    try {
      setIsCheckingName(true)
      setNameError(null)

      if (!name.trim()) {
        setNameError("Specification name cannot be empty")
        return true
      }

      const response = await fetch(`${API_BASE_URL}/specifications/search?query=${encodeURIComponent(name)}`)
      if (!response.ok) throw new Error("Failed to check specification name")

      const data = await response.json()
      const results = Array.isArray(data) ? data : data.data || []

      // Check for exact name match (case insensitive)
      const nameExists = results.some((spec: any) => spec.name.toLowerCase() === name.toLowerCase())

      if (nameExists) {
        setNameError(`A specification with the name "${name}" already exists.`)
        return true
      }

      return false
    } catch (error) {
      console.error("Error checking specification name:", error)
      // If there's an error checking, assume it might exist to be safe
      return true
    } finally {
      setIsCheckingName(false)
    }
  }

  // Update the handleAddSpecification function to handle subspecification errors better
  const handleAddSpecification = async () => {
    try {
      setIsSubmitting(true)

      // Check if the name is empty
      if (!newSpecification.name.trim()) {
        toast({
          title: "Error",
          description: "Specification name cannot be empty",
          variant: "destructive",
        })
        return
      }

      // For subspecifications, ensure a parent is selected
      if (specType === "subspecification" && !subSpecParent) {
        toast({
          title: "Error",
          description: "Please select a parent specification",
          variant: "destructive",
        })
        return
      }

      // Check if a specification with this name already exists
      const nameExists = await checkNameExists(newSpecification.name)
      if (nameExists) {
        toast({
          title: "Error",
          description: `A specification with the name "${newSpecification.name}" already exists.`,
          variant: "destructive",
        })
        return
      }

      // Check if any subspecification names already exist
      for (const option of specOptions) {
        const subSpecNameExists = await checkSubSpecNameExists(option.name)
        if (subSpecNameExists) {
          toast({
            title: "Error",
            description: `A specification with the name "${option.name}" already exists. Please change the subspecification name.`,
            variant: "destructive",
          })
          return
        }
      }

      // Prepare the specification data
      const specData = {
        name: newSpecification.name,
        type: newSpecification.type,
        isRequired: newSpecification.isRequired,
        isActive: newSpecification.isActive,
        suggestions: newSpecification.suggestions,
        allowCustom: newSpecification.allowCustom,
        priority: newSpecification.priority || 0,
        allowedUnits: newSpecification.hasDimension ? newSpecification.selectedUnits || [] : [],
        hasDimension: newSpecification.hasDimension,
        hasSubSpecification: specOptions.length > 0,
        // Convert options to subSpecifications format
        subSpecifications: specOptions.map((option) => ({
          name: option.name,
          type: option.type,
          isRequired: option.required,
          isActive: option.isActive,
          suggestions: [],
          allowCustom: true,
          priority: 0,
          hasDimension: false,
        })),
      }

      // Add parent ID if it's a subspecification
      if (specType === "subspecification" && subSpecParent) {
        specData.parentId = subSpecParent.id
      }

      // Add service ID if it exists
      if (newSpecification.groupId) {
        specData.serviceId = newSpecification.groupId
      }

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
        if (
          responseData.code === "P2002" ||
          responseData.message?.includes("Unique constraint failed") ||
          responseData.meta?.target?.includes("name")
        ) {
          // Try to extract the specific name that caused the error
          const errorMessage = responseData.message || ""
          const nameMatch = errorMessage.match(/name: "(.*?)"/)
          const duplicateName = nameMatch ? nameMatch[1] : "A specification"

          throw new Error(
            `${duplicateName} with this name already exists. Please use different names for all specifications and subspecifications.`,
          )
        }
        throw new Error(responseData.message || `HTTP error! Status: ${response.status}`)
      }

      toast({
        title: "Success",
        description:
          specType === "regular" ? "New specification added successfully." : "New subspecification added successfully.",
      })

      // Redirect back to the specifications list page
      router.push("/admin/specification")
    } catch (error) {
      console.error("Error adding specification:", error)
      toast({
        title: "Error",
        description: `Failed to add new specification: ${error instanceof Error ? error.message : "Unknown error"}`,
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Add New Specification</h1>
        <Button variant="ghost" onClick={() => router.push("/admin/specification")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
      </div>

      <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
        {/* Specification Details */}
        <div className="space-y-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input
              id="name"
              value={newSpecification.name}
              onChange={(e) => {
                setNewSpecification({ ...newSpecification, name: e.target.value })
                if (nameError) setNameError(null)
              }}
              onBlur={() => checkNameExists(newSpecification.name)}
              className={`col-span-3 ${nameError ? "border-red-500" : ""}`}
            />
            {nameError && <div className="col-span-3 col-start-2 text-red-500 text-sm">{nameError}</div>}
            {isCheckingName && (
              <div className="col-span-3 col-start-2 text-gray-500 text-sm">Checking name availability...</div>
            )}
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
                <div className="col-span-3 flex space-x-2">
                  <Input
                    id="suggestions"
                    value={newSuggestion}
                    onChange={(e) => setNewSuggestion(e.target.value)}
                    placeholder="Enter a suggestion"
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

              {newSpecification.suggestions.length > 0 && (
                <div className="grid grid-cols-4 items-start gap-4">
                  <div className="text-right">
                    <Label>Current Suggestions</Label>
                  </div>
                  <div className="col-span-3 border rounded-md overflow-y-auto">
                    {newSpecification.suggestions.length === 1 ? (
                      <div className="flex justify-between items-center px-3 h-10">
                        <span className="truncate flex-grow">{newSpecification.suggestions[0]}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setNewSpecification({
                              ...newSpecification,
                              suggestions: [],
                            })
                          }}
                          className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </div>
                    ) : (
                      <div className="max-h-[150px] py-1 px-2">
                        {newSpecification.suggestions.map((suggestion, index) => (
                          <div
                            key={index}
                            className="flex justify-between items-center py-1 px-3 border-b last:border-b-0 hover:bg-gray-50"
                          >
                            <span className="truncate flex-grow">{suggestion}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setNewSpecification({
                                  ...newSpecification,
                                  suggestions: newSpecification.suggestions.filter((_, i) => i !== index),
                                })
                              }}
                              className="h-8 w-8 p-0 text-gray-500 hover:text-red-600 hover:bg-gray-100"
                            >
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Delete</span>
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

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
              onChange={(e) =>
                setNewSpecification({ ...newSpecification, priority: Number.parseInt(e.target.value) || 0 })
              }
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
                          onCheckedChange={() => toggleUnitSelection(unit)}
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
              onCheckedChange={(checked) => setNewSpecification({ ...newSpecification, isActive: checked as boolean })}
            />
          </div>
        </div>

        {/* Sub Specifications Section */}
        <div className="space-y-4 border-t pt-4">
          <div className="flex items-center justify-between">
            <Label className="text-lg font-medium">Sub Specifications</Label>

            {/* Button to show/hide subspecification form */}
            <Button
              onClick={() => setShowSubSpecForm(!showSubSpecForm)}
              type="button"
              size="sm"
              variant={showSubSpecForm ? "secondary" : "default"}
              className="flex items-center gap-1"
            >
              <Plus className="h-4 w-4" />
              {showSubSpecForm ? "Cancel" : "Add Sub Specification"}
            </Button>
          </div>


          {/* Conditionally render the subspecification form */}
          {showSubSpecForm && (
            <div className="border rounded-md p-4 space-y-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="subspec-name" className="text-right">
                  Name
                </Label>
                <Input
                  id="subspec-name"
                  value={newSubSpecName}
                  onChange={(e) => setNewSubSpecName(e.target.value)}
                  placeholder="e.g., Tolerance"
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="subspec-type" className="text-right">
                  Type
                </Label>
                <Select
                  value={newSubSpecType}
                  onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setNewSubSpecType(value)}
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
                <Label htmlFor="subspec-required" className="text-right">
                  Required
                </Label>
                <div className="col-span-3">
                  <Checkbox
                    id="subspec-required"
                    checked={newSubSpecRequired}
                    onCheckedChange={(checked) => setNewSubSpecRequired(checked as boolean)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="subspec-active" className="text-right">
                  Active
                </Label>
                <div className="col-span-3">
                  <Checkbox
                    id="subspec-active"
                    checked={newSubSpecActive}
                    onCheckedChange={(checked) => setNewSubSpecActive(checked as boolean)}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleAddSubSpecField} type="button">
                  Add
                </Button>
              </div>
            </div>
          )}

          {specOptions.length > 0 && (
            <div className="mt-4">
              <Label className="block mb-2">Current Sub Specifications</Label>
              <div className="border rounded-md overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-2">Name</th>
                      <th className="text-left p-2">Type</th>
                      <th className="text-left p-2">Required</th>
                      <th className="text-left p-2">Active</th>
                      <th className="text-right p-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {specOptions.map((subSpec, index) => (
                      <tr key={index}>
                        <td className="p-2">{subSpec.name}</td>
                        <td className="p-2">{formatSpecificationType(subSpec.type)}</td>
                        <td className="p-2">{subSpec.required ? "Yes" : "No"}</td>
                        <td className="p-2">{subSpec.isActive ? "Yes" : "No"}</td>
                        <td className="p-2 text-right">
                          <Button
                            onClick={() => handleRemoveSubSpecField(index)}
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Delete</span>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end space-x-2 pt-4">
          <Button variant="outline" onClick={() => router.push("/admin/specification")}>
            Cancel
          </Button>
          <Button
            onClick={handleAddSpecification}
            disabled={isCheckingName || !!nameError || isSubmitting || !newSpecification.name.trim()}
          >
            {isSubmitting ? "Saving..." : "Save Specification"}
          </Button>
        </div>
      </div>
    </div>
  )
}
