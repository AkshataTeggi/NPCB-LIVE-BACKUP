

// "use client"

// import { useState, useEffect } from "react"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { useToast } from "@/app/hooks/use-toast"
// import { Trash2, Plus, ArrowLeft, AlertCircle, Loader2, Info } from "lucide-react"
// import { useRouter } from "next/navigation"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"

// interface SpecificationGroup {
//   id: string
//   name: string
// }

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function AddSpecificationPage() {
//   const router = useRouter()
//   const { toast } = useToast()
//   const [specGroups, setSpecGroups] = useState<SpecificationGroup[]>([])
//   const [availableUnits, setAvailableUnits] = useState<string[]>(["MM", "CM", "INCH"])
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [formError, setFormError] = useState<string | null>(null)

//   // Modal state
//   const [showDuplicateModal, setShowDuplicateModal] = useState(false)
//   const [duplicateSpecName, setDuplicateSpecName] = useState("")

//   // Simplified specification state
//   const [name, setName] = useState("")
//   const [type, setType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
//   const [isRequired, setIsRequired] = useState(false)
//   const [isActive, setIsActive] = useState(true)
//   const [suggestions, setSuggestions] = useState<string[]>([])
//   const [newSuggestion, setNewSuggestion] = useState("")
//   const [allowCustom, setAllowCustom] = useState(true)
//   const [hasDimension, setHasDimension] = useState(false)
//   const [selectedUnits, setSelectedUnits] = useState<string[]>(["MM"])
//   const [priority, setPriority] = useState(0)
//   const [groupId, setGroupId] = useState("")

//   // Subspecification state
//   const [specOptions, setSpecOptions] = useState<
//     Array<{
//       name: string
//       type: "TEXT" | "CHECKBOX" | "DROPDOWN"
//       required: boolean
//       isActive: boolean
//     }>
//   >([])
//   const [newSubSpecName, setNewSubSpecName] = useState("")
//   const [newSubSpecType, setNewSubSpecType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
//   const [newSubSpecRequired, setNewSubSpecRequired] = useState(false)
//   const [newSubSpecActive, setNewSubSpecActive] = useState(true)
//   const [showSubSpecForm, setShowSubSpecForm] = useState(false)
//   const [subSpecNameError, setSubSpecNameError] = useState<string | null>(null)

//   // Fetch available units and specification groups on component mount
//   useEffect(() => {
//     const fetchUnits = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/units`)
//         if (!response.ok) throw new Error("Failed to fetch units")

//         const data = await response.json()
//         const units = data.data || []
//         setAvailableUnits(units.length > 0 ? units : ["MM", "CM", "INCH"])
//         setSelectedUnits(units.length > 0 ? [units[0]] : ["MM"])
//       } catch (error) {
//         console.error("Error fetching units:", error)
//       }
//     }

//     const fetchSpecGroups = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/specifications/groups`)
//         if (!response.ok) throw new Error("Failed to fetch specification groups")

//         const data = await response.json()
//         setSpecGroups(data.data || [])
//       } catch (error) {
//         console.error("Error fetching specification groups:", error)
//       }
//     }

//     fetchUnits()
//     fetchSpecGroups()
//   }, [])

//   // Function to toggle a unit selection
//   const toggleUnitSelection = (unit: string) => {
//     const currentUnits = [...selectedUnits]
//     let updatedUnits: string[]

//     if (currentUnits.includes(unit)) {
//       // Remove the unit if it's already selected
//       updatedUnits = currentUnits.filter((u) => u !== unit)
//     } else {
//       // Add the unit if it's not already selected
//       updatedUnits = [...currentUnits, unit]
//     }

//     // Ensure at least one unit is selected
//     if (updatedUnits.length === 0 && availableUnits.length > 0) {
//       updatedUnits = [availableUnits[0]] // Default to first available unit if no units are selected
//     }

//     setSelectedUnits(updatedUnits)
//   }

//   // Handle adding a suggestion
//   const handleAddSuggestion = () => {
//     if (newSuggestion.trim() !== "") {
//       setSuggestions([...new Set([...suggestions, newSuggestion.trim()])])
//       setNewSuggestion("")
//     }
//   }

//   // Get unit display name (for showing in UI)
//   const getUnitDisplayName = (unit: string) => {
//     switch (unit) {
//       case "MM":
//         return "millimeters (MM)"
//       case "CM":
//         return "centimeters (CM)"
//       case "INCH":
//         return "inches (INCH)"
//       default:
//         return unit
//     }
//   }

//   // Format specification type display
//   const formatSpecificationType = (type: string) => {
//     return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
//   }

//   // Handle adding a subspecification
//   const handleAddSubSpecField = () => {
//     // Reset error state
//     setSubSpecNameError(null)

//     // Validate name is not empty
//     if (!newSubSpecName.trim()) {
//       setSubSpecNameError("Name cannot be empty")
//       return
//     }

//     // Check if this name is already used in the current form
//     const isDuplicate = specOptions.some(
//       (option) => option.name.toLowerCase().trim() === newSubSpecName.toLowerCase().trim(),
//     )

//     if (isDuplicate) {
//       setSubSpecNameError("This name is already used in another subspecification")
//       return
//     }

//     // Add the subspecification
//     setSpecOptions([
//       ...specOptions,
//       {
//         name: newSubSpecName.trim(),
//         type: newSubSpecType,
//         required: newSubSpecRequired,
//         isActive: newSubSpecActive,
//       },
//     ])

//     // Reset form
//     setNewSubSpecName("")
//     setNewSubSpecType("TEXT")
//     setNewSubSpecRequired(false)
//     setNewSubSpecActive(true)

//     // Hide form
//     setShowSubSpecForm(false)
//   }

//   // Function to remove a subspecification
//   const handleRemoveSubSpecField = (index: number) => {
//     setSpecOptions(specOptions.filter((_, i) => i !== index))
//   }

//   // Function to check if an error is related to duplicate specification
//   const isDuplicateSpecError = (errorMsg: string) => {
//     if (!errorMsg) return false

//     const lowerCaseError = errorMsg.toLowerCase()
//     return (
//       lowerCaseError.includes("unique constraint") ||
//       lowerCaseError.includes("already exists") ||
//       lowerCaseError.includes("duplicate") ||
//       (lowerCaseError.includes("specification") && lowerCaseError.includes("exists"))
//     )
//   }

//   // Handle form submission
//   const handleAddSpecification = async () => {
//     try {
//       // Reset error state
//       setFormError(null)
//       setIsSubmitting(true)

//       // Basic validation
//       if (!name.trim()) {
//         setFormError("Specification name cannot be empty")
//         setIsSubmitting(false)
//         return
//       }

//       if (type === "DROPDOWN" && suggestions.length === 0) {
//         setFormError("Dropdown specifications must have at least one suggestion")
//         setIsSubmitting(false)
//         return
//       }

//       // Create a minimal payload with only required fields
//       const payload: any = {
//         name: name.trim(),
//         type,
//         isRequired,
//         isActive,
//       }

//       // Only add optional fields if they have values
//       if (type === "DROPDOWN") {
//         payload.suggestions = suggestions
//         payload.allowCustom = allowCustom
//       }

//       if (priority !== 0) {
//         payload.priority = priority
//       }

//       if (hasDimension) {
//         payload.hasDimension = true
//         payload.allowedUnits = selectedUnits
//       }

//       if (groupId) {
//         payload.serviceId = groupId
//       }

//       // Only add subspecifications if there are any
//       if (specOptions.length > 0) {
//         payload.hasSubSpecification = true
//         payload.subSpecifications = specOptions.map((option) => ({
//           name: option.name.trim(),
//           type: option.type,
//           isRequired: option.required,
//           isActive: option.isActive,
//         }))
//       } else {
//         // Explicitly set hasSubSpecification to false
//         payload.hasSubSpecification = false
//       }

//       console.log("Sending payload:", JSON.stringify(payload, null, 2))

//       // Make the API request
//       const response = await fetch(`${API_BASE_URL}/specifications`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//         cache: "no-store",
//       })

//       // Get the response data
//       let responseData
//       try {
//         responseData = await response.json()
//         console.log("API Response:", JSON.stringify(responseData, null, 2))
//       } catch (e) {
//         console.error("Error parsing response:", e)
//         responseData = { message: "Could not parse response" }
//       }

//       // Check if the response contains an error message about duplicate specification
//       const errorMessage = responseData.error?.message || responseData.message || ""

//       if (!response.ok) {
//         // Check for duplicate specification error
//         if (isDuplicateSpecError(errorMessage) || errorMessage.includes(name.trim())) {
//           // Show modal instead of error message
//           setDuplicateSpecName(name.trim())
//           setShowDuplicateModal(true)
//           setIsSubmitting(false)
//           return
//         } else {
//           // For other errors, show the error message
//           setFormError(errorMessage || `Server error: ${response.status}`)
//           setIsSubmitting(false)
//           return
//         }
//       }

//       // Success!
//       toast({
//         title: "Success",
//         description: "Specification created successfully!",
//       })

//       // Redirect to specifications page after a short delay
//       setTimeout(() => {
//         router.push("/admin/specification")
//       }, 500)
//     } catch (error) {
//       console.error("Error adding specification:", error)
//       setFormError(error instanceof Error ? error.message : "Failed to create specification")
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   return (
//     <div className="container mx-auto py-10">
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-bold">Add New Specification</h1>
//         <Button onClick={() => router.push("/admin/specification")}>
//           <ArrowLeft className="h-4 w-4 mr-2" />
//           Back
//         </Button>
//       </div>

//       {/* Duplicate Specification Modal */}
//       <Dialog open={showDuplicateModal} onOpenChange={setShowDuplicateModal}>
//         <DialogContent className="sm:max-w-md border-gray-200">
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2 text-gray-700">
//               <Info className="h-5 w-5 text-blue-500" />
//               Specification Already Exists
//             </DialogTitle>
//             <DialogDescription className="text-base text-gray-600 pt-2">
//               A specification with the name <span className="font-medium">{duplicateSpecName}</span> already exists.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter className="sm:justify-start">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={() => setShowDuplicateModal(false)}
//               className="mt-2 sm:mt-0"
//             >
//               Close
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {formError && (
//         <Alert variant="destructive" className="mb-6">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Error</AlertTitle>
//           <AlertDescription>{formError}</AlertDescription>
//         </Alert>
//       )}

//       <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
//         {/* Specification Details */}
//         <div className="space-y-4">
//           <div className="grid grid-cols-4 items-start gap-4">
//             <Label htmlFor="name" className="text-right pt-2">
//               Name
//             </Label>
//             <div className="col-span-3">
//               <Input
//                 id="name"
//                 value={name}
//                 onChange={(e) => {
//                   setName(e.target.value)
//                   // Clear any previous errors when the user types
//                   if (formError) setFormError(null)
//                 }}
//                 placeholder="Enter specification name"
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="type" className="text-right">
//               Type
//             </Label>
//             <Select value={type} onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setType(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="TEXT">Text</SelectItem>
//                 <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                 <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           {type === "DROPDOWN" && (
//             <>
//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="suggestions" className="text-right">
//                   Suggestions
//                 </Label>
//                 <div className="col-span-3 flex space-x-2">
//                   <Input
//                     id="suggestions"
//                     value={newSuggestion}
//                     onChange={(e) => setNewSuggestion(e.target.value)}
//                     placeholder="Enter a suggestion"
//                     onKeyPress={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault()
//                         handleAddSuggestion()
//                       }
//                     }}
//                   />
//                   <Button onClick={handleAddSuggestion} type="button">
//                     Add
//                   </Button>
//                 </div>
//               </div>

//               {suggestions.length > 0 && (
//                 <div className="grid grid-cols-4 items-start gap-4">
//                   <div className="text-right">
//                     <Label>Current Suggestions</Label>
//                   </div>
//                   <div className="col-span-3 border rounded-md overflow-y-auto">
//                     {suggestions.length === 1 ? (
//                       <div className="flex justify-between items-center px-3 h-10">
//                         <span className="truncate flex-grow">{suggestions[0]}</span>
//                         <Button
//                           variant="ghost"
//                           size="icon"
//                           onClick={() => {
//                             setSuggestions([])
//                           }}
//                           className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                           <span className="sr-only">Delete</span>
//                         </Button>
//                       </div>
//                     ) : (
//                       <div className="max-h-[150px] py-1 px-2">
//                         {suggestions.map((suggestion, index) => (
//                           <div
//                             key={index}
//                             className="flex justify-between items-center py-1 px-3 border-b last:border-b-0 hover:bg-gray-50"
//                           >
//                             <span className="truncate flex-grow">{suggestion}</span>
//                             <Button
//                               variant="ghost"
//                               size="icon"
//                               onClick={() => {
//                                 setSuggestions(suggestions.filter((_, i) => i !== index))
//                               }}
//                               className="h-8 w-8 p-0 text-gray-500 hover:text-red-600 hover:bg-gray-100"
//                             >
//                               <Trash2 className="h-4 w-4" />
//                               <span className="sr-only">Delete</span>
//                             </Button>
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               )}

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="new-allow-custom" className="text-right">
//                   Allow Custom Input
//                 </Label>
//                 <div className="col-span-3 flex items-center gap-2">
//                   <Checkbox
//                     id="new-allow-custom"
//                     checked={allowCustom}
//                     onCheckedChange={(checked) => setAllowCustom(checked as boolean)}
//                   />
//                   <span className="text-sm text-muted-foreground">
//                     Allow users to enter custom values not in the suggestions list
//                   </span>
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="group" className="text-right">
//               Specification service
//             </Label>
//             <Select value={groupId} onValueChange={(value) => setGroupId(value)}>
//               <SelectTrigger className="col-span-3">
//                 <SelectValue placeholder="Select a service" />
//               </SelectTrigger>
//               <SelectContent>
//                 {specGroups && specGroups.length > 0 ? (
//                   specGroups.map((group) => (
//                     <SelectItem key={group.id} value={group.id}>
//                       {group.name}
//                     </SelectItem>
//                   ))
//                 ) : (
//                   <div className="p-2 text-muted-foreground">No groups available</div>
//                 )}
//               </SelectContent>
//             </Select>
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="priority" className="text-right">
//               Priority
//             </Label>
//             <Input
//               id="priority"
//               type="number"
//               value={priority}
//               onChange={(e) => setPriority(Number.parseInt(e.target.value) || 0)}
//               className="col-span-3"
//               min="0"
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="has-dimension" className="text-right">
//               Has Dimension
//             </Label>
//             <Checkbox
//               id="has-dimension"
//               checked={hasDimension}
//               onCheckedChange={(checked) => setHasDimension(checked as boolean)}
//             />
//           </div>

//           {hasDimension && (
//             <div className="grid grid-cols-4 items-start gap-4">
//               <Label className="text-right pt-2">Units</Label>
//               <div className="col-span-3">
//                 <div className="border rounded-md p-3">
//                   <div className="space-y-2">
//                     {availableUnits.map((unit) => (
//                       <div key={unit} className="flex items-center space-x-2">
//                         <Checkbox
//                           id={`unit-${unit}`}
//                           checked={selectedUnits.includes(unit)}
//                           onCheckedChange={() => toggleUnitSelection(unit)}
//                         />
//                         <Label htmlFor={`unit-${unit}`}>{getUnitDisplayName(unit)}</Label>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//                 <div className="mt-2 text-sm text-muted-foreground">
//                   Selected units: {selectedUnits.join(", ") || "None"}
//                 </div>
//               </div>
//             </div>
//           )}

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isRequired" className="text-right">
//               Required
//             </Label>
//             <Checkbox
//               id="isRequired"
//               checked={isRequired}
//               onCheckedChange={(checked) => setIsRequired(checked as boolean)}
//             />
//           </div>

//           <div className="grid grid-cols-4 items-center gap-4">
//             <Label htmlFor="isActive" className="text-right">
//               Active
//             </Label>
//             <Checkbox id="isActive" checked={isActive} onCheckedChange={(checked) => setIsActive(checked as boolean)} />
//           </div>
//         </div>

//         {/* Sub Specifications Section */}
//         <div className="space-y-4 border-t pt-4">
//           <div className="flex items-center justify-between">
//             <Label className="text-lg font-medium">Sub Specifications</Label>

//             {/* Button to show/hide subspecification form */}
//             <Button
//               onClick={() => setShowSubSpecForm(!showSubSpecForm)}
//               type="button"
//               size="sm"
//               variant={showSubSpecForm ? "secondary" : "default"}
//               className="flex items-center gap-1"
//             >
//               <Plus className="h-4 w-4" />
//               {showSubSpecForm ? "Cancel" : "Add Sub Specification"}
//             </Button>
//           </div>

//           {/* Conditionally render the subspecification form */}
//           {showSubSpecForm && (
//             <div className="border rounded-md p-4 space-y-4">
//               <div className="grid grid-cols-4 items-start gap-4">
//                 <Label htmlFor="subspec-name" className="text-right pt-2">
//                   Name
//                 </Label>
//                 <div className="col-span-3 space-y-2">
//                   <Input
//                     id="subspec-name"
//                     value={newSubSpecName}
//                     onChange={(e) => {
//                       setNewSubSpecName(e.target.value)
//                       if (subSpecNameError) setSubSpecNameError(null)
//                     }}
//                     placeholder="e.g., Tolerance"
//                     className={`${subSpecNameError ? "border-red-500 ring-1 ring-red-500" : ""}`}
//                   />
//                   {subSpecNameError && <div className="text-red-500 text-sm font-medium">{subSpecNameError}</div>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-type" className="text-right">
//                   Type
//                 </Label>
//                 <Select
//                   value={newSubSpecType}
//                   onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setNewSubSpecType(value)}
//                 >
//                   <SelectTrigger className="col-span-3">
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="TEXT">Text</SelectItem>
//                     <SelectItem value="CHECKBOX">Checkbox</SelectItem>
//                     <SelectItem value="DROPDOWN">Dropdown</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-required" className="text-right">
//                   Required
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-required"
//                     checked={newSubSpecRequired}
//                     onCheckedChange={(checked) => setNewSubSpecRequired(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-4 items-center gap-4">
//                 <Label htmlFor="subspec-active" className="text-right">
//                   Active
//                 </Label>
//                 <div className="col-span-3">
//                   <Checkbox
//                     id="subspec-active"
//                     checked={newSubSpecActive}
//                     onCheckedChange={(checked) => setNewSubSpecActive(checked as boolean)}
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end">
//                 <Button onClick={handleAddSubSpecField} type="button">
//                   Add
//                 </Button>
//               </div>
//             </div>
//           )}

//           {specOptions.length > 0 && (
//             <div className="mt-4">
//               <Label className="block mb-2">Current Sub Specifications</Label>
//               <div className="border rounded-md overflow-hidden">
//                 <table className="w-full">
//                   <thead className="bg-muted">
//                     <tr>
//                       <th className="text-left p-2">Name</th>
//                       <th className="text-left p-2">Type</th>
//                       <th className="text-left p-2">Required</th>
//                       <th className="text-left p-2">Active</th>
//                       <th className="text-right p-2">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y">
//                     {specOptions.map((subSpec, index) => (
//                       <tr key={index}>
//                         <td className="p-2">{subSpec.name}</td>
//                         <td className="p-2">{formatSpecificationType(subSpec.type)}</td>
//                         <td className="p-2">{subSpec.required ? "Yes" : "No"}</td>
//                         <td className="p-2">{subSpec.isActive ? "Yes" : "No"}</td>
//                         <td className="p-2 text-right">
//                           <Button
//                             onClick={() => handleRemoveSubSpecField(index)}
//                             size="sm"
//                             variant="ghost"
//                             className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
//                           >
//                             <Trash2 className="h-4 w-4" />
//                             <span className="sr-only">Delete</span>
//                           </Button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           )}
//         </div>

//         <div className="flex justify-end space-x-2 pt-4">
//           <Button variant="outline" onClick={() => router.push("/admin/specification")} disabled={isSubmitting}>
//             Cancel
//           </Button>
//           <Button
//             onClick={handleAddSpecification}
//             disabled={isSubmitting || !name.trim() || (type === "DROPDOWN" && suggestions.length === 0)}
//             className="min-w-[120px]"
//           >
//             {isSubmitting ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Saving...
//               </>
//             ) : (
//               "Save Specification"
//             )}
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }















"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/app/hooks/use-toast"
import { Trash2, Plus, ArrowLeft, AlertCircle, Loader2, Info } from "lucide-react"
import { useRouter } from "next/navigation"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface SpecificationGroup {
  id: string
  name: string
}

const API_BASE_URL = "https://server.networkpcb.com"

export default function AddSpecificationPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [specGroups, setSpecGroups] = useState<SpecificationGroup[]>([])
  const [availableUnits, setAvailableUnits] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  // Modal state
  const [showDuplicateModal, setShowDuplicateModal] = useState(false)
  const [duplicateSpecName, setDuplicateSpecName] = useState("")

  // Simplified specification state
  const [name, setName] = useState("")
  const [type, setType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
  const [isRequired, setIsRequired] = useState(false)
  const [isActive, setIsActive] = useState(true)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [newSuggestion, setNewSuggestion] = useState("")
  const [allowCustom, setAllowCustom] = useState(true)
  const [hasDimension, setHasDimension] = useState(false)
  const [selectedUnits, setSelectedUnits] = useState<string[]>([])
  const [defaultUnit, setDefaultUnit] = useState<string>("")
  const [priority, setPriority] = useState(0)
  const [groupId, setGroupId] = useState("")

  // Subspecification state
  const [specOptions, setSpecOptions] = useState<
    Array<{
      name: string
      type: "TEXT" | "CHECKBOX" | "DROPDOWN"
      required: boolean
      isActive: boolean
      hasDimension?: boolean
      allowedUnits?: string[]
      defaultUnit?: string | null
    }>
  >([])
  const [newSubSpecName, setNewSubSpecName] = useState("")
  const [newSubSpecType, setNewSubSpecType] = useState<"TEXT" | "CHECKBOX" | "DROPDOWN">("TEXT")
  const [newSubSpecRequired, setNewSubSpecRequired] = useState(false)
  const [newSubSpecActive, setNewSubSpecActive] = useState(true)
  const [newSubSpecHasDimension, setNewSubSpecHasDimension] = useState(false)
  const [newSubSpecSelectedUnits, setNewSubSpecSelectedUnits] = useState<string[]>([])
  const [newSubSpecDefaultUnit, setNewSubSpecDefaultUnit] = useState<string>("")
  const [showSubSpecForm, setShowSubSpecForm] = useState(false)
  const [subSpecNameError, setSubSpecNameError] = useState<string | null>(null)

  // Fetch available units and specification groups on component mount
  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/specifications/units`)
        if (!response.ok) throw new Error("Failed to fetch units")

        const data = await response.json()
        const units = data.data || []
        setAvailableUnits(units.length > 0 ? units : [])
        if (units.length > 0) {
          setSelectedUnits([units[0]])
          setDefaultUnit(units[0])
          setNewSubSpecSelectedUnits([units[0]])
          setNewSubSpecDefaultUnit(units[0])
        }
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

  // Function to toggle a unit selection for main specification
  const toggleUnitSelection = (unit: string) => {
    const currentUnits = [...selectedUnits]
    let updatedUnits: string[]

    if (currentUnits.includes(unit)) {
      // Remove the unit if it's already selected
      updatedUnits = currentUnits.filter((u) => u !== unit)
    } else {
      // Add the unit if it's not already selected
      updatedUnits = [...currentUnits, unit]
    }

    // If all units are deselected, uncheck hasDimension
    if (updatedUnits.length === 0) {
      setHasDimension(false)
    }

    setSelectedUnits(updatedUnits)

    // If default unit is removed, update it to the first available unit
    if (unit === defaultUnit && !updatedUnits.includes(unit)) {
      setDefaultUnit(updatedUnits[0] || "")
    }
  }

  // Function to toggle a unit selection for subspecification
  const toggleSubSpecUnitSelection = (unit: string) => {
    const currentUnits = [...newSubSpecSelectedUnits]
    let updatedUnits: string[]

    if (currentUnits.includes(unit)) {
      // Remove the unit if it's already selected
      updatedUnits = currentUnits.filter((u) => u !== unit)
    } else {
      // Add the unit if it's not already selected
      updatedUnits = [...currentUnits, unit]
    }

    // If all units are deselected, uncheck hasDimension
    if (updatedUnits.length === 0) {
      setNewSubSpecHasDimension(false)
    }

    setNewSubSpecSelectedUnits(updatedUnits)

    // If default unit is removed, update it to the first available unit
    if (unit === newSubSpecDefaultUnit && !updatedUnits.includes(unit)) {
      setNewSubSpecDefaultUnit(updatedUnits[0] || "")
    }
  }

  // Handle adding a suggestion
  const handleAddSuggestion = () => {
    if (newSuggestion.trim() !== "") {
      setSuggestions([...new Set([...suggestions, newSuggestion.trim()])])
      setNewSuggestion("")
    }
  }

  // Format specification type display
  const formatSpecificationType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
  }

  // Handle adding a subspecification
  const handleAddSubSpecField = () => {
    // Reset error state
    setSubSpecNameError(null)

    // Validate name is not empty
    if (!newSubSpecName.trim()) {
      setSubSpecNameError("Name cannot be empty")
      return
    }

    // Check if this name is already used in the current form
    const isDuplicate = specOptions.some(
      (option) => option.name.toLowerCase().trim() === newSubSpecName.toLowerCase().trim(),
    )

    if (isDuplicate) {
      setSubSpecNameError("This name is already used in another subspecification")
      return
    }

    // Add the subspecification
    setSpecOptions([
      ...specOptions,
      {
        name: newSubSpecName.trim(),
        type: newSubSpecType,
        required: newSubSpecRequired,
        isActive: newSubSpecActive,
        hasDimension: newSubSpecHasDimension,
        allowedUnits: newSubSpecHasDimension ? newSubSpecSelectedUnits : [],
        defaultUnit: newSubSpecHasDimension ? newSubSpecDefaultUnit : null,
      },
    ])

    // Reset form
    setNewSubSpecName("")
    setNewSubSpecType("TEXT")
    setNewSubSpecRequired(false)
    setNewSubSpecActive(true)
    setNewSubSpecHasDimension(false)
    setNewSubSpecSelectedUnits(availableUnits.length > 0 ? [availableUnits[0]] : [])
    setNewSubSpecDefaultUnit(availableUnits.length > 0 ? availableUnits[0] : "")

    // Hide form
    setShowSubSpecForm(false)
  }

  // Function to remove a subspecification
  const handleRemoveSubSpecField = (index: number) => {
    setSpecOptions(specOptions.filter((_, i) => i !== index))
  }

  // Function to check if an error is related to duplicate specification
  const isDuplicateSpecError = (errorMsg: string) => {
    if (!errorMsg) return false

    const lowerCaseError = errorMsg.toLowerCase()
    return (
      lowerCaseError.includes("unique constraint") ||
      lowerCaseError.includes("already exists") ||
      lowerCaseError.includes("duplicate") ||
      (lowerCaseError.includes("specification") && lowerCaseError.includes("exists"))
    )
  }

  // Handle form submission
  const handleAddSpecification = async () => {
    try {
      // Reset error state
      setFormError(null)
      setIsSubmitting(true)

      // Basic validation
      if (!name.trim()) {
        setFormError("Specification name cannot be empty")
        setIsSubmitting(false)
        return
      }

      if (type === "DROPDOWN" && suggestions.length === 0) {
        setFormError("Dropdown specifications must have at least one suggestion")
        setIsSubmitting(false)
        return
      }

      // Create a minimal payload with only required fields
      const payload: any = {
        name: name.trim(),
        type,
        isRequired,
        isActive,
      }

      // Only add optional fields if they have values
      if (type === "DROPDOWN") {
        payload.suggestions = suggestions
        payload.allowCustom = allowCustom
      }

      if (priority !== 0) {
        payload.priority = priority
      }

      if (hasDimension) {
        payload.hasDimension = true
        payload.allowedUnits = selectedUnits
        payload.defaultUnit = defaultUnit
      }

      if (groupId) {
        payload.serviceId = groupId
      }

      // Only add subspecifications if there are any
      if (specOptions.length > 0) {
        payload.hasSubSpecification = true
        payload.subSpecifications = specOptions.map((option) => ({
          name: option.name.trim(),
          type: option.type,
          isRequired: option.required,
          isActive: option.isActive,
          hasDimension: option.hasDimension,
          allowedUnits: option.hasDimension ? option.allowedUnits : [],
          defaultUnit: option.hasDimension ? option.defaultUnit : null,
        }))
      } else {
        // Explicitly set hasSubSpecification to false
        payload.hasSubSpecification = false
      }

      console.log("Sending payload:", JSON.stringify(payload, null, 2))

      // Make the API request
      const response = await fetch(`${API_BASE_URL}/specifications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      })

      // Get the response data
      let responseData
      try {
        responseData = await response.json()
        console.log("API Response:", JSON.stringify(responseData, null, 2))
      } catch (e) {
        console.error("Error parsing response:", e)
        responseData = { message: "Could not parse response" }
      }

      // Check if the response contains an error message about duplicate specification
      const errorMessage = responseData.error?.message || responseData.message || ""

      if (!response.ok) {
        // Check for duplicate specification error
        if (isDuplicateSpecError(errorMessage) || errorMessage.includes(name.trim())) {
          // Show modal instead of error message
          setDuplicateSpecName(name.trim())
          setShowDuplicateModal(true)
          setIsSubmitting(false)
          return
        } else {
          // For other errors, show the error message
          setFormError(errorMessage || `Server error: ${response.status}`)
          setIsSubmitting(false)
          return
        }
      }

      // Success!
      toast({
        title: "Success",
        description: "Specification created successfully!",
      })

      // Redirect to specifications page after a short delay
      setTimeout(() => {
        router.push("/admin/specification")
      }, 500)
    } catch (error) {
      console.error("Error adding specification:", error)
      setFormError(error instanceof Error ? error.message : "Failed to create specification")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Add New Specification</h1>
        <Button onClick={() => router.push("/admin/specification")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
      </div>

      {/* Duplicate Specification Modal */}
      <Dialog open={showDuplicateModal} onOpenChange={setShowDuplicateModal}>
        <DialogContent className="sm:max-w-md border-gray-200">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-gray-700">
              <Info className="h-5 w-5 text-blue-500" />
              Specification Already Exists
            </DialogTitle>
            <DialogDescription className="text-base text-gray-600 pt-2">
              A specification with the name <span className="font-medium">{duplicateSpecName}</span> already exists.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-start">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowDuplicateModal(false)}
              className="mt-2 sm:mt-0"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {formError && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{formError}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
        {/* Specification Details */}
        <div className="space-y-4">
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="name" className="text-right pt-2">
              Name
            </Label>
            <div className="col-span-3">
              <Input
                id="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  // Clear any previous errors when the user types
                  if (formError) setFormError(null)
                }}
                placeholder="Enter specification name"
              />
            </div>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="type" className="text-right">
              Type
            </Label>
            <Select value={type} onValueChange={(value: "TEXT" | "CHECKBOX" | "DROPDOWN") => setType(value)}>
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

          {type === "DROPDOWN" && (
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

              {suggestions.length > 0 && (
                <div className="grid grid-cols-4 items-start gap-4">
                  <div className="text-right">
                    <Label>Current Suggestions</Label>
                  </div>
                  <div className="col-span-3 border rounded-md overflow-y-auto">
                    {suggestions.length === 1 ? (
                      <div className="flex justify-between items-center px-3 h-10">
                        <span className="truncate flex-grow">{suggestions[0]}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setSuggestions([])
                          }}
                          className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </div>
                    ) : (
                      <div className="max-h-[150px] py-1 px-2">
                        {suggestions.map((suggestion, index) => (
                          <div
                            key={index}
                            className="flex justify-between items-center py-1 px-3 border-b last:border-b-0 hover:bg-gray-50"
                          >
                            <span className="truncate flex-grow">{suggestion}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setSuggestions(suggestions.filter((_, i) => i !== index))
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
                    checked={allowCustom}
                    onCheckedChange={(checked) => setAllowCustom(checked as boolean)}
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
            <Select value={groupId} onValueChange={(value) => setGroupId(value)}>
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
              value={priority}
              onChange={(e) => setPriority(Number.parseInt(e.target.value) || 0)}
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
              checked={hasDimension}
              onCheckedChange={(checked) => setHasDimension(checked as boolean)}
            />
          </div>

          {hasDimension && (
            <>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label className="text-right pt-2">Units</Label>
                <div className="col-span-3">
                  <div className="border rounded-md p-3">
                    <div className="space-y-2">
                      {availableUnits.map((unit) => (
                        <div key={unit} className="flex items-center space-x-2">
                          <Checkbox
                            id={`unit-${unit}`}
                            checked={selectedUnits.includes(unit)}
                            onCheckedChange={() => toggleUnitSelection(unit)}
                          />
                          <Label htmlFor={`unit-${unit}`}>{unit}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    Selected units: {selectedUnits.join(", ") || "None"}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="default-unit" className="text-right">
                  Default Unit
                </Label>
                <Select
                  value={defaultUnit}
                  onValueChange={(value) => setDefaultUnit(value)}
                  disabled={selectedUnits.length === 0}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select default unit" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedUnits.map((unit) => (
                      <SelectItem key={unit} value={unit}>
                        {unit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="isRequired" className="text-right">
              Required
            </Label>
            <Checkbox
              id="isRequired"
              checked={isRequired}
              onCheckedChange={(checked) => setIsRequired(checked as boolean)}
            />
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="isActive" className="text-right">
              Active
            </Label>
            <Checkbox id="isActive" checked={isActive} onCheckedChange={(checked) => setIsActive(checked as boolean)} />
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
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="subspec-name" className="text-right pt-2">
                  Name
                </Label>
                <div className="col-span-3 space-y-2">
                  <Input
                    id="subspec-name"
                    value={newSubSpecName}
                    onChange={(e) => {
                      setNewSubSpecName(e.target.value)
                      if (subSpecNameError) setSubSpecNameError(null)
                    }}
                    placeholder="e.g., Tolerance"
                    className={`${subSpecNameError ? "border-red-500 ring-1 ring-red-500" : ""}`}
                  />
                  {subSpecNameError && <div className="text-red-500 text-sm font-medium">{subSpecNameError}</div>}
                </div>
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
                <Label htmlFor="subspec-has-dimension" className="text-right">
                  Has Dimension
                </Label>
                <div className="col-span-3">
                  <Checkbox
                    id="subspec-has-dimension"
                    checked={newSubSpecHasDimension}
                    onCheckedChange={(checked) => setNewSubSpecHasDimension(checked as boolean)}
                  />
                </div>
              </div>

              {newSubSpecHasDimension && (
                <>
                  <div className="grid grid-cols-4 items-start gap-4">
                    <Label className="text-right pt-2">Units</Label>
                    <div className="col-span-3">
                      <div className="border rounded-md p-3">
                        <div className="space-y-2">
                          {availableUnits.map((unit) => (
                            <div key={unit} className="flex items-center space-x-2">
                              <Checkbox
                                id={`subspec-unit-${unit}`}
                                checked={newSubSpecSelectedUnits.includes(unit)}
                                onCheckedChange={() => toggleSubSpecUnitSelection(unit)}
                              />
                              <Label htmlFor={`subspec-unit-${unit}`}>{unit}</Label>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-2 text-sm text-muted-foreground">
                        Selected units: {newSubSpecSelectedUnits.join(", ") || "None"}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="subspec-default-unit" className="text-right">
                      Default Unit
                    </Label>
                    <Select
                      value={newSubSpecDefaultUnit}
                      onValueChange={(value) => setNewSubSpecDefaultUnit(value)}
                      disabled={newSubSpecSelectedUnits.length === 0}
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select default unit" />
                      </SelectTrigger>
                      <SelectContent>
                        {newSubSpecSelectedUnits.map((unit) => (
                          <SelectItem key={unit} value={unit}>
                            {unit}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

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
                      <th className="text-left p-2">Dimension</th>
                      <th className="text-left p-2">Units</th>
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
                        <td className="p-2">{subSpec.hasDimension ? "Yes" : "No"}</td>
                        <td className="p-2">
                          {subSpec.hasDimension ? (
                            <div className="text-xs">{subSpec.allowedUnits?.join(", ") || "None"}</div>
                          ) : (
                            "N/A"
                          )}
                        </td>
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
          <Button variant="outline" onClick={() => router.push("/admin/specification")} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            onClick={handleAddSpecification}
            disabled={isSubmitting || !name.trim() || (type === "DROPDOWN" && suggestions.length === 0)}
            className="min-w-[120px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Specification"
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
