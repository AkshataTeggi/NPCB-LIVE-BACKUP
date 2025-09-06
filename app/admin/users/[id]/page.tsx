// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import { useRouter, useParams } from "next/navigation"
// import { ArrowLeft, User, Mail, Phone, Calendar, Shield, Tag, XCircle, Save, X } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import { Skeleton } from "@/components/ui/skeleton"
// import { getUserByIdAPI, updateUserAPI } from "@/lib/constants"
// import { Input } from "@/components/ui/input"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Label } from "@/components/ui/label"
// import { ROLES_API,} from "@/lib/constants"
// import { useToast } from "@/app/hooks/use-toast"

// interface Role {
//   id: string
//   name: string
//   description: string
// }

// interface UserType {
//   id: string
//   email: string
//   roleId: string
//   employeeId: string | null
//   customerId: string | null
//   isActive: boolean
//   createdAt: string
//   updatedAt: string
//   deletedAt: string | null
//   createdBy: string | null
//   updatedBy: string | null
//   userType: string
//   fullname: string
//   mobile: string
//   username: string
//   role: Role
// }

// interface UserTypeOption {
//   value: string
//   label: string
// }

// export default function UserDetailsPage() {
//   const router = useRouter()
//   const params = useParams()
//   const userId = params.id as string
//   const [user, setUser] = useState<UserType | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const { toast } = useToast()

//   // Edit mode state
//   const [isEditMode, setIsEditMode] = useState(false)
//   const [editForm, setEditForm] = useState<any>({})
//   const [isSaving, setIsSaving] = useState(false)
//   const [roles, setRoles] = useState<Role[]>([])
//   const [userTypes, setUserTypes] = useState<UserTypeOption[]>([])
//   const [loadingUserTypes, setLoadingUserTypes] = useState(false)

//   useEffect(() => {
//     const fetchUserDetails = async () => {
//       try {
//         setLoading(true)
//         setError(null)

//         const token = localStorage.getItem("accessToken") || localStorage.getItem("token")

//         if (!token) {
//           setError("Authentication required. Please log in to view user details.")
//           return
//         }

//         console.log("Fetching user details for ID:", userId)
//         const response = await fetch(getUserByIdAPI(userId), {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         })

//         if (!response.ok) {
//           throw new Error(`Failed to fetch user details. Status: ${response.status}`)
//         }

//         const data = await response.json()
//         console.log("User details received:", data)
//         setUser(data)

//         // Initialize edit form with user data
//         setEditForm({
//           email: data.email,
//           fullname: data.fullname,
//           username: data.username,
//           mobile: data.mobile || "",
//           userType: data.userType,
//           roleId: data.roleId,
//           employeeId: data.employeeId || "",
//           customerId: data.customerId || "",
//           isActive: data.isActive,
//         })
//       } catch (error) {
//         console.error("Error fetching user details:", error)
//         setError(error.message || "Failed to load user details. Please try again.")
//         toast({
//           title: "Error",
//           description: error.message || "Failed to load user details",
//           variant: "destructive",
//         })
//       } finally {
//         setLoading(false)
//       }
//     }

//     if (userId) {
//       fetchUserDetails()
//     }
//   }, [userId, toast])

//   // Fetch roles and user types when entering edit mode
//   useEffect(() => {
//     if (isEditMode) {
//       fetchRoles()
//       fetchUserTypes()
//     }
//   }, [isEditMode])

//   const fetchRoles = async () => {
//     try {
//       const token = localStorage.getItem("accessToken") || localStorage.getItem("token")

//       if (!token) {
//         toast({
//           title: "Authentication Error",
//           description: "You must be logged in to view roles.",
//           variant: "destructive",
//         })
//         return
//       }

