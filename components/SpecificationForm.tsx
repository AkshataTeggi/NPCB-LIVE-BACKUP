


"use client"

import { useState, useEffect } from "react"
import { Loader2, Trash2, PlusCircle, Edit, Check, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { toast } from "./ui/toast"

// Define types for specifications
interface Specification {
  id: string
  value: string
  rfqId: string
  specificationId: string
  createdAt?: string
  updatedAt?: string
  specification?: {
    id: string
    name: string
    type?: string
  }
}

// Define a type for all available specifications
interface AvailableSpecification {
  id: string
  name: string
  type?: "TEXT" | "SELECT" | "BOOLEAN"
  suggestions?: string[]
  isActive?: boolean
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
}

interface SpecificationsSectionProps {
  specifications: Specification[]
  isEditing: boolean
  isSaving: boolean
  isLoadingSpecs: boolean
  allSpecifications: AvailableSpecification[]
  onSpecificationChange: (index: number, value: string) => void
  onCheckboxChange: (index: number, checked: boolean) => void
  onSelectChange: (index: number, value: string) => void
  onDeleteSpecification: (specId: string) => void
  rfqId?: string
  onShowSaveButton?: () => void
  onAddSpecification?: (spec: Specification) => void
}

export function SpecificationsSection({
  specifications,
  isEditing,
  isSaving,
  isLoadingSpecs,
  allSpecifications,
  onSpecificationChange,
  onCheckboxChange,
  onSelectChange,
  onDeleteSpecification,
  rfqId,
  onShowSaveButton,
  onAddSpecification,
}: SpecificationsSectionProps) {
  const [isAddingSpec, setIsAddingSpec] = useState(false)
  const [availableSpecsToAdd, setAvailableSpecsToAdd] = useState<AvailableSpecification[]>([])
  const [isEditingSpecs, setIsEditingSpecs] = useState(false)
  const [expandedCategories, setExpandedCategories] = useState<string[]>([])
  // State to track input values for new specifications
  const [newSpecValues, setNewSpecValues] = useState<Record<string, string>>({})
  const [showAddSpecsAccordion, setShowAddSpecsAccordion] = useState(false)

  // Update the state to include selection and new specification creation
  const [selectedSpecToAdd, setSelectedSpecToAdd] = useState<string>("")
  // Remove the isCreatingNewSpec state and related UI
  const [isCreatingNewSpec, setIsCreatingNewSpec] = useState(false)
  // Remove the newSpecification state
  const [newSpecification, setNewSpecification] = useState({
    name: "",
    type: "TEXT" as "TEXT" | "SELECT" | "BOOLEAN",
    suggestions: [] as string[],
  })

  // Update available specs that can be added (those not already in the RFQ)
  useEffect(() => {
    if (allSpecifications?.length > 0 && specifications?.length > 0) {
      // Get IDs of specs already in the RFQ
      const existingSpecIds = specifications.map((spec) => spec.specificationId)

      // Filter out specs that are already in the RFQ
      const availableToAdd = allSpecifications.filter((spec) => !existingSpecIds.includes(spec.id))

      setAvailableSpecsToAdd(availableToAdd)
    } else if (allSpecifications?.length > 0) {
      setAvailableSpecsToAdd(allSpecifications)
    } else {
      setAvailableSpecsToAdd([])
    }
  }, [allSpecifications, specifications])

  // Determine if a specification is a boolean type
  const isBooleanSpec = (spec: Specification) => {
    // Check the value first
    if (spec.value === "true" || spec.value === "false") {
      return true
    }

    // Then check the specification type if available
    const fullSpec = allSpecifications.find((s) => s.id === spec.specificationId)
    return fullSpec?.type === "BOOLEAN"
  }

  // Replace the createSpecificationType, updateSpecificationType, deleteSpecificationType, and handleDeleteSpec functions with:

  // Update the handleAddSpecification function to use the correct endpoint
  const handleAddSpecification = async (specId: string) => {
    if (!specId || !rfqId) return

    try {
      setIsAddingSpec(true)
      if (onShowSaveButton) onShowSaveButton()

      // Get the value for this specification from newSpecValues or use a default
      const specValue = newSpecValues[specId] || ""
      const specType = allSpecifications.find((s) => s.id === specId)?.type

      // Set appropriate default values based on type if no value is provided
      const valueToSend =
        specValue || (specType === "BOOLEAN" ? "false" : specType === "SELECT" ? "option1" : "Not specified")

      // Get the specification details
      const specToAdd = allSpecifications.find((s) => s.id === specId)

      // Create a new specification object locally (frontend only)
      const newSpec: Specification = {
        // Generate a temporary ID for frontend use
        id: `temp-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        specificationId: specId,
        rfqId: rfqId,
        value: valueToSend,
        specification: {
          id: specId,
          name: specToAdd?.name || "Specification",
          type: specToAdd?.type,
        },
      }

      // Add the new specification to the parent component's state
      if (onAddSpecification) {
        onAddSpecification(newSpec)
      }

      toast({
        title: "Success",
        description: "Specification added successfully",
      })

      // Reset the value for this specification
      setNewSpecValues((prev) => {
        const updated = { ...prev }
        delete updated[specId]
        return updated
      })

      // Close the add specs accordion
      setShowAddSpecsAccordion(false)

      // Reset selected spec
      setSelectedSpecToAdd("")
    } catch (error) {
      console.error("Error adding specification:", error)
      toast({
        title: "Error",
        description: "Failed to add specification",
        variant: "destructive",
      })
    } finally {
      setIsAddingSpec(false)
    }
  }

  // Update the handleDeleteRfqSpecification function to work entirely in the frontend
  const handleDeleteRfqSpecification = async (specId: string) => {
    try {
      // Call the parent component's delete handler
      onDeleteSpecification(specId)

      if (onShowSaveButton) onShowSaveButton()

      toast({
        title: "Success",
        description: "Specification removed successfully",
      })

      return true
    } catch (error) {
      console.error("Error deleting specification:", error)
      toast({
        title: "Error",
        description: "Failed to delete specification",
        variant: "destructive",
      })
      return false
    }
  }

  // Update the handleInputChange function for new specification values
  const handleNewSpecValueChange = (specId: string, value: string) => {
    setNewSpecValues((prev) => ({
      ...prev,
      [specId]: value,
    }))
  }

  const toggleEditingSpecs = () => {
    setIsEditingSpecs(!isEditingSpecs)
    if (!isEditingSpecs && onShowSaveButton) {
      onShowSaveButton()
    }

    // If turning on editing, expand the first category
    if (!isEditingSpecs && Object.keys(groupedSpecifications).length > 0) {
      setExpandedCategories([Object.keys(groupedSpecifications)[0]])
    }
  }

  // Group specifications by type for accordion
  const groupedSpecifications = allSpecifications.reduce(
    (acc, spec) => {
      const type = spec.type || "Other"
      if (!acc[type]) {
        acc[type] = []
      }
      acc[type].push(spec)
      return acc
    },
    {} as Record<string, AvailableSpecification[]>,
  )

  // Separate boolean specifications from other types for the accordion display
  const booleanSpecs = specifications.filter((spec) => isBooleanSpec(spec))
  const otherSpecs = specifications.filter((spec) => !isBooleanSpec(spec))

  // Add a function to create a new specification type
  const createNewSpecification = async () => {
    if (!newSpecification.name) {
      toast({
        title: "Error",
        description: "Specification name is required",
        variant: "destructive",
      })
      return
    }

    try {
      setIsAddingSpec(true)

      // Generate a temporary ID for the new specification type
      // This is just for frontend use - the backend will generate a proper ID
      const newSpecTypeId = `temp-type-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`

      // Create a new specification type object locally
      const newSpecType: AvailableSpecification = {
        id: newSpecTypeId,
        name: newSpecification.name,
        type: newSpecification.type,
        suggestions: newSpecification.type === "SELECT" ? newSpecification.suggestions : undefined,
        isActive: true,
        createdAt: new Date().toISOString(),
      }

      console.log("Created new specification type locally:", newSpecType)

      // Create a new specification object locally
      const newSpec: Specification = {
        // Generate a temporary ID for frontend use
        id: `temp-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        specificationId: newSpecTypeId,
        rfqId: rfqId || "",
        value:
          newSpecification.type === "BOOLEAN"
            ? "false"
            : newSpecification.type === "SELECT"
              ? newSpecification.suggestions && newSpecification.suggestions.length > 0
                ? newSpecification.suggestions[0]
                : "option1"
              : "Not specified",
        specification: {
          id: newSpecTypeId,
          name: newSpecification.name,
          type: newSpecification.type,
        },
      }

      // Add the new specification to the parent component's state
      if (onAddSpecification) {
        onAddSpecification(newSpec)
      }

      toast({
        title: "Success",
        description: "Specification created successfully",
      })

      setIsCreatingNewSpec(false)
      setNewSpecification({
        name: "",
        type: "TEXT",
        suggestions: [],
      })

      return newSpecType
    } catch (error) {
      console.error("Error creating specification type:", error)
      toast({
        title: "Error",
        description: `Failed to create specification: ${error instanceof Error ? error.message : "Unknown error"}`,
        variant: "destructive",
      })
      return null
    } finally {
      setIsAddingSpec(false)
    }
  }

  // Initialize default values for specifications that don't have values yet
  useEffect(() => {
    availableSpecsToAdd.forEach((spec) => {
      if (!newSpecValues[spec.id]) {
        const specType = spec.type || "TEXT"
        if (specType === "BOOLEAN") {
          handleNewSpecValueChange(spec.id, "false")
        } else if (specType === "SELECT") {
          handleNewSpecValueChange(spec.id, spec.suggestions?.length ? spec.suggestions[0] : "option1")
        }
      }
    })
  }, [availableSpecsToAdd])

  return (
    <div className="space-y-4">
      <Card>
        <div className="p-6 pb-0">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              <h3 className="text-lg font-medium">Specifications</h3>
            </div>
            <div className="flex items-center gap-2">
              {isLoadingSpecs && (
                <div className="flex items-center text-xs text-muted-foreground">
                  <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                  Loading specifications...
                </div>
              )}
              <Button variant="outline" size="sm" onClick={toggleEditingSpecs} className="flex items-center gap-1">
                {isEditingSpecs ? (
                  <>
                    <Check className="h-4 w-4" />
                    Done
                  </>
                ) : (
                  <>
                    <Edit className="h-4 w-4" />
                    Edit Specifications
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
        <CardContent>
          <div className="space-y-6">
            {booleanSpecs.length > 0 && (
              <div>
                <h4 className="text-sm font-medium mb-3">Boolean Specifications</h4>
                <div className="grid grid-cols-2 gap-4">
                  {booleanSpecs.map((spec) => {
                    const specIndex = specifications.findIndex((s) => s.id === spec.id)
                    const fullSpec = allSpecifications.find((s) => s.id === spec.specificationId)
                    const specName = spec.specification?.name || fullSpec?.name || "Specification"

                    return (
                      <div key={spec.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`spec-${spec.id}`}
                          checked={spec.value === "true"}
                          onCheckedChange={(checked) => {
                            onCheckboxChange(specIndex, !!checked)
                            if (onShowSaveButton) onShowSaveButton()
                          }}
                          disabled={!isEditingSpecs}
                        />
                        <label
                          htmlFor={`spec-${spec.id}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {specName}
                        </label>

                        {isEditingSpecs && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 ml-auto text-destructive hover:text-destructive/90"
                            onClick={() => {
                              handleDeleteRfqSpecification(spec.id)
                            }}
                            disabled={isSaving}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Separator if both types exist */}
            {booleanSpecs.length > 0 && otherSpecs.length > 0 && <Separator className="my-4" />}

            {/* Other specifications (text and select) */}
            {otherSpecs.length > 0 && (
              <div>
                <h4 className="text-sm font-medium mb-3">Text & Select Specifications</h4>
                <div className="grid grid-cols-2 gap-4">
                  {otherSpecs.map((spec) => {
                    const specIndex = specifications.findIndex((s) => s.id === spec.id)
                    const fullSpec = allSpecifications.find((s) => s.id === spec.specificationId)
                    const specName = spec.specification?.name || fullSpec?.name || "Specification"
                    const specType = fullSpec?.type || "TEXT"

                    return (
                      <div key={spec.id} className="space-y-2">
                        <Label htmlFor={`spec-${spec.id}`}>{specName}</Label>

                        {isEditingSpecs ? (
                          <div className="flex items-center gap-2">
                            {specType === "SELECT" ? (
                              <Select
                                value={spec.value}
                                onValueChange={(value) => {
                                  onSelectChange(specIndex, value)
                                  if (onShowSaveButton) onShowSaveButton()
                                }}
                              >
                                <SelectTrigger className="w-full">
                                  <SelectValue placeholder="Select an option" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="option1">Option 1</SelectItem>
                                  <SelectItem value="option2">Option 2</SelectItem>
                                  <SelectItem value="option3">Option 3</SelectItem>
                                </SelectContent>
                              </Select>
                            ) : specName.toLowerCase().includes("array size") ||
                              specName.toLowerCase().includes("arraysize") ? (
                              <Input
                                id={`spec-${spec.id}`}
                                type="number"
                                value={spec.value}
                                onChange={(e) => {
                                  onSpecificationChange(specIndex, e.target.value)
                                  if (onShowSaveButton) onShowSaveButton()
                                }}
                                min="1"
                              />
                            ) : (
                              <Input
                                id={`spec-${spec.id}`}
                                value={spec.value}
                                onChange={(e) => {
                                  onSpecificationChange(specIndex, e.target.value)
                                  if (onShowSaveButton) onShowSaveButton()
                                }}
                              />
                            )}

                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive/90 flex-shrink-0"
                              onClick={() => {
                                handleDeleteRfqSpecification(spec.id)
                              }}
                              disabled={isSaving}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <Input id={`spec-${spec.id}`} value={spec.value} disabled />
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* No specifications message */}
            {specifications.length === 0 && <p className="text-sm text-muted-foreground">No specifications provided</p>}
          </div>
        </CardContent>
      </Card>

      {/* Add new specifications section - only shown in edit mode */}
      {isEditingSpecs && (
        <Accordion
          type="single"
          collapsible
          className="w-full mt-4 border rounded-md"
          value={showAddSpecsAccordion ? "add-specs" : undefined}
          onValueChange={(value) => setShowAddSpecsAccordion(value === "add-specs")}
        >
          <AccordionItem value="add-specs" className="border-none">
            <AccordionTrigger className="px-4 py-2 hover:no-underline">
              <span className="flex items-center text-sm font-medium">
                <PlusCircle className="h-4 w-4 mr-2" />
                Add New Specifications
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              {/* Replace the isCreatingNewSpec UI section with: */}

              {isCreatingNewSpec ? (
                <div className="space-y-4 p-3 border rounded-md">
                  <h4 className="font-medium text-sm">Create New Specification</h4>

                  <div className="space-y-2">
                    <Label htmlFor="new-spec-name">Name</Label>
                    <Input
                      id="new-spec-name"
                      value={newSpecification.name}
                      onChange={(e) => setNewSpecification((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter specification name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="new-spec-type">Type</Label>
                    <Select
                      value={newSpecification.type}
                      onValueChange={(value: "TEXT" | "SELECT" | "BOOLEAN") =>
                        setNewSpecification((prev) => ({ ...prev, type: value }))
                      }
                    >
                      <SelectTrigger id="new-spec-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="TEXT">Text</SelectItem>
                        <SelectItem value="SELECT">Select</SelectItem>
                        <SelectItem value="BOOLEAN">Boolean</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {newSpecification.type === "SELECT" && (
                    <div className="space-y-2">
                      <Label htmlFor="new-spec-suggestions">Suggestions (comma separated)</Label>
                      <Input
                        id="new-spec-suggestions"
                        placeholder="option1, option2, option3"
                        onChange={(e) => {
                          const suggestions = e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean)
                          setNewSpecification((prev) => ({ ...prev, suggestions }))
                        }}
                      />
                    </div>
                  )}

                  <div className="flex justify-end gap-2 mt-4">
                    <Button variant="outline" size="sm" onClick={() => setIsCreatingNewSpec(false)}>
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={createNewSpecification}
                      disabled={isAddingSpec || !newSpecification.name}
                    >
                      {isAddingSpec ? (
                        <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
                      ) : (
                        <PlusCircle className="h-3.5 w-3.5 mr-1" />
                      )}
                      Create
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex-1">
                      <Select value={selectedSpecToAdd} onValueChange={setSelectedSpecToAdd}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a specification to add" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableSpecsToAdd.map((spec) => (
                            <SelectItem key={spec.id} value={spec.id}>
                              {spec.name} ({spec.type || "TEXT"})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 ml-4">
                      {/* <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsCreatingNewSpec(true)}
                        className="whitespace-nowrap"
                      >
                        <PlusCircle className="h-3.5 w-3.5 mr-1" />
                        New Spec
                      </Button> */}
                      <Button
                        size="sm"
                        onClick={() => handleAddSpecification(selectedSpecToAdd)}
                        disabled={isAddingSpec || !selectedSpecToAdd}
                        className="whitespace-nowrap"
                      >
                        {isAddingSpec ? (
                          <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
                        ) : (
                          <PlusCircle className="h-3.5 w-3.5 mr-1" />
                        )}
                        Add
                      </Button>
                    </div>
                  </div>

                  {/* Replace the grid layout section that shows all available specifications with a simpler layout */}
                  <div className="space-y-4">
                    <div className="mt-2">
                      <p className="text-sm font-medium mb-2">Available Specifications:</p>
                      <ScrollArea className="h-[250px]">
                        <div className="grid grid-cols-2 gap-3">
                          {availableSpecsToAdd.map((spec) => {
                            // Check if this spec is already added
                            const isAlreadyAdded = specifications.some((s) => s.specificationId === spec.id)
                            const specType = spec.type || "TEXT"

                            return (
                              <div
                                key={spec.id}
                                className={`p-3 rounded-md border ${
                                  selectedSpecToAdd === spec.id
                                    ? "bg-primary/5 border-primary/30"
                                    : isAlreadyAdded
                                      ? "opacity-50 bg-muted"
                                      : "hover:bg-muted/30"
                                }`}
                              >
                                <div className="flex flex-col space-y-2">
                                  <div
                                    className="flex items-center justify-between cursor-pointer"
                                    onClick={() => {
                                      if (!isAlreadyAdded) {
                                        setSelectedSpecToAdd(spec.id)
                                      }
                                    }}
                                  >
                                    <span className="text-sm font-medium">{spec.name}</span>

                                    {isAlreadyAdded && (
                                      <Badge variant="outline" className="ml-2">
                                        Added
                                      </Badge>
                                    )}
                                  </div>

                                  {/* Always show input fields based on specification type */}
                                  {!isAlreadyAdded && (
                                    <div className="flex items-center justify-between">
                                      {specType === "BOOLEAN" ? (
                                        <div className="flex items-center space-x-2">
                                          <Checkbox
                                            id={`list-spec-${spec.id}`}
                                            checked={newSpecValues[spec.id] === "true"}
                                            onCheckedChange={(checked) => {
                                              handleNewSpecValueChange(spec.id, checked ? "true" : "false")
                                            }}
                                            disabled={isAddingSpec}
                                          />
                                          <label htmlFor={`list-spec-${spec.id}`} className="text-sm">
                                            Enable
                                          </label>
                                        </div>
                                      ) : specType === "SELECT" ? (
                                        <Select
                                          value={newSpecValues[spec.id] || ""}
                                          onValueChange={(value) => handleNewSpecValueChange(spec.id, value)}
                                          disabled={isAddingSpec}
                                        >
                                          <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select an option" />
                                          </SelectTrigger>
                                          <SelectContent>
                                            {spec.suggestions?.length ? (
                                              spec.suggestions.map((suggestion) => (
                                                <SelectItem key={suggestion} value={suggestion}>
                                                  {suggestion}
                                                </SelectItem>
                                              ))
                                            ) : (
                                              <>
                                                <SelectItem value="option1">Option 1</SelectItem>
                                                <SelectItem value="option2">Option 2</SelectItem>
                                                <SelectItem value="option3">Option 3</SelectItem>
                                              </>
                                            )}
                                          </SelectContent>
                                        </Select>
                                      ) : spec.name.toLowerCase().includes("array size") ||
                                        spec.name.toLowerCase().includes("arraysize") ? (
                                        <Input
                                          type="number"
                                          placeholder="Enter array size"
                                          value={newSpecValues[spec.id] || ""}
                                          onChange={(e) => handleNewSpecValueChange(spec.id, e.target.value)}
                                          disabled={isAddingSpec}
                                          className="w-full"
                                          min="1"
                                        />
                                      ) : (
                                        <Input
                                          placeholder="Enter value"
                                          value={newSpecValues[spec.id] || ""}
                                          onChange={(e) => handleNewSpecValueChange(spec.id, e.target.value)}
                                          disabled={isAddingSpec}
                                          className="w-full"
                                        />
                                      )}
                                    </div>
                                  )}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </ScrollArea>
                    </div>
                  </div>
                </>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </div>
  )
}