//       const response = await fetch(ROLES_API, {
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         cache: "no-store",
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to fetch roles. Status: ${response.status}`)
//       }

//       const data = await response.json()
//       setRoles(data)
//     } catch (error) {
//       console.error("Fetch roles error:", error)
//       toast({
//         title: "Error",
//         description: error.message || "Failed to load roles. Please try again.",
//         variant: "destructive",
//       })
//     }
//   }

//   const fetchUserTypes = async () => {
//     try {
//       setLoadingUserTypes(true)

//       const response = await fetch(USER_TYPES_API, {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (response.ok) {
//         const data = await response.json()
//         // Transform the data to the format we need
//         const formattedTypes = data.map((type: string) => ({
//           value: type,
//           label: type.charAt(0).toUpperCase() + type.slice(1).toLowerCase(),
//         }))
//         setUserTypes(formattedTypes)
//       } else {
//         // Fallback to hardcoded values if API fails
//         setUserTypes([
//           { value: "ADMIN", label: "Admin" },
//           { value: "EMPLOYEE", label: "Employee" },
//           { value: "CUSTOMER", label: "Customer" },
//         ])
//       }
//     } catch (error) {
//       console.error("Error fetching user types:", error)
//       // Fallback to hardcoded values
//       setUserTypes([
//         { value: "ADMIN", label: "Admin" },
//         { value: "EMPLOYEE", label: "Employee" },
//         { value: "CUSTOMER", label: "Customer" },
//       ])
//     } finally {
//       setLoadingUserTypes(false)
//     }
//   }

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     })
//   }

//   const handleBack = () => {
//     router.push("/dashboard/users")
//   }

//   const handleEditToggle = () => {
//     if (isEditMode) {
//       // If we're exiting edit mode, reset the form
//       if (user) {
//         setEditForm({
//           email: user.email,
//           fullname: user.fullname,
//           username: user.username,
//           mobile: user.mobile || "",
//           userType: user.userType,
//           roleId: user.roleId,
//           employeeId: user.employeeId || "",
//           customerId: user.customerId || "",
//           isActive: user.isActive,
//         })
//       }
//     }
//     setIsEditMode(!isEditMode)
//   }

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target
//     setEditForm((prev: any) => ({ ...prev, [name]: value }))
//   }

//   const handleSelectChange = (name: string, value: string) => {
//     setEditForm((prev: any) => ({ ...prev, [name]: value }))
//   }

//   const handleCheckboxChange = (name: string, checked: boolean) => {
//     setEditForm((prev: any) => ({ ...prev, [name]: checked }))
//   }

//   const handleSave = async () => {
//     try {
//       setIsSaving(true)
//       const token = localStorage.getItem("accessToken") || localStorage.getItem("token")

//       if (!token) {
//         toast({
//           title: "Authentication Error",
//           description: "You must be logged in to update a user.",
//           variant: "destructive",
//         })
//         return
//       }

//       // Create update data object
//       const updateData = {
//         email: editForm.email,
//         fullname: editForm.fullname,
//         username: editForm.username,
//         mobile: editForm.mobile || null,
//         userType: editForm.userType,
//         roleId: editForm.roleId,
//         employeeId: editForm.employeeId || null,
//         customerId: editForm.customerId || null,
//         isActive: editForm.isActive,
//         // The controller extracts updatedBy from the token, so we don't need to include it here
//       }

//       console.log("Updating user with data:", updateData)
//       console.log("Using endpoint:", updateUserAPI(userId))

//       // Use the updateUserAPI endpoint instead of getUserByIdAPI
//       const response = await fetch(updateUserAPI(userId), {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(updateData),
//       })

//       if (!response.ok) {
//         const errorText = await response.text()
//         console.error("Update user error response:", errorText)
//         throw new Error(`Failed to update user. Status: ${response.status}. Details: ${errorText}`)
//       }

//       const updatedUser = await response.json()
//       setUser(updatedUser)
//       setIsEditMode(false)

//       toast({
//         title: "Success",
//         description: "User updated successfully",
//       })
//     } catch (error) {
//       console.error("Error updating user:", error)
//       toast({
//         title: "Error",
//         description: error.message || "Failed to update user. Please try again.",
//         variant: "destructive",
//       })
//     } finally {
//       setIsSaving(false)
//     }
//   }

//   if (loading) {
//     return (
//       <div className="container mx-auto py-10">
//         <div className="flex items-center mb-6">
//           <Button variant="outline" size="sm" onClick={handleBack} className="mr-4">
//             <ArrowLeft className="h-4 w-4 mr-2" />
//             Back to Users
//           </Button>
//           <Skeleton className="h-8 w-64" />
//         </div>
//         <Card>
//           <CardHeader>
//             <Skeleton className="h-8 w-48 mb-2" />
//             <Skeleton className="h-4 w-72" />
//           </CardHeader>
//           <CardContent className="space-y-6">
//             {Array(6)
//               .fill(0)
//               .map((_, i) => (
//                 <div key={i} className="flex items-start space-x-4">
//                   <Skeleton className="h-6 w-6" />
//                   <div className="space-y-2">
//                     <Skeleton className="h-4 w-24" />
//                     <Skeleton className="h-6 w-48" />
//                   </div>
//                 </div>
//               ))}
//           </CardContent>
//         </Card>
//       </div>
//     )
//   }

//   if (error) {
//     return (
//       <div className="container mx-auto py-10">
//         <div className="flex items-center mb-6">
//           <Button variant="outline" size="sm" onClick={handleBack} className="mr-4">
//             <ArrowLeft className="h-4 w-4 mr-2" />
//             Back to Users
//           </Button>
//           <h1 className="text-2xl font-bold">User Details</h1>
//         </div>
//         <Card>
//           <CardContent className="py-10">
//             <div className="flex flex-col items-center justify-center text-center">
//               <XCircle className="h-12 w-12 text-red-500 mb-4" />
//               <h2 className="text-xl font-semibold mb-2">Error Loading User Details</h2>
//               <p className="text-muted-foreground mb-6">{error}</p>
//               <Button onClick={() => window.location.reload()}>Try Again</Button>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     )
//   }

//   if (!user) {
//     return (
//       <div className="container mx-auto py-10">
//         <div className="flex items-center mb-6">
//           <Button variant="outline" size="sm" onClick={handleBack} className="mr-4">
//             <ArrowLeft className="h-4 w-4 mr-2" />
//             Back to Users
//           </Button>
//           <h1 className="text-2xl font-bold">User Details</h1>
//         </div>
//         <Card>
//           <CardContent className="py-10">
//             <div className="flex flex-col items-center justify-center text-center">
//               <User className="h-12 w-12 text-gray-400 mb-4" />
//               <h2 className="text-xl font-semibold mb-2">User Not Found</h2>
//               <p className="text-muted-foreground mb-6">
//                 The requested user could not be found or you don't have permission to view it.
//               </p>
//               <Button onClick={handleBack}>Back to Users List</Button>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     )
//   }

//   return (
//     <div className="container mx-auto py-10">
//       <div className="flex items-center mb-6">
//         <Button variant="outline" size="sm" onClick={handleBack} className="mr-4">
//           <ArrowLeft className="h-4 w-4 mr-2" />
//           Back to Users
//         </Button>
//         <h1 className="text-2xl font-bold">User Details</h1>
//       </div>

//       <Card>
//         <CardHeader>
//           <div className="flex items-center justify-between">
//             <div>
//               {isEditMode ? (
//                 <div className="mb-4">
//                   <Label htmlFor="fullname">Full Name</Label>
//                   <Input
//                     id="fullname"
//                     name="fullname"
//                     value={editForm.fullname}
//                     onChange={handleInputChange}
//                     className="mt-1"
//                   />
//                 </div>
//               ) : (
//                 <CardTitle className="text-2xl">{user.fullname}</CardTitle>
//               )}
//               <CardDescription>User ID: {user.id}</CardDescription>
//             </div>
//             {isEditMode ? (
//               <div className="flex items-center space-x-2">
//                 <Checkbox
//                   id="isActive"
//                   checked={editForm.isActive}
//                   onCheckedChange={(checked) => handleCheckboxChange("isActive", checked as boolean)}
//                 />
//                 <Label htmlFor="isActive">Active User</Label>
//               </div>
//             ) : (
//               <div
//                 className={`px-3 py-1 rounded-full text-sm font-medium ${
//                   user.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
//                 }`}
//               >
//                 {user.isActive ? "Active" : "Inactive"}
//               </div>
//             )}
//           </div>
//         </CardHeader>
//         <CardContent className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Basic Information */}
//             <div className="space-y-4">
//               <h3 className="text-lg font-semibold">Basic Information</h3>

//               {/* Username */}
//               <div className="flex items-start space-x-3">
//                 <User className="h-5 w-5 text-muted-foreground mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-sm text-muted-foreground">Username</p>
//                   {isEditMode ? (
//                     <Input
//                       id="username"
//                       name="username"
//                       value={editForm.username}
//                       onChange={handleInputChange}
//                       className="mt-1"
//                     />
//                   ) : (
//                     <p className="font-medium">{user.username}</p>
//                   )}
//                 </div>
//               </div>

//               {/* Email */}
//               <div className="flex items-start space-x-3">
//                 <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-sm text-muted-foreground">Email</p>
//                   {isEditMode ? (
//                     <Input
//                       id="email"
//                       name="email"
//                       type="email"
//                       value={editForm.email}
//                       onChange={handleInputChange}
//                       className="mt-1"
//                     />
//                   ) : (
//                     <p className="font-medium">{user.email}</p>
//                   )}
//                 </div>
//               </div>

//               {/* Mobile */}
//               <div className="flex items-start space-x-3">
//                 <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-sm text-muted-foreground">Mobile</p>
//                   {isEditMode ? (
//                     <Input
//                       id="mobile"
//                       name="mobile"
//                       value={editForm.mobile}
//                       onChange={handleInputChange}
//                       className="mt-1"
//                     />
//                   ) : (
//                     <p className="font-medium">{user.mobile || "Not provided"}</p>
//                   )}
//                 </div>
//               </div>

//               {/* User Type */}
//               <div className="flex items-start space-x-3">
//                 <Tag className="h-5 w-5 text-muted-foreground mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-sm text-muted-foreground">User Type</p>
//                   {isEditMode ? (
//                     <Select
//                       value={editForm.userType}
//                       onValueChange={(value) => handleSelectChange("userType", value)}
//                       disabled={loadingUserTypes}
//                     >
//                       <SelectTrigger className="mt-1">
//                         <SelectValue placeholder={loadingUserTypes ? "Loading..." : "Select user type"} />
//                       </SelectTrigger>
//                       <SelectContent>
//                         {userTypes.map((type) => (
//                           <SelectItem key={type.value} value={type.value}>
//                             {type.label}
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                   ) : (
//                     <p className="font-medium">{user.userType}</p>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Role & System Information */}
//             <div className="space-y-4">
//               <h3 className="text-lg font-semibold">Role & System Information</h3>

//               {/* Role */}
//               <div className="flex items-start space-x-3">
//                 <Shield className="h-5 w-5 text-muted-foreground mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-sm text-muted-foreground">Role</p>
//                   {isEditMode ? (
//                     <Select value={editForm.roleId} onValueChange={(value) => handleSelectChange("roleId", value)}>
//                       <SelectTrigger className="mt-1">
//                         <SelectValue placeholder="Select a role" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         {roles.map((role) => (
//                           <SelectItem key={role.id} value={role.id}>
//                             {role.name}
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                   ) : (
//                     <>
//                       <p className="font-medium">{user.role ? user.role.name : "No role assigned"}</p>
//                       {user.role?.description && (
//                         <p className="text-sm text-muted-foreground mt-1">{user.role.description}</p>
//                       )}
//                     </>
//                   )}
//                 </div>
//               </div>

//               {/* Employee ID */}
//               <div className="flex items-start space-x-3">
//                 <User className="h-5 w-5 text-muted-foreground mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-sm text-muted-foreground">Employee ID</p>
//                   {isEditMode ? (
//                     <Input
//                       id="employeeId"
//                       name="employeeId"
//                       value={editForm.employeeId}
//                       onChange={handleInputChange}
//                       className="mt-1"
//                       placeholder="Employee ID (if applicable)"
//                     />
//                   ) : (
//                     <p className="font-medium">{user.employeeId || "Not assigned"}</p>
//                   )}
//                 </div>
//               </div>

//               {/* Customer ID */}
//               <div className="flex items-start space-x-3">
//                 <User className="h-5 w-5 text-muted-foreground mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-sm text-muted-foreground">Customer ID</p>
//                   {isEditMode ? (
//                     <Input
//                       id="customerId"
//                       name="customerId"
//                       value={editForm.customerId}
//                       onChange={handleInputChange}
//                       className="mt-1"
//                       placeholder="Customer ID (if applicable)"
//                     />
//                   ) : (
//                     <p className="font-medium">{user.customerId || "Not assigned"}</p>
//                   )}
//                 </div>
//               </div>

//               {/* Created At */}
//               <div className="flex items-start space-x-3">
//                 <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
//                 <div>
//                   <p className="text-sm text-muted-foreground">Created At</p>
//                   <p className="font-medium">{formatDate(user.createdAt)}</p>
//                 </div>
//               </div>

//               {/* Last Updated */}
//               <div className="flex items-start space-x-3">
//                 <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
//                 <div>
//                   <p className="text-sm text-muted-foreground">Last Updated</p>
//                   <p className="font-medium">{formatDate(user.updatedAt)}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </CardContent>
//         <CardFooter className="flex justify-between border-t pt-6">
//           <Button variant="outline" onClick={handleBack}>
//             Back to Users
//           </Button>

//           {isEditMode ? (
//             <div className="flex space-x-2">
//               <Button variant="outline" onClick={handleEditToggle} disabled={isSaving}>
//                 <X className="mr-2 h-4 w-4" />
//                 Cancel
//               </Button>
//               <Button onClick={handleSave} disabled={isSaving}>
//                 {isSaving ? (
//                   <>Saving...</>
//                 ) : (
//                   <>
//                     <Save className="mr-2 h-4 w-4" />
//                     Save Changes
//                   </>
//                 )}
//               </Button>
//             </div>
//           ) : (
//             <Button onClick={handleEditToggle}>Edit User</Button>
//           )}
//         </CardFooter>
//       </Card>
//     </div>
//   )
// }
